// Gateway to the platform sync server (Mustafa 2026-12-29): the
// browser road is this pages.dev gateway alone. Requests pass to
// the sync worker through its service binding, where the secrets
// and the Durable Object database live. The database moved from
// D1 to a SQLite-backed Durable Object after the account-wide D1
// free daily row-read limit stopped the old server; the old D1
// database stays untouched as backup.
//
// Busy retry (2026-12-31): entering while other devices were open
// answered «The app is busy right now» and refused even the
// manager and support codes. A momentary busy answer from the
// worker (429/502/503/504, or the binding fetch itself throwing)
// is retried once here for read/login actions only, so the same
// code enters from more than one device at the same time. Saves
// are never retried at the gateway: a save the server may have
// committed must not duplicate. The request body is read once
// and replayed byte for byte on the retry.
const RETRYABLE_ACTIONS = new Set([
  "login",
  "freshnessStatus",
  "listEntries",
  "platformStatus",
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.pathname = url.pathname.replace(/^\/self-eval-sync/, "") || "/";
  const method = context.request.method;
  if (method !== "POST" || !url.pathname.endsWith("/actions")) {
    return context.env.SYNC_WORKER.fetch(new Request(url, context.request));
  }
  const bodyText = await context.request.text();
  let action = "";
  try {
    action = JSON.parse(bodyText)?.action ?? "";
  } catch {
    /* unreadable body: pass through untouched, worker refuses it */
  }
  const makeRequest = () =>
    new Request(url, {
      method,
      headers: context.request.headers,
      body: bodyText,
    });
  try {
    const response = await context.env.SYNC_WORKER.fetch(makeRequest());
    if (!RETRYABLE_ACTIONS.has(action) || ![429, 502, 503, 504].includes(response.status)) {
      return response;
    }
    await response.body?.cancel().catch(() => undefined);
  } catch (err) {
    if (!RETRYABLE_ACTIONS.has(action)) throw err;
  }
  await new Promise((resolve) => setTimeout(resolve, 800));
  return context.env.SYNC_WORKER.fetch(makeRequest());
}

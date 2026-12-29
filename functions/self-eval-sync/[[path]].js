// Gateway to the platform sync server (Mustafa 2026-12-29): the
// browser road is this pages.dev gateway alone. Requests pass to
// the sync worker through its service binding, where the secrets
// and the Durable Object database live. The database moved from
// D1 to a SQLite-backed Durable Object after the account-wide D1
// free daily row-read limit stopped the old server; the old D1
// database stays untouched as backup.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.pathname = url.pathname.replace(/^\/self-eval-sync/, "") || "/";
  return context.env.SYNC_WORKER.fetch(new Request(url, context.request));
}

// Gateway to the platform sync server (Mustafa 2026-12-29): the
// browser road is this pages.dev gateway alone. Requests pass to
// the sync worker through its service binding, where the secrets
// and the Durable Object database live. The one-time /import-db
// route below moved the exact rows from the old D1 database into
// the Durable Object after the account-wide D1 daily read limit
// stopped the old server; it answers only to a token whose hash is
// pinned here and is removed once the move is verified.
const IMPORT_TOKEN_SHA256 = "a9b5fc2d86054d479dd2511c0f07d59bbdd7abd0e1db233e72cad5984468416e";
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const path = url.pathname.replace(/^\/self-eval-sync/, "") || "/";
  if (path === "/import-db" && context.request.method === "POST") {
    const given = context.request.headers.get("x-import-token") ?? "";
    if ((await sha256Hex(given)) !== IMPORT_TOKEN_SHA256) {
      return new Response(JSON.stringify({ error: "غير مصرح." }), {
        status: 403,
        headers: { "content-type": "application/json; charset=utf-8" },
      });
    }
    const body = await context.request.json();
    const statements = (body.statements ?? []).filter((x) => x && x.trim());
    const stub = context.env.SYNC_DB.get(context.env.SYNC_DB.idFromName("main"));
    let done = 0;
    for (const sql of statements) {
      const res = await stub.fetch("https://sync-db/exec", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ statements: [{ sql, params: [] }] }),
      });
      if (!res.ok) {
        return new Response(
          JSON.stringify({ error: "توقف النقل", done, detail: (await res.text()).slice(0, 300) }),
          { status: 500, headers: { "content-type": "application/json; charset=utf-8" } },
        );
      }
      done++;
    }
    return new Response(JSON.stringify({ ok: true, done }), {
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }
  url.pathname = path;
  return context.env.SYNC_WORKER.fetch(new Request(url, context.request));
}

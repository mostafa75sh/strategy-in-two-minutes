// بوابة خادم مزامنة منصة مراجعة التقويم الذاتي على مرآة Cloudflare
// Pages: workers.dev لا يرد من بعض المتصفحات والشبكات (ثبت فعلياً
// 2026-12-28 من متصفح الدعم)، بينما pages.dev يرد، فطريق المتصفح
// إلى خادم المزامنة يمر من هنا إلى الخادم نفسه. البوابة لا تمنح
// أي صلاحية: كل أكشن ما يزال يحتاج مفتاح المنصة، والنقل يحتاج
// توكنه وخادماً فارغاً، والإعداد يحتاج توكنه.
const WORKER = "https://hamza-self-eval-sync.remosh137.workers.dev";
const ALLOWED_ORIGINS = [
  "https://mostafa75sh.github.io",
  "https://strategy-in-two-minutes.pages.dev",
  "https://muse.ai",
  "https://agent.meta.ai",
];

function corsHeaders(request) {
  const origin = request.headers.get("origin") || "";
  const allowed =
    ALLOWED_ORIGINS.includes(origin) ||
    /^https:\/\/([a-z0-9-]+\.)*muse\.ai$/.test(origin) ||
    /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
  return {
    "access-control-allow-origin": allowed ? origin : ALLOWED_ORIGINS[0],
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-transfer-token, x-setup-token",
    "access-control-expose-headers": "content-disposition, content-length",
    vary: "origin",
  };
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
  const url = new URL(request.url);
  const rest = url.pathname.replace(/^\/self-eval-sync/, "") || "/";
  const target = `${WORKER}${rest}${url.search}`;
  const headers = new Headers(request.headers);
  headers.delete("host");
  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }
  let upstream;
  try {
    upstream = await fetch(target, init);
  } catch {
    return new Response(
      JSON.stringify({ error: "خادم المزامنة لا يرد الآن عبر بوابته؛ حاول مرة أخرى بعد قليل." }),
      {
        status: 502,
        headers: { "content-type": "application/json; charset=utf-8", ...corsHeaders(request) },
      },
    );
  }
  const responseHeaders = new Headers(upstream.headers);
  for (const [name, value] of Object.entries(corsHeaders(request))) {
    responseHeaders.set(name, value);
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

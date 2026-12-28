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

// A platform code copied out of a chat message can lose a dash
// (Mustafa's pasted code was 34 characters, one dash short,
// 2026-12-28) and then the same correct code is refused. The
// gateway rebuilds the canonical XXX-7-7-7-7 shape when dashes are
// missing but every letter and digit is present, exactly like the
// platform's own normalizeKey; a code with its four dashes passes
// untouched, and no other part of the request changes.
function repairKey(key) {
  if (typeof key !== "string") return key;
  const cleaned = key
    .replace(/[\u200b-\u200f\ufeff]/g, "")
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[\u2010-\u2015\u2212_]/g, "-")
    .trim()
    .replace(/^["'«»[\](){}<>]+|["'«»[\](){}<>]+$/g, "")
    .toUpperCase()
    .replace(/\s+/g, "");
  const compact = cleaned.replace(/-/g, "");
  if ((cleaned.match(/-/g) || []).length < 4 && /^[A-Z]{3}[A-Z0-9]{28}$/.test(compact)) {
    return `${compact.slice(0, 3)}-${compact.slice(3, 10)}-${compact.slice(10, 17)}-${compact.slice(17, 24)}-${compact.slice(24, 31)}`;
  }
  if ((cleaned.match(/-/g) || []).length < 2 && /^[A-Z]{3}[A-Z0-9]{14}$/.test(compact)) {
    return `${compact.slice(0, 3)}-${compact.slice(3, 10)}-${compact.slice(10, 17)}`;
  }
  return cleaned;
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
    if (rest === "/actions") {
      try {
        const parsed = JSON.parse(new TextDecoder().decode(init.body));
        if (parsed && parsed.args && typeof parsed.args.key === "string") {
          const repaired = repairKey(parsed.args.key);
          if (repaired !== parsed.args.key) {
            parsed.args.key = repaired;
            init.body = new TextEncoder().encode(JSON.stringify(parsed));
            headers.set("content-type", "application/json");
          }
        }
      } catch {
        // Not a JSON action body: forward it exactly as it arrived.
      }
    }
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

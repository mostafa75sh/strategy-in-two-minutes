// مزامنة «حضور بلا ورق» — Cloudflare Worker + D1 (الخطة المجانية)
// بديل Netlify: نفس عقد عميل الحضور الحالي هو العقد الأساسي هنا.
//
// العقد الأساسي (كما يرسله العميل الحالي حرفياً):
//   POST  حدث واحد JSON:
//     { type:"attendance-confirmation"|"attendance-delete"|"attendance-correction",
//       id, at, date, session, scope, className, groupId, subject, reserve,
//       teacherCode, absent:[أرقام داخلية], late:[أرقام داخلية],
//       presentCount, total }
//     وحدث التصحيح يضيف { studentId, status:"present"|"absent"|"late" }
//     (العميل الحالي لا يرسل absent/late/presentCount/total في التصحيح،
//      ولا className/groupId/subject/reserve في الحذف — تُستكمل بقيم
//      افتراضية آمنة وتُعاد في GET بالشكل الموحّد أعلاه.)
//     الترويسة: Authorization: Bearer <رمز الجهاز>
//       - جهاز المعلم: رمزه السري الخاص (مقابل كوده T01..T35 في الإعداد)،
//         ولا يقبل الخادم إلا أحداث teacherCode الخاص به هو.
//       - جهاز المدير: سر المدير، ويقبل teacherCode:"MANAGER" أو أي T01..T35.
//   GET   للمدير فقط (Bearer سر المدير) ويرد { ok:true, events:[...] }
//         بالشكل نفسه، مرتبة بوقت الاستلام. معاملات اختيارية:
//         date أو from/to (حتى 31 يوماً)، since (مؤشر استلام ISO)،
//         limit (افتراضياً 1000)، audit=1 لإرفاق سجل التدقيق.
//   DELETE حذف صلب لحدث بمعرّفه { id } (المدير دائماً، أو المعلم صاحب
//         الحدث خلال 24 ساعة). ملاحظة: إلغاء تسجيل وصل للمدير يكون بحدث
//         attendance-delete عبر POST، لا بهذا الحذف الصلب.
//   ?ns=test يعزل بيانات الاختبار عن الإنتاج في الجداول نفسها.
//
// الخصوصية بالتصميم (قاعدة صارمة):
//   - لا أسماء طلاب أو معلمين إطلاقاً، ولا أرقام مدنية، ولا هواتف،
//     ولا نص حر (لا ملاحظات ولا سبب تصحيح — يبقى محلياً على الجهاز).
//   - الطالب برقم داخلي فقط، والمعلم بكود T01..T35 (أو MANAGER)،
//     وsubject اسم مادة فقط (كلمات قليلة بحروف فقط، بلا أرقام/جُمل)،
//     وsession من قائمة حصص معروفة فقط.
//   - أي حقل ممنوع أو مجهول يُرفض الطلب كاملاً (400) قبل أي كتابة.
//
// المصادقة بلا أسرار في البيئة وبلا قيم مخترعة:
//   مصطفى/المدير يضبط الأكواد داخل التطبيق نفسه. التطبيق يحسب بصمة
//   SHA-256 مملّحة لكل كود ويرسل البصمات فقط إلى POST /api/setup
//   (أول مرة فقط، ثم يُقفل) أو POST /api/codes (بكود المدير، للتحديث/
//   التدوير). D1 يحفظ salt+hash فقط — لا كود صريح في الخادم إطلاقاً.
//   المعلم يرسل كود دخوله الكامل (T07-4829) Bearer فيتحقق الخادم من
//   بصمته؛ والمدير يرسل كود المزامنة الذي اختاره داخل التطبيق.
//   إعادة الضبط من الصفر بيد مالك حساب Cloudflare وحده (حذف صفوف
//   auth_codes من D1) — لا باب خلفي ولا سر افتراضي.
// متغيرات عادية اختيارية فقط (ليست أسراراً):

export const LIMITS = Object.freeze({
  maxBodyBytes: 256_000,
  maxIdsPerList: 200, // غائبون/متأخرون في حدث واحد
  maxRangeDays: 31,
  maxEventsPerGet: 1000,
  teacherDeleteWindowMs: 24 * 60 * 60 * 1000,
  maxPastDays: 400, // أقدم تاريخ تأكيد يقبله POST
});

const EVENT_TYPES = new Set([
  "attendance-confirmation",
  "attendance-delete",
  "attendance-correction",
]);
const CORRECTION_STATUSES = new Set(["present", "absent", "late"]);

// حصص العميل الحالي حرفياً (+ التاسعة/العاشرة احتياطاً)
const BASE_SESSIONS = new Set([
  "قبل الطابور",
  "الطابور",
  "الحصة الأولى",
  "الحصة الثانية",
  "الحصة الثالثة",
  "الحصة الرابعة",
  "الحصة الخامسة",
  "الحصة السادسة",
  "الحصة السابعة",
  "الحصة الثامنة",
  "الحصة التاسعة",
  "الحصة العاشرة",
]);

const EVENT_ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{2,79}$/;
// رقم طالب داخلي: حروف لاتينية وأرقام وشرطات فقط — يستحيل أن يكون اسماً عربياً
const STUDENT_ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/;
// كود معلم T01..T35، مع لاحقة سرية اختيارية كما يولّدها العميل (T07-4829)
const TEACHER_CODE_RE = /^(T(?:0[1-9]|[12][0-9]|3[0-5]))(?:-[0-9]{4})?$/;
// صف/شعبة: 5/1 .. 12/30 (أو 7-2)، أو الصف وحده
const CLASS_NAME_RE = /^(?:[5-9]|1[0-2])(?:[/-](?:[1-9]|[12][0-9]|30))?$/;
const GROUP_ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// at من العميل: "YYYY-MM-DD HH:MM" أو ISO كامل
const AT_RE =
  /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:?\d{2})?$/;
// اسم مادة فقط: حروف (عربية/لاتينية) ومسافات وشرطة، 1-4 كلمات، بلا أرقام
const SUBJECT_RE = /^[\p{L}]+(?:[ -][\p{L}]+){0,3}$/u;

// حقول ممنوعة أينما ظهرت (تطبيع: حروف صغيرة بلا _ أو -).
// className مستثنى صراحةً: هو صف/شعبة بأرقام، وليس اسم شخص.
const FORBIDDEN_KEYS = new Set([
  "name",
  "studentname",
  "teachername",
  "fullname",
  "firstname",
  "lastname",
  "parentname",
  "guardianname",
  "civilid",
  "nationalid",
  "idnumber",
  "phone",
  "mobile",
  "parentphone",
  "guardian",
  "note",
  "notes",
  "comment",
  "description",
  "reason", // سبب التصحيح نص حر — يبقى في سجل تدقيق الجهاز محلياً فقط
]);

const EVENT_FIELDS = new Set([
  "type",
  "id",
  "at",
  "date",
  "session",
  "scope",
  "className",
  "groupId",
  "subject",
  "reserve",
  "teacherCode",
  "absent",
  "late",
  "presentCount",
  "total",
  "studentId", // حدث التصحيح فقط
  "status", // حدث التصحيح فقط
  "absenceReasons", // حدث التأكيد: {رقم داخلي: رمز سبب} — رموز مغلقة فقط، لا نص حر
  "absenceReason", // حدث التصحيح: رمز سبب الغياب أو فارغ
]);

// أسباب عدم وجود الطالب: رموز مغلقة فقط — النص الحر للسبب الآخر يبقى على جهاز المعلم محلياً
const ABSENCE_REASON_CODES = new Set(["excused", "competition", "other"]);
const DELETE_FIELDS = new Set(["id"]);

class ValidationError extends Error {
  constructor(status, message, field) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

// ---------- CORS / ردود JSON ----------
function corsHeaders(req, env) {
  const allowed = String(env.ATTENDANCE_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const origin = req.headers.get("origin") ?? "";
  let allowOrigin = "*";
  if (allowed.length > 0) {
    allowOrigin = allowed.includes(origin) ? origin : "null";
  }
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, X-Teacher-Id, X-Teacher-Code, X-Admin-Secret",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(req, env, status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(req, env),
      ...extraHeaders,
    },
  });
}

function errorResponse(req, env, status, message, field) {
  const payload = { ok: false, error: message };
  if (field) payload.field = field;
  return jsonResponse(req, env, status, payload);
}

// ---------- مقارنة سرية ثابتة الزمن (Web Crypto — بلا Node APIs) ----------
const encoder = new TextEncoder();

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(text));
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function secretEquals(given, expected) {
  if (typeof given !== "string" || typeof expected !== "string") return false;
  if (!given || !expected) return false;
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(given)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const av = new Uint8Array(a);
  const bv = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < av.length; i++) diff |= av[i] ^ bv[i];
  return diff === 0;
}

// ---------- المصادقة: بصمات الأكواد في D1 فقط ----------
// principal: "admin" أو كود أساس T01..T35. hash = SHA-256(salt + ":" + code)
const PRINCIPAL_RE = /^(?:admin|T(?:0[1-9]|[12][0-9]|3[0-5]))$/;
const SALT_RE = /^[a-f0-9]{32,64}$/;
const HASH_RE = /^[a-f0-9]{64}$/;
const MAX_AUTH_FAILURES = 8;
const AUTH_WINDOW_MS = 15 * 60 * 1000;

function bearerToken(req) {
  const m = /^Bearer\s+(.+)$/i.exec(req.headers.get("authorization") ?? "");
  return m ? m[1].trim() : "";
}

async function authRow(env, ns, principal) {
  return env.DB.prepare(
    "SELECT salt, hash FROM auth_codes WHERE ns = ? AND principal = ?",
  ).bind(ns, principal).first();
}

async function adminConfigured(env, ns) {
  return Boolean(await authRow(env, ns, "admin"));
}

// حدّ محاولات: قفل مؤقت بعد إخفاقات متكررة لنفس principal من نفس IP.
// يُحفظ hash للـIP فقط، لا العنوان نفسه.
async function authLocked(req, env, ns, principal) {
  const ipHash = await sha256Hex(req.headers.get("cf-connecting-ip") ?? "local");
  const row = await env.DB.prepare(
    "SELECT failures, window_start FROM auth_attempts WHERE ns = ? AND principal = ? AND ip_hash = ?",
  ).bind(ns, principal, ipHash).first();
  if (!row) return false;
  return row.failures >= MAX_AUTH_FAILURES &&
    Date.now() - Date.parse(row.window_start) < AUTH_WINDOW_MS;
}

async function recordAuthFailure(req, env, ns, principal) {
  const ipHash = await sha256Hex(req.headers.get("cf-connecting-ip") ?? "local");
  const now = new Date().toISOString();
  const row = await env.DB.prepare(
    "SELECT failures, window_start FROM auth_attempts WHERE ns = ? AND principal = ? AND ip_hash = ?",
  ).bind(ns, principal, ipHash).first();
  if (!row || Date.now() - Date.parse(row.window_start) >= AUTH_WINDOW_MS) {
    await env.DB.prepare(
      `INSERT INTO auth_attempts (ns, principal, ip_hash, failures, window_start)
       VALUES (?, ?, ?, 1, ?)
       ON CONFLICT(ns, principal, ip_hash)
       DO UPDATE SET failures = 1, window_start = excluded.window_start`,
    ).bind(ns, principal, ipHash, now).run();
  } else {
    await env.DB.prepare(
      "UPDATE auth_attempts SET failures = failures + 1 WHERE ns = ? AND principal = ? AND ip_hash = ?",
    ).bind(ns, principal, ipHash).run();
  }
}

async function verifyCode(req, env, ns, principal, code) {
  if (!code) return false;
  if (await authLocked(req, env, ns, principal)) return false;
  const row = await authRow(env, ns, principal);
  if (!row) return false;
  const given = await sha256Hex(row.salt + ":" + code);
  // مقارنة ثابتة الزمن بين بصمتين سداسيتين
  let diff = given.length ^ row.hash.length;
  for (let i = 0; i < Math.min(given.length, row.hash.length); i++) {
    diff |= given.charCodeAt(i) ^ row.hash.charCodeAt(i);
  }
  if (diff === 0) return true;
  await recordAuthFailure(req, env, ns, principal);
  return false;
}

async function isAdmin(req, env, ns) {
  const code = bearerToken(req) || (req.headers.get("x-admin-secret") ?? "");
  return verifyCode(req, env, ns, "admin", code);
}

// المعلم بكود دخوله الكامل T07-4829 (أو ترويستي X-Teacher-* توافقاً).
// يرجع كود الأساس T01..T35 أو null. كود بلا لاحقة سرية لا يُقبل للمزامنة.
async function identifyTeacher(req, env, ns) {
  const headerId = (req.headers.get("x-teacher-id") ?? "").trim().toUpperCase();
  const headerCode = (req.headers.get("x-teacher-code") ?? "").trim().toUpperCase();
  const code = (headerCode || bearerToken(req)).toUpperCase();
  const m = /^(T(?:0[1-9]|[12][0-9]|3[0-5]))-[0-9]{4,6}$/.exec(code);
  if (!m) return null;
  if (headerId && headerId !== m[1]) return null;
  return (await verifyCode(req, env, ns, m[1], code)) ? m[1] : null;
}

// جسم ضبط الأكواد: بصمات فقط، لا أكواد صريحة — أي حقل آخر يُرفض.
function validateCodeHashes(body) {
  rejectUnknownFields(body, new Set(["admin", "teachers"]), "ضبط الأكواد");
  const out = [];
  const check = (principal, v) => {
    if (!v || typeof v !== "object" || Array.isArray(v)) {
      throw new ValidationError(400, `بصمة ${principal} مفقودة.`, principal);
    }
    rejectUnknownFields(v, new Set(["salt", "hash"]), `بصمة ${principal}`);
    if (!SALT_RE.test(String(v.salt ?? "")) || !HASH_RE.test(String(v.hash ?? ""))) {
      throw new ValidationError(400, `بصمة ${principal} غير صالحة: salt وhash سداسيان فقط، لا كود صريح.`, principal);
    }
    out.push({ principal, salt: v.salt, hash: v.hash });
  };
  if (body.admin !== undefined) check("admin", body.admin);
  if (body.teachers !== undefined) {
    if (!Array.isArray(body.teachers) || body.teachers.length > 35) {
      throw new ValidationError(400, "teachers مصفوفة حتى 35 بصمة معلم.", "teachers");
    }
    const seen = new Set();
    for (const t of body.teachers) {
      if (!t || typeof t !== "object" || !PRINCIPAL_RE.test(String(t.base ?? "")) || t.base === "admin") {
        throw new ValidationError(400, "كل بصمة معلم تحتاج base بصيغة T01..T35.", "teachers");
      }
      if (seen.has(t.base)) throw new ValidationError(400, `بصمة ${t.base} مكررة.`, "teachers");
      seen.add(t.base);
      const { base, ...rest } = t;
      check(base, rest);
    }
  }
  if (!out.length) throw new ValidationError(400, "لا بصمات في الطلب.", "teachers");
  return out;
}

async function storeCodeHashes(env, ns, rows) {
  const now = new Date().toISOString();
  await env.DB.batch(rows.map((r) => env.DB.prepare(
    `INSERT INTO auth_codes (ns, principal, salt, hash, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(ns, principal)
     DO UPDATE SET salt = excluded.salt, hash = excluded.hash, updated_at = excluded.updated_at`,
  ).bind(ns, r.principal, r.salt, r.hash, now)));
  // تدوير كود يرفع أي قفل محاولات سابق عنه
  await env.DB.batch(rows.map((r) => env.DB.prepare(
    "DELETE FROM auth_attempts WHERE ns = ? AND principal = ?",
  ).bind(ns, r.principal)));
  return now;
}

// ---------- التواريخ (بتوقيت مسقط) ----------
function todayMuscat(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Muscat",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now); // YYYY-MM-DD
}

function parseDate(value, field) {
  if (typeof value !== "string" || !DATE_RE.test(value)) {
    throw new ValidationError(400, "التاريخ يجب أن يكون بصيغة YYYY-MM-DD.", field);
  }
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    throw new ValidationError(400, `التاريخ «${value}» غير موجود في التقويم.`, field);
  }
  return value;
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function daysBetween(from, to) {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000,
  );
}

// ---------- فحص الخصوصية والحقول ----------
function scanForbidden(value) {
  if (Array.isArray(value)) {
    value.forEach(scanForbidden);
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) {
      if (key === "className") continue; // صف/شعبة رقمي، ليس اسم شخص
      const norm = key.toLowerCase().replace(/[_-]/g, "");
      if (FORBIDDEN_KEYS.has(norm)) {
        throw new ValidationError(
          400,
          `الحقل «${key}» ممنوع: هذا الخادم لا يستقبل أسماء ولا أرقاماً مدنية ولا نصاً حراً — أرقام طلاب داخلية وأكواد معلمين فقط.`,
          key,
        );
      }
      scanForbidden(v);
    }
  }
}

function rejectUnknownFields(obj, allowed, where) {
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      throw new ValidationError(
        400,
        `حقل غير معروف «${key}» في ${where}. الحقول المسموحة فقط: ${[...allowed].join("، ")}.`,
        key,
      );
    }
  }
}

function validateStudentId(value, field) {
  if (typeof value !== "string" || !STUDENT_ID_RE.test(value.trim())) {
    throw new ValidationError(
      400,
      `${field} يجب أن يكون رقماً داخلياً قصيراً بحروف لاتينية وأرقام وشرطات فقط — لا أسماء.`,
      field,
    );
  }
  const id = value.trim();
  // رقم طويل كله أرقام قد يكون رقماً مدنياً — يُرفض احترازاً.
  if (/^\d{8,}$/.test(id)) {
    throw new ValidationError(
      400,
      `${field} يبدو رقماً مدنياً. استخدم الرقم الداخلي القصير للمدرسة فقط.`,
      field,
    );
  }
  return id;
}

function validateIdList(value, field) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    throw new ValidationError(400, `${field} يجب أن تكون مصفوفة أرقام داخلية.`, field);
  }
  if (value.length > LIMITS.maxIdsPerList) {
    throw new ValidationError(
      413,
      `${field} فيها أكثر من ${LIMITS.maxIdsPerList} رقماً.`,
      field,
    );
  }
  const seen = new Set();
  const out = [];
  for (const item of value) {
    const id = validateStudentId(item, field);
    if (!seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

// subject: اسم مادة فقط. إن ضُبطت ATTENDANCE_SUBJECTS فالقائمة مغلقة.
function validateSubject(value, env) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string") {
    throw new ValidationError(400, "subject يجب أن يكون اسم مادة فقط.", "subject");
  }
  const subject = value.trim().replace(/\s+/g, " ");
  const allowed = String(env.ATTENDANCE_SUBJECTS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (allowed.length > 0) {
    if (!allowed.includes(subject)) {
      throw new ValidationError(
        400,
        "subject خارج قائمة المواد المسموحة المضبوطة في الخادم.",
        "subject",
      );
    }
    return subject;
  }
  if (subject.length > 40 || !SUBJECT_RE.test(subject)) {
    throw new ValidationError(
      400,
      "subject يجب أن يكون اسم مادة فقط: كلمة إلى أربع كلمات بحروف فقط، بلا أرقام ولا جُمل ولا أسماء أشخاص.",
      "subject",
    );
  }
  return subject;
}

// session: حصة معروفة، أو حصة + « — اختياري: <مادة>[ — مجموعة N][ (صف 11/12)]»
// كما يبنيها العميل للمجموعات الاختيارية. لا نص حر آخر.
function validateSession(value, env) {
  if (typeof value !== "string" || !value.trim()) {
    throw new ValidationError(400, "session مطلوبة (اسم الحصة).", "session");
  }
  const session = value.trim().replace(/\s+/g, " ");
  if (BASE_SESSIONS.has(session)) return session;
  const m =
    /^(.+?) — اختياري: ([\p{L}]+(?: [\p{L}]+){0,3})(?: — مجموعة [0-9]{1,2})?(?: \(صف (?:11|12)\))?$/u.exec(
      session,
    );
  if (m && BASE_SESSIONS.has(m[1])) {
    validateSubject(m[2], env); // مادة المجموعة تخضع لقاعدة اسم المادة نفسها
    return session;
  }
  throw new ValidationError(
    400,
    "session غير معروفة. المسموح: قبل الطابور، الطابور، الحصة الأولى…الثامنة، أو حصة اختيارية بصيغة العميل.",
    "session",
  );
}

function validateCount(value, field, { required = false } = {}) {
  if (value === undefined) {
    if (required) {
      throw new ValidationError(400, `${field} مطلوب في حدث التأكيد.`, field);
    }
    return 0;
  }
  if (!Number.isInteger(value) || value < 0 || value > 5000) {
    throw new ValidationError(
      400,
      `${field} يجب أن يكون عدداً صحيحاً من 0 إلى 5000.`,
      field,
    );
  }
  return value;
}

// يتحقق من حدث كامل ويرجع نسخة موحّدة بالشكل الأساسي (بلا أي حقل زائد).
function validateEvent(raw, env) {
  rejectUnknownFields(raw, EVENT_FIELDS, "الحدث");

  if (!EVENT_TYPES.has(raw.type)) {
    throw new ValidationError(
      400,
      "type يجب أن يكون attendance-confirmation أو attendance-delete أو attendance-correction.",
      "type",
    );
  }
  const type = raw.type;

  if (typeof raw.id !== "string" || !EVENT_ID_RE.test(raw.id.trim())) {
    throw new ValidationError(
      400,
      "id يجب أن يكون معرّف حدث بحروف لاتينية وأرقام وشرطات (مثل ev-…).",
      "id",
    );
  }
  const id = raw.id.trim();

  if (typeof raw.at !== "string" || !AT_RE.test(raw.at.trim())) {
    throw new ValidationError(
      400,
      "at يجب أن يكون وقتاً بصيغة YYYY-MM-DD HH:MM أو ISO.",
      "at",
    );
  }
  const at = raw.at.trim();
  parseDate(at.slice(0, 10), "at");

  const date = parseDate(raw.date, "date");
  const today = todayMuscat();
  if (daysBetween(today, date) > 1) {
    throw new ValidationError(400, "تاريخ الحدث في المستقبل.", "date");
  }
  // التأكيد حديث عادةً؛ الحذف/التصحيح قد يخصّان تسجيلاً قديماً فلا حدّ ماضياً لهما
  // (إلا سنة معقولة) حتى لا يتعطّل تراجع المدير عن تسجيل قديم.
  if (type === "attendance-confirmation" && daysBetween(date, today) > LIMITS.maxPastDays) {
    throw new ValidationError(
      400,
      `تاريخ التأكيد أقدم من ${LIMITS.maxPastDays} يوماً.`,
      "date",
    );
  }
  if (date < "2020-01-01") {
    throw new ValidationError(400, "تاريخ الحدث قديم جداً.", "date");
  }

  const session = validateSession(raw.session, env);

  // scope: all | cls:<صف/شعبة> | grp:<معرّف مجموعة>
  if (typeof raw.scope !== "string" || !raw.scope.trim()) {
    throw new ValidationError(400, "scope مطلوبة: all أو cls:… أو grp:….", "scope");
  }
  const scope = raw.scope.trim();
  let scopeClass = "";
  let scopeGroup = "";
  if (scope === "all") {
    // نطاق المدرسة كلها (حذف/تراجع المدير)
  } else if (scope.startsWith("cls:")) {
    scopeClass = scope.slice(4);
    if (!CLASS_NAME_RE.test(scopeClass)) {
      throw new ValidationError(400, "scope بصيغة cls: يجب أن تحمل صفاً/شعبة مثل cls:7/2.", "scope");
    }
  } else if (scope.startsWith("grp:")) {
    scopeGroup = scope.slice(4);
    if (!GROUP_ID_RE.test(scopeGroup) || /^\d{8,}$/.test(scopeGroup)) {
      throw new ValidationError(400, "scope بصيغة grp: يجب أن تحمل معرّف مجموعة داخلياً.", "scope");
    }
  } else {
    throw new ValidationError(400, "scope يجب أن تكون all أو cls:… أو grp:….", "scope");
  }

  let className = "";
  if (raw.className !== undefined && raw.className !== null && raw.className !== "") {
    if (typeof raw.className !== "string" || !CLASS_NAME_RE.test(raw.className.trim())) {
      throw new ValidationError(
        400,
        "className يجب أن تكون صفاً/شعبة بأرقام فقط مثل 7/2 (الصفوف 5–12) أو فارغة.",
        "className",
      );
    }
    className = raw.className.trim();
  }
  let groupId = "";
  if (raw.groupId !== undefined && raw.groupId !== null && raw.groupId !== "") {
    if (
      typeof raw.groupId !== "string" ||
      !GROUP_ID_RE.test(raw.groupId.trim()) ||
      /^\d{8,}$/.test(raw.groupId.trim())
    ) {
      throw new ValidationError(400, "groupId يجب أن يكون معرّفاً داخلياً أو فارغاً.", "groupId");
    }
    groupId = raw.groupId.trim();
  }
  // اتساق النطاق مع الصف/المجموعة كما يبنيه العميل
  if (scopeClass && className && className !== scopeClass) {
    throw new ValidationError(400, "className لا تطابق صف scope.", "className");
  }
  if (scopeGroup && groupId && groupId !== scopeGroup) {
    throw new ValidationError(400, "groupId لا يطابق مجموعة scope.", "groupId");
  }
  if (className && groupId) {
    throw new ValidationError(
      400,
      "إما className لصف كامل أو groupId لمجموعة اختيارية، لا الاثنان معاً.",
      "groupId",
    );
  }
  if (!className && scopeClass) className = scopeClass;
  if (!groupId && scopeGroup) groupId = scopeGroup;

  const subject = validateSubject(raw.subject, env);

  let reserve = false;
  if (raw.reserve !== undefined) {
    if (typeof raw.reserve !== "boolean") {
      throw new ValidationError(400, "reserve يجب أن تكون true أو false.", "reserve");
    }
    reserve = raw.reserve;
  }

  // teacherCode: T01..T35 (بلاحقة سرية اختيارية) أو MANAGER
  if (typeof raw.teacherCode !== "string" || !raw.teacherCode.trim()) {
    throw new ValidationError(400, "teacherCode مطلوبة (T01..T35 أو MANAGER).", "teacherCode");
  }
  const teacherCode = raw.teacherCode.trim().toUpperCase();
  let teacherBase = null;
  if (teacherCode === "MANAGER") {
    teacherBase = "MANAGER";
  } else {
    const m = TEACHER_CODE_RE.exec(teacherCode);
    if (!m) {
      throw new ValidationError(
        400,
        "teacherCode يجب أن تكون كود معلم T01..T35 (بلاحقة سرية اختيارية مثل T07-4829) أو MANAGER.",
        "teacherCode",
      );
    }
    teacherBase = m[1];
  }

  const absent = validateIdList(raw.absent, "absent");
  const late = validateIdList(raw.late, "late");
  const absentSet = new Set(absent);
  if (late.some((x) => absentSet.has(x))) {
    throw new ValidationError(
      400,
      "رقم طالب لا يكون غائباً ومتأخراً في الحدث نفسه.",
      "late",
    );
  }

  const isConfirmation = type === "attendance-confirmation";
  if (!isConfirmation && (absent.length > 0 || late.length > 0)) {
    throw new ValidationError(
      400,
      "absent/late تُرسل في حدث التأكيد فقط؛ الحذف والتصحيح بقائمتين فارغتين.",
      "absent",
    );
  }
  const presentCount = validateCount(raw.presentCount, "presentCount", {
    required: isConfirmation,
  });
  const total = validateCount(raw.total, "total", { required: isConfirmation });
  if (isConfirmation && total > 0) {
    // كما يحسب العميل: presentCount = total - absent (المتأخر حاضر متأخراً)
    if (presentCount + absent.length !== total || late.length > presentCount) {
      throw new ValidationError(
        400,
        "الأعداد غير متسقة: presentCount + عدد الغائبين يجب أن يساوي total.",
        "presentCount",
      );
    }
  }
  // total=0 في التأكيد = تراجع مدير بلا أعداد (كما يرسله العميل) — مقبول.

  // absenceReasons: خريطة رقم داخلي -> رمز سبب مغلق، ومفاتيحها من الغائبين فقط
  let absenceReasons = {};
  if (raw.absenceReasons !== undefined) {
    if (!isConfirmation) {
      throw new ValidationError(400, "absenceReasons تُرسل في حدث التأكيد فقط.", "absenceReasons");
    }
    if (!raw.absenceReasons || typeof raw.absenceReasons !== "object" || Array.isArray(raw.absenceReasons)) {
      throw new ValidationError(400, "absenceReasons يجب أن تكون خريطة رقم داخلي إلى رمز سبب.", "absenceReasons");
    }
    for (const [k, v] of Object.entries(raw.absenceReasons)) {
      const sid = validateStudentId(k, "absenceReasons");
      if (!absentSet.has(sid)) {
        throw new ValidationError(400, "absenceReasons تحمل رقماً ليس في قائمة الغائبين.", "absenceReasons");
      }
      if (!ABSENCE_REASON_CODES.has(v)) {
        throw new ValidationError(
          400,
          "رمز سبب الغياب يجب أن يكون excused أو competition أو other — لا نص حر على الخادم.",
          "absenceReasons",
        );
      }
      absenceReasons[sid] = v;
    }
  }

  const event = {
    type,
    id,
    at,
    date,
    session,
    scope,
    className,
    groupId,
    subject,
    reserve,
    teacherCode: teacherBase, // الأساس فقط T07 — الكود الكامل لا يُخزَّن صريحاً في D1
    absent,
    late,
    absenceReasons,
    presentCount,
    total,
  };

  if (type === "attendance-correction") {
    event.studentId = validateStudentId(raw.studentId, "studentId");
    if (!CORRECTION_STATUSES.has(raw.status)) {
      throw new ValidationError(
        400,
        "status في التصحيح يجب أن تكون present أو absent أو late.",
        "status",
      );
    }
    event.status = raw.status;
    const ar = raw.absenceReason === undefined ? "" : raw.absenceReason;
    if (ar !== "" && !ABSENCE_REASON_CODES.has(ar)) {
      throw new ValidationError(
        400,
        "absenceReason يجب أن تكون excused أو competition أو other أو فارغة — لا نص حر على الخادم.",
        "absenceReason",
      );
    }
    if (ar !== "" && raw.status !== "absent") {
      throw new ValidationError(400, "absenceReason للغائب فقط.", "absenceReason");
    }
    event.absenceReason = ar;
  } else if (raw.studentId !== undefined || raw.status !== undefined || raw.absenceReason !== undefined) {
    throw new ValidationError(
      400,
      "studentId/status لحدث التصحيح فقط.",
      raw.studentId !== undefined ? "studentId" : "status",
    );
  }

  return { event, teacherBase };
}

function parseNamespace(url) {
  const ns = url.searchParams.get("ns");
  if (ns === null || ns === "") return "prod";
  if (ns === "test") return "test";
  throw new ValidationError(
    400,
    "قيمة ns غير صالحة. المسموح: بدون ns للإنتاج، أو ns=test للاختبار.",
  );
}

async function readJsonBody(req) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    throw new ValidationError(
      415,
      "يجب إرسال الطلب بصيغة JSON (Content-Type: application/json).",
    );
  }
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > LIMITS.maxBodyBytes) {
    throw new ValidationError(413, `حجم الطلب كبير جداً (الحد ${LIMITS.maxBodyBytes} بايت).`);
  }
  const raw = await req.text();
  if (encoder.encode(raw).length > LIMITS.maxBodyBytes) {
    throw new ValidationError(413, `حجم الطلب كبير جداً (الحد ${LIMITS.maxBodyBytes} بايت).`);
  }
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    throw new ValidationError(400, "جسم الطلب ليس JSON صالحاً.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ValidationError(400, "جسم الطلب يجب أن يكون كائن JSON (حدثاً واحداً).");
  }
  scanForbidden(body);
  return body;
}

// ---------- المعالج الرئيس ----------
const ALLOWED_PATHS = new Set(["/", "/api/attendance", "/attendance", "/api/setup", "/api/codes"]);

export async function handleRequest(req, env) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(req, env) });
  }
  if (path === "/health" && req.method === "GET") {
    let configured = false, teachersConfigured = 0;
    if (env.DB) {
      try {
        const ns = parseNamespace(url);
        configured = await adminConfigured(env, ns);
        const c = await env.DB.prepare(
          "SELECT COUNT(*) AS n FROM auth_codes WHERE ns = ? AND principal != 'admin'",
        ).bind(ns).first();
        teachersConfigured = c?.n ?? 0;
      } catch { /* صحة الخادم لا تسقط بخطأ ns */ }
    }
    return jsonResponse(req, env, 200, {
      ok: true,
      service: "hamza-attendance-sync",
      configured,
      teachersConfigured,
      auth: "code-hashes-in-d1",
    });
  }
  if (!ALLOWED_PATHS.has(path)) {
    return errorResponse(req, env, 404, "المسار غير موجود. نقطة المزامنة هي جذر الـWorker أو /api/attendance.");
  }
  if (!["GET", "POST", "DELETE"].includes(req.method)) {
    return jsonResponse(
      req,
      env,
      405,
      { ok: false, error: "الطريقة غير مسموحة. المسموح: POST حدث، GET للمدير، DELETE حذف حدث." },
      { Allow: "GET, POST, DELETE, OPTIONS" },
    );
  }

  if (!env.DB) {
    return errorResponse(req, env, 503, "قاعدة D1 غير مربوطة بالخادم بعد.");
  }

  try {
    const ns = parseNamespace(url);

    // ===== ضبط الأكواد من داخل التطبيق: بصمات فقط =====
    if (path === "/api/setup" || path === "/api/codes") {
      if (req.method !== "POST") {
        return jsonResponse(req, env, 405,
          { ok: false, error: "ضبط الأكواد بـPOST فقط." },
          { Allow: "POST, OPTIONS" });
      }
      const body = await readJsonBody(req);
      const rows = validateCodeHashes(body);
      const already = await adminConfigured(env, ns);
      if (path === "/api/setup") {
        if (already) {
          return errorResponse(req, env, 409,
            "الأكواد مضبوطة أصلاً ومقفل الإعداد الأول. حدّثها من داخل التطبيق بكود المدير، أو أعد الضبط من حساب Cloudflare بيد المالك.");
        }
        if (!rows.some((r) => r.principal === "admin")) {
          return errorResponse(req, env, 400, "الإعداد الأول يحتاج بصمة كود المدير.", "admin");
        }
      } else {
        if (!already) {
          return errorResponse(req, env, 409, "لم تُضبط الأكواد بعد — ابدأ بالإعداد الأول من داخل التطبيق.");
        }
        if (!(await isAdmin(req, env, ns))) {
          return errorResponse(req, env, 401, "تحديث الأكواد يحتاج كود مزامنة المدير الصحيح.");
        }
      }
      await storeCodeHashes(env, ns, rows);
      return jsonResponse(req, env, path === "/api/setup" ? 201 : 200, {
        ok: true,
        configured: true,
        stored: rows.map((r) => r.principal),
        note: "حُفظت البصمات فقط في D1 — لا أكواد صريحة على الخادم.",
      });
    }
    if (!(await adminConfigured(env, ns))) {
      return errorResponse(req, env, 503,
        "الأكواد لم تُضبط بعد: يفتح مصطفى/المدير التطبيق ويضبط أكواد المزامنة من داخله مرة واحدة.");
    }

    // ===== POST: حدث تأكيد/حذف/تصحيح =====
    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const { event, teacherBase } = validateEvent(body, env);

      // المصادقة: مدير بسرّه، أو معلم برمزه ولا يقبل إلا أحداث كوده هو.
      let actor = null;
      if (await isAdmin(req, env, ns)) {
        actor = "admin";
      } else {
        const teacherId = await identifyTeacher(req, env, ns);
        if (!teacherId) {
          return errorResponse(
            req,
            env,
            401,
            "الكود غير صحيح: المعلم يرسل كود دخوله الكامل، والمدير كود المزامنة الذي ضبطه داخل التطبيق.",
          );
        }
        if (teacherBase === "MANAGER" || teacherId !== teacherBase) {
          return errorResponse(
            req,
            env,
            403,
            "رمز هذا الجهاز لا يطابق teacherCode في الحدث؛ كل معلم يرسل أحداث كوده هو فقط.",
            "teacherCode",
          );
        }
        actor = `teacher:${teacherId}`;
      }

      const payloadJson = JSON.stringify(event);
      const payloadHash = await sha256Hex(payloadJson);
      const receivedAt = new Date().toISOString();

      // منع التكرار بمعرّف الحدث: إعادة الإرسال بعد انقطاع الشبكة آمنة.
      // نفس المعرّف بمحتوى مختلف = تعارض 409 ولا يُكتب فوق الأصلي أبداً.
      const existing = await env.DB.prepare(
        "SELECT payload_hash FROM events WHERE ns = ? AND id = ?",
      )
        .bind(ns, event.id)
        .first();
      if (existing) {
        if (existing.payload_hash === payloadHash) {
          return jsonResponse(req, env, 200, {
            ok: true,
            ns,
            id: event.id,
            duplicate: true,
          });
        }
        return errorResponse(
          req,
          env,
          409,
          "معرّف الحدث موجود أصلاً بمحتوى مختلف؛ لم يُكتب شيء فوقه.",
          "id",
        );
      }

      // كتابة الحدث + سجل التدقيق ذرّياً في batch واحد (معاملة D1).
      const results = await env.DB.batch([
        env.DB.prepare(
          `INSERT OR IGNORE INTO events
             (ns, id, type, at, date, session, scope, class_name, group_id,
              subject, reserve, teacher_code, teacher_base, absent_json,
              late_json, present_count, total, student_id, status,
              payload_json, payload_hash, received_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        ).bind(
          ns,
          event.id,
          event.type,
          event.at,
          event.date,
          event.session,
          event.scope,
          event.className,
          event.groupId,
          event.subject,
          event.reserve ? 1 : 0,
          event.teacherCode,
          teacherBase,
          JSON.stringify(event.absent),
          JSON.stringify(event.late),
          event.presentCount,
          event.total,
          event.studentId ?? null,
          event.status ?? null,
          payloadJson,
          payloadHash,
          receivedAt,
        ),
        env.DB.prepare(
          `INSERT INTO audit
             (ns, event_id, action, actor, teacher_code, date, session, scope,
              payload_hash, at)
           SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
           WHERE EXISTS (SELECT 1 FROM events WHERE ns = ? AND id = ? AND payload_hash = ?)
             AND NOT EXISTS (SELECT 1 FROM audit WHERE ns = ? AND event_id = ? AND action = ? AND payload_hash = ?)`,
        ).bind(
          ns,
          event.id,
          event.type,
          actor,
          event.teacherCode,
          event.date,
          event.session,
          event.scope,
          payloadHash,
          receivedAt,
          ns,
          event.id,
          payloadHash,
          ns,
          event.id,
          event.type,
          payloadHash,
        ),
      ]);
      const inserted = (results[0]?.meta?.changes ?? 0) > 0;
      if (!inserted) {
        // سباق متزامن بنفس المعرّف: عامله كتكرار آمن.
        return jsonResponse(req, env, 200, {
          ok: true,
          ns,
          id: event.id,
          duplicate: true,
        });
      }
      return jsonResponse(req, env, 201, {
        ok: true,
        ns,
        id: event.id,
        duplicate: false,
        receivedAt,
      });
    }

    // ===== GET: المدير فقط، ويرد { events:[...] } =====
    if (req.method === "GET") {
      if (!(await isAdmin(req, env, ns))) {
        return errorResponse(
          req,
          env,
          401,
          "القراءة للمدير فقط: أرسل كود مزامنة المدير في Authorization: Bearer.",
        );
      }
      const dateParam = url.searchParams.get("date");
      const fromParam = url.searchParams.get("from") ?? dateParam;
      const toParam = url.searchParams.get("to") ?? dateParam;
      let from = null;
      let to = null;
      if (fromParam) from = parseDate(fromParam, "from");
      if (toParam) to = parseDate(toParam, "to");
      if (from && !to) to = from;
      if (to && !from) from = to;
      if (from && to) {
        if (daysBetween(from, to) < 0) {
          return errorResponse(req, env, 400, "تاريخ البداية بعد تاريخ النهاية.", "from");
        }
        if (daysBetween(from, to) + 1 > LIMITS.maxRangeDays) {
          return errorResponse(
            req,
            env,
            400,
            `المدى الأقصى ${LIMITS.maxRangeDays} يوماً في الطلب الواحد.`,
            "to",
          );
        }
      }
      const since = url.searchParams.get("since");
      if (since && !AT_RE.test(since) && !DATE_RE.test(since)) {
        return errorResponse(req, env, 400, "since يجب أن يكون وقت استلام ISO.", "since");
      }
      let limit = Number(url.searchParams.get("limit") ?? LIMITS.maxEventsPerGet);
      if (!Number.isInteger(limit) || limit < 1) {
        return errorResponse(req, env, 400, "limit يجب أن يكون عدداً صحيحاً موجباً.", "limit");
      }
      limit = Math.min(limit, LIMITS.maxEventsPerGet);

      const where = ["ns = ?"];
      const binds = [ns];
      if (from) {
        where.push("date >= ? AND date <= ?");
        binds.push(from, to);
      }
      if (since) {
        where.push("received_at > ?");
        binds.push(since.length === 10 ? `${since}T00:00:00.000Z` : since);
      }
      const { results: rows } = await env.DB.prepare(
        `SELECT payload_json, received_at FROM events
          WHERE ${where.join(" AND ")}
          ORDER BY received_at ASC, id ASC LIMIT ?`,
      )
        .bind(...binds, limit)
        .all();
      const events = rows.map((r) => JSON.parse(r.payload_json));
      const payload = {
        ok: true,
        ns,
        count: events.length,
        events,
        nextSince: rows.length ? rows[rows.length - 1].received_at : since ?? null,
      };

      if (url.searchParams.get("audit") === "1") {
        const aWhere = ["ns = ?"];
        const aBinds = [ns];
        if (from) {
          aWhere.push("date >= ? AND date <= ?");
          aBinds.push(from, to);
        }
        const { results: auditRows } = await env.DB.prepare(
          `SELECT event_id, action, actor, teacher_code, date, session, scope, at
             FROM audit WHERE ${aWhere.join(" AND ")}
             ORDER BY id ASC LIMIT ?`,
        )
          .bind(...aBinds, limit)
          .all();
        payload.audit = auditRows.map((r) => ({
          eventId: r.event_id,
          action: r.action,
          actor: r.actor,
          teacherCode: r.teacher_code,
          date: r.date,
          session: r.session,
          scope: r.scope,
          at: r.at,
        }));
      }
      return jsonResponse(req, env, 200, payload);
    }

    // ===== DELETE: حذف صلب لحدث بمعرّفه =====
    const body = await readJsonBody(req);
    rejectUnknownFields(body, DELETE_FIELDS, "طلب الحذف");
    if (typeof body.id !== "string" || !EVENT_ID_RE.test(body.id.trim())) {
      throw new ValidationError(400, "id يجب أن يكون معرّف حدث صالحاً.", "id");
    }
    const id = body.id.trim();
    const admin = await isAdmin(req, env, ns);
    const teacherId = admin ? null : await identifyTeacher(req, env, ns);
    if (!admin && !teacherId) {
      return errorResponse(
        req,
        env,
        401,
        "الحذف يحتاج كود المدير أو كود المعلم صاحب الحدث في Authorization: Bearer.",
      );
    }
    const existing = await env.DB.prepare(
      "SELECT teacher_base, teacher_code, date, session, scope, payload_hash, received_at FROM events WHERE ns = ? AND id = ?",
    )
      .bind(ns, id)
      .first();
    if (!existing) {
      // حذف مكرر (إعادة محاولة) ليس خطأً.
      return jsonResponse(req, env, 200, {
        ok: true,
        ns,
        id,
        deleted: false,
        alreadyAbsent: true,
      });
    }
    if (!admin) {
      const owns = existing.teacher_base === teacherId;
      const withinWindow =
        Date.now() - Date.parse(existing.received_at) <= LIMITS.teacherDeleteWindowMs;
      if (!owns || !withinWindow) {
        return errorResponse(
          req,
          env,
          403,
          "المعلم يحذف أحداثه هو فقط وخلال 24 ساعة من استلامها؛ بعدها الحذف بيد المدير.",
        );
      }
    }
    const actor = admin ? "admin" : `teacher:${teacherId}`;
    const now = new Date().toISOString();
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO audit
           (ns, event_id, action, actor, teacher_code, date, session, scope,
            payload_hash, at)
         VALUES (?, ?, 'http-delete', ?, ?, ?, ?, ?, ?, ?)`,
      ).bind(
        ns,
        id,
        actor,
        existing.teacher_code,
        existing.date,
        existing.session,
        existing.scope,
        existing.payload_hash,
        now,
      ),
      env.DB.prepare("DELETE FROM events WHERE ns = ? AND id = ?").bind(ns, id),
    ]);
    return jsonResponse(req, env, 200, { ok: true, ns, id, deleted: true });
  } catch (err) {
    if (err instanceof ValidationError) {
      return errorResponse(req, env, err.status, err.message, err.field);
    }
    console.error("attendance worker error:", err);
    return errorResponse(
      req,
      env,
      500,
      "حدث خطأ في الخادم أثناء معالجة الطلب. حاول مرة أخرى بعد قليل.",
    );
  }
}

export default {
  fetch(req, env) {
    return handleRequest(req, env);
  },
};

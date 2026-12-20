// parents-council-committees — Cloudflare Worker
// حفظ مركزي للجان مجلس أولياء الأمور في Cloudflare KV (binding: DB).
// ملف واحد قابل للصق مباشرة في لوحة Cloudflare (Workers > Edit code).
//
// الخصوصية: لا عرض عام إطلاقاً. القائمة والجلب والإنشاء والحذف كلها تتطلب
// رمزاً صحيحاً يخص لجنة العنصر أو الرمز الرئيسي، والصور المرفوعة
// لا تظهر إلا برمز لجنتها أو الرئيسي. لا توجد أكواد دخول صريحة في هذا
// الملف، فقط بصمات SHA-256 لها.

const COMMITTEES = ["edu", "social", "activities", "finance"];

// بصمات SHA-256 (hex) لأكواد الدخول بعد التطبيع: trim + uppercase.
const CODE_HASHES = {
  edu: "c368bfa7c14c6c83ec19ab5c0d26009dcea7a31be99fc6ed6eec45f42edffc4f",
  social: "68aab2db148866dee1e94bf28ce5b9b3dc11cb24c40cd1a7175f036a845cb8b9",
  activities: "34c044f5f46c46cdd7e20d226a3880dbef1681d28078fb765706a3b10b97316d",
  finance: "ac1a38c2780aad4c80daaa20b68ef561231d819b50ffdfc0324f2091e78aa06d",
  // الكود الرئيسي: يعمل لكل اللجان.
  master: "5fbed164e5279c2d848efb5b6cbd3ac028111f6c8cb2d21646b42e5b1cd23abf",
};

// بصمة SHA-256 لكلمة سر مدير المدرسة — تحكم كامل: لوحة وتقرير وإدارة
// فعاليات وأعضاء وأفكار كل اللجان (إضافة/تعديل/حذف/ترتيب/تصنيف).
const PRINCIPAL_CODE_HASH = "6c80cf1e44d265f12435bf5b72b846543dcc8e524319a16037fb37190fa17b65";
// عدد الاختصاصات الرسمية لكل لجنة (للتحقق من فهرس التصنيف)
const COMPETENCY_COUNTS = { edu: 6, social: 7, activities: 6, finance: 4 };

const MAX_BODY_BYTES = 24 * 1024 * 1024; // 24MB — تحت حد قيمة KV البالغ 25MiB
const MAX_TITLE_LENGTH = 200;
const MAX_SLIDES = 200;

// CORS مقيد: نطاق المنصة الرسمي والتطوير المحلي فقط.
const ALLOWED_ORIGIN_EXACT = "https://mostafa75sh.github.io";
const ALLOWED_ORIGIN_PATTERNS = [
  /^http:\/\/localhost:\d+$/,
  /^http:\/\/127\.0\.0\.1:\d+$/,
];

function allowedOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return null;
  if (origin === ALLOWED_ORIGIN_EXACT) return origin;
  if (ALLOWED_ORIGIN_PATTERNS.some((pattern) => pattern.test(origin))) return origin;
  return null;
}

// ترويسات كل رد: منع التخزين المؤقت ومنع تخمين نوع المحتوى،
// وترويسات CORS فقط إن كان Origin مسموحاً (يُعكس كما هو).
function responseHeaders(request, extra = {}) {
  const headers = {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extra,
  };
  const origin = allowedOrigin(request);
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "GET, POST, PATCH, DELETE, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type, X-PC-Code";
    headers["Access-Control-Max-Age"] = "86400";
    headers["Vary"] = "Origin";
  }
  return headers;
}

function json(request, data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: responseHeaders(request, {
      "Content-Type": "application/json; charset=utf-8",
    }),
  });
}

function error(request, message, status) {
  return json(request, { ok: false, error: message }, status);
}

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// يعرّف صاحب الرمز: اسم لجنته، أو "master"، أو null إن كان الرمز غير صحيح.
async function identifyCode(code) {
  if (typeof code !== "string" || code.trim() === "") return null;
  const hash = await sha256Hex(code.trim().toUpperCase());
  for (const [owner, knownHash] of Object.entries(CODE_HASHES)) {
    if (hash === knownHash) return owner;
  }
  if (hash === PRINCIPAL_CODE_HASH) return "principal";
  return null;
}
function editorLabel(owner) {
  return owner === "principal" ? "مدير المدرسة" :
    owner === "master" ? "المشرف العام" : `لجنة ${owner}`;
}
function canManageCommittee(owner, committee) {
  return owner === committee || owner === "master" || owner === "principal";
}

// يتحقق أن الكود يخص اللجنة المطلوبة أو أنه الكود الرئيسي.
async function verifyCode(committee, code) {
  if (!COMMITTEES.includes(committee)) return false;
  const owner = await identifyCode(code);
  return canManageCommittee(owner, committee);
}

// صاحب رمز اللوحة المجمعة: لجنة أو "master" أو "principal" (مدير المدرسة)، أو null.
async function identifyDashboardCode(code) {
  const owner = await identifyCode(code);
  if (owner) return owner;
  if (typeof code !== "string" || code.trim() === "") return null;
  const hash = await sha256Hex(code.trim().toUpperCase());
  return hash === PRINCIPAL_CODE_HASH ? "principal" : null;
}

// مصادقة القراءة من ترويسة x-pc-code.
// ترجع { owner } عند رمز صحيح، أو { response }:
// بلا رمز أو رمز غير صحيح => 401. (فحص انتماء الرمز للجنة يتم عند المستدعي => 403.)
async function authenticateReader(request) {
  const code = request.headers.get("x-pc-code");
  if (!code || code.trim() === "") {
    return { response: error(request, "رمز الدخول مطلوب لعرض هذا المحتوى", 401) };
  }
  const owner = await identifyCode(code);
  if (!owner) {
    return { response: error(request, "رمز الدخول غير صحيح", 401) };
  }
  return { owner };
}

function summarize(item) {
  return {
    id: item.id,
    committee: item.committee,
    type: item.type,
    title: item.title,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    slideCount: Array.isArray(item.slides) ? item.slides.length : 0,
    competency: item.competency || null,
    sortOrder: typeof item.sortOrder === "number" ? item.sortOrder : null,
    createdBy: item.createdBy || null,
    lastEditedBy: item.lastEditedBy || null,
    lastEditedAt: item.lastEditedAt || null,
  };
}

// قراءة جسم JSON مع حد الحجم. ترجع { data } أو { response } عند الخطأ.
async function readJsonBody(request) {
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return { response: error(request, "حجم البيانات أكبر من الحد المسموح (24 ميجابايت)", 413) };
  }
  if (!text.trim()) return { data: {} };
  try {
    const data = JSON.parse(text);
    if (data === null || typeof data !== "object" || Array.isArray(data)) {
      return { response: error(request, "جسم الطلب يجب أن يكون كائن JSON", 400) };
    }
    return { data };
  } catch {
    return { response: error(request, "جسم الطلب ليس JSON صالحاً", 400) };
  }
}

async function handleLogin(request) {
  const { data, response } = await readJsonBody(request);
  if (response) return response;

  const committee = data.committee;
  if (!COMMITTEES.includes(committee)) {
    return error(request, "لجنة غير معروفة", 400);
  }
  if (!(await verifyCode(committee, data.code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  const owner = await identifyCode(data.code);
  return json(request, { ok: true, committee, owner });
}

async function handleListItems(request, env) {
  const { owner, response } = await authenticateReader(request);
  if (response) return response;

  const url = new URL(request.url);
  const committee = url.searchParams.get("committee");
  if (committee !== null && !COMMITTEES.includes(committee)) {
    return error(request, "لجنة غير معروفة", 400);
  }
  // بلا لجنة محددة: الرئيسي فقط. بلجنة محددة: صاحبها أو الرئيسي.
  if (committee === null && owner !== "master" && owner !== "principal") {
    return error(request, "عرض عناصر كل اللجان متاح للمدير والمشرف العام فقط", 403);
  }
  if (committee !== null && !canManageCommittee(owner, committee)) {
    return error(request, "رمز الدخول لا يخص هذه اللجنة", 403);
  }

  const items = [];
  let cursor;
  do {
    const page = await env.DB.list({ prefix: "item:", cursor });
    for (const key of page.keys) {
      const raw = await env.DB.get(key.name);
      if (!raw) continue;
      try {
        const item = JSON.parse(raw);
        if (committee && item.committee !== committee) continue;
        items.push(summarize(item));
      } catch {
        // تجاهل أي قيمة تالفة في KV بدل إسقاط القائمة كلها.
        continue;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);

  // الأحدث أولاً.
  items.sort((a, b) => {
    const ao = typeof a.sortOrder === "number" ? a.sortOrder : null;
    const bo = typeof b.sortOrder === "number" ? b.sortOrder : null;
    if (ao !== null && bo !== null && ao !== bo) return ao - bo;
    if (ao !== null && bo === null) return -1;
    if (ao === null && bo !== null) return 1;
    return String(b.createdAt).localeCompare(String(a.createdAt));
  });
  return json(request, { ok: true, items });
}

async function handleGetItem(id, request, env) {
  const { owner, response } = await authenticateReader(request);
  if (response) return response;

  const raw = await env.DB.get(`item:${id}`);
  if (!raw) return error(request, "العنصر غير موجود", 404);

  let item;
  try {
    item = JSON.parse(raw);
  } catch {
    return error(request, "بيانات العنصر تالفة", 500);
  }

  if (!canManageCommittee(owner, item.committee)) {
    return error(request, "رمز الدخول لا يخص لجنة هذا العنصر", 403);
  }
  return json(request, { ok: true, item });
}

// تنظيف اختصاص نشاط: null مسموح (بلا اختصاص)، وإلا {index,text} ضمن اختصاصات اللجنة.
// ترجع { competency } أو { response } عند الخطأ.
function cleanCompetency(request, committee, competency) {
  if (competency === undefined || competency === null) return { competency: null };
  if (typeof competency !== "object" || Array.isArray(competency) ||
      !Number.isInteger(competency.index) || competency.index < 0 ||
      competency.index >= (COMPETENCY_COUNTS[committee] || 0) ||
      typeof competency.text !== "string" || competency.text.trim() === "" ||
      competency.text.trim().length > 400) {
    return { response: error(request, "بيانات اختصاص النشاط غير صالحة", 400) };
  }
  return { competency: { index: competency.index, text: competency.text.trim() } };
}


function cleanSlides(request, slides) {
  if (!Array.isArray(slides) || slides.length < 1 || slides.length > MAX_SLIDES) {
    return { response: error(request, `عدد الصور يجب أن يكون بين 1 و${MAX_SLIDES}`, 400) };
  }
  const clean = [];
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    if (slide === null || typeof slide !== "object" || Array.isArray(slide)) {
      return { response: error(request, `الصورة رقم ${i + 1} غير صالحة`, 400) };
    }
    const slideTitle = slide.title ?? "";
    if (typeof slideTitle !== "string" || slideTitle.length > 300) {
      return { response: error(request, `عنوان الصورة رقم ${i + 1} غير صالح`, 400) };
    }
    const lines = slide.lines ?? [];
    if (!Array.isArray(lines) || lines.length > 60 ||
        lines.some((line) => typeof line !== "string" || line.length > 1200)) {
      return { response: error(request, `كلام الصورة رقم ${i + 1} غير صالح`, 400) };
    }
    const image = slide.image ?? null;
    if (typeof image !== "string" || !image.startsWith("data:image/")) {
      return { response: error(request, `العنصر رقم ${i + 1} بلا صورة — الرفع للصور فقط`, 400) };
    }
    clean.push({ title: slideTitle, lines, image });
  }
  return { slides: clean };
}

async function handleCreateItem(request, env) {
  const { data, response } = await readJsonBody(request);
  if (response) return response;

  const { committee, code, type, title, slides, competency } = data;

  if (!COMMITTEES.includes(committee)) {
    return error(request, "لجنة غير معروفة", 400);
  }
  if (!(await verifyCode(committee, code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (type !== "images") {
    return error(request, "الرفع للصور فقط — نوع العنصر يجب أن يكون images", 400);
  }
  if (typeof title !== "string" || title.trim() === "") {
    return error(request, "العنوان مطلوب", 400);
  }
  if (title.trim().length > MAX_TITLE_LENGTH) {
    return error(request, `العنوان أطول من الحد المسموح (${MAX_TITLE_LENGTH} حرف)`, 400);
  }
  const slidesResult = cleanSlides(request, slides);
  if (slidesResult.response) return slidesResult.response;
  const cleanSlidesList = slidesResult.slides;

  // اختصاص اللجنة الذي يخدمه النشاط (اختياري — الأعمال القديمة بلا اختصاص)
  const compResult = cleanCompetency(request, committee, competency);
  if (compResult.response) return compResult.response;
  const cleanComp = compResult.competency;

  const now = new Date().toISOString();
  const owner = await identifyCode(code);
  const item = {
    id: crypto.randomUUID(),
    committee,
    type,
    title: title.trim(),
    competency: cleanComp,
    slides: cleanSlidesList,
    sortOrder: -Date.now(),
    createdBy: editorLabel(owner),
    lastEditedBy: editorLabel(owner),
    lastEditedAt: now,
    createdAt: now,
    updatedAt: now,
  };

  await env.DB.put(`item:${item.id}`, JSON.stringify(item));
  return json(request, { ok: true, item: summarize(item) }, 201);
}

async function handleDeleteItem(id, request, env) {
  const raw = await env.DB.get(`item:${id}`);
  if (!raw) return error(request, "العنصر غير موجود", 404);

  let item;
  try {
    item = JSON.parse(raw);
  } catch {
    return error(request, "بيانات العنصر تالفة", 500);
  }

  const { data, response } = await readJsonBody(request);
  if (response) return response;

  if (!(await verifyCode(item.committee, data.code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  await env.DB.delete(`item:${id}`);
  return json(request, { ok: true, deleted: id });
}


// تصنيف عمل قائم لاختصاص لجنته أو إزالة تصنيفه — بلجنة العمل أو المدير أو الرئيسي.
async function handleUpdateCompetency(id, request, env) {
  const raw = await env.DB.get(`item:${id}`);
  if (!raw) return error(request, "العنصر غير موجود", 404);
  let item;
  try {
    item = JSON.parse(raw);
  } catch {
    return error(request, "بيانات العنصر تالفة", 500);
  }
  const { data, response } = await readJsonBody(request);
  if (response) return response;
  if (!(await verifyCode(item.committee, data.code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (!("competency" in data)) {
    return error(request, "بيانات اختصاص النشاط غير صالحة", 400);
  }
  const compResult = cleanCompetency(request, item.committee, data.competency);
  if (compResult.response) return compResult.response;
  item.competency = compResult.competency;
  item.updatedAt = new Date().toISOString();
  item.lastEditedBy = editorLabel(await identifyCode(data.code));
  item.lastEditedAt = item.updatedAt;
  await env.DB.put(`item:${item.id}`, JSON.stringify(item));
  return json(request, { ok: true, item: summarize(item) });
}


// تعديل فعالية قائمة كاملاً: عنوان/اختصاص/نصوص/صور (إضافة وحذف وإعادة ترتيب).
// بلجنة العمل أو مدير المدرسة أو الرئيسي. لا يغيّر اللجنة ولا تاريخ الإنشاء.
async function handleUpdateItem(id, request, env) {
  const raw = await env.DB.get(`item:${id}`);
  if (!raw) return error(request, "العنصر غير موجود", 404);
  let item;
  try { item = JSON.parse(raw); } catch { return error(request, "بيانات العنصر تالفة", 500); }
  const { data, response } = await readJsonBody(request);
  if (response) return response;
  const owner = await identifyCode(data.code);
  if (!canManageCommittee(owner, item.committee)) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (data.title !== undefined) {
    if (typeof data.title !== "string" || data.title.trim() === "" ||
        data.title.trim().length > MAX_TITLE_LENGTH) {
      return error(request, "عنوان الفعالية مطلوب وبحدود الطول المسموحة", 400);
    }
    item.title = data.title.trim();
  }
  if ("competency" in data) {
    const compResult = cleanCompetency(request, item.committee, data.competency);
    if (compResult.response) return compResult.response;
    item.competency = compResult.competency;
  }
  if (data.slides !== undefined) {
    const slidesResult = cleanSlides(request, data.slides);
    if (slidesResult.response) return slidesResult.response;
    item.slides = slidesResult.slides;
  }
  if (typeof data.sortOrder === "number" && Number.isFinite(data.sortOrder)) {
    item.sortOrder = data.sortOrder;
  }
  item.type = "images";
  item.updatedAt = new Date().toISOString();
  item.lastEditedBy = editorLabel(owner);
  item.lastEditedAt = item.updatedAt;
  await env.DB.put(`item:${item.id}`, JSON.stringify(item));
  return json(request, { ok: true, item: summarize(item) });
}

// حفظ الترتيب اليدوي لفعاليات لجنة: ids بالترتيب المطلوب، كلها من اللجنة نفسها.
async function handleOrderItems(request, env) {
  const { data, response } = await readJsonBody(request);
  if (response) return response;
  const { committee, code, ids } = data;
  if (!COMMITTEES.includes(committee)) return error(request, "لجنة غير معروفة", 400);
  const owner = await identifyCode(code);
  if (!canManageCommittee(owner, committee)) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (!Array.isArray(ids) || ids.length > 500 ||
      ids.some((x) => typeof x !== "string" || !x) ||
      new Set(ids).size !== ids.length) {
    return error(request, "قائمة ترتيب الفعاليات غير صالحة", 400);
  }
  const items = [];
  for (const id of ids) {
    const raw = await env.DB.get(`item:${id}`);
    if (!raw) return error(request, "فعالية في الترتيب غير موجودة", 404);
    let item;
    try { item = JSON.parse(raw); } catch { return error(request, "بيانات فعالية تالفة", 500); }
    if (item.committee !== committee) {
      return error(request, "فعالية في الترتيب لا تخص هذه اللجنة", 403);
    }
    items.push(item);
  }
  const now = new Date().toISOString();
  for (let i = 0; i < items.length; i++) {
    items[i].sortOrder = i;
    items[i].lastEditedBy = editorLabel(owner);
    items[i].lastEditedAt = now;
    await env.DB.put(`item:${items[i].id}`, JSON.stringify(items[i]));
  }
  return json(request, { ok: true, committee, ordered: ids.length, updatedBy: editorLabel(owner) });
}

// ملخص لوحة التحليل المجمعة: أرقام فقط لكل اللجان (عدد صور/اختصاص/تواريخ)،
// بلا عناوين وبلا صور وبلا معرفات أعمال. يقبل رمز أي لجنة أو الرئيسي أو مدير المدرسة.
async function handleDashboardSummary(request, env) {
  const code = request.headers.get("x-pc-code");
  if (!code || code.trim() === "") {
    return error(request, "رمز الدخول مطلوب لعرض لوحة التحليل", 401);
  }
  const owner = await identifyDashboardCode(code);
  if (!owner) {
    return error(request, "رمز الدخول غير صحيح", 401);
  }
  const committees = {};
  for (const c of COMMITTEES) committees[c] = [];
  let cursor;
  do {
    const page = await env.DB.list({ prefix: "item:", cursor });
    for (const key of page.keys) {
      const raw = await env.DB.get(key.name);
      if (!raw) continue;
      try {
        const item = JSON.parse(raw);
        if (!committees[item.committee]) continue;
        committees[item.committee].push({
          slideCount: Array.isArray(item.slides) ? item.slides.length : 0,
          competency: item.competency || null,
          sortOrder: typeof item.sortOrder === "number" ? item.sortOrder : null,
          lastEditedBy: item.lastEditedBy || null,
          createdAt: item.createdAt || null,
          updatedAt: item.updatedAt || null,
        });
      } catch {
        continue;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return json(request, { ok: true, owner, committees });
}


// تقرير المدير: عناوين وتواريخ وصور واختصاص كل الأعمال — لكلمة سر مدير
// المدرسة أو الرمز الرئيسي فقط. رمز أي لجنة يُرفض (403) ولا يرى التقرير.
async function handlePrincipalReport(request, env) {
  const code = request.headers.get("x-pc-code");
  if (!code || code.trim() === "") {
    return error(request, "رمز الدخول مطلوب لعرض تقرير المدير", 401);
  }
  const owner = await identifyDashboardCode(code);
  if (!owner) {
    return error(request, "رمز الدخول غير صحيح", 401);
  }
  if (owner !== "principal" && owner !== "master") {
    return error(request, "تقرير المدير متاح لمدير المدرسة والمشرف العام فقط", 403);
  }
  const committees = {};
  for (const c of COMMITTEES) committees[c] = [];
  let cursor;
  do {
    const page = await env.DB.list({ prefix: "item:", cursor });
    for (const key of page.keys) {
      const raw = await env.DB.get(key.name);
      if (!raw) continue;
      try {
        const item = JSON.parse(raw);
        if (!committees[item.committee]) continue;
        committees[item.committee].push({
          id: item.id,
          committee: item.committee,
          title: item.title,
          createdAt: item.createdAt || null,
          updatedAt: item.updatedAt || null,
          competency: item.competency || null,
          sortOrder: typeof item.sortOrder === "number" ? item.sortOrder : null,
          createdBy: item.createdBy || null,
          lastEditedBy: item.lastEditedBy || null,
          lastEditedAt: item.lastEditedAt || null,
          slides: Array.isArray(item.slides) ? item.slides : [],
        });
      } catch {
        continue;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  for (const c of COMMITTEES) {
    committees[c].sort((a, b) => {
      const ao = typeof a.sortOrder === "number" ? a.sortOrder : null;
      const bo = typeof b.sortOrder === "number" ? b.sortOrder : null;
      if (ao !== null && bo !== null && ao !== bo) return ao - bo;
      if (ao !== null && bo === null) return -1;
      if (ao === null && bo !== null) return 1;
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
  }
  // الأعضاء المعدَّلون مركزياً والأفكار المعدَّلة (إن وجدت) — للمدير/الرئيسي فقط هنا.
  const members = {};
  const ideas = {};
  for (const c of COMMITTEES) {
    members[c] = null;
    ideas[c] = null;
    try {
      const rawM = await env.DB.get(`members:${c}`);
      if (rawM) { const d = JSON.parse(rawM); if (Array.isArray(d.members)) members[c] = d.members; }
    } catch {}
    try {
      const rawI = await env.DB.get(`ideas:${c}`);
      if (rawI) { const d = JSON.parse(rawI); ideas[c] = Array.isArray(d) ? d : (d.ideas || null); }
    } catch {}
  }
  return json(request, { ok: true, owner, committees, members, ideas });
}

// أعضاء كل لجنة: تُحفظ مركزياً بمفتاح members:<committee>، ولا تظهر
// ولا تُعدَّل إلا برمز اللجنة نفسها أو الرمز الرئيسي.
async function handleGetMembers(request, env) {
  const { owner, response } = await authenticateReader(request);
  if (response) return response;
  const url = new URL(request.url);
  const committee = url.searchParams.get("committee");
  if (!COMMITTEES.includes(committee)) return error(request, "لجنة غير معروفة", 400);
  if (!canManageCommittee(owner, committee)) {
    return error(request, "رمز الدخول لا يخص هذه اللجنة", 403);
  }
  const raw = await env.DB.get(`members:${committee}`);
  if (!raw) return json(request, { ok: true, committee, members: null });
  try {
    const data = JSON.parse(raw);
    return json(request, { ok: true, committee, members: data.members || null, updatedAt: data.updatedAt || null });
  } catch {
    return error(request, "بيانات الأعضاء تالفة", 500);
  }
}

async function handleSaveMembers(request, env) {
  const { data, response } = await readJsonBody(request);
  if (response) return response;
  const { committee, code, members } = data;
  if (!COMMITTEES.includes(committee)) return error(request, "لجنة غير معروفة", 400);
  if (!(await verifyCode(committee, code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (!Array.isArray(members) || members.length < 1 || members.length > 40) {
    return error(request, "قائمة الأعضاء يجب أن تكون بين 1 و40 عضواً", 400);
  }
  const clean = [];
  for (let i = 0; i < members.length; i++) {
    const m = members[i];
    if (m === null || typeof m !== "object" || Array.isArray(m)) {
      return error(request, `بيانات العضو رقم ${i + 1} غير صالحة`, 400);
    }
    const name = typeof m.name === "string" ? m.name.trim() : "";
    const job = typeof m.job === "string" ? m.job.trim() : "";
    const role = typeof m.role === "string" ? m.role.trim() : "";
    if (!name || name.length > 120 || job.length > 120 || role.length > 60) {
      return error(request, `اسم العضو رقم ${i + 1} مطلوب وبحدود الطول المسموحة`, 400);
    }
    clean.push({ name, job, role });
  }
  const record = { committee, members: clean, updatedAt: new Date().toISOString(), updatedBy: editorLabel(await identifyCode(code)) };
  await env.DB.put(`members:${committee}`, JSON.stringify(record));
  return json(request, { ok: true, committee, members: clean, updatedAt: record.updatedAt });
}

// أفكار كل لجنة: تُحفظ مركزياً بمفتاح ideas:<committee>، قراءة وكتابة
// برمز اللجنة نفسها أو مدير المدرسة أو الرئيسي. قائمة فارغة صالحة (حذف الكل).
async function handleGetIdeas(request, env) {
  const { owner, response } = await authenticateReader(request);
  if (response) return response;
  const url = new URL(request.url);
  const committee = url.searchParams.get("committee");
  if (!COMMITTEES.includes(committee)) return error(request, "لجنة غير معروفة", 400);
  if (!canManageCommittee(owner, committee)) {
    return error(request, "رمز الدخول لا يخص هذه اللجنة", 403);
  }
  const raw = await env.DB.get(`ideas:${committee}`);
  if (!raw) return json(request, { ok: true, committee, ideas: null });
  try {
    const data = JSON.parse(raw);
    const ideas = Array.isArray(data) ? data : data.ideas;
    return json(request, { ok: true, committee, ideas: Array.isArray(ideas) ? ideas : null,
      updatedAt: data.updatedAt || null });
  } catch {
    return error(request, "بيانات الأفكار تالفة", 500);
  }
}

async function handleSaveIdeas(request, env) {
  const { data, response } = await readJsonBody(request);
  if (response) return response;
  const { committee, code, ideas } = data;
  if (!COMMITTEES.includes(committee)) return error(request, "لجنة غير معروفة", 400);
  if (!(await verifyCode(committee, code))) {
    return error(request, "رمز الدخول غير صحيح لهذه اللجنة", 401);
  }
  if (!Array.isArray(ideas) || ideas.length > 60) {
    return error(request, "قائمة الأفكار يجب ألا تتجاوز 60 فكرة", 400);
  }
  const clean = [];
  for (let i = 0; i < ideas.length; i++) {
    const x = ideas[i];
    if (x === null || typeof x !== "object" || Array.isArray(x)) {
      return error(request, `بيانات الفكرة رقم ${i + 1} غير صالحة`, 400);
    }
    const title = typeof x.title === "string" ? x.title.trim() : "";
    const owner = typeof x.owner === "string" ? x.owner.trim() : "";
    const when = typeof x.when === "string" ? x.when.trim() : "";
    const proof = typeof x.proof === "string" ? x.proof.trim() : "";
    const id = typeof x.id === "string" && x.id.trim() ? x.id.trim().slice(0, 80)
      : `idea-${Date.now().toString(36)}-${i}`;
    if (!title || title.length > 160 || owner.length > 80 || when.length > 80 || proof.length > 300) {
      return error(request, `اسم الفكرة رقم ${i + 1} مطلوب وبحدود الطول المسموحة`, 400);
    }
    if (!Number.isInteger(x.task) || x.task < 0 || x.task >= (COMPETENCY_COUNTS[committee] || 0)) {
      return error(request, `اختصاص الفكرة رقم ${i + 1} خارج اختصاصات اللجنة`, 400);
    }
    if (!Array.isArray(x.steps) || x.steps.length < 1 || x.steps.length > 12 ||
        x.steps.some((st) => typeof st !== "string" || !st.trim() || st.trim().length > 300)) {
      return error(request, `خطوات الفكرة رقم ${i + 1} يجب أن تكون 1–12 خطوة قصيرة`, 400);
    }
    clean.push({ id, task: x.task, title, owner, when, proof,
      steps: x.steps.map((st) => st.trim()) });
  }
  const record = { committee, ideas: clean, updatedAt: new Date().toISOString(), updatedBy: editorLabel(await identifyCode(code)) };
  await env.DB.put(`ideas:${committee}`, JSON.stringify(record));
  return json(request, { ok: true, committee, ideas: clean, updatedAt: record.updatedAt });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: responseHeaders(request) });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (path === "/health") {
        if (request.method !== "GET") return error(request, "طريقة الطلب غير مسموحة", 405);
        return json(request, { ok: true, service: "parents-council-committees" });
      }

      const isApi = path === "/api/login" || path === "/api/members" || path === "/api/ideas" || path === "/api/dashboard-summary" || path === "/api/principal-report" || path === "/api/items" || path.startsWith("/api/items/");
      if (!isApi) return error(request, "المسار غير موجود", 404);

      if (!env || !env.DB) {
        return error(request, "قاعدة البيانات (KV باسم DB) غير مربوطة بالـ Worker", 500);
      }

      if (path === "/api/login") {
        if (request.method !== "POST") return error(request, "طريقة الطلب غير مسموحة", 405);
        return handleLogin(request);
      }

      if (path === "/api/members") {
        if (request.method === "GET") return handleGetMembers(request, env);
        if (request.method === "POST") return handleSaveMembers(request, env);
        return error(request, "طريقة الطلب غير مسموحة", 405);
      }

      if (path === "/api/ideas") {
        if (request.method === "GET") return handleGetIdeas(request, env);
        if (request.method === "POST") return handleSaveIdeas(request, env);
        return error(request, "طريقة الطلب غير مسموحة", 405);
      }

      if (path === "/api/dashboard-summary") {
        if (request.method !== "GET") return error(request, "طريقة الطلب غير مسموحة", 405);
        return handleDashboardSummary(request, env);
      }

      if (path === "/api/principal-report") {
        if (request.method !== "GET") return error(request, "طريقة الطلب غير مسموحة", 405);
        return handlePrincipalReport(request, env);
      }

      if (path === "/api/items") {
        if (request.method === "GET") return handleListItems(request, env);
        if (request.method === "POST") return handleCreateItem(request, env);
        return error(request, "طريقة الطلب غير مسموحة", 405);
      }
      if (path === "/api/items/order") {
        if (request.method !== "POST") return error(request, "طريقة الطلب غير مسموحة", 405);
        return handleOrderItems(request, env);
      }

      // /api/items/:id  و  /api/items/:id/competency
      const rest = path.slice("/api/items/".length);
      const parts = rest.split("/");
      const id = decodeURIComponent(parts[0] || "");
      if (!id) return error(request, "المسار غير موجود", 404);
      if (parts.length === 2 && parts[1] === "competency") {
        if (request.method !== "PATCH") return error(request, "طريقة الطلب غير مسموحة", 405);
        return handleUpdateCompetency(id, request, env);
      }
      if (parts.length !== 1) return error(request, "المسار غير موجود", 404);
      if (request.method === "GET") return handleGetItem(id, request, env);
      if (request.method === "PATCH") return handleUpdateItem(id, request, env);
      if (request.method === "DELETE") return handleDeleteItem(id, request, env);
      return error(request, "طريقة الطلب غير مسموحة", 405);
    } catch (err) {
      return error(request, "حدث خطأ داخلي في الخادم", 500);
    }
  },
};

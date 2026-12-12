// خادم مزامنة مبادرات مجلس أولياء الأمور — Netlify Function + Netlify Blobs
// Endpoint: /.netlify/functions/initiatives
//   GET  -> { initiatives: [...] }            (الأقدم أولاً)
//   POST -> { ok: true, initiative }          (201)
//   ?ns=test يعزل بيانات الاختبار عن الإنتاج (المفاتيح تبدأ بـ test/ بدل prod/)
// لا يوجد حذف أو تعديل. لا مفاتيح ولا أسرار: Blobs يُهيَّأ تلقائياً داخل الدالة.

import { getStore } from "@netlify/blobs";

export const STORE_NAME = "parents-council-initiatives";

// حدود الحجم: سقف payload الدالة المتزامنة في Netlify هو 6MB للطلب والرد
// المُخزَّن مؤقتاً (buffered)، لذا نبقي الطلب كله تحت 5.2MB، ونبثّ رد GET
// (streamed، سقفه 20MB) حتى لا ينكسر عند تراكم المبادرات والصور.
export const LIMITS = Object.freeze({
  maxBodyBytes: 5_200_000, // حجم جسم طلب POST كاملاً
  maxImageBytes: 900_000, // الصورة الواحدة بعد فك base64
  maxImagesTotalBytes: 1_600_000, // مجموع الصور (1–2)
  maxVideoBytes: 2_200_000, // الفيديو الاختياري الواحد بعد فك base64
  maxMediaTotalBytes: 3_600_000, // مجموع الصور + الفيديو
});

const TEXT_FIELDS = [
  // [اسم الحقل, الاسم العربي للرسائل, أقصى طول, متعدد الأسطر؟]
  ["title", "عنوان المبادرة", 120, false],
  ["executor", "اسم المنفّذ", 160, false],
  ["targetClass", "الفئة المستهدفة", 80, false],
  ["date", "تاريخ التنفيذ", 60, false],
  ["description", "وصف المبادرة", 2000, true],
  ["goal", "هدف المبادرة", 1000, true],
  ["impact", "أثر المبادرة", 1000, true],
];

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const HONEYPOT_FIELDS = ["website", "honeypot", "_honeypot", "hp"];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function jsonResponse(status, payload, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function errorResponse(status, message, field) {
  const payload = { ok: false, error: message };
  if (field) payload.field = field;
  return jsonResponse(status, payload);
}

class ValidationError extends Error {
  constructor(status, message, field) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

// ---------- التحقق من النصوص ----------
function validateText(value, field, label, maxLength, multiline) {
  if (typeof value !== "string") {
    throw new ValidationError(400, `حقل «${label}» إلزامي ويجب أن يكون نصاً.`, field);
  }
  // رفض أي HTML أو سكريبت صراحة بدل تمريره للعرض في المنصة.
  if (
    /[<>]/.test(value) ||
    /javascript\s*:/i.test(value) ||
    /vbscript\s*:/i.test(value) ||
    /data\s*:\s*text\/html/i.test(value) ||
    // أحرف تحكم (عدا السطر الجديد والتاب)
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)
  ) {
    throw new ValidationError(
      400,
      `حقل «${label}» يحتوي رموزاً غير مسموحة (HTML أو سكريبت). اكتبه نصاً عادياً فقط.`,
      field,
    );
  }
  let cleaned = value.replace(/\r\n?/g, "\n").trim();
  cleaned = multiline
    ? cleaned.replace(/\n{3,}/g, "\n\n")
    : cleaned.replace(/\s+/g, " ");
  if (!cleaned) {
    throw new ValidationError(400, `حقل «${label}» إلزامي ولا يجوز تركه فارغاً.`, field);
  }
  if (cleaned.length > maxLength) {
    throw new ValidationError(
      400,
      `حقل «${label}» طويل جداً (الحد الأقصى ${maxLength} حرفاً). اختصره وحاول مرة أخرى.`,
      field,
    );
  }
  return cleaned;
}

// ---------- التحقق من الوسائط (dataURL فقط) ----------
const DATA_URL_RE = /^data:([a-z]+\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/]+={0,2})$/;

function parseDataUrl(value, allowedTypes, kindLabel, field) {
  if (typeof value !== "string") {
    throw new ValidationError(400, `${kindLabel} يجب أن يُرسَل بصيغة dataURL.`, field);
  }
  const match = DATA_URL_RE.exec(value.trim());
  if (!match) {
    throw new ValidationError(
      400,
      `${kindLabel} بصيغة غير صالحة. الصيغ المسموحة: ${[...allowedTypes].join("، ")} بصيغة dataURL (base64) فقط.`,
      field,
    );
  }
  const [, mime, base64] = match;
  if (!allowedTypes.has(mime)) {
    throw new ValidationError(
      400,
      `نوع ${kindLabel} «${mime}» غير مسموح. الصيغ المسموحة: ${[...allowedTypes].join("، ")}.`,
      field,
    );
  }
  if (base64.length % 4 !== 0) {
    throw new ValidationError(400, `${kindLabel} تالف (ترميز base64 غير مكتمل).`, field);
  }
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  const bytes = (base64.length / 4) * 3 - padding;
  // فحص البصمة الثنائية (magic bytes) حتى لا يمرّ ملف متنكّر بصيغة أخرى.
  const head = Buffer.from(base64.slice(0, 64), "base64");
  if (!magicMatches(mime, head)) {
    throw new ValidationError(
      400,
      `محتوى ${kindLabel} لا يطابق نوعه المعلن «${mime}». أعد اختيار الملف الصحيح.`,
      field,
    );
  }
  return { dataUrl: `data:${mime};base64,${base64}`, bytes };
}

function magicMatches(mime, b) {
  if (b.length < 4) return false;
  switch (mime) {
    case "image/jpeg":
      return b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    case "image/png":
      return b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
    case "image/gif":
      return b.toString("ascii", 0, 4) === "GIF8";
    case "image/webp":
      return (
        b.length >= 12 &&
        b.toString("ascii", 0, 4) === "RIFF" &&
        b.toString("ascii", 8, 12) === "WEBP"
      );
    case "video/mp4":
    case "video/quicktime":
      return b.length >= 8 && b.toString("ascii", 4, 8) === "ftyp";
    case "video/webm":
      return b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3;
    default:
      return false;
  }
}

function mb(bytes) {
  return `${(bytes / 1_000_000).toFixed(1)}MB`;
}

function validateInitiative(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new ValidationError(400, "جسم الطلب يجب أن يكون كائن JSON لمبادرة واحدة.");
  }

  // مصيدة سبام اختيارية: الحقل مخفي في النموذج، والإنسان يتركه فارغاً.
  for (const field of HONEYPOT_FIELDS) {
    const v = body[field];
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      throw new ValidationError(400, "تعذّر قبول الطلب. حدّث الصفحة وحاول مرة أخرى.");
    }
  }

  const initiative = {};
  for (const [field, label, maxLength, multiline] of TEXT_FIELDS) {
    initiative[field] = validateText(body[field], field, label, maxLength, multiline);
  }

  // الصور: images مصفوفة 1–2 (ونقبل image مفردة توافقاً)، dataURL صور فقط.
  let rawImages = body.images;
  if (rawImages === undefined && typeof body.image === "string" && body.image) {
    rawImages = [body.image];
  }
  if (!Array.isArray(rawImages) || rawImages.length === 0) {
    throw new ValidationError(400, "أرفق صورة واحدة على الأقل للمبادرة.", "images");
  }
  if (rawImages.length > 2) {
    throw new ValidationError(400, "الحد الأقصى صورتان لكل مبادرة.", "images");
  }
  const images = rawImages.map((img, i) =>
    parseDataUrl(img, IMAGE_TYPES, `الصورة ${i + 1}`, "images"),
  );
  for (const [i, img] of images.entries()) {
    if (img.bytes > LIMITS.maxImageBytes) {
      throw new ValidationError(
        413,
        `الصورة ${i + 1} كبيرة جداً (${mb(img.bytes)}). الحد الأقصى للصورة الواحدة ${mb(LIMITS.maxImageBytes)} — صغّرها أو اضغطها ثم حاول مرة أخرى.`,
        "images",
      );
    }
  }
  const imagesTotal = images.reduce((sum, img) => sum + img.bytes, 0);
  if (imagesTotal > LIMITS.maxImagesTotalBytes) {
    throw new ValidationError(
      413,
      `مجموع حجم الصور كبير جداً (${mb(imagesTotal)}). الحد الأقصى ${mb(LIMITS.maxImagesTotalBytes)} — صغّر الصور أو اضغطها.`,
      "images",
    );
  }
  initiative.images = images.map((img) => img.dataUrl);

  // الفيديو: اختياري، واحد فقط (video نص أو videos مصفوفة بعنصر واحد).
  let rawVideo = body.video;
  if (rawVideo === undefined && Array.isArray(body.videos)) {
    if (body.videos.length > 1) {
      throw new ValidationError(400, "الحد الأقصى فيديو واحد لكل مبادرة.", "video");
    }
    rawVideo = body.videos[0];
  }
  initiative.video = null;
  let videoBytes = 0;
  if (rawVideo !== undefined && rawVideo !== null && rawVideo !== "") {
    const video = parseDataUrl(rawVideo, VIDEO_TYPES, "الفيديو", "video");
    if (video.bytes > LIMITS.maxVideoBytes) {
      throw new ValidationError(
        413,
        `الفيديو كبير جداً (${mb(video.bytes)}). الحد الأقصى ${mb(LIMITS.maxVideoBytes)} — قصّره أو اضغطه، أو أرسل المبادرة بالصور فقط.`,
        "video",
      );
    }
    initiative.video = video.dataUrl;
    videoBytes = video.bytes;
  }

  if (imagesTotal + videoBytes > LIMITS.maxMediaTotalBytes) {
    throw new ValidationError(
      413,
      `مجموع حجم الصور والفيديو كبير جداً (${mb(imagesTotal + videoBytes)}). الحد الأقصى ${mb(LIMITS.maxMediaTotalBytes)} — صغّر الوسائط أو أرسلها بدون فيديو.`,
      "images",
    );
  }

  // أي حقول إضافية من العميل (ومنها id وcreatedAt) تُهمَل: الخادم يولّدها.
  return initiative;
}

// ---------- مساحة الاسم: الإنتاج افتراضياً، وtest للاختبار فقط ----------
function parseNamespace(url) {
  const ns = url.searchParams.get("ns");
  if (ns === null || ns === "") return "prod";
  if (ns === "test") return "test";
  throw new ValidationError(400, "قيمة ns غير صالحة. المسموح: بدون ns للإنتاج، أو ns=test للاختبار.");
}

function newId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return [...crypto.getRandomValues(new Uint8Array(16))]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ---------- المعالج (قابل للحقن للاختبار المحلي بمحاكاة Blobs) ----------
export function createHandler({ getStore: getStoreFn }) {
  return async function handler(req) {
    const url = new URL(req.url);

    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (req.method !== "GET" && req.method !== "POST") {
      return jsonResponse(
        405,
        { ok: false, error: "الطريقة غير مسموحة. المسموح: GET للقراءة وPOST للإضافة فقط." },
        { Allow: "GET, POST, OPTIONS" },
      );
    }

    let ns;
    try {
      ns = parseNamespace(url);
    } catch (err) {
      return errorResponse(err.status ?? 400, err.message, err.field);
    }
    const prefix = `${ns}/`;

    try {
      const store = getStoreFn({ name: STORE_NAME, consistency: "strong" });

      if (req.method === "GET") {
        const { blobs } = await store.list({ prefix });
        const keys = blobs.map((b) => b.key).sort();
        const initiatives = [];
        // جلب متوازٍ على دفعات حتى لا نضغط على Blobs عند كثرة المبادرات.
        for (let i = 0; i < keys.length; i += 8) {
          const batch = await Promise.all(
            keys.slice(i, i + 8).map((key) => store.get(key, { type: "json" })),
          );
          for (const item of batch) {
            if (item && typeof item === "object" && typeof item.id === "string") {
              initiatives.push(item);
            }
          }
        }
        initiatives.sort((a, b) =>
          String(a.createdAt ?? "").localeCompare(String(b.createdAt ?? "")),
        );

        // بثّ الرد على أجزاء: يرفع سقف الرد من 6MB إلى 20MB في Netlify.
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          start(controller) {
            controller.enqueue(encoder.encode('{"initiatives":['));
            initiatives.forEach((item, i) => {
              controller.enqueue(encoder.encode((i ? "," : "") + JSON.stringify(item)));
            });
            controller.enqueue(encoder.encode("]}"));
            controller.close();
          },
        });
        return new Response(stream, {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            ...CORS_HEADERS,
          },
        });
      }

      // POST
      const contentType = req.headers.get("content-type") ?? "";
      if (!contentType.toLowerCase().startsWith("application/json")) {
        return errorResponse(415, "يجب إرسال المبادرة بصيغة JSON (Content-Type: application/json).");
      }
      const declaredLength = Number(req.headers.get("content-length"));
      if (Number.isFinite(declaredLength) && declaredLength > LIMITS.maxBodyBytes) {
        return errorResponse(
          413,
          `حجم الطلب كبير جداً. الحد الأقصى ${mb(LIMITS.maxBodyBytes)} — صغّر الصور والفيديو ثم حاول مرة أخرى.`,
        );
      }
      const rawBody = await req.text();
      if (Buffer.byteLength(rawBody, "utf8") > LIMITS.maxBodyBytes) {
        return errorResponse(
          413,
          `حجم الطلب كبير جداً. الحد الأقصى ${mb(LIMITS.maxBodyBytes)} — صغّر الصور والفيديو ثم حاول مرة أخرى.`,
        );
      }
      let body;
      try {
        body = JSON.parse(rawBody);
      } catch {
        return errorResponse(400, "جسم الطلب ليس JSON صالحاً.");
      }

      let validated;
      try {
        validated = validateInitiative(body);
      } catch (err) {
        if (err instanceof ValidationError) {
          return errorResponse(err.status, err.message, err.field);
        }
        throw err;
      }

      const id = newId();
      const createdAt = new Date().toISOString();
      const initiative = { id, ...validated, createdAt };
      // كل مبادرة مفتاح مستقل: لا تعارض عند الإضافة المتزامنة من عدة أجهزة.
      const key = `${prefix}${createdAt.replace(/[:.]/g, "-")}-${id}.json`;
      await store.setJSON(key, initiative, { metadata: { createdAt, ns } });

      return jsonResponse(201, { ok: true, initiative });
    } catch (err) {
      console.error("initiatives function error:", err);
      return errorResponse(
        500,
        "حدث خطأ في الخادم أثناء معالجة الطلب. حاول مرة أخرى بعد قليل.",
      );
    }
  };
}

export default createHandler({ getStore });

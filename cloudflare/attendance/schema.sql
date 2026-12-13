-- مخطط D1 لمزامنة «حضور بلا ورق»
-- خصوصية: أرقام طلاب داخلية وأكواد معلمين T01..T35 فقط.
-- لا أسماء، لا أرقام مدنية، لا هواتف، لا نص حر (subject اسم مادة فقط).
-- التطبيق: wrangler d1 execute hamza-attendance-sync --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS events (
  ns            TEXT NOT NULL,             -- prod | test (عزل الاختبار)
  id            TEXT NOT NULL,             -- معرّف الحدث من العميل (ev-…)
  type          TEXT NOT NULL,             -- attendance-confirmation|delete|correction
  at            TEXT NOT NULL,             -- وقت الحدث على جهاز المعلم/المدير
  date          TEXT NOT NULL,             -- YYYY-MM-DD
  session       TEXT NOT NULL,             -- قبل الطابور/الطابور/الحصة …
  scope         TEXT NOT NULL,             -- all | cls:7/2 | grp:<id>
  class_name    TEXT NOT NULL DEFAULT '',  -- صف/شعبة رقمي أو فارغ
  group_id      TEXT NOT NULL DEFAULT '',  -- معرّف مجموعة اختيارية أو فارغ
  subject       TEXT NOT NULL DEFAULT '',  -- اسم مادة فقط أو فارغ
  reserve       INTEGER NOT NULL DEFAULT 0,
  teacher_code  TEXT NOT NULL,             -- T01..T35 (بلاحقة اختيارية) أو MANAGER
  teacher_base  TEXT NOT NULL,             -- T01..T35 أو MANAGER (للمصادقة/الملكية)
  absent_json   TEXT NOT NULL DEFAULT '[]', -- أرقام داخلية فقط
  late_json     TEXT NOT NULL DEFAULT '[]', -- أرقام داخلية فقط
  present_count INTEGER NOT NULL DEFAULT 0,
  total         INTEGER NOT NULL DEFAULT 0,
  student_id    TEXT,                      -- حدث التصحيح فقط (رقم داخلي)
  status        TEXT,                      -- حدث التصحيح فقط present|absent|late
  payload_json  TEXT NOT NULL,             -- الحدث الموحّد كما يُعاد في GET
  payload_hash  TEXT NOT NULL,             -- SHA-256 لمنع التكرار/كشف التعارض
  received_at   TEXT NOT NULL,             -- وقت استلام الخادم ISO (مؤشر since)
  PRIMARY KEY (ns, id)                     -- منع التكرار بمعرّف الحدث
);

CREATE INDEX IF NOT EXISTS idx_events_ns_date
  ON events (ns, date, received_at);
CREATE INDEX IF NOT EXISTS idx_events_ns_received
  ON events (ns, received_at, id);
CREATE INDEX IF NOT EXISTS idx_events_ns_teacher
  ON events (ns, teacher_base, date);

-- سجل تدقيق: من أرسل/حذف ماذا ومتى — بأكواد وأرقام فقط، بلا محتوى إضافي.
CREATE TABLE IF NOT EXISTS audit (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  ns           TEXT NOT NULL,
  event_id     TEXT NOT NULL,
  action       TEXT NOT NULL,  -- نوع الحدث أو http-delete
  actor        TEXT NOT NULL,  -- admin | teacher:T01..T35
  teacher_code TEXT NOT NULL,
  date         TEXT NOT NULL,
  session      TEXT NOT NULL,
  scope        TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  at           TEXT NOT NULL   -- وقت الخادم ISO
);

CREATE INDEX IF NOT EXISTS idx_audit_ns_date
  ON audit (ns, date, id);
CREATE INDEX IF NOT EXISTS idx_audit_ns_event
  ON audit (ns, event_id, action, payload_hash);

-- بصمات أكواد المزامنة فقط: يضبط مصطفى/المدير الأكواد داخل التطبيق،
-- فيحسب التطبيق SHA-256(salt + ":" + code) ويرسل البصمة وحدها.
-- لا كود صريح هنا إطلاقاً، ولا أسرار في بيئة Cloudflare.
CREATE TABLE IF NOT EXISTS auth_codes (
  ns         TEXT NOT NULL,               -- prod | test
  principal  TEXT NOT NULL,               -- admin | T01..T35
  salt       TEXT NOT NULL,               -- سداسي عشوائي من جهاز المدير
  hash       TEXT NOT NULL,               -- SHA-256 سداسي، لا الكود نفسه
  updated_at TEXT NOT NULL,
  PRIMARY KEY (ns, principal)
);

-- قفل محاولات المصادقة الخاطئة (hash للـIP فقط، لا العنوان نفسه)
CREATE TABLE IF NOT EXISTS auth_attempts (
  ns           TEXT NOT NULL,
  principal    TEXT NOT NULL,
  ip_hash      TEXT NOT NULL,
  failures     INTEGER NOT NULL DEFAULT 0,
  window_start TEXT NOT NULL,
  PRIMARY KEY (ns, principal, ip_hash)
);

// Basata Family Link — Cloudflare Worker + D1 (free tier)
// Privacy: nickname/alias only. Parent creates child card + entry code and controls it;
// student only enters that code and chooses a nickname. Max 5 children per parent.
const ORIGINS = new Set([
  'https://mostafa75sh.github.io',
  'https://strategy-in-two-minutes.pages.dev',
  'https://strategy-in-two-minutes.netlify.app',
  'http://localhost:8787','http://127.0.0.1:8787','http://localhost:8000','http://127.0.0.1:8000'
]);
const json=(data,status=200,origin='')=>new Response(JSON.stringify(data),{status,headers:{
  'content-type':'application/json; charset=utf-8','cache-control':'no-store',
  ...(ORIGINS.has(origin)?{'access-control-allow-origin':origin,'vary':'Origin'}:{})
}});
const err=(m,s=400,o='')=>json({ok:false,error:m},s,o);
function cors(req){const o=req.headers.get('Origin')||'';return new Response(null,{status:204,headers:{
  ...(ORIGINS.has(o)?{'access-control-allow-origin':o}:{}),
  'access-control-allow-methods':'GET,POST,PUT,DELETE,OPTIONS',
  'access-control-allow-headers':'content-type,authorization','access-control-max-age':'86400','vary':'Origin'}})}
const MAX_PARENTS_PER_STUDENT=3;
const MAX_CHILDREN_PER_PARENT=5;
const enc=new TextEncoder();
async function sha(s){const b=await crypto.subtle.digest('SHA-256',enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function rand(n=24){const a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')}
function linkCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const a=new Uint8Array(8);crypto.getRandomValues(a);const s=[...a].map(x=>chars[x%chars.length]).join('');return s.slice(0,4)+'-'+s.slice(4)}
const now=()=>new Date().toISOString();
async function uniqueCode(env){for(let i=0;i<12;i++){const c=linkCode();
  const x=await env.DB.prepare('SELECT student_id FROM child_cards WHERE entry_code=? OR invite_code=?').bind(c,c).first();
  const y=await env.DB.prepare('SELECT id FROM accounts WHERE link_code=?').bind(c).first();
  if(!x&&!y)return c;}throw new Error('code');}
function aliasOK(v){if(typeof v!=='string')return false;const s=v.trim();const w=s.split(/\s+/).filter(Boolean);
  return s.length>=2&&s.length<=24&&w.length<=2&&!/\d{5,}/.test(s)&&!/https?:|@/.test(s)}
function cleanText(v,max=500){return String(v??'').replace(/<[^>]*>/g,'').trim().slice(0,max)}
function sanitizeProgress(p){
  if(!p||typeof p!=='object'||Array.isArray(p))return {};
  const out={};
  for(const k of ['stars','todayActivities','weekActivities','weekMinutes','streak','confidence','goal','masteredLessons','totalLessons','overdue','updatedAt']){
    if(typeof p[k]==='number'&&Number.isFinite(p[k]))out[k]=Math.max(0,Math.min(100000,Math.round(p[k])));
  }
  if(typeof p.nextExam==='string')out.nextExam=cleanText(p.nextExam,80);
  if(typeof p.nextExamDate==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.nextExamDate))out.nextExamDate=p.nextExamDate;
  if(Array.isArray(p.subjects))out.subjects=p.subjects.slice(0,20).map(s=>({
    subject:cleanText(s?.subject,60),mastered:Math.max(0,Math.min(1000,+s?.mastered||0)),
    total:Math.max(0,Math.min(1000,+s?.total||0)),weak:cleanText(s?.weak,120)})).filter(s=>s.subject);
  if(Array.isArray(p.entries))out.entries=p.entries.slice(-30).map(e=>({
    id:Math.max(0,Math.min(9999999999999,+e?.id||0)),date:/^\d{4}-\d{2}-\d{2}$/.test(e?.date||'')?e.date:'',at:cleanText(e?.at,40),
    subject:cleanText(e?.subject,60),lesson:cleanText(e?.lesson,120),
    minutes:Math.max(0,Math.min(600,+e?.minutes||0)),
    understanding:[0,1,2].includes(+e?.understanding)?+e.understanding:1,
    confidence:[0,1,2].includes(+e?.confidence)?+e.confidence:null,
    obstacle:['idea','steps','memory','none'].includes(e?.obstacle)?e.obstacle:'none',
    summary:cleanText(e?.summary,200)})).filter(e=>e.subject&&e.lesson);
  if(Array.isArray(p.recent))out.recent=p.recent.slice(0,20).map(r=>({
    date:cleanText(r?.date,30),text:cleanText(r?.text,180),minutes:Math.max(0,Math.min(600,+r?.minutes||0))})).filter(r=>r.text);
  if(Array.isArray(p.scores))out.scores=p.scores.slice(-30).map(x=>({
    subject:cleanText(x?.subject,60),score:Math.max(0,Math.min(1000,+x?.score||0)),
    total:Math.max(1,Math.min(1000,+x?.total||1)),date:/^\d{4}-\d{2}-\d{2}$/.test(x?.date||'')?x.date:''}))
    .filter(x=>x.subject&&x.score<=x.total);
  if(Array.isArray(p.exams))out.exams=p.exams.slice(-30).map(x=>({
    subject:cleanText(x?.subject,60),date:/^\d{4}-\d{2}-\d{2}$/.test(x?.date||'')?x.date:'',
    scope:cleanText(x?.scope,160)})).filter(x=>x.subject&&x.date);
  if(Array.isArray(p.reviews))out.reviews=p.reviews.slice(-60).map(r=>({entryId:Math.max(0,Math.min(9999999999999,+r?.entryId||0)),date:/^\d{4}-\d{2}-\d{2}$/.test(r?.date||'')?r.date:'',grade:[0,1,2].includes(+r?.grade)?+r.grade:2})).filter(r=>r.entryId&&r.date);
  return out;
}
async function body(req){try{return await req.json()}catch{return{}}}
async function auth(req,env,role){
  const h=req.headers.get('Authorization')||'';const token=h.startsWith('Bearer ')?h.slice(7):'';
  if(!token)return null;const hash=await sha(token);
  const row=await env.DB.prepare('SELECT id,role,alias,grade,link_code,created_at FROM accounts WHERE token_hash=? AND role=?').bind(hash,role).first();
  if(row)return row;
  if(role==='student'){
    const sess=await env.DB.prepare(`SELECT a.id,a.role,a.alias,a.grade,a.link_code,a.created_at FROM student_sessions ss
      JOIN accounts a ON a.id=ss.student_id LEFT JOIN child_cards c ON c.student_id=a.id
      WHERE ss.token_hash=? AND a.role='student' AND COALESCE(c.disabled,0)=0`).bind(hash).first();
    return sess||null;
  }
  return null;
}
let lastRateCleanupBucket=0;
async function rate(env,key,limit=60){
  const bucket=Math.floor(Date.now()/60000);const k=`${key}:${bucket}`;
  // One statement (upsert + RETURNING) instead of write+read on every request.
  const r=await env.DB.prepare('INSERT INTO rate_limits(k,n,bucket) VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k,bucket).first();
  // Opportunistic cleanup, at most once per 30 min per isolate: drop buckets
  // older than 2 hours so rate_limits cannot grow without bound.
  if(bucket-lastRateCleanupBucket>=30){
    lastRateCleanupBucket=bucket;
    await env.DB.prepare('DELETE FROM rate_limits WHERE bucket<?').bind(bucket-120).run();
  }
  return (r?.n||0)<=limit;
}
export default{async fetch(req,env){
  const url=new URL(req.url),origin=req.headers.get('Origin')||'',path=url.pathname.replace(/\/+$/,'')||'/';
  if(req.method==='OPTIONS')return cors(req);
  if(!env.DB)return err('قاعدة البيانات غير مربوطة بعد',503,origin);
  const ip=req.headers.get('CF-Connecting-IP')||'local';
  try{
    if(path==='/health'&&req.method==='GET')return json({ok:true,service:'basata-family-link',privacy:'alias-only'},200,origin);
    if(!(await rate(env,ip,120)))return err('محاولات كثيرة، انتظر دقيقة',429,origin);

    // Parent registers; student NEVER creates a card/account.
    if(path==='/api/register'&&req.method==='POST'){
      const b=await body(req);
      if(b.role==='student')return err('الطالب لا ينشئ بطاقة؛ ولي الأمر ينشئ بطاقة ابنه ويعطيه كود الدخول',403,origin);
      if(b.role!=='parent')return err('نوع الحساب غير صحيح',400,origin);
      if(!aliasOK(b.alias))return err('استخدم لقباً قصيراً من كلمة أو كلمتين فقط، دون اسم حقيقي أو ثلاثي أو أرقام تعريفية',400,origin);
      const id=rand(16),token=rand(32),hash=await sha(token);
      await env.DB.prepare('INSERT INTO accounts(id,role,alias,grade,token_hash,link_code,created_at) VALUES(?,?,?,?,?,?,?)')
        .bind(id,'parent',b.alias.trim(),null,hash,null,now()).run();
      return json({ok:true,id,role:'parent',alias:b.alias.trim(),token,maxChildren:MAX_CHILDREN_PER_PARENT},201,origin);
    }
    // Student enters with parent-issued code and chooses nickname only.
    if(path==='/api/student/enter'&&req.method==='POST'){
      const b=await body(req),code=String(b.code||b.linkCode||'').trim().toUpperCase();
      if(!/^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(code))return err('كود الدخول غير صحيح',400,origin);
      if(!aliasOK(b.alias))return err('اختر لقباً قصيراً فقط، دون اسم حقيقي أو ثلاثي',400,origin);
      if(!(await rate(env,'enter:'+ip,20)))return err('محاولات كثيرة، انتظر دقيقة',429,origin);
      const card=await env.DB.prepare(`SELECT c.student_id,c.disabled,c.claimed_at,a.grade FROM child_cards c
        JOIN accounts a ON a.id=c.student_id WHERE c.entry_code=?`).bind(code).first();
      if(!card)return err('لم يُعثر على بطاقة بهذا الكود؛ اطلب الكود من ولي أمرك',404,origin);
      if(card.disabled)return err('أوقف ولي الأمر هذه البطاقة مؤقتاً',403,origin);
      const token=rand(32),hash=await sha(token);
      await env.DB.batch([
        env.DB.prepare('UPDATE accounts SET alias=? WHERE id=?').bind(b.alias.trim(),card.student_id),
        env.DB.prepare('UPDATE child_cards SET claimed_at=COALESCE(claimed_at,?) WHERE student_id=?').bind(now(),card.student_id),
        env.DB.prepare('INSERT INTO student_sessions(token_hash,student_id,created_at) VALUES(?,?,?)').bind(hash,card.student_id,now())]);
      return json({ok:true,id:card.student_id,role:'student',alias:b.alias.trim(),grade:card.grade,token},200,origin);
    }

    // Student: profile + rotate link code + sync progress + notifications
    if(path.startsWith('/api/student/')){
      const me=await auth(req,env,'student');if(!me)return err('غير مصرح',401,origin);
      if(path==='/api/student/me'&&req.method==='GET'){
        const parents=await env.DB.prepare(`SELECT a.id,a.alias,l.created_at FROM links l JOIN accounts a ON a.id=l.parent_id WHERE l.student_id=? ORDER BY l.created_at`).bind(me.id).all();
        return json({ok:true,alias:me.alias,grade:me.grade,parents:parents.results||[]},200,origin);
      }
      if((path.startsWith('/api/student/parents/')&&req.method==='DELETE')||path==='/api/student/link-code/rotate')
        return err('ولي الأمر وحده يتحكم في البطاقة والكود والربط',403,origin);
      if(path==='/api/student/progress'&&req.method==='PUT'){
        const b=await body(req);const data=sanitizeProgress(b.progress);const dataJson=JSON.stringify(data);
        // Skip the D1 write when nothing changed (a read is far cheaper than a write).
        const cur=await env.DB.prepare('SELECT data_json,updated_at FROM progress WHERE student_id=?').bind(me.id).first();
        if(cur&&cur.data_json===dataJson)return json({ok:true,unchanged:true,updatedAt:cur.updated_at},200,origin);
        await env.DB.prepare('INSERT INTO progress(student_id,data_json,updated_at) VALUES(?,?,?) ON CONFLICT(student_id) DO UPDATE SET data_json=excluded.data_json,updated_at=excluded.updated_at')
          .bind(me.id,dataJson,now()).run();
        return json({ok:true,updatedAt:now()},200,origin);
      }
      if(path==='/api/student/notifications'&&req.method==='GET'){
        const rows=await env.DB.prepare(`SELECT n.id,n.kind,n.title,n.message,n.created_at,n.read_at,a.alias AS from_alias
          FROM notifications n JOIN accounts a ON a.id=n.parent_id WHERE n.student_id=? ORDER BY n.created_at DESC LIMIT 50`).bind(me.id).all();
        return json({ok:true,notifications:rows.results||[]},200,origin);
      }
      const ack=path.match(/^\/api\/student\/notifications\/([a-f0-9]+)\/read$/);
      if(ack&&req.method==='POST'){
        await env.DB.prepare('UPDATE notifications SET read_at=? WHERE id=? AND student_id=?').bind(now(),ack[1],me.id).run();
        return json({ok:true},200,origin);
      }
      if(path==='/api/student/account'&&req.method==='DELETE')
        return err('حذف البطاقة بيد ولي الأمر وحده',403,origin);
    }

    // Parent: link by unique code, view children, notify/control, unlink/delete
    if(path.startsWith('/api/parent/')){
      const me=await auth(req,env,'parent');if(!me)return err('غير مصرح',401,origin);
      if(path==='/api/parent/link'&&req.method==='POST'){
        const b=await body(req);const code=String(b.linkCode||'').trim().toUpperCase();
        if(!/^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(code))return err('كود الربط غير صحيح',400,origin);
        if(!(await rate(env,'link:'+me.id,10)))return err('محاولات ربط كثيرة، انتظر دقيقة',429,origin);
        const st=await env.DB.prepare(`SELECT a.id,a.alias,a.grade FROM child_cards c JOIN accounts a ON a.id=c.student_id WHERE c.invite_code=?`).bind(code).first();
        if(!st)return err('كود دعوة ولي الأمر غير صحيح؛ كود دخول الطالب لا يربط ولي أمر آخر',404,origin);
        await env.DB.prepare(`INSERT OR IGNORE INTO links(parent_id,student_id,created_at)
          SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM links WHERE parent_id=? AND student_id=?)
             OR (SELECT COUNT(*) FROM links WHERE student_id=?)<?`)
          .bind(me.id,st.id,now(),me.id,st.id,st.id,MAX_PARENTS_PER_STUDENT).run();
        const linked=await env.DB.prepare('SELECT 1 AS x FROM links WHERE parent_id=? AND student_id=?').bind(me.id,st.id).first();
        if(!linked)return err('وصل هذا الطالب إلى الحد الأقصى لأولياء الأمر المرتبطين ('+MAX_PARENTS_PER_STUDENT+')؛ يفك ولي الأمر المالك رابطاً قديماً أولاً',409,origin);
        return json({ok:true,student:{id:st.id,alias:st.alias,grade:st.grade}},200,origin);
      }
      if(path==='/api/parent/children'&&req.method==='POST'){
        const b=await body(req),grade=Math.max(1,Math.min(12,parseInt(b.grade)||0));
        if(!grade)return err('اختر صف ابنك من ١ إلى ١٢',400,origin);
        const cnt=await env.DB.prepare('SELECT COUNT(*) AS n FROM child_cards WHERE owner_parent_id=?').bind(me.id).first();
        if((cnt?.n||0)>=MAX_CHILDREN_PER_PARENT)return err('الحد الأقصى خمسة أبناء لكل ولي أمر',409,origin);
        const id=rand(16),code=await uniqueCode(env),dummy=await sha(rand(32));
        await env.DB.batch([
          env.DB.prepare('INSERT INTO accounts(id,role,alias,grade,token_hash,link_code,created_at) VALUES(?,?,?,?,?,?,?)')
            .bind(id,'student','طالب جديد',grade,dummy,null,now()),
          env.DB.prepare('INSERT INTO child_cards(student_id,owner_parent_id,entry_code,created_at) VALUES(?,?,?,?)')
            .bind(id,me.id,code,now()),
          env.DB.prepare('INSERT INTO links(parent_id,student_id,created_at) VALUES(?,?,?)').bind(me.id,id,now()),
          env.DB.prepare('INSERT INTO progress(student_id,data_json,updated_at) VALUES(?,?,?)').bind(id,'{}',now())]);
        return json({ok:true,student:{id,alias:'طالب جديد',grade},entryCode:code,maxChildren:MAX_CHILDREN_PER_PARENT},201,origin);
      }
      const control=path.match(/^\/api\/parent\/children\/([a-f0-9]+)\/(rotate-code|invite-code|disable|enable|revoke-sessions)$/);
      if(control&&req.method==='POST'){
        const card=await env.DB.prepare('SELECT * FROM child_cards WHERE student_id=? AND owner_parent_id=?').bind(control[1],me.id).first();
        if(!card)return err('هذه البطاقة ليست من بطاقاتك',403,origin);
        if(control[2]==='rotate-code'){const code=await uniqueCode(env);
          await env.DB.prepare('UPDATE child_cards SET entry_code=? WHERE student_id=?').bind(code,control[1]).run();
          return json({ok:true,entryCode:code},200,origin);}
        if(control[2]==='invite-code'){const code=await uniqueCode(env);
          await env.DB.prepare('UPDATE child_cards SET invite_code=? WHERE student_id=?').bind(code,control[1]).run();
          return json({ok:true,inviteCode:code},200,origin);}
        if(control[2]==='disable'||control[2]==='enable'){
          await env.DB.prepare('UPDATE child_cards SET disabled=? WHERE student_id=?').bind(control[2]==='disable'?1:0,control[1]).run();
          return json({ok:true,disabled:control[2]==='disable'},200,origin);}
        await env.DB.prepare('DELETE FROM student_sessions WHERE student_id=?').bind(control[1]).run();
        return json({ok:true,revoked:true},200,origin);
      }
      if(path==='/api/parent/children'&&req.method==='GET'){
        const rows=await env.DB.prepare(`SELECT a.id,a.alias,a.grade,p.data_json,p.updated_at,
          c.owner_parent_id,c.entry_code,c.invite_code,c.disabled,c.claimed_at,
          (SELECT COUNT(*) FROM notifications n WHERE n.student_id=a.id AND n.parent_id=? AND n.read_at IS NULL) AS unread
          FROM links l JOIN accounts a ON a.id=l.student_id LEFT JOIN progress p ON p.student_id=a.id LEFT JOIN child_cards c ON c.student_id=a.id
          WHERE l.parent_id=? ORDER BY a.alias`).bind(me.id,me.id).all();
        const children=(rows.results||[]).map(r=>({id:r.id,alias:r.alias,grade:r.grade,unread:r.unread,
          owner:r.owner_parent_id===me.id,entryCode:r.owner_parent_id===me.id?r.entry_code:null,
          inviteCode:r.owner_parent_id===me.id?r.invite_code:null,disabled:!!r.disabled,claimed:!!r.claimed_at,
          progress:(()=>{try{return JSON.parse(r.data_json||'{}')}catch{return{}}})(),updatedAt:r.updated_at}));
        return json({ok:true,alias:me.alias,children,maxChildren:MAX_CHILDREN_PER_PARENT},200,origin);
      }
      const notify=path.match(/^\/api\/parent\/children\/([a-f0-9]+)\/notify$/);
      if(notify&&req.method==='POST'){
        const linked=await env.DB.prepare('SELECT 1 AS x FROM links WHERE parent_id=? AND student_id=?').bind(me.id,notify[1]).first();
        if(!linked)return err('هذا الطالب غير مرتبط بحسابك',403,origin);
        const b=await body(req);
        const kind=['message','reminder','goal','task'].includes(b.kind)?b.kind:'message';
        const title=cleanText(b.title||'رسالة من ولي الأمر',80),message=cleanText(b.message,500);
        if(!message)return err('اكتب نص الإشعار',400,origin);
        const id=rand(16);
        await env.DB.prepare('INSERT INTO notifications(id,parent_id,student_id,kind,title,message,created_at) VALUES(?,?,?,?,?,?,?)')
          .bind(id,me.id,notify[1],kind,title,message,now()).run();
        return json({ok:true,id},201,origin);
      }
      const unlink=path.match(/^\/api\/parent\/children\/([a-f0-9]+)$/);
      if(unlink&&req.method==='DELETE'){
        const card=await env.DB.prepare('SELECT owner_parent_id FROM child_cards WHERE student_id=?').bind(unlink[1]).first();
        if(card&&card.owner_parent_id===me.id){
          await env.DB.batch([
            env.DB.prepare('DELETE FROM notifications WHERE student_id=?').bind(unlink[1]),
            env.DB.prepare('DELETE FROM student_sessions WHERE student_id=?').bind(unlink[1]),
            env.DB.prepare('DELETE FROM links WHERE student_id=?').bind(unlink[1]),
            env.DB.prepare('DELETE FROM progress WHERE student_id=?').bind(unlink[1]),
            env.DB.prepare('DELETE FROM child_cards WHERE student_id=?').bind(unlink[1]),
            env.DB.prepare('DELETE FROM accounts WHERE id=?').bind(unlink[1])]);
          return json({ok:true,deletedCard:true},200,origin);
        }
        await env.DB.prepare('DELETE FROM links WHERE parent_id=? AND student_id=?').bind(me.id,unlink[1]).run();
        return json({ok:true,unlinked:true},200,origin);
      }
      if(path==='/api/parent/account'&&req.method==='DELETE'){
        const owned=await env.DB.prepare('SELECT student_id FROM child_cards WHERE owner_parent_id=?').bind(me.id).all();
        const stmts=[];
        for(const r of owned.results||[]){
          stmts.push(env.DB.prepare('DELETE FROM notifications WHERE student_id=?').bind(r.student_id),
            env.DB.prepare('DELETE FROM student_sessions WHERE student_id=?').bind(r.student_id),
            env.DB.prepare('DELETE FROM links WHERE student_id=?').bind(r.student_id),
            env.DB.prepare('DELETE FROM progress WHERE student_id=?').bind(r.student_id),
            env.DB.prepare('DELETE FROM child_cards WHERE student_id=?').bind(r.student_id),
            env.DB.prepare('DELETE FROM accounts WHERE id=?').bind(r.student_id));
        }
        stmts.push(env.DB.prepare('DELETE FROM notifications WHERE parent_id=?').bind(me.id),
          env.DB.prepare('DELETE FROM links WHERE parent_id=?').bind(me.id),
          env.DB.prepare('DELETE FROM accounts WHERE id=?').bind(me.id));
        await env.DB.batch(stmts);
        return json({ok:true,deleted:true},200,origin);
      }
    }
    return err('المسار غير موجود',404,origin);
  }catch(e){console.error(e);return err('حدث خطأ في الخادم',500,origin)}
}};

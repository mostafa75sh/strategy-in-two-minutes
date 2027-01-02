/* جرّب ورقتك — جدول الدبلوم العام + حفظ دائم على جهاز الطالب */
(function(){
"use strict";
if(window.__jarrabSchedule)return;window.__jarrabSchedule=1;
var SUBJECTS=[
 {slug:"math-basic",ico:"➗",total:3000,color:"#0284c7",name:"الرياضيات الأساسية",day:"الخميس",date:"31 ديسمبر 2026"},
 {slug:"math-advanced",ico:"📐",total:3000,color:"#6366f1",name:"الرياضيات المتقدمة",day:"الخميس",date:"31 ديسمبر 2026"},
 {slug:"arabic",ico:"📖",total:2727,color:"#0d9488",name:"اللغة العربية",day:"الأحد",date:"3 يناير 2027"},
 {slug:"history",ico:"🏛️",total:1515,color:"#d97706",name:"التاريخ (العالم من حولي)",day:"الاثنين",date:"4 يناير 2027"},
 {slug:"biology",ico:"🧬",total:1922,color:"#16a34a",name:"الأحياء",day:"الأربعاء",date:"6 يناير 2027"},
 {slug:"social-studies",ico:"🧭",total:1144,color:"#db2777",name:"الدراسات الاجتماعية (هذا وطني)",day:"الخميس",date:"7 يناير 2027"},
 {slug:"physics",ico:"⚛️",total:3369,color:"#7c3aed",name:"الفيزياء",day:"الأحد",date:"10 يناير 2027"},
 {slug:"environmental-science",ico:"🌿",total:3000,color:"#65a30d",name:"العلوم البيئية",day:"الاثنين",date:"11 يناير 2027"},
 {slug:"english",ico:"🔤",total:3000,color:"#0ea5e9",name:"اللغة الإنجليزية",day:"الثلاثاء",date:"12 يناير 2027"},
 {slug:"chemistry",ico:"🧪",total:3000,color:"#ca8a04",name:"الكيمياء",day:"الأحد",date:"17 يناير 2027"},
 {slug:"islamic",ico:"🕌",total:3000,color:"#0891b2",name:"التربية الإسلامية",day:"الاثنين",date:"18 يناير 2027"},
 {slug:"geography",ico:"🌍",total:3000,color:"#2563eb",name:"الجغرافيا والتقنيات الحديثة",day:"الثلاثاء",date:"19 يناير 2027"}
];
/* إصدار صفحة كل مادة لكسر الكاش صراحة: الرياضياتان m وباقي المواد العشر k
   (نفس ما في روابط بطاقات الرئيسية) */
function subjV(slug){if(slug==="arabic"||slug==="english")return "20270102k";return "20270102aj"}
var SKEY="jarrab-schedule-v1";
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var sched=load(SKEY,{done:{},hidden:{}});sched.done=sched.done||{};sched.hidden=sched.hidden||{};
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"home";
if(SUBJECTS.every(function(s){return s.slug!==slug}))slug="home";
var PKEY="jarrab-state-"+slug;
var state=load(PKEY,{fields:{},opts:{},scroll:0,remain:null,ts:0});
/* موضع «أكمل من حيث وقفت»: يُلتقط عند فتح الصفحة قبل أن يمسحه الحفظ
   الدوري بموضع التمرير الحالي، ويتقدم كلما أجاب الطالب أعمق. */
var resumeY=state.scroll||0;
function goResumePlace(){
 userNavigated=true;
 if(resumeY<=80){
  var hasWork=Object.keys(state.opts||{}).length||Object.keys(state.fields||{}).some(function(k){return state.fields[k]});
  if(hasWork){var st=document.getElementById("jarrabExamStart");if(st){st.click();
    var fs=state.focusScroll||0,tries=0,iv=setInterval(function(){var f=document.getElementById("jarrabFocus");
     if(f){if(fs>0)f.scrollTop=fs;clearInterval(iv)}else if(++tries>20)clearInterval(iv)},150);
    return}}
  showDua("ابدأ الحل أولاً، وبعدها أكمل من حيث وقفت 🌅");return}
 if(Math.abs((window.scrollY||0)-resumeY)<40){showDua("أنت عند آخر مكان وقفت عنده ✓ أكمل من هنا");return}
 window.scrollTo({top:resumeY,behavior:"smooth"});
}

/* ---------- حفظ دائم: إجابات + مؤقت + موضع ---------- */
function fieldKey(el,i){return el.id||el.name||(el.tagName+":"+i+":"+(el.placeholder||"").slice(0,30))}
function collect(){
 var f={};
 document.querySelectorAll("textarea,input,select,[contenteditable=true]").forEach(function(el,i){
  if(el.type==="password"||el.type==="file"||el.id==="jarrabSearchInput")return;
  var k=fieldKey(el,i);
  f[k]=(el.type==="checkbox"||el.type==="radio")?el.checked:(el.isContentEditable?el.innerHTML:el.value);
 });
 var prevF=state.fields||{};Object.keys(prevF).forEach(function(k){if(!(k in f))f[k]=prevF[k]});
 state.fields=f;state.scroll=window.scrollY||0;var fo=document.getElementById("jarrabFocus");if(fo&&fo.scrollTop>0)state.focusScroll=fo.scrollTop;state.ts=Date.now();
 if(slug!=="home")save("jarrab-last",{slug:slug,ts:state.ts,scroll:state.scroll});
 try{if(typeof remain==="number"&&isFinite(remain))state.remain=remain}catch(e){}
 save(PKEY,state);
}
var collectT=null;
function collectSoon(){clearTimeout(collectT);collectT=setTimeout(collect,250)}
document.addEventListener("input",function(){resumeY=Math.max(resumeY,window.scrollY||0);collectSoon()},true);
document.addEventListener("change",collectSoon,true);
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".opt,.ropt,[role=radio]");
 if(b){var card=b.closest("section,article,div");var q=card?(card.querySelector("h1,h2,h3,h4,p")||{}).textContent||"":"";
  resumeY=Math.max(resumeY,window.scrollY||0);
  var ok=(q||"").trim().slice(0,120);
  state.opts[ok]=b.textContent.trim().slice(0,200);
  setTimeout(function(){state.optCls=state.optCls||{};
   var sibs=b.parentElement?[].slice.call(b.parentElement.querySelectorAll(".opt,.ropt")):[b];
   state.optCls[ok]=sibs.map(function(x){return{x:x.textContent.trim().slice(0,200),
    c:["right","correct","wrong","sel"].filter(function(c){return x.classList.contains(c)}).join(" ")}});
   collect()},80);
  collectSoon()}
 else collectSoon();
},true);
window.addEventListener("scroll",collectSoon,{passive:true});
document.addEventListener("visibilitychange",function(){if(document.hidden)collect()});
window.addEventListener("beforeunload",collect);
window.addEventListener("pagehide",collect);
setInterval(collect,3000);

var restored=false,scrollRestored=false,userNavigated=false;
/* إصلاح اهتزاز السكرول: موضع الاستعادة يُلتقط مرة واحدة عند الفتح قبل
   أن يحدّثه الحفظ الدوري بموضع التمرير الحالي، وإلا رجّعت الاستعادة
   المجدولة الصفحة لفوق أثناء تمرير الطالب بيده ثم يكمل نزوله.
   أي تمرير يدوي (لمس/عجلة/مفاتيح) يلغي الاستعادة نهائياً. */
var savedY=state.scroll||0,userMoved=false;
function markUserMoved(){userMoved=true;userNavigated=true}
window.addEventListener("touchmove",markUserMoved,{passive:true});
window.addEventListener("wheel",markUserMoved,{passive:true});
window.addEventListener("keydown",function(e){if(["ArrowDown","ArrowUp","PageDown","PageUp"," ","End","Home"].indexOf(e.key)>=0)markUserMoved()});
function restore(noScroll){
 if(restored)return;restored=true;
 document.querySelectorAll("textarea,input,select,[contenteditable=true]").forEach(function(el,i){
  var v=state.fields[fieldKey(el,i)];if(v===undefined)return;
  if(el.type==="checkbox"||el.type==="radio")el.checked=!!v;
  else if(el.isContentEditable)el.innerHTML=v;else if(!el.value)el.value=v;
 });
 document.querySelectorAll(".opt,.ropt").forEach(function(b){
  var card=b.closest("section,article,div");var q=card?(card.querySelector("h1,h2,h3,h4,p")||{}).textContent||"":"";
  var ok=(q||"").trim().slice(0,120);
  if(state.opts[ok]===b.textContent.trim().slice(0,200))b.classList.add("jarrab-picked");
  var saved=(state.optCls||{})[ok];
  if(saved)saved.forEach(function(sv){if(sv.x===b.textContent.trim().slice(0,200)&&sv.c)
   sv.c.split(" ").forEach(function(c){b.classList.add(c)})});
 });
 try{if(state.remain!=null&&typeof remain==="number"){remain=state.remain;if(typeof drawTimer==="function")drawTimer()}}catch(e){}
 if(!noScroll&&savedY>0&&!scrollRestored&&!userMoved){
  var yAtSchedule=window.scrollY||0;
  setTimeout(function(){
   if(userMoved||scrollRestored)return;
   if(Math.abs((window.scrollY||0)-yAtSchedule)>4)return;
   var maxY=document.documentElement.scrollHeight-window.innerHeight;
   if(maxY<savedY-4&&tries<15)return;
   scrollRestored=true;window.scrollTo(0,savedY);
  },350);}
}
/* الصفحة تُبنى على مراحل: جرّب الاستعادة كلما ظهر محتوى، أول 15 ثانية */
var tries=0,iv=setInterval(function(){tries++;restore();restored=false;
 if(tries>15)clearInterval(iv)},1000);
setTimeout(restore,600);
/* إعادة ملء الحقول عند فتح الورقة لاحقاً (العربية تبني صفحاتها عند الفتح
   فلا تصلها استعادة التحميل الأولى): بلا تمرير وبلا مسح ما كتبه الطالب. */
window.__jarrabRestore=function(){restored=false;restore(true)};


/* ---------- تقدم كل مادة + أكمل من حيث وقفت + أيقونة مميزة ---------- */
function progKey(s){return s==="english"?"g12-english-progress-v1":s==="arabic"?"g12-arabic-review-v1":"g12-"+s+"-v1"}
function subjectDone(s){
 var d=load(progKey(s),{}),seen={},n=0;
 ["done","answered","self","obj","choices"].forEach(function(k){
  var o=d[k];if(!o||typeof o!=="object")return;
  Object.keys(o).forEach(function(id){if(o[id]!==undefined&&o[id]!==null&&o[id]!==""&&!seen[id]){seen[id]=1;n++}});
 });
 return n;
}
function progHTML(s,cls){
 var done=Math.min(subjectDone(s.slug),s.total),pct=s.total?Math.round(done/s.total*100):0;
 return '<div class="'+cls+'" style="--jc:'+s.color+'"><div class="jt"><span>'+s.ico+' أنجزت <bdi>'+done+'/'+s.total+'</bdi></span><span dir="ltr">'+pct+'%</span></div>'+
 '<div class="jarrab-track"><i style="width:'+pct+'%"></i></div></div>';
}
function lastSubject(){
 var last=load("jarrab-last",null),best=null,bestTs=0;
 SUBJECTS.forEach(function(s){
  var st=load("jarrab-state-"+s.slug,null);
  var ts=st&&st.ts?st.ts:0;
  if(subjectDone(s.slug)>0||ts>0){if(ts>=bestTs){bestTs=ts;best=s}}
 });
 if(last&&last.slug){var m=SUBJECTS.filter(function(s){return s.slug===last.slug})[0];
  if(m&&(last.ts||0)>=bestTs)best=m;}
 return best;
}
function injectProgress(){
 if(slug==="home"){
  document.querySelectorAll("#grid .card").forEach(function(card){
   var href=card.getAttribute("href")||"";
   var s=SUBJECTS.filter(function(x){return href.indexOf(x.slug+"/")===0})[0];
   if(!s)return;
   var old=card.querySelector(".jarrab-cardprog");
   var ph=progHTML(s,"jarrab-cardprog");
   if(old&&old.dataset.h===ph)return;
   var tmp=document.createElement("div");tmp.innerHTML=ph;tmp.firstChild.dataset.h=ph;
   if(old)old.replaceWith(tmp.firstChild);
   else{var go=card.querySelector(".go");if(go)card.insertBefore(tmp.firstChild,go);else card.appendChild(tmp.firstChild);}
  });
 }else{
  var s=SUBJECTS.filter(function(x){return x.slug===slug})[0];if(!s)return;
  var host=document.getElementById("jarrabTopProg");
  if(!host){host=document.createElement("div");host.id="jarrabTopProg";
   bar.parentNode.insertBefore(host,bar.nextSibling);}
  var ph2=progHTML(s,"jarrab-topprog");
  if(host.dataset.h!==ph2){host.dataset.h=ph2;host.innerHTML=ph2;}
 }
}
function injectResumeAndBadge(){
 var old=document.getElementById("jarrabResume");if(old)old.remove();
 var oldB=bar.querySelector(".jarrab-subject-badge");if(oldB)oldB.remove();
 if(slug!=="home"){
  var s=SUBJECTS.filter(function(x){return x.slug===slug})[0];
  if(s){var b=document.createElement("span");b.className="jarrab-subject-badge";
   b.style.setProperty("--jc",s.color+"33");
   b.innerHTML='<span class="ji">'+s.ico+'</span>'+s.name;bar.appendChild(b);}
  if(state.ts>0&&(resumeY>80||Object.keys(state.opts||{}).length||subjectDone(slug)>0)){
   var r=document.createElement("button");r.id="jarrabResume";r.type="button";
   r.textContent="▶ أكمل من حيث وقفت";
   r.onclick=goResumePlace;
   bar.appendChild(r);}
 }else{
  var last=lastSubject();
  if(last&&!sched.hidden[last.slug]){
   var a=document.createElement("a");a.id="jarrabResume";
   a.href=last.slug+"/?v="+subjV(last.slug);a.textContent="▶ أكمل من حيث وقفت: "+last.ico+" "+last.name;
   bar.appendChild(a);}
 }
}

/* ---------- إخفاء المواد غير المختارة من الرئيسية ---------- */
function applyHidden(){
 SUBJECTS.forEach(function(s){
  document.querySelectorAll('a[href*="'+s.slug+'/"]').forEach(function(a){
   if(a.closest("#jarrabModal"))return;
   var card=a.closest("article,li,.card,.subject,.tile")||a;
   card.style.display=sched.hidden[s.slug]?"none":"";
  });
 });
}

/* ---------- الواجهة ---------- */
var css=document.createElement("style");
css.textContent=
"#jarrabBar{display:flex;justify-content:flex-start;align-items:center;padding:6px 10px;margin:0;background:transparent;direction:rtl}"+
"#jarrabBtn{position:static;background:linear-gradient(135deg,#1456d9,#0e9f6e);color:#fff;border:0;border-radius:999px;padding:6px 13px;font:900 13px system-ui,Tahoma,sans-serif;box-shadow:0 4px 12px rgba(10,42,94,.25);cursor:pointer}"+
"#jarrabBtn:active{transform:scale(.96)}"+
"#jarrabModal{position:fixed;inset:0;z-index:99991;background:rgba(10,42,94,.45);backdrop-filter:blur(4px);display:none;align-items:center;padding:14px 0;justify-content:center}"+
"#jarrabModal.open{display:flex}"+
".jarrab-sheet{background:linear-gradient(180deg,#fff3d6,#eaf6ff 34%,#fff 60%);width:min(640px,100%);max-height:94vh;overflow:auto;border-radius:28px;padding:30px 16px 28px;box-shadow:0 24px 60px rgba(10,42,94,.35);font-family:system-ui,Tahoma,sans-serif;color:#0a2a5e;direction:rtl}"+
".jarrab-sheet h2{margin:6px 0 6px;font-size:27px;line-height:1.5;font-weight:900;text-align:center;color:#0a2a5e}"+
".jarrab-sub{text-align:center;color:#33415c;font-weight:700;margin:0 0 14px}"+
".jarrab-prog{height:16px;background:#dbeafe;border-radius:999px;overflow:hidden;margin:0 0 6px}"+
".jarrab-prog i{display:block;height:100%;background:linear-gradient(90deg,#0e9f6e,#f5b301);border-radius:999px;transition:width .6s}"+
".jarrab-prog-t{text-align:center;font-weight:900;margin:0 0 14px}"+
".jarrab-card{position:relative;background:rgba(255,255,255,.75);border:2px solid #cfe2fb;border-radius:20px;padding:14px;margin:0 0 10px;box-shadow:0 8px 22px rgba(10,42,94,.10)}"+
".jarrab-card.done{background:linear-gradient(135deg,#fff7d6,#ffe9a8);border-color:#f5b301}"+
".jarrab-card h3{margin:0;font-size:19px;font-weight:900}"+
".jarrab-when{color:#1456d9;font-weight:800;margin:4px 0 10px}"+
".jarrab-stamp{position:absolute;top:10px;inset-inline-end:12px;transform:rotate(-10deg);border:3px solid #b8860b;color:#b8860b;border-radius:12px;padding:2px 12px;font-weight:900;background:rgba(255,255,255,.7)}"+
".jarrab-row{display:flex;gap:8px;flex-wrap:wrap}"+
".jarrab-act{border:0;border-radius:999px;padding:10px 16px;font:900 15px system-ui,Tahoma,sans-serif;cursor:pointer}"+
".jarrab-done-b{background:linear-gradient(135deg,#f5b301,#ff8a00);color:#fff}"+
".jarrab-hide-b{background:#eef2f7;color:#33415c}"+
".jarrab-open-b{background:#1456d9;color:#fff;text-decoration:none;display:inline-block}"+
".jarrab-hidden-sec{margin-top:18px;border-top:2px dashed #cfe2fb;padding-top:12px}"+
".jarrab-hidden-sec h4{margin:0 0 8px}"+
".jarrab-chip{display:inline-flex;gap:8px;align-items:center;background:#eef2f7;border-radius:999px;padding:7px 14px;margin:0 0 8px 6px;font-weight:800}"+
".jarrab-chip button{border:0;background:#1456d9;color:#fff;border-radius:999px;padding:4px 12px;font-weight:900;cursor:pointer}"+
".jarrab-clear{display:block;margin:20px auto 0;background:#fff;border:2px solid #e11d48;color:#e11d48;border-radius:999px;padding:11px 22px;font:900 15px system-ui,Tahoma,sans-serif;cursor:pointer}"+
".jarrab-close{position:sticky;top:0;float:left;margin-bottom:4px;background:#0a2a5e;color:#fff;border:0;border-radius:50%;width:38px;height:38px;font-size:18px;cursor:pointer}"+
"#jarrabDua{position:fixed;inset-inline:16px;top:18vh;z-index:99993;pointer-events:none;background:linear-gradient(135deg,#fff8e1,#e3f2fd);border:3px solid #f5b301;border-radius:24px;padding:22px 18px;text-align:center;font:900 21px/1.9 system-ui,Tahoma,sans-serif;color:#0a2a5e;box-shadow:0 20px 50px rgba(10,42,94,.35);display:none;direction:rtl}"+
".jarrab-picked{outline:3px solid #f5b301!important;outline-offset:2px}"+
"section[id^='view-'],#review,#dashboard,#pastPapers{min-height:calc(100svh - 16px)}"+
".jarrab-confetti{position:fixed;z-index:99992;font-size:26px;pointer-events:none;animation:jarrabFall 1.4s ease-in forwards}"+
"@keyframes jarrabFall{to{transform:translateY(46vh) rotate(340deg);opacity:0}}"+
"#jarrabBar{flex-wrap:wrap;gap:8px}"+
".jarrab-subject-badge{display:inline-flex;align-items:center;gap:7px;background:#fff;border:2px solid #cfe2fb;border-radius:999px;padding:4px 12px 4px 6px;font:900 14px system-ui,Tahoma,sans-serif;color:#0a2a5e}"+
".jarrab-subject-badge .ji{font-size:22px;width:34px;height:34px;display:grid;place-items:center;border-radius:12px;background:var(--jc,#e8f1fe);box-shadow:inset 0 2px 0 rgba(255,255,255,.8),0 4px 10px rgba(10,42,94,.18)}"+
"#jarrabResume{background:linear-gradient(135deg,#f5b301,#ff8a00);color:#fff;border:0;border-radius:999px;padding:8px 16px;font:900 14px system-ui,Tahoma,sans-serif;box-shadow:0 6px 16px rgba(217,119,6,.35);cursor:pointer;text-decoration:none;display:inline-block}"+
"#jarrabResume:active{transform:scale(.96)}"+
".jarrab-topprog{margin:2px 10px 8px;background:rgba(255,255,255,.85);border:2px solid #cfe2fb;border-radius:16px;padding:8px 12px;font-family:system-ui,Tahoma,sans-serif;color:#0a2a5e;direction:rtl}"+
".jarrab-topprog .jt{display:flex;justify-content:space-between;gap:8px;font-weight:900;font-size:13.5px;margin-bottom:6px}"+
".jarrab-track{height:10px;background:#dbeafe;border-radius:999px;overflow:hidden}"+
".jarrab-track i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--jc,#1456d9),#0e9f6e);transition:width .6s}"+
".jarrab-cardprog{position:relative;margin-top:2px}"+
".jarrab-cardprog .jt{display:flex;justify-content:space-between;font-weight:900;font-size:12.5px;color:#33415c;margin-bottom:4px}"+
"/* ---------- المظهر الهادئ المعتمد من صورة المثال ---------- */"+
"body{background:linear-gradient(180deg,#edf5f7,#f4f9f5 55%,#f7faf7)!important;color:#24425e}"+
".wrap,main{padding-inline:16px}"+
".card,.hero,.specbox,.coverCard,.paper,section.view .card{background:#fff!important;border:1px solid rgba(178,204,220,.5)!important;border-radius:26px!important;box-shadow:0 18px 40px rgba(70,110,140,.10)!important;padding:20px!important;margin-block:16px!important}"+
".paper{border-radius:18px!important}"+
".hero{background:linear-gradient(150deg,#ffffff,#eef7f4)!important;color:#24425e!important}"+
".hero .timer,.hero h1{color:#2c5f7c!important}"+
"#timerBar{background:linear-gradient(120deg,#7fb3d9,#8fc7b0)!important;border-radius:18px!important;box-shadow:0 12px 28px rgba(110,160,180,.25)!important}"+
".btn.primary,.nav button.on,nav.menu button.on,.bigbtn{background:linear-gradient(120deg,#7fb3d9,#8fc7b0)!important;color:#fff!important;border-color:transparent!important;box-shadow:0 12px 26px rgba(110,160,180,.28)!important}"+
".bigbtn.alt{background:linear-gradient(120deg,#f2c98a,#eebd7f)!important;color:#5b4310!important}"+
".subjectsTop{background:linear-gradient(120deg,#fdf3df,#fbe9c8)!important;color:#6b4e12!important;box-shadow:0 10px 24px rgba(210,170,90,.22)!important}"+
".nav button,.btn,nav.menu button{background:#fff!important;border:1px solid rgba(178,204,220,.55)!important;color:#33566e!important;box-shadow:0 6px 16px rgba(70,110,140,.07)!important}"+
".opt{border:1.5px solid #d7e6ee!important;background:#fbfdfd!important;border-radius:18px!important}"+
"textarea,select,input[type=search]{border:1.5px solid #d7e6ee!important;border-radius:18px!important;background:#fff!important}"+
".logos img{box-shadow:none!important;background:transparent!important}"+
".hint{color:#6b7f92!important}"+
"#jarrabBar{justify-content:center;padding:10px 10px 2px}"+
"#jarrabBtn{background:#fff!important;color:#2c5f7c!important;border:1px solid rgba(178,204,220,.6)!important;padding:8px 20px!important;font-size:14px!important;box-shadow:0 10px 24px rgba(70,110,140,.12)!important}"+
"#jarrabResume{background:linear-gradient(120deg,#7fb3d9,#8fc7b0)!important;box-shadow:0 12px 26px rgba(110,160,180,.30)!important;padding:10px 22px!important}"+
".jarrab-topprog{background:#fff!important;border:1px solid rgba(178,204,220,.5)!important;border-radius:20px!important;box-shadow:0 14px 32px rgba(70,110,140,.10)!important;margin:8px 14px!important;padding:12px 16px!important}"+
".jarrab-track,.jarrab-prog{background:#e6eef2!important}"+
".jarrab-track i,.jarrab-prog i{background:linear-gradient(90deg,#8fc7b0,#7fb3d9)!important}"+
".jarrab-subject-badge{border:1px solid rgba(178,204,220,.55)!important;box-shadow:0 8px 20px rgba(70,110,140,.08)!important}"+
".jarrab-sheet{background:linear-gradient(180deg,#f2f8f7,#fff 45%)!important;box-shadow:0 24px 60px rgba(70,110,140,.25)!important}"+
".jarrab-card{border:1px solid rgba(178,204,220,.5)!important;border-radius:24px!important;box-shadow:0 14px 32px rgba(70,110,140,.08)!important}"+
"#jarrabDua{background:linear-gradient(150deg,#fff,#eef7f4)!important;border:1.5px solid #bcd8cc!important;box-shadow:0 20px 50px rgba(70,110,140,.22)!important}"+
"@media(prefers-reduced-motion:reduce){*{animation:none!important}}"+
"#mainMenu button{background:linear-gradient(150deg,#e3f0f7,#fff 140%)!important;color:#24425e!important;border:1px solid rgba(178,204,220,.55)!important;border-radius:22px!important;box-shadow:0 14px 30px rgba(70,110,140,.10)!important}"+
"#mainMenu button[data-menu=\"review\"]{background:linear-gradient(150deg,#efe9f7,#fff 140%)!important}"+
"#mainMenu button[data-menu=\"papers\"]{background:linear-gradient(150deg,#fdf0dc,#fff 140%)!important}"+
"#mainMenu button[data-menu=\"dashboard\"],#mainMenu button[data-menu=\"past\"]{background:linear-gradient(150deg,#e4f3ea,#fff 140%)!important}"+
"#simTimer{background:linear-gradient(120deg,#7fb3d9,#8fc7b0)!important;border-radius:22px!important;box-shadow:0 14px 32px rgba(110,160,180,.25)!important}"+
"#nav button{background:linear-gradient(120deg,#7fb3d9,#8fc7b0)!important;box-shadow:0 10px 24px rgba(110,160,180,.25)!important}"+
".count{box-shadow:0 14px 30px rgba(70,110,140,.10)!important;border-radius:22px!important}"+
"/* ---------- عناوين كبيرة وزر رجوع واضح ولون كل فصل + رموز 3D متحركة (معتمد مصطفى) ---------- */"+
".schoolname{font-size:clamp(24px,6.4vw,40px)!important;line-height:1.45!important}"+
".initiative>div:first-child{font-size:clamp(40px,10.5vw,60px)!important;line-height:1.3!important}"+
"h1{font-size:clamp(40px,10.5vw,72px)!important;line-height:1.25!important}"+
"h2{font-size:clamp(32px,8.6vw,50px)!important;line-height:1.4!important}"+
".card .name{font-size:clamp(21px,5.6vw,27px)!important}"+
"#tab1{color:#0f766e!important}#tab2{color:#c2410c!important}"+
"#tab1.on{background:linear-gradient(120deg,#0d9488,#34d399)!important;color:#fff!important;box-shadow:0 14px 28px rgba(13,148,136,.35),inset 0 2px 3px rgba(255,255,255,.5)!important}"+
"#tab2.on{background:linear-gradient(120deg,#ea580c,#fbbf24)!important;color:#fff!important;box-shadow:0 14px 28px rgba(234,88,12,.35),inset 0 2px 3px rgba(255,255,255,.5)!important}"+
".termtabs button{font-size:clamp(18px,5vw,22px)!important;min-height:62px!important}"+
"#jarrabBack{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(120deg,#0a2a5e,#1456d9);color:#fff!important;text-decoration:none;border-radius:999px;padding:12px 26px;font:900 18px system-ui,Tahoma,sans-serif;box-shadow:0 14px 28px -8px rgba(20,86,217,.6),inset 0 2px 3px rgba(255,255,255,.45);min-height:52px}"+
"#jarrabBack:active{transform:scale(.96)}"+
".subjectsTop{font-size:clamp(18px,5vw,22px)!important;min-height:60px!important;border-radius:999px!important;box-shadow:0 14px 28px -8px rgba(249,115,22,.55),inset 0 2px 3px rgba(255,255,255,.5)!important}"+
"@keyframes jarrabFloat3d{0%,100%{transform:rotateX(10deg) rotateY(-12deg) translateY(0)}50%{transform:rotateX(6deg) rotateY(-6deg) translateY(-8px)}}"+
".card .ico{width:86px!important;height:86px!important;display:grid!important;place-items:center!important;font-size:46px!important;border-radius:26px!important;position:relative;background:linear-gradient(145deg,rgba(255,255,255,.85),rgba(255,255,255,.30) 55%,var(--tint,#e8f1fe))!important;border:1.5px solid rgba(255,255,255,.92)!important;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 18px 30px -10px var(--glow,rgba(20,86,217,.45)),0 6px 14px rgba(10,42,94,.16),inset 0 2px 3px rgba(255,255,255,.95),inset 0 -10px 18px rgba(10,42,94,.10)!important;transform-style:preserve-3d;filter:drop-shadow(0 6px 8px rgba(10,42,94,.22))!important;animation:jarrabFloat3d 3.6s ease-in-out infinite!important;animation-delay:var(--d,0s)!important;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}"+
".card .ico::after{content:'';position:absolute;inset:6px 6px auto 6px;height:38%;border-radius:20px 20px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,0));pointer-events:none;display:block!important}"+
".card:hover .ico,.card:focus-visible .ico{animation-play-state:paused;transform:rotateX(2deg) rotateY(-3deg) translateY(-6px) scale(1.07)!important}"+
".jarrab-subject-badge .ji{animation:jarrabFloat3d 3.6s ease-in-out infinite;transform-style:preserve-3d;box-shadow:inset 0 2px 0 rgba(255,255,255,.85),inset 0 -6px 10px rgba(10,42,94,.14),0 8px 16px rgba(10,42,94,.22)!important}"+
".cover .cico,.page .pico{display:inline-block;animation:jarrabFloat3d 3.6s ease-in-out infinite;transform-style:preserve-3d;filter:drop-shadow(0 8px 10px rgba(10,42,94,.30))}"+
"@media(prefers-reduced-motion:reduce){.card .ico,.jarrab-subject-badge .ji,.cover .cico,.page .pico{animation:none!important}}"+
"/* ---------- خلفية ثابتة: لا شيء يتحرك خلف الورقة مع التمرير (مصطفى) ---------- */"+
"html,body{background-attachment:scroll!important;overscroll-behavior-y:none}"+
"body::before,body::after{display:none!important;animation:none!important;transform:none!important}"+
".subjectCard,.paperBtn,.hero,.goalStrip{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
"/* ---------- تباين النصوص: لا نص فاتح على فاتح في أي مادة (مصطفى) ---------- */"+
".coverCard{color:#16324f!important}"+
".coverCard h1,.coverCard h2,.coverCard h3{color:#0f3552!important}"+
".coverCard p,.coverCard div,.coverCard span,.coverCard small{color:#2c4f6b!important}"+
".coverCard .coverIco{color:#16324f!important}"+
".hero{color:#16324f!important}"+
".hero h1,.hero h2,.hero h3,.hero p,.hero div,.hero span,.hero small{color:#1d435f!important}"+
".hero #simTimer,.hero #simTimer *,.hero #timerBar,.hero #timerBar *{color:#fff!important}"+
".btn.primary,.nav button.on,nav.menu button.on,.bigbtn,#jarrabResume,#timerBar,#simTimer,#nav button{background:linear-gradient(120deg,#1d6fb8,#177a63)!important;color:#fff!important}"+
".bigbtn *,.btn.primary *{color:#fff!important}"+
"#tab1.on{background:linear-gradient(120deg,#0b6e5d,#0e7c5f)!important;color:#fff!important}"+
"#tab2.on{background:linear-gradient(120deg,#a83a08,#c2410c)!important;color:#fff!important}"+
".termtabs button.on small,#tab1.on small,#tab2.on small{color:#fff!important}"+
".cover{background:linear-gradient(150deg,#14707e,#1d6fb8)!important;color:#fff!important}"+
".cover .ct,.cover .cs,.cover .cico{color:#fff!important}"+
".hint,.byline,.pick,.sub,footer,.desc{color:#3f5a70!important}"+
"small,.src,.source,.sourceLine{color:#3f5a70!important}"+
".termBadge{background:linear-gradient(120deg,#0b6e5d,#0e7c5f)!important;color:#fff!important}"+
".chip,.count{background:linear-gradient(120deg,#14666e,#1d6fb8)!important;color:#fff!important}"+
".chip *,.count *{color:#fff!important}"+
"a{color:#0b5fa5}"+
"::placeholder{color:#526b7d!important;opacity:1}"+
".hero .cover,.hero .cover *{color:#fff!important}"+
".hero .chip,.hero .chip *{color:#fff!important}"+
"#cover{background:linear-gradient(150deg,#0d5c63,#14666e 55%,#1d6fb8)!important}"+
"#cover .coverSchool,#cover .coverSchool span,#cover h1,#cover .sub,#cover .kicker,#cover .meta,#cover small{color:#fff!important}"+
".srcLine{color:#43586b!important}"+
"#jarrabBottomNav button.on{background:linear-gradient(120deg,#1d6fb8,#177a63)!important;color:#fff!important}"+
"#jarrabBottomNav button.on .ni{color:#fff!important}"+
".rcount,.rcount small,.rcount b{color:#fff!important}"+
"#backBtn{background:linear-gradient(135deg,#16324f,#1d6fb8)!important;color:#fff!important}"+
".bm-beam-btn,.bm-beam-btn small{color:#fff!important}"+
".gold{color:#9a5b00!important}#cover .gold{color:#ffd166!important}"+
"button:disabled{color:#526b7d!important;opacity:.75}"+
".bigbtn small,.btn small,.cover small,.chip small,.count small{color:#fff!important}"+
"";
document.head.appendChild(css);

var btn=document.createElement("button");btn.id="jarrabBtn";btn.textContent="📅 جدول الدبلوم";
var modal=document.createElement("div");modal.id="jarrabModal";
function base(){return slug==="home"?"":"../"}
function render(){
 var visible=SUBJECTS.filter(function(s){return !sched.hidden[s.slug]});
 var doneN=visible.filter(function(s){return sched.done[s.slug]}).length;
 var pct=visible.length?Math.round(doneN/visible.length*100):0;
 var html='<div class="jarrab-sheet"><button class="jarrab-close" id="jarrabClose" aria-label="إغلاق">✕</button>'+
 '<h2>📅 جدول الدبلوم العام</h2><p class="jarrab-sub">🌅 كل مادة تنجزها خطوة نحو القمة — الفصل الأول، كل امتحان 8 إلى 11 صباحاً</p>'+
 '<div class="jarrab-prog"><i style="width:'+pct+'%"></i></div>'+
 '<p class="jarrab-prog-t">أنجزت '+doneN+' من '+visible.length+' مادة ('+pct+'٪)</p>';
 visible.forEach(function(s){
  var d=!!sched.done[s.slug];
  html+='<div class="jarrab-card'+(d?" done":"")+'">'+(d?'<span class="jarrab-stamp">أنجزتها ✓</span>':"")+
  '<h3>'+s.name+'</h3><p class="jarrab-when">'+s.day+' — '+s.date+' · 8–11 صباحاً</p>'+
  '<div class="jarrab-row"><a class="jarrab-act jarrab-open-b" href="'+base()+s.slug+'/?v='+subjV(s.slug)+'">ادخل المادة</a>'+
  '<button class="jarrab-act jarrab-done-b" data-done="'+s.slug+'">'+(d?"↩ لم أنجزها بعد":"✓ أنجزتها")+'</button>'+
  '<button class="jarrab-act jarrab-hide-b" data-hide="'+s.slug+'">ليست عندي / لن أختبرها</button></div></div>';
 });
 var hidden=SUBJECTS.filter(function(s){return sched.hidden[s.slug]});
 if(hidden.length){
  html+='<div class="jarrab-hidden-sec"><h4>مواد أخفيتها (ليست عندك):</h4>';
  hidden.forEach(function(s){html+='<span class="jarrab-chip">'+s.name+'<button data-show="'+s.slug+'">إظهار</button></span>'});
  html+='</div>';
 }
 html+='<p class="jarrab-sub" style="margin-top:16px">تقدمك وإجاباتك ومؤقّتك محفوظة على جهازك تلقائياً، ولا تُمسح إلا بيدك.</p>'+
 '<button class="jarrab-clear" id="jarrabClear">🗑 مسح كل بياناتي المحفوظة</button></div>';
 modal.innerHTML=html;
 modal.querySelector("#jarrabClose").onclick=function(){modal.classList.remove("open")};
 modal.querySelectorAll("[data-done]").forEach(function(b){b.onclick=function(){
  var s=b.dataset.done;sched.done[s]=!sched.done[s];save(SKEY,sched);render();
  if(sched.done[s]){celebrate();showDua(DUA_DONE)}}});
 modal.querySelectorAll("[data-hide]").forEach(function(b){b.onclick=function(){
  sched.hidden[b.dataset.hide]=1;save(SKEY,sched);render();applyHidden();}});
 modal.querySelectorAll("[data-show]").forEach(function(b){b.onclick=function(){
  delete sched.hidden[b.dataset.show];save(SKEY,sched);render();applyHidden();}});
 modal.querySelector("#jarrabClear").onclick=function(){
  if(!confirm("مسح كل بياناتك المحفوظة على هذا الجهاز؟ لا يمكن التراجع."))return;
  Object.keys(localStorage).filter(function(k){return k.indexOf("jarrab-")===0||k.indexOf("g12-")===0})
   .forEach(function(k){localStorage.removeItem(k)});
  location.reload();};
}
function celebrate(){
 for(var i=0;i<26;i++){var e=document.createElement("div");e.className="jarrab-confetti";
  e.textContent=["🎉","⭐","🏆","✨"][i%4];
  e.style.left=(5+Math.random()*90)+"vw";e.style.top="-40px";
  e.style.animationDelay=(Math.random()*.4)+"s";document.body.appendChild(e);
  setTimeout(function(x){x.remove()},2200,e);}
}
function showDua(t){var d=document.getElementById("jarrabDua");if(!d){d=document.createElement("div");d.id="jarrabDua";document.body.appendChild(d)}d.textContent=t;d.style.display="block";clearTimeout(d._t);d._t=setTimeout(function(){d.style.display="none"},4200);d.onclick=function(){d.style.display="none"}}
var DUA_OPEN="🤲 اللهم افتح عليّ فتوح العارفين، ويسّر لي كل عسير، ووفقني";
var DUA_DONE="🤲 بارك الله فيّ، وجعل تعبي نجاحاً وتوفيقاً";
btn.onclick=function(){render();modal.classList.add("open")};
modal.addEventListener("click",function(e){if(e.target===modal)modal.classList.remove("open")});
var bar=document.createElement("div");bar.id="jarrabBar";bar.appendChild(btn);if(slug!=="home"){var back=document.createElement("a");back.id="jarrabBack";back.href="../";back.textContent="› رجوع للمواد";bar.appendChild(back);}document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(modal);
applyHidden();injectProgress();injectResumeAndBadge();
setTimeout(function(){applyHidden();injectProgress();injectResumeAndBadge()},1200);
setInterval(injectProgress,4000);
if(slug!=="home"){try{if(!sessionStorage.getItem("jarrab-dua-"+slug)){sessionStorage.setItem("jarrab-dua-"+slug,"1");setTimeout(function(){showDua(DUA_OPEN)},900)}}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button,a");if(!b)return;var t=(b.textContent||"").trim();
 if(/ابدأ|بدء الاختبار|المحاكاة|ادخل المادة/.test(t)&&!/اعرض/.test(t))showDua(DUA_OPEN);},true);

/* ---------- كل زر/رقم يودّي لموضعه بالضبط لا لأعلى الشاشة ----------
   صفحات المواد كانت بعد فتح القسم تعمل scrollTo(top:0) فتظهر الغلاف
   والمواصفات فوق والقسم المطلوب تحت. هنا بعد ما يشتغل معالج الزر
   الأصلي (يفتح القسم ويفلتره) نمرّر لبداية القسم نفسه. */
function navTarget(b){
 var oc=b.getAttribute("onclick")||"",m;
 if((m=oc.match(/goView\(\s*'([^']+)'/)))return "view-"+m[1];
 if((m=oc.match(/show\(\s*'([^']+)'/)))return "view-"+m[1];
 if(/goReview\(/.test(oc))return "view-review";
 if(/goExam\(/.test(oc))return "view-paper";
 if(/openReview\(|goArabicBranch\(/.test(oc))return "review";
 if(/openDashboard\(/.test(oc))return "dashboard";
 if(/openPast\(/.test(oc))return "pastPapers";
 if(b.dataset&&b.dataset.view)return "view-"+b.dataset.view;
 if(b.dataset&&b.dataset.menu){
  return {review:"review",papers:"review",dashboard:"dashboard",
          past:"pastPapers",sim:"book"}[b.dataset.menu]||null;}
 if(b.hasAttribute&&b.hasAttribute("data-open-review"))return "review";
 if(b.hasAttribute&&b.hasAttribute("data-next-exam"))return "review";
 if(b.id==="rPrev"||b.id==="rNext")
  return document.getElementById("view-review")?"view-review":"review";
 if(b.id==="bookPrev"||b.id==="bookNext")return "view-book";
 if(b.id==="prevBtn"||b.id==="nextBtn"||b.id==="openBtn")return "book";
 if(b.id==="openReviewBtn")return "review";
 return null;
}
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("button,a");
 if(!b||b.closest("#jarrabModal")||b.closest("#jarrabBar"))return;
 var id=navTarget(b);if(!id)return;
 userNavigated=true;
 var oc=b.getAttribute("onclick")||"",bm=oc.match(/goArabicBranch\(\s*'([^']+)'/);
 if(bm)setTimeout(function(){var s=document.getElementById("rBranch");
  if(s&&s.value!==bm[1]){s.value=bm[1];
   s.dispatchEvent(new Event("change",{bubbles:true}));}},150);
 var done=false;
 [90,550,1200].forEach(function(ms){setTimeout(function(){
  if(done&&ms>550)return;
  var el=document.getElementById(id);
  if(!el||el.hidden||getComputedStyle(el).display==="none")return;
  done=true;
  var y=el.getBoundingClientRect().top+(window.scrollY||0)-8;
  window.scrollTo({top:Math.max(0,y),behavior:"smooth"});
 },ms);});
});

/* ---------- شريط إبحار سفلي + بحث سريع (معتمد مصطفى) ----------
   ثابت أسفل الشاشة، وحشوة سفلية للصفحة بنفس ارتفاعه فلا يغطي
   أي محتوى أو سؤال: آخر عنصر في الصفحة يظهر فوقه كاملاً. */
(function(){
 var st=document.createElement("style");
 st.textContent=
 "body{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))!important}"+
 "html{scroll-padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}"+
 "#jarrabBtn{display:none!important}"+
 "#jarrabBottomNav{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:99990;display:flex;gap:2px;background:rgba(255,255,255,.92);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1.5px solid rgba(127,179,217,.55);border-radius:999px;padding:6px;box-shadow:0 18px 40px rgba(31,90,140,.28),inset 0 2px 3px rgba(255,255,255,.9);direction:rtl;font-family:system-ui,Tahoma,sans-serif;max-width:calc(100vw - 16px)}"+
 "#jarrabBottomNav button{border:0;background:transparent;color:#0b3b5e;border-radius:999px;padding:7px 11px;font:900 12.5px system-ui,Tahoma,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.25;min-width:56px}"+
 "#jarrabBottomNav button .ni{font-size:19px;line-height:1}"+
 "#jarrabBottomNav button.on{background:linear-gradient(120deg,#7fb3d9,#8fc7b0);color:#fff;box-shadow:0 8px 18px rgba(110,160,180,.4)}"+
 "#jarrabBottomNav button:active{transform:scale(.94)}"+
 "#jarrabSearch{position:fixed;inset:0;z-index:99992;background:rgba(11,59,94,.45);backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:12vh 14px 14px}"+
 "#jarrabSearch.open{display:flex}"+
 ".jarrab-search-box{background:#fff;width:min(520px,100%);border-radius:26px;padding:18px;box-shadow:0 24px 60px rgba(11,59,94,.35);direction:rtl;font-family:system-ui,Tahoma,sans-serif;color:#0b3b5e;max-height:72vh;overflow:auto}"+
 ".jarrab-search-box h3{margin:0 0 12px;font-size:20px;font-weight:900}"+
 "#jarrabSearchInput{width:100%;box-sizing:border-box;padding:14px 18px;font:800 17px system-ui,Tahoma,sans-serif;color:#0b3b5e;border:2px solid #7fb3d9;border-radius:999px;background:#f2f9ff;outline:none}"+
 ".jarrab-search-item{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;text-align:right;background:#f7fbff;border:1.5px solid #d7e6ee;border-radius:18px;padding:12px 16px;margin-top:10px;font:900 16px system-ui,Tahoma,sans-serif;color:#0b3b5e;cursor:pointer;text-decoration:none}"+
 ".jarrab-search-item:active{transform:scale(.98)}"+
 ".jarrab-search-none{text-align:center;font-weight:800;color:#33566e;padding:18px 0 6px}";
 document.head.appendChild(st);

 function toast(t){showDua(t)}
 /* نقطة رجوع «تقدمي»: العرض الظاهر وموضع التمرير قبل فتح اللوحة،
    وزر ✕ داخل اللوحة يرجع الطالب لنفس مكانه بالضبط (طلب مصطفى). */
 var progReturn=null;
 function viewEls(){return [].slice.call(document.querySelectorAll('section[id],[id^="view-"],#dashboard'))}
 function progView(){return document.getElementById("dashboard")||document.getElementById("view-progress")||document.getElementById("view-dash")}
 function ensureProgX(host){
  if(!host)return;
  var x=document.getElementById("jarrabProgX");
  if(!x){
   x=document.createElement("button");x.id="jarrabProgX";x.type="button";
   x.textContent="✕ رجوع لمكاني";
   x.style.cssText="position:sticky;top:8px;z-index:70;display:block;margin:0 0 10px auto;background:#e11d48;color:#fff;border:0;border-radius:999px;padding:10px 20px;font:900 16px system-ui,Tahoma,sans-serif;box-shadow:0 10px 24px rgba(225,29,72,.4);cursor:pointer";
   x.onclick=closeProgress;
  }
  if(x.parentNode!==host)host.insertBefore(x,host.firstChild);
  x.style.display=progReturn?"block":"none";
 }
 function closeProgress(){
  if(!progReturn)return;
  var r=progReturn;progReturn=null;
  var x=document.getElementById("jarrabProgX");if(x)x.style.display="none";
  userNavigated=true;
  /* أعد العرض السابق بزر قائمته إن وُجد، وإلا أعد حالات العرض كما كانت */
  var clicked=false;
  /* الإنجليزية: زر قائمتها يمرّر ناعماً لأعلى فيغلب تثبيت الرجوع؛ بدّل العرض يدوياً */
  if((slug==="english"||slug==="arabic")&&r.vis&&Object.keys(r.vis).length){
   viewEls().forEach(function(el){if(el.id in r.vis){el.classList.toggle("on",!!r.vis[el.id]);el.classList.toggle("open",!!r.vis[el.id]&&slug==="arabic");el.style.display="";}});
   var tb=document.getElementById("simTimer");if(tb)tb.classList.toggle("show",!!(r.vis["view-paper"]||r.vis["view-book"]));
   if(slug==="arabic"){var cw=document.getElementById("coverWrap");
    if(cw&&"coverWrap" in r.vis)cw.style.display=r.vis.coverWrap?"":"none";
    document.body.classList.toggle("simTimerOn",!!r.coverTimer);}
   var ak=r.btnSel?r.btnSel.match(/"([^"]+)"/):null;
   document.querySelectorAll('[data-view],[data-menu]').forEach(function(b){
    var on=!!ak&&(b.getAttribute("data-view")===ak[1]||b.getAttribute("data-menu")===ak[1]);
    b.classList.toggle("on",on);if(b.hasAttribute("data-menu"))b.classList.toggle("active",on);});
   clicked=true;
  }
  if(!clicked&&r.btnSel){var b=document.querySelector(r.btnSel);if(b){b.click();clicked=true}}
  if(!clicked)viewEls().forEach(function(el){
   if(el.id in r.vis)el.style.display=r.vis[el.id]?"":"none";});
  /* زر قائمة المادة نفسه يمرّر بعد ضغطه، فثبّت الموضع حتى يستقر،
     وتوقف فوراً لو لمس الطالب الشاشة أو مرّر بنفسه */
  var n=0,iv=setInterval(function(){
   window.scrollTo(0,r.y);
   if(++n>45)clearInterval(iv); /* الإنجليزية تمرّر ناعماً لأعلى عند تبديل العرض، والتثبيت القصير كان يخسر بعد ~700ms */
  },60);
  var cancel=function(){clearInterval(iv)};
  window.addEventListener("touchstart",cancel,{once:true,passive:true});
  window.addEventListener("wheel",cancel,{once:true,passive:true});
 }
 function goProgress(){
  userNavigated=true;
  function scrollToEl(el){
   if(el&&getComputedStyle(el).display!=="none"){
    window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+(window.scrollY||0)-8),behavior:"smooth"});
    return true;
   }
   return false;
  }
  if(slug==="home"){
   var grid=document.getElementById("grid");
   if(!progReturn)progReturn={y:window.scrollY||0,vis:{},btnSel:null};
   ensureProgX(grid&&grid.parentNode);
   var x=document.getElementById("jarrabProgX");
   if(x&&grid&&x.parentNode===grid.parentNode)grid.parentNode.insertBefore(x,grid);
   scrollToEl(grid);return;
  }
  /* داخل المادة: افتح لوحة التقدم نفسها بزر قائمتها (عربية data-menu،
     إنجليزية data-view=dash، باقي المواد data-view=progress) ثم مرّر إليها. */
  var view=progView();
  var alreadyOpen=view&&getComputedStyle(view).display!=="none";
  if(!alreadyOpen||!progReturn){
   var vis={};viewEls().forEach(function(el){vis[el.id]=getComputedStyle(el).display!=="none"});
   /* زر العرض الظاهر حالياً لإعادته عند ✕: الزر النشط أولاً
      (العربية عرضها الافتراضي sim بلا section ظاهر) */
   var btnSel=null;
   var act=document.querySelector('[data-menu].active,[data-view].active,[data-menu][aria-selected="true"],[data-view][aria-selected="true"]');
   if(act){
    var ak=act.getAttribute("data-menu")||act.getAttribute("data-view");
    if(ak&&["dashboard","progress","dash"].indexOf(ak)<0)
     btnSel='[data-menu="'+ak+'"],[data-view="'+ak+'"]';
   }
   viewEls().forEach(function(el){
    if(btnSel||!vis[el.id]||el===view)return;
    var key=el.id.replace(/^view-/,"");
    var cand=document.querySelector('[data-view="'+key+'"],[data-menu="'+key+'"]');
    if(cand)btnSel='[data-view="'+key+'"],[data-menu="'+key+'"]';
   });
   var cw=document.getElementById("coverWrap");if(cw)vis.coverWrap=getComputedStyle(cw).display!=="none";
   if(!alreadyOpen)progReturn={y:window.scrollY||0,vis:vis,btnSel:btnSel,coverTimer:document.body.classList.contains("simTimerOn")};
  }
  if(view&&getComputedStyle(view).display==="none"){
   var btn=document.querySelector('[data-menu="dashboard"],[data-view="progress"],[data-view="dash"]');
   if(btn)btn.click();
  }
  ensureProgX(view);
  setTimeout(function(){
   if(!scrollToEl(view))scrollToEl(document.getElementById("jarrabTopProg"));
  },80);
 }
 /* فتح لوحة التقدم من بطاقة إحصائية/زر قائمة المادة: نفس نقطة الرجوع وزر ✕
   كما من الشريط السفلي، وإلا وصل الطالب اللوحة بلا طريق لموضعه. */
 document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest('[data-view="progress"],[data-menu="dashboard"],[data-view="dash"],.statbtn');
  if(!b||b.dataset.nav)return;
  if(b.classList.contains("statbtn")&&!/لوحة التقدم|تقدمي/.test(b.textContent||""))return;
  var view=progView();if(!view)return;
  if(getComputedStyle(view).display==="none"&&!progReturn){
   var vis={};viewEls().forEach(function(el){vis[el.id]=getComputedStyle(el).display!=="none"});
   var btnSel=null;
   var act=document.querySelector('[data-menu].active,[data-view].active');
   if(act){var ak=act.getAttribute("data-menu")||act.getAttribute("data-view");
    if(ak&&["dashboard","progress","dash"].indexOf(ak)<0)btnSel='[data-menu="'+ak+'"],[data-view="'+ak+'"]';}
   progReturn={y:window.scrollY||0,vis:vis,btnSel:btnSel};
  }
  setTimeout(function(){ensureProgX(progView())},350);
 },true);
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&progReturn)closeProgress()});
 function goResume(){
  if(slug!=="home"){if(progReturn){closeProgress();return}goResumePlace();return}
  var last=lastSubject();
  if(last&&!sched.hidden[last.slug])location.href=last.slug+"/?v="+subjV(last.slug);
  else toast("ابدأ مادة أولاً، وبعدها أكمل من حيث وقفت 🌅");
 }
 var search=document.createElement("div");search.id="jarrabSearch";
 search.innerHTML='<div class="jarrab-search-box"><h3>🔍 ابحث عن مادتك</h3>'+
  '<input id="jarrabSearchInput" type="search" placeholder="مثال: فيزياء" autocomplete="off">'+
  '<div id="jarrabSearchList"></div></div>';
 document.body.appendChild(search);
 var input=search.querySelector("#jarrabSearchInput"),list=search.querySelector("#jarrabSearchList");
 function norm(t){return (t||"").replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim().toLowerCase()}
 function renderSearch(){
  var q=norm(input.value),hits=SUBJECTS.filter(function(s){
   return !sched.hidden[s.slug]&&(!q||norm(s.name).indexOf(q)>-1||s.slug.indexOf(q)>-1)});
  list.innerHTML=hits.length?hits.map(function(s){
   return '<a class="jarrab-search-item" href="'+base()+s.slug+'/?v='+subjV(s.slug)+'">'+s.ico+" "+s.name+"</a>"}).join("")
   :'<p class="jarrab-search-none">لا توجد مادة بهذا الاسم</p>';
 }
 input.addEventListener("input",renderSearch);
 search.addEventListener("click",function(e){if(e.target===search)search.classList.remove("open")});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){search.classList.remove("open");modal.classList.remove("open")}});

 var nav=document.createElement("nav");nav.id="jarrabBottomNav";
 nav.setAttribute("aria-label","الإبحار");
 var items=[
  {id:"home",ico:"🏠",label:"الرئيسية",on:slug==="home",fn:function(){
    if(slug==="home"){userNavigated=true;window.scrollTo({top:0,behavior:"smooth"})}else location.href="../";}},
  {id:"sched",ico:"📅",label:"الجدول",fn:function(){render();modal.classList.add("open")}},
  {id:"resume",ico:"▶️",label:"أكمل",fn:goResume},
  {id:"prog",ico:"📊",label:"تقدمي",fn:goProgress},
  {id:"search",ico:"🔍",label:"بحث",fn:function(){renderSearch();search.classList.add("open");
    setTimeout(function(){input.focus()},60)}}
 ];
 items.forEach(function(it){
  var b=document.createElement("button");b.type="button";b.dataset.nav=it.id;
  if(it.on)b.className="on";
  b.innerHTML='<span class="ni">'+it.ico+"</span>"+it.label;
  b.onclick=it.fn;nav.appendChild(b);
 });
 document.body.appendChild(nav);
})();
})();

/* ---------- محاكاة ورقة اختبار حقيقية: شكل الورقة وعددها ودرجاتها ومؤقّتها ----------
   مصطفى دخل كل مادة ولم يجد ورقة بشكل الورقة الحقيقية: كانت بطاقات «تدريب»
   مدفونة تحت الغلاف والمواصفات. هنا زر بدء بارز أعلى كل مادة، والورقة
   المفتوحة تُعاد صياغتها ورقة امتحان: ترويسة رسمية الشكل، تعليمات، جدول
   توزيع درجات، أسئلة رئيسة بدرجاتها، مفردات مرقمة، مساحات إجابة مسطرة،
   ونهاية أسئلة. كل الميزات باقية: مؤقّت، تصحيح فوري، اعرض الإجابة،
   مراجعة، سابقة، تقدم، حفظ، جدول، بحث، أيقونات 3D. */
(function(){
"use strict";
if(window.__jarrabExamPaper)return;window.__jarrabExamPaper=1;
var NAMES={"math-basic":"الرياضيات الأساسية","math-advanced":"الرياضيات المتقدمة","arabic":"اللغة العربية","history":"التاريخ (العالم من حولي)","biology":"الأحياء","social-studies":"الدراسات الاجتماعية (هذا وطني)","physics":"الفيزياء","environmental-science":"العلوم البيئية","english":"اللغة الإنجليزية","chemistry":"الكيمياء","islamic":"التربية الإسلامية","geography":"الجغرافيا والتقنيات الحديثة"};
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"home";
if(!NAMES[slug])return;
var ORD=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر"];
var st=document.createElement("style");
st.textContent=
"#jarrabExamStart{display:block;width:calc(100% - 24px);margin:10px auto 4px;min-height:64px;border:0;border-radius:20px;background:linear-gradient(120deg,#1d6fb8,#177a63);color:#fff;font:900 19px/1.5 system-ui,Tahoma,sans-serif;box-shadow:0 16px 32px rgba(29,111,184,.35),inset 0 2px 3px rgba(255,255,255,.45);cursor:pointer;padding:12px 16px}"+
"#jarrabExamStart small{display:block;font-size:13.5px;font-weight:800;color:#e8f6ff}"+
"#jarrabExamStart:active{transform:scale(.98)}"+
"#paperArea.examSheet{background:#fff;border:2.5px solid #16324f;border-radius:8px;padding:6px 14px 18px;margin-top:14px;box-shadow:0 18px 40px rgba(22,50,79,.18);color:#10283f}"+
"#paperArea.examSheet #timerBar{position:sticky;top:6px;z-index:60;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#16324f!important;color:#fff;border-radius:12px;padding:10px 12px;font-weight:900}"+
"#paperArea.examSheet #timerBar button{border:0;border-radius:999px;padding:8px 14px;font:900 14px system-ui,Tahoma,sans-serif;cursor:pointer;background:#fff;color:#16324f}"+
"#paperArea.examSheet .examHead{border-bottom:3px double #16324f;padding:14px 2px 12px;text-align:center}"+
"#paperArea.examSheet .examHead .logos{display:flex;justify-content:space-between;align-items:center;gap:10px}"+
"#paperArea.examSheet .examHead img{max-height:74px;object-fit:contain}"+
"#paperArea.examSheet .examGov{font-weight:900;font-size:17px;margin-top:6px}"+
"#paperArea.examSheet .examTitle{font-weight:900;font-size:clamp(21px,5.6vw,28px);line-height:1.5;margin:4px 0}"+
"#paperArea.examSheet .examMeta{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;font-weight:800;font-size:15px}"+
"#paperArea.examSheet .examName{display:flex;gap:18px;flex-wrap:wrap;margin-top:12px;font-weight:800;text-align:right}"+
"#paperArea.examSheet .examName span{border-bottom:1.5px dotted #16324f;flex:1;min-width:150px;padding-bottom:4px}"+
"#paperArea.examSheet .examInst{border:1.5px solid #16324f;border-radius:8px;padding:10px 14px;margin:14px 0;text-align:right;line-height:2;font-weight:700;background:#fbfdff}"+
"#paperArea.examSheet table.examMarks{width:100%;border-collapse:collapse;margin:10px 0 4px;font-weight:800}"+
"#paperArea.examSheet table.examMarks th,#paperArea.examSheet table.examMarks td{border:1.5px solid #16324f;padding:7px 10px;text-align:right}"+
"#paperArea.examSheet table.examMarks td:last-child,#paperArea.examSheet table.examMarks th:last-child{text-align:center;width:90px}"+
"#paperArea.examSheet .examSec{background:#16324f;color:#fff;font-weight:900;font-size:18px;border-radius:8px;padding:10px 14px;margin:22px 0 6px;line-height:1.7}"+
"#paperArea.examSheet .examSec small{display:block;font-size:13.5px;font-weight:800;color:#cfe6ff}"+
"#paperArea.examSheet article.card{background:#fff!important;border:0!important;border-bottom:1.5px solid #c9d8e4!important;border-radius:0!important;box-shadow:none!important;padding:16px 2px!important;margin:0!important}"+
"#paperArea.examSheet .meta{color:#16324f!important;font-weight:900;font-size:15px}"+
"#paperArea.examSheet .q{font-size:18.5px;line-height:2;color:#10283f}"+
"#paperArea.examSheet .opt{background:#fff!important;border:1.5px solid #9fb8cc!important;border-radius:10px!important;text-align:right;font-size:17px;line-height:1.8;color:#10283f}"+
"#paperArea.examSheet textarea{width:100%;box-sizing:border-box;border:1.5px solid #9fb8cc!important;border-radius:8px!important;line-height:34px;font-size:17px;padding:6px 12px;background:repeating-linear-gradient(#fff,#fff 33px,#d7e6ee 34px)!important}"+
"#paperArea.examSheet .examEnd{text-align:center;font-weight:900;font-size:19px;border-top:3px double #16324f;padding:16px 0 6px;margin-top:18px}"+
"#paperArea.examSheet .examNote{text-align:center;color:#43586b;font-size:12.5px;font-weight:700;margin-top:8px}";
document.head.appendChild(st);

function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function fmt(n){return (Math.round(n*10)/10).toString().replace(/\.0$/,"")}

function transform(){
 var area=document.getElementById("paperArea");if(!area)return;
 var cards=[].slice.call(area.querySelectorAll(":scope > article.card"));
 if(!cards.length||area.dataset.examDone===String(cards.length)+":"+ (cards[0].querySelector(".meta")||{}).textContent) {
   if(cards.length)area.classList.add("examSheet");return;}
 var items=cards.map(function(card,idx){
  var meta=(card.querySelector(".meta")||{}).textContent||"";
  var mm=meta.match(/·\s*([\d.]+)\s*درجة\s*$/);
  var parts=meta.split("·").map(function(x){return x.trim()});
  return {card:card,n:idx+1,branch:parts.length>1?parts[parts.length-2]:"",
          marks:mm?parseFloat(mm[1]):0,obj:!!card.querySelector(".opt")};
 });
 var total=items.reduce(function(a,i){return a+i.marks},0);
 var obj=items.filter(function(i){return i.obj}),ess=items.filter(function(i){return !i.obj});
 var objMarks=obj.reduce(function(a,i){return a+i.marks},0);
 var essMarks=total-objMarks;
 var branches=[],bmap={};
 items.forEach(function(i){if(!(i.branch in bmap)){bmap[i.branch]=0;branches.push(i.branch)}bmap[i.branch]+=i.marks});
 /* ترويسة الورقة: أول بطاقة غير سؤال */
 var head=area.querySelector(":scope > div.card");
 var imgs=head?[].slice.call(head.querySelectorAll("img")):[];
 var examNo="";var h2=head?head.querySelector("h2"):null;
 if(h2){var nm=h2.textContent.match(/رقم\s*(\d+)|الاختبار\s*(\d+)|الورقة\s*(\d+)/);if(nm)examNo=nm[1]||nm[2]||nm[3]||""}
 var rows=branches.map(function(b){return "<tr><td>"+esc(b)+"</td><td>"+fmt(bmap[b])+"</td></tr>"}).join("");
 var headHtml=
  '<div class="logos">'+imgs.map(function(im){return '<img src="'+im.src+'" alt="'+esc(im.alt||"")+'">'}).join("")+"</div>"+
  '<div class="examGov">وزارة التعليم – سلطنة عُمان</div>'+
  '<div class="examTitle">امتحان نهاية الفصل الدراسي الأول'+(examNo?" — ورقة المحاكاة "+examNo:"")+"<br>"+esc(NAMES[slug])+"</div>"+
  '<div class="examMeta"><span>الصف الثاني عشر</span><span>العام الدراسي: <bdi>2027/2026</bdi>م</span>'+
  "<span>الزمن: ثلاث ساعات</span><span>الدرجة الكلية: "+fmt(total)+" درجة</span>"+
  "<span>عدد المفردات: "+items.length+" (موضوعي "+obj.length+" + مقالي "+ess.length+")</span></div>"+
  '<div class="examName"><span>اسم الطالب: </span><span>الشعبة: </span></div>'+
  '<div class="examInst"><b>تعليمات:</b> أجب عن <b>جميع</b> الأسئلة. الأسئلة الموضوعية: اختر إجابة واحدة صحيحة لكل مفردة. '+
  "الأسئلة المقالية: اكتب إجابتك في مساحة الإجابة أو في ورقة خارجية أولاً، ثم قارن بالنموذجية عند ضغط «اعرض الإجابة (اختياري)» بعد كل سؤال. "+
  "درجة كل مفردة مكتوبة بجانبها، ومجموع الدرجات "+fmt(total)+". ابدأ المؤقّت مع أول سؤال.</div>"+
  '<table class="examMarks"><tr><th>توزيع الدرجات حسب الوحدات / الفروع</th><th>الدرجة</th></tr>'+rows+
  "<tr><td><b>المجموع</b></td><td><b>"+fmt(total)+"</b></td></tr></table>";
 if(head){head.className="examHead";head.innerHTML=headHtml;}
 else{var d=document.createElement("div");d.className="examHead";d.innerHTML=headHtml;
      area.insertBefore(d,area.firstChild);}
 /* عناوين الأسئلة الرئيسة */
 function secBefore(card,title,sub){
  var s=document.createElement("div");s.className="examSec";
  s.innerHTML=esc(title)+(sub?"<small>"+esc(sub)+"</small>":"");
  card.parentNode.insertBefore(s,card);
 }
 if(slug==="islamic"){
  var segs=[18,21,10,10,11],acc=0,si=0;
  items.forEach(function(it,idx){
   if(idx===0||acc>=segs[si]-0.001){if(idx>0){si++;acc=0}
    secBefore(it.card,"السؤال "+(ORD[si]||si+1)+" ("+segs[si]+" درجة)",
     si===0?"أجب عن جميع مفردات هذا السؤال.":"أجب عن جميع مفردات هذا السؤال.");}
   acc+=it.marks;});
 }else if(["biology","physics","chemistry","environmental-science","math-basic","math-advanced"].indexOf(slug)>=0){
  /* أوراق العلوم والرياضيات الحقيقية: أسئلة متسلسلة عبر الوحدات بترتيب
     الكتاب، والموضوعي موزع داخلها لا قسماً منفصلاً في أولها. */
  var lastBranch=null;
  items.forEach(function(it){
   if(it.branch!==lastBranch){lastBranch=it.branch;
    secBefore(it.card,it.branch+" ("+fmt(bmap[it.branch])+" درجة)",
     "أجب عن جميع مفردات هذه الوحدة، ودرجة كل مفردة بجانبها.");}
  });
 }else{
  if(obj.length)secBefore(obj[0].card,
   "السؤال الأول: الأسئلة الموضوعية ("+fmt(objMarks)+" درجة)",
   obj.length+" مفردة — اختر الإجابة الصحيحة من البدائل، درجة كل مفردة بجانبها.");
  if(ess.length){
   if(objMarks===14&&essMarks===56){
    var acc2=0,qi=1;
    ess.forEach(function(it,idx){
     if(idx===0||acc2>=8-0.001){if(idx>0){qi++;acc2=0}
      secBefore(it.card,"السؤال "+(ORD[qi]||qi+1)+" ("+fmt(Math.min(8,essMarks-qi*0))+" درجات)",
       "أجب عن جميع مفردات هذا السؤال، ودرجة كل مفردة بجانبها.");}
     acc2+=it.marks;});
   }else{
    secBefore(ess[0].card,"الأسئلة المقالية ("+fmt(essMarks)+" درجة)",
     ess.length+" مفردة — اكتب إجابتك في مساحة الإجابة، ودرجة كل مفردة بجانبها، والتوزيع على الوحدات في جدول الترويسة.");
   }
  }
 }
 /* ترقيم المفردات ومساحات الإجابة */
 items.forEach(function(it){
  var meta=it.card.querySelector(".meta");
  if(meta)meta.textContent="المفردة "+it.n+" · "+it.branch+" · ("+fmt(it.marks)+" درجة)";
  var ta=it.card.querySelector("textarea");
  if(ta)ta.style.minHeight=Math.max(76,it.marks*40)+"px";
 });
 var finish=[].slice.call(area.querySelectorAll(":scope > button")).pop();
 var end=document.createElement("div");end.className="examEnd";
 end.innerHTML="انتهت الأسئلة — مجموع الدرجات: "+fmt(total)+" درجة"+
  '<div class="examNote">محاكاة تدريبية بمواصفات الورقة وأوزانها وعدد مفرداتها — ليست ورقة رسمية صادرة عن الوزارة.</div>';
 if(finish)area.insertBefore(end,finish);else area.appendChild(end);
 area.classList.add("examSheet");
 area.dataset.examDone=String(cards.length)+":"+(cards[0].querySelector(".meta")||{}).textContent;
}
function renamePapers(){
 document.querySelectorAll("#paperList .paperBtn").forEach(function(b,i){
  if(b.dataset.examNamed)return;b.dataset.examNamed="1";
  var done=/أنجزته/.test(b.textContent);
  b.innerHTML="📝 ورقة محاكاة "+(i+1)+"<br><small>"+(done?"✅ أنجزتها":"70 درجة · 3 ساعات · بالمؤقّت")+"</small>";
 });
 var nav=document.querySelector('.nav [data-view="papers"]');
 if(nav&&!/محاكاة/.test(nav.textContent))nav.textContent="📝 محاكاة ورقة الاختبار";
}
function watch(){
 renamePapers();transform();
 var area=document.getElementById("paperArea");
 if(area&&!area.__examObs){area.__examObs=1;
  new MutationObserver(function(){renamePapers();transform()})
   .observe(area,{childList:true});}
 var list=document.getElementById("paperList");
 if(list&&!list.__examObs){list.__examObs=1;
  new MutationObserver(renamePapers).observe(list,{childList:true});}
}
/* زر بدء بارز أعلى المادة */
var start=document.createElement("button");
start.id="jarrabExamStart";start.type="button";
start.innerHTML="📝 محاكاة ورقة الاختبار الحقيقية — ابدأ الآن"+
 "<small>"+esc(NAMES[slug])+" · ورقة كاملة بنفس المواصفات وعدد المفردات · 70 درجة · مؤقّت 3 ساعات</small>";
start.onclick=function(){
 var nav=document.querySelector('.nav [data-view="papers"]');
 var eng=document.querySelector('#menu [data-view="paper"]');
 var arb=document.querySelector('[data-menu="sim"]');
 if(nav){nav.click();
  var area=document.getElementById("paperArea");
  if(area&&!area.querySelector("article.card")&&typeof window.openPaper==="function")window.openPaper(0);
  setTimeout(function(){watch();
   var a=document.getElementById("paperArea");
   if(a)window.scrollTo({top:Math.max(0,a.getBoundingClientRect().top+(window.scrollY||0)-8),behavior:"smooth"});},250);
 }else if(eng){eng.click();
  setTimeout(function(){var v=document.getElementById("view-paper");
   if(v)window.scrollTo({top:Math.max(0,v.getBoundingClientRect().top+(window.scrollY||0)-8),behavior:"smooth"});},250);
 }else if(arb){arb.click();
  setTimeout(function(){var v=document.getElementById("book");
   if(v)window.scrollTo({top:Math.max(0,v.getBoundingClientRect().top+(window.scrollY||0)-8),behavior:"smooth"});},250);
 }
};
var bar=document.getElementById("jarrabBar");
if(bar&&bar.parentNode)bar.parentNode.insertBefore(start,bar.nextSibling);
else document.body.insertBefore(start,document.body.firstChild);
watch();setTimeout(watch,800);setTimeout(watch,2000);

/* ---------- الإنجليزية: بنية الورقة الحقيقية بالضبط ----------
   مصدرها SAH سبتمبر 2026 ص43 وورقة زاويتي 2025/2026: Listening 1 فقط
   (1-7) وListening 2 فقط بجزأيه (8-11 ثم 12-15) — لا Listening 3/4.
   ثم Grammar ‏16-20، Vocabulary ‏21-25، Reading 1 ‏26-32، Reading 2
   ‏33-40، Reading 3 بمهمتيه 41-46 ثم 47-50، Writing 1 و2. */
function transformEnglish(){
 if(slug!=="english")return;
 var v=document.getElementById("view-paper");if(!v)return;
 var items=[].slice.call(v.querySelectorAll("article.item"));
 if(items.length!==52||v.querySelector(".jarrabExactSec"))return;
 var heads={
  0:["Listening 1 — Questions 1–7 (7 marks)","Listen to the dialogue twice. Choose the correct answer (A, B or C)."],
  7:["Listening 2 · Part One — Questions 8–11 (4 marks)","Listen to the first part of the talk twice. Answer with short answers."],
  11:["Listening 2 · Part Two — Questions 12–15 (4 marks)","Listen to the second part of the talk twice. Choose the correct answer (A, B or C)."],
  15:["Grammar — Questions 16–20 (5 marks)","Choose the correct word for each gap in the dialogue (2 options)."],
  20:["Vocabulary — Questions 21–25 (5 marks)","Choose the correct word for each gap in the text (3 options)."],
  25:["Reading 1 — Questions 26–32 (7 marks)","Read the seven short texts. Write True or False for each statement."],
  32:["Reading 2 — Questions 33–40 (8 marks)","Read the text. Choose the correct answer (A, B or C)."],
  40:["Reading 3 · Task 1 — Questions 41–46 (6 marks)","Read the text. Answer with short answers."],
  46:["Reading 3 · Task 2 — Questions 47–50 (4 marks)","Choose the correct answer (A, B or C)."],
  50:["Writing 1 (10 marks)","Write an evaluative text giving your opinion with reasons. Write at least 100 words."],
  51:["Writing 2 (10 marks)","Write a narrative text (a story). Write at least 100 words."]
 };
 items.forEach(function(card,idx){
  var meta=card.querySelector(".meta");
  if(meta)meta.innerHTML='<span class="qnum">Question '+(idx<50?idx+1:(idx===50?"Writing 1":"Writing 2"))+"</span><span>"+(idx<50?"1 mark":"10 marks")+"</span>";
  var ctx=card.querySelector(".ctx");if(ctx)ctx.style.display="none";
  if(heads[idx]){
   var target=card,prev=card.previousElementSibling;
   if(prev&&prev.classList.contains("textbox"))target=prev;
   var h=document.createElement("div");h.className="examSec jarrabExactSec";
   h.style.cssText="background:#177a63;color:#fff;font-weight:900;font-size:18px;border-radius:8px;padding:10px 14px;margin:22px 0 6px;line-height:1.7;text-align:left";
   h.innerHTML='<span dir="ltr">'+esc(heads[idx][0])+'</span><small dir="ltr" style="display:block;font-size:13.5px;font-weight:800;color:#d8fff2">'+esc(heads[idx][1])+"</small>";
   target.parentNode.insertBefore(h,target);
  }
 });
 var boxes=[].slice.call(v.querySelectorAll(".textbox h3"));
 if(boxes[0]&&!/Listening 1/.test(boxes[0].textContent))boxes[0].innerHTML="🎧 <span class=\"ltr\">Listening 1</span> — "+boxes[0].innerHTML.replace("🎧","");
 if(boxes[1]&&!/Listening 2/.test(boxes[1].textContent))boxes[1].innerHTML="🎧 <span class=\"ltr\">Listening 2</span> — "+boxes[1].innerHTML.replace("🎧","");
 var paper=v.querySelector(".paper");
 if(paper&&!paper.querySelector(".jarrabExactNote")){
  var note=document.createElement("div");note.className="instructions jarrabExactNote";
  note.innerHTML="<b>بنية الورقة الحقيقية:</b> <span dir=\"ltr\">Listening 1 (1–7) · Listening 2 (8–15) · Grammar (16–20) · Vocabulary (21–25) · Reading 1 (26–32) · Reading 2 (33–40) · Reading 3 (41–50) · Writing 1 + Writing 2</span> — 50 مفردة + مهمتا كتابة = 70 درجة في 3 ساعات. لا يوجد Listening 3 أو 4 في الورقة.";
  var head=paper.querySelector(".paperhead");
  if(head&&head.nextSibling)paper.insertBefore(note,head.nextSibling);else paper.appendChild(note);
 }
}
var __engObs=null;
function watchEnglish(){
 transformEnglish();
 var v=document.getElementById("view-paper");
 if(v&&!v.__exactObs){v.__exactObs=1;
  new MutationObserver(function(){transformEnglish()}).observe(v,{childList:true});}
}
watchEnglish();setTimeout(watchEnglish,800);setTimeout(watchEnglish,2000);
})();

/* ---------- تباين نهائي: لا كتابة غامقة على خلفية غامقة (مصطفى) ----------
   السبب كان قاعدة عامة small{color:#3f5a70!important} وbutton:disabled
   الغامقة تكسر النص الصغير والمعطّل فوق الأزرار الملونة الغامقة
   (زر المحاكاة وعناوين أقسام الورقة وListening وغيرها). هذا البلوك
   آخر ما يُحقن فيكسب، واختُبر بفحص تباين آلي على الصفحات الـ13. */
(function(){
"use strict";
var st=document.createElement("style");
st.textContent=
"#jarrabExamStart,#jarrabExamStart small,#jarrabExamStart *{color:#eef8ff!important}"+
".examSec,.examSec small,.examSec *,.jarrabExactSec,.jarrabExactSec small,.jarrabExactSec *{color:#eef8ff!important}"+
"button small,a small,button .hint,a .hint,button .sub,a .sub{color:inherit!important}"+
"button:disabled{color:inherit!important}"+
".coverCard .bigbtn *,.coverCard .btn *,.hero .bigbtn *,.hero .btn *{color:#fff!important}"+
".coverCard .bigbtn.alt *,.hero .bigbtn.alt *{color:#5b4310!important}"+
".revealBtn{background:#b45309!important;color:#fff!important}"+
".audioBtn{background:#047857!important;color:#fff!important}"+
".audioStopBtn{background:#b91c1c!important;color:#fff!important}"+
"#bookPrev,#bookNext,.pager button{background:#0369a1!important;color:#fff!important}"+
"a.official{background:#0369a1!important;color:#fff!important}"+
".scriptBtn{color:#0369a1!important}"+
".meta .qnum,.qnum{background:#8a4a0e!important;color:#fff!important}"+
".qbranch{color:#8a4a0e!important}"+
".deg{background:#8a6414!important;color:#fff!important}"+
".hero .degchip,.degchip{color:#fff!important}"+
".rcount.total,.rcount.total *{color:#16324f!important}"+
"section.face.front .flipBtn{background:#0f766e!important;color:#fff!important}"+
"section.face.back .flipBtn{background:#15803d!important;color:#fff!important}"+
".flipBtn:disabled{background:#64748b!important;color:#fff!important}"+
"#skipBtn{color:#4a3600!important}"+
"#openReviewBtn{background:linear-gradient(120deg,#14666e,#177a63)!important;color:#fff!important}"+
"#resetAllBtn{background:#c2410c!important;color:#fff!important}"+
".jarrab-done-b{color:#431407!important}"+
"#jarrabBottomNav button.on,#jarrabBottomNav button.on *{color:#fff!important}";
document.head.appendChild(st);
})();
/* تكملة التباين: أزرار معطّلة ملونة ومؤقّت وعدّادات المراجعة */
(function(){
"use strict";
var st=document.createElement("style");
st.textContent=
".revealBtn:disabled,.audioStopBtn:disabled,.audioBtn:disabled,#bookPrev:disabled,#bookNext:disabled,.pager button:disabled,#rPrev:disabled,#rNext:disabled{color:#fff!important}"+
"#simTimer button,#timerBar button{background:#fff!important;color:#16324f!important}"+
".rcount,.rcount *{color:#16324f!important}"+
"#openBtn,#skipBtn{color:#4a3600!important}";
document.head.appendChild(st);
})();
(function(){"use strict";var st=document.createElement("style");
st.textContent=".rcount b,.rcount small,.rcount span,.rcount.total b,.rcount.total small{color:#16324f!important}";
document.head.appendChild(st);})();

/* ---------- وضع تركيز الورقة ملء الشاشة (مصطفى) ----------
   القوائم كانت تأخذ جزءاً كبيراً والورقة تحتها جزءاً بسيطاً. عند بدء
   المحاكاة/فتح ورقة تنتقل الورقة نفسها (بنفس عقد DOM فلا تضيع إجابة
   ولا مؤقّت ولا مستمع) إلى طبقة ملء الشاشة: لا قوائم ولا شريط سفلي،
   شريط علوي صغير فيه زر ✕ للخروج والمؤقّت، والخروج يعيد كل عقدة
   لمكانها بالضبط ويعيد موضع التمرير. الضغط على الورقة نفسها يدخل
   التركيز أيضاً. زر «⛶ تركيز الورقة» للرجوع بعد الخروج شريط داخل
   تدفق الصفحة قبل الورقة/المؤقّت يدفع المحتوى ولا يغطي أي كلام
   (كان عائماً ثابتاً أسفل الشاشة فحجب نصاً — شكوى مصطفى). */
(function(){
"use strict";
if(window.__jarrabFocus)return;window.__jarrabFocus=1;
var NAMES={"math-basic":"الرياضيات الأساسية","math-advanced":"الرياضيات المتقدمة","arabic":"اللغة العربية","history":"التاريخ (العالم من حولي)","biology":"الأحياء","social-studies":"الدراسات الاجتماعية (هذا وطني)","physics":"الفيزياء","environmental-science":"العلوم البيئية","english":"اللغة الإنجليزية","chemistry":"الكيمياء","islamic":"التربية الإسلامية","geography":"الجغرافيا والتقنيات الحديثة"};
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"home";
if(!NAMES[slug])return;
var st=document.createElement("style");
st.textContent=
"#jarrabFocus{position:fixed;inset:0;z-index:99999;background:#e9f3fa;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}"+
"#jarrabFocusHead{position:sticky;top:0;z-index:100;display:flex;align-items:center;gap:10px;background:#0b6e63;color:#fff;padding:8px 12px;box-shadow:0 6px 18px rgba(11,110,99,.35)}"+
"#jarrabFocusHead .jfTitle{font:900 16px/1.4 system-ui,Tahoma,sans-serif;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
"#jarrabFocusX{border:0;border-radius:999px;background:#dc2626;color:#fff;font:900 15px system-ui,Tahoma,sans-serif;padding:10px 18px;cursor:pointer;flex:none;box-shadow:0 4px 12px rgba(220,38,38,.45)}"+
"#jarrabFocusX:active{transform:scale(.96)}"+
"#jarrabFocusBody{max-width:920px;margin:0 auto;padding:10px 10px 28px;box-sizing:border-box}"+
"#jarrabFocus #paperArea{margin-top:0!important}"+
"#jarrabFocus #paperArea.examSheet #timerBar{top:64px}"+
"#jarrabFocus #simTimer{position:sticky;top:60px;z-index:90;margin:0 0 10px}"+
"#jarrabFocus #stage{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}"+
"#jarrabFocus #coverWrap,#jarrabFocus #dashboard,#jarrabFocus #pastPapers{display:none!important}"+
"#jarrabFocus #book{width:100%!important;max-width:none!important}"+
"#jarrabFocus #book .page{min-height:calc(100svh - 210px)!important}"+
"#jarrabFocus #nav{position:sticky;bottom:0;z-index:90;background:#e9f3fa;padding:8px 2px calc(8px + env(safe-area-inset-bottom))}"+
"#jarrabFocus #view-paper{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}"+
"#jarrabFocus #view-paper .paper{width:100%!important;max-width:none!important;box-sizing:border-box}"+
"#jarrabFocusBar{display:none;width:min(920px,calc(100% - 20px));margin:12px auto;box-sizing:border-box}"+
"#jarrabFocusBtn{display:block;width:100%;box-sizing:border-box;border:2px solid #084f47;border-radius:14px;background:#0b6e63;color:#fff;font:900 16px/1.5 system-ui,Tahoma,sans-serif;padding:12px 16px;cursor:pointer;box-shadow:0 6px 16px rgba(11,110,99,.35)}"+
"#jarrabFocusBtn:active{transform:scale(.99)}"+
"#jarrabFocusBtn:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}"+
"body.jarrabFocusing{overflow:hidden!important}"+
"body.jarrabFocusing #jarrabFocusBar{display:none!important}";
document.head.appendChild(st);

function nodes(){
 var list=[];
 if(slug==="arabic"){list=["simTimer","stage","nav"];}
 else if(slug==="english"){list=["simTimer","view-paper"];}
 else{list=["paperArea"];}
 return list.map(function(id){return document.getElementById(id)}).filter(Boolean);
}
function paperReady(){
 if(slug==="arabic"){var b=document.getElementById("book"),r=document.getElementById("review");
  return !!(((b&&b.children.length&&getComputedStyle(b).display!=="none")||
   (r&&r.classList.contains("open"))));}
 if(slug==="english"){var v=document.getElementById("view-paper");
  return !!(v&&v.querySelector("article.item")&&getComputedStyle(v).display!=="none");}
 var a=document.getElementById("paperArea");
 return !!(a&&a.querySelector("article.card"));
}
var overlay=null,moved=[],savedScroll=0,pendingScroll=null,pendingAt=0,savedFocusScroll=0;
function enter(){
 if(overlay||!paperReady())return false;
 var ns=nodes();if(!ns.length)return false;
 savedScroll=(pendingScroll!==null&&Date.now()-pendingAt<3000)?pendingScroll:(window.scrollY||0);
 pendingScroll=null;
 if(window.__jarrabRestore){window.__jarrabRestore();setTimeout(window.__jarrabRestore,700);}
 overlay=document.createElement("div");overlay.id="jarrabFocus";
 overlay.setAttribute("role","dialog");overlay.setAttribute("aria-label","ورقة الاختبار ملء الشاشة");
 var head=document.createElement("div");head.id="jarrabFocusHead";
 head.innerHTML='<span class="jfTitle">📝 '+NAMES[slug]+' — ورقة الاختبار</span>';
 var x=document.createElement("button");x.id="jarrabFocusX";x.type="button";
 x.textContent="✕ خروج";x.setAttribute("aria-label","الخروج من وضع تركيز الورقة");
 x.onclick=exit;head.appendChild(x);
 var body=document.createElement("div");body.id="jarrabFocusBody";
 overlay.appendChild(head);overlay.appendChild(body);
 moved=ns.map(function(n){
  var ph=document.createComment("jarrab-focus-anchor");
  n.parentNode.insertBefore(ph,n);
  body.appendChild(n);
  return {node:n,ph:ph};
 });
 document.body.appendChild(overlay);
 document.body.classList.add("jarrabFocusing");
 if(typeof refreshBar==="function")refreshBar();
 overlay.scrollTop=savedFocusScroll||0;
 return true;
}
function exit(){
 if(!overlay)return;
 savedFocusScroll=overlay.scrollTop||0;
 var firstNode=moved.length?moved[0].node:null;
 moved.forEach(function(m){
  if(m.ph.parentNode)m.ph.parentNode.insertBefore(m.node,m.ph);
  if(m.ph.parentNode)m.ph.parentNode.removeChild(m.ph);
 });
 moved=[];
 overlay.parentNode&&overlay.parentNode.removeChild(overlay);
 overlay=null;
 document.body.classList.remove("jarrabFocusing");
 if(typeof refreshBar==="function")refreshBar();
 var targetY=savedScroll;
 if(savedFocusScroll>50&&firstNode){targetY=Math.max(0,firstNode.getBoundingClientRect().top+(window.scrollY||0)+savedFocusScroll-64);}
 window.scrollTo(0,targetY);
 /* ثبّت موضع ما قبل الدخول لحظة قصيرة: إعادة إدراج الورقة وشريط
    التركيز وإزاحات المادة نفسها كانت تنقل الطالب مئات البكسلات عن
    مكانه (فحص لمس 2027-01-02). يتوقف فوراً لو لمس الطالب الشاشة. */
 var pinY=targetY,pinN=0,pinIv=setInterval(function(){
  if(Math.abs((window.scrollY||0)-pinY)>2)window.scrollTo(0,pinY);
  if(++pinN>10)clearInterval(pinIv);
 },60);
 var pinCancel=function(){clearInterval(pinIv)};
 window.addEventListener("touchstart",pinCancel,{once:true,passive:true});
 window.addEventListener("wheel",pinCancel,{once:true,passive:true});
}
window.__jarrabFocusEnter=enter;window.__jarrabFocusExit=exit;
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".flipBtn");if(!b)return;
 var card=b.closest(".rcard");if(!card)return;
 setTimeout(function(){if(card.classList.contains("flipped"))
  card.scrollIntoView({block:"start",behavior:"smooth"})},820);
},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")exit();});

/* شريط تركيز داخل تدفق الصفحة للرجوع بعد الخروج: يُدرج قبل الورقة
   نفسها فيدفع المحتوى لأسفل ولا يغطي أي نص، ويظهر فقط وورقة مفتوحة
   وخارج وضع التركيز. المرساة: العربية قبل الكتاب داخل المسرح (قائمتها
   ومؤقّتها ثابتان أعلى الشاشة فأي موضع قبلهما يختفي خلفهما)،
   والإنجليزية قبل الورقة بعد المؤقّت اللاصق، وباقي المواد قبل منطقة
   الورقة. لا يُعاد إدراجه أثناء التركيز حتى لا ينتقل داخل الطبقة
   (وفي العربية ينتقل مع المسرح لكنه مخفي بقاعدة jarrabFocusing). */
var fbar=document.createElement("div");
fbar.id="jarrabFocusBar";
var fbtn=document.createElement("button");
fbtn.id="jarrabFocusBtn";fbtn.type="button";fbtn.textContent="⛶ تركيز الورقة";
fbtn.setAttribute("aria-label","فتح ورقة الاختبار ملء الشاشة");
fbtn.onclick=function(){enter()};
fbar.appendChild(fbtn);
function placeBar(){
 var anchor=null;
 if(slug==="arabic")anchor=document.getElementById("book")||document.getElementById("stage");
 else if(slug==="english")anchor=document.getElementById("view-paper")||document.getElementById("simTimer");
 else anchor=document.getElementById("paperArea");
 if(!anchor||!anchor.parentNode)return false;
 if(fbar.parentNode!==anchor.parentNode||fbar.nextSibling!==anchor)
  anchor.parentNode.insertBefore(fbar,anchor);
 return true;
}
function refreshBar(){
 if(!fbar)return;
 var show=!overlay&&paperReady()&&placeBar();
 fbar.style.display=show?"block":"none";
}
refreshBar();
setInterval(refreshBar,700);

/* الدخول التلقائي عند بدء المحاكاة أو فتح ورقة، والضغط على الورقة نفسها */
document.addEventListener("click",function(e){
 if(overlay)return;
 var t=e.target;
 var trigger=t.closest&&t.closest("#jarrabExamStart,#paperList .paperBtn,#openBtn,.jarrabArExamBtn,"+
  '[data-menu="sim"],#menu [data-view="paper"]');
 if(trigger){pendingScroll=window.scrollY||0;pendingAt=Date.now();setTimeout(enter,500);setTimeout(enter,1200);return;}
 var interactive=t.closest&&t.closest("button,input,textarea,select,a,label,.opt,.revealBtn");
 if(!interactive&&t.closest&&t.closest(".examHead,.paperhead,#book .page,#paperArea"))enter();
},true);
})();

/* ---------- اختبارات الأعوام السابقة من زاويتي الرسمية (مصطفى) ----------
   توسيع مركزي: كل ما في مكتبة زاويتي لوزارة التعليم للثاني عشر
   (2023/2024 إلى 2025/2026، دبلوم التعليم العام) بروابط رسمية فقط،
   الفصل الثاني منفصل، ولا تكرار لرابط موجود أصلاً في الصفحة. */
(function(){
"use strict";if(window.__jarrabPast)return;window.__jarrabPast=1;
var DATA={"math-basic":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/626/show/933",""],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/515/show/1008",""],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/404/show/1127",""],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/404/show/1128",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/566/show/1073","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/458/show/1237","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"math-advanced":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/627/show/934",""],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/516/show/1009",""],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/405/show/1129",""],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/405/show/1130",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/567/show/1074","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/459/show/1238","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"arabic":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/634/show/931","ملف 2025/2026 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني داخل الملف نفسه؛ نموذج 2023/2024 دور أول ومواصفاته مختلفة (سؤال حفظ) — انظر متن الملف أعلاه"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/522/show/1006","ملف 2025/2026 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني داخل الملف نفسه؛ نموذج 2023/2024 دور أول ومواصفاته مختلفة (سؤال حفظ) — انظر متن الملف أعلاه"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/411/show/1123","ملف 2025/2026 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني داخل الملف نفسه؛ نموذج 2023/2024 دور أول ومواصفاته مختلفة (سؤال حفظ) — انظر متن الملف أعلاه"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/411/show/1124",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/573/show/1071","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/465/show/1235","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"history":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/621/show/949","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني؛ فئة 2024/2025 باسم «التاريخ» وفئة 2023/2024 باسم «التاريخ (العالم من حولي) - الظاهرة» في زاويتي"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/509/show/1026","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني؛ فئة 2024/2025 باسم «التاريخ» وفئة 2023/2024 باسم «التاريخ (العالم من حولي) - الظاهرة» في زاويتي"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/399/show/1149","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ+نموذج إجابة الدور الثاني؛ فئة 2024/2025 باسم «التاريخ» وفئة 2023/2024 باسم «التاريخ (العالم من حولي) - الظاهرة» في زاويتي"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/399/show/1150",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/562/show/1083","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/454/show/1247","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"biology":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/620/show/935","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ في ملف واحد؛ أوزان 2023/2024 مختلفة"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/508/show/1010","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ في ملف واحد؛ أوزان 2023/2024 مختلفة"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/398/show/1131","ملف 2024/2025 قُرئ سابقاً: دور أول+دور ثانٍ في ملف واحد؛ أوزان 2023/2024 مختلفة"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/398/show/1132",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/561/show/1075","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/453/show/1239","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"social-studies":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/639/show/948","فئتا 2024/2025 و2023/2024 فصل أول باسم «الدراسات الاجتماعية» في زاويتي لا «هذا وطني»؛ لا يُجزم تطابق منهجهما مع «هذا وطني» الحالي دون قراءة الملفين — تُعرض بشارة تحذير"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/512/show/1025","فئتا 2024/2025 و2023/2024 فصل أول باسم «الدراسات الاجتماعية» في زاويتي لا «هذا وطني»؛ لا يُجزم تطابق منهجهما مع «هذا وطني» الحالي دون قراءة الملفين — تُعرض بشارة تحذير"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/402/show/1147","فئتا 2024/2025 و2023/2024 فصل أول باسم «الدراسات الاجتماعية» في زاويتي لا «هذا وطني»؛ لا يُجزم تطابق منهجهما مع «هذا وطني» الحالي دون قراءة الملفين — تُعرض بشارة تحذير"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/402/show/1148",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/577/show/1082","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/469/show/1246","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"physics":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/630/show/937","2023/2024 فيها أيضاً امتحان تجريبي ونموذجه منفصلين (أدناه)"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/518/show/1012","2023/2024 فيها أيضاً امتحان تجريبي ونموذجه منفصلين (أدناه)"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/407/show/1135","2023/2024 فيها أيضاً امتحان تجريبي ونموذجه منفصلين (أدناه)"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/407/show/1136",""],["2023/2024","امتحان تجريبي (ليس نهائياً)","https://home.moe.gov.om/ar/zawity/407/show/1138",""],["2023/2024","نموذج إجابة التجريبي","https://home.moe.gov.om/ar/zawity/407/show/1137",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/569/show/1077","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/461/show/1241","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"environmental-science":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/628/show/938","زاويتي لا تعرض العلوم البيئية في دبلوم التعليم العام إلا 2025/2026 فصل أول؛ لا ملف لها 2024/2025 ولا 2023/2024 ولا فصل ثانٍ في أي عام معروض (المادة السابقة «العلوم والبيئة» مسار/منهج مختلف) — لا بديل رسمي آخر مثبت هنا"]],"s2":[],"x":[]},"english":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/633/show/939","تسجيلات الاستماع الرسمية منفصلة أدناه"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/521/show/1013","تسجيلات الاستماع الرسمية منفصلة أدناه"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/410/show/1139","تسجيلات الاستماع الرسمية منفصلة أدناه"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/410/show/1140",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/572/show/1078","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/464/show/1242","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[["2025/2026","تسجيل استماع","https://home.moe.gov.om/ar/zawity/633/show/940",""],["2025/2026","تسجيل استماع","https://home.moe.gov.om/ar/zawity/633/show/941",""],["2024/2025","تسجيل استماع","https://home.moe.gov.om/ar/zawity/521/show/1014",""],["2024/2025","تسجيل استماع","https://home.moe.gov.om/ar/zawity/521/show/1015",""],["2023/2024","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1321","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"],["2024/2025","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1322","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"],["2025/2026","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1323","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"],["2023/2024","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1324","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"],["2024/2025","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1325","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"],["2025/2026","تسجيل استماع (Grad 12cor)","https://home.moe.gov.om/ar/zawity/633/show/1326","قد يطابق تسجيل الدور نفسه أعلاه؛ يُتحقق قبل العرض المكرر"]]},"chemistry":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/631/show/936",""],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/519/show/1011",""],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/408/show/1133",""],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/408/show/1134",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/570/show/1076","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/462/show/1240","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"islamic":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/622/show/932","رابط ملف أسئلة 2023/2024 المفرد غير مثبت (تعذر فتحه بحد الطلبات)؛ صفحة فئته الرسمية مثبتة وفيها الملفان، فلا يُخترع رابط"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/510/show/1007","رابط ملف أسئلة 2023/2024 المفرد غير مثبت (تعذر فتحه بحد الطلبات)؛ صفحة فئته الرسمية مثبتة وفيها الملفان، فلا يُخترع رابط"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/400","رابط ملف أسئلة 2023/2024 المفرد غير مثبت (تعذر فتحه بحد الطلبات)؛ صفحة فئته الرسمية مثبتة وفيها الملفان، فلا يُخترع رابط"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/400/show/1126",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/563/show/1072","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/455/show/1236","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]},"geography":{"s1":[["2025/2026","امتحان","https://home.moe.gov.om/ar/zawity/623/show/950","فئة 2024/2025 باسم «الجغرافيا» في زاويتي؛ ورقتها قُرئت سابقاً ببنية الجغرافيا والتقنيات الحديثة"],["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/511/show/1027","فئة 2024/2025 باسم «الجغرافيا» في زاويتي؛ ورقتها قُرئت سابقاً ببنية الجغرافيا والتقنيات الحديثة"],["2023/2024","أسئلة","https://home.moe.gov.om/ar/zawity/401/show/1151","فئة 2024/2025 باسم «الجغرافيا» في زاويتي؛ ورقتها قُرئت سابقاً ببنية الجغرافيا والتقنيات الحديثة"],["2023/2024","نموذج إجابة","https://home.moe.gov.om/ar/zawity/401/show/1152",""]],"s2":[["2024/2025","امتحان","https://home.moe.gov.om/ar/zawity/564/show/1084","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"],["2023/2024","امتحان","https://home.moe.gov.om/ar/zawity/456/show/1248","فصل ثانٍ — موضوعات مختلفة عن الفصل الأول، يُعرض منفصلاً"]],"x":[]}};
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"";
var D=DATA[slug];if(!D)return;
var st=document.createElement("style");
st.textContent="#jarrabPastBox{margin:14px 0;padding:14px;border:2px solid #0b6e63;border-radius:18px;background:#f2fbf8;color:#123}"+
"#jarrabPastBox h3{margin:0 0 6px;font-size:19px;color:#0b6e63}"+
"#jarrabPastBox .jpNote{font-size:13px;color:#345;margin:0 0 10px;line-height:1.8}"+
"#jarrabPastBox .jpRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:9px 10px;margin:7px 0;background:#fff;border:1px solid #cfe6df;border-radius:12px}"+
"#jarrabPastBox .jpYear{font-weight:900;color:#0b6e63}"+
"#jarrabPastBox .jpKind{font-weight:700}"+
"#jarrabPastBox a.jpBtn{margin-inline-start:auto;background:#0b6e63;color:#fff!important;text-decoration:none;font-weight:900;padding:9px 16px;border-radius:999px}"+
"#jarrabPastBox .jpWarn{flex-basis:100%;font-size:12.5px;color:#8a5a00;line-height:1.7}"+
"#jarrabPastBox h4{margin:14px 0 4px;color:#7c4a03;font-size:16px}";
document.head.appendChild(st);
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function build(){
 var host=document.getElementById("pastList")||document.getElementById("pastBody")||document.getElementById("view-past");
 if(!host||document.getElementById("jarrabPastBox"))return false;
 var existing={};document.querySelectorAll("a[href]").forEach(function(a){existing[a.href]=1});
 function rows(list){
  return list.filter(function(r){return !existing[r[2]]}).map(function(r){
   return '<div class="jpRow"><span class="jpYear">'+esc(r[0])+'</span><span class="jpKind">'+esc(r[1])+'</span>'+
   '<a class="jpBtn" target="_blank" rel="noopener" href="'+esc(r[2])+'">افتح من زاويتي الرسمية ↗</a>'+
   (r[3]?'<span class="jpWarn">⚠ '+esc(r[3])+'</span>':"")+"</div>"}).join("");
 }
 var s1=rows(D.s1),x=rows(D.x),s2=rows(D.s2);
 var total=D.s1.length+D.x.length;
 var box=document.createElement("div");box.id="jarrabPastBox";
 box.innerHTML="<h3>🗂 كل اختبارات الأعوام السابقة من زاويتي الرسمية</h3>"+
 '<p class="jpNote">المصدر الرئيسي: مكتبة زاويتي — وزارة التعليم (الصف الثاني عشر، أعوام 2023/2024 إلى 2025/2026، وهي كل ما تعرضه زاويتي). فصل أول: '+total+' ملفاً رسمياً'+(s1||x?"":" — وكلها معروضة أعلاه أصلاً")+'.</p>'+
 s1+x+
 (s2?'<h4>فصل ثانٍ (منفصل — موضوعات مختلفة، للاطلاع فقط)</h4>'+s2:"");
 host.appendChild(box);return true;
}
if(!build()){var n=0,t=setInterval(function(){if(build()||++n>40)clearInterval(t)},500)}
})();

/* ---------- إصلاح أزرار الاختيارات (مصطفى 2027-01-01): قواعد المظهر الهادئ
   وشكل الورقة أعلاه كانت تفرض خلفية بيضاء بـ!important على .opt فتغطي
   ألوان الصح/الغلط/المختار في كل المواد، فيضغط الطالب ولا يرى أي أثر.
   هذه القواعد أخيرة وبأولوية أعلى: الصح أخضر بعلامة ✓ والغلط أحمر بـ✗. */
(function(){
 var st=document.createElement("style");st.id="jarrabOptFix";
 st.textContent=
 ".opt,.ropt{cursor:pointer!important;-webkit-tap-highlight-color:rgba(22,163,74,.28);touch-action:manipulation}"+
 ".opt:active,.ropt:active{transform:scale(.985)}"+
 "#paperArea.examSheet .opt.sel,body .opt.sel,body .ropt.sel{background:#fef3c7!important;border:2.5px solid #f59e0b!important;color:#7c4a03!important}"+
 "#paperArea.examSheet .opt.right,#paperArea.examSheet .opt.correct,body .opt.right,body .opt.correct,body .ropt.correct{background:#dcfce7!important;border:2.5px solid #16a34a!important;color:#14532d!important;font-weight:800!important;opacity:1!important}"+
 "#paperArea.examSheet .opt.wrong,body .opt.wrong,body .ropt.wrong{background:#fee2e2!important;border:2.5px solid #dc2626!important;color:#7f1d1d!important;font-weight:800!important;opacity:1!important}"+
 ".opt.right::after,.opt.correct::after,.ropt.correct::after{content:' ✓';color:#16a34a;font-weight:900}"+
 ".opt.wrong::after,.ropt.wrong::after{content:' ✗';color:#dc2626;font-weight:900}"+
 ".opt.right:disabled,.opt.correct:disabled,.ropt.correct:disabled{color:#14532d!important;-webkit-text-fill-color:#14532d!important;opacity:1!important}"+
 ".opt.wrong:disabled,.ropt.wrong:disabled{color:#7f1d1d!important;-webkit-text-fill-color:#7f1d1d!important;opacity:1!important}"+
 "textarea{color:#10283f!important;-webkit-text-fill-color:#10283f!important;font-size:17px;caret-color:#0a5c2e}"+
 "textarea:focus{outline:3px solid #7dd3fc!important;outline-offset:1px}";
 (document.head||document.documentElement).appendChild(st);
})();

/* ---------- أماكن كتابة حقيقية للعربية والإنجليزية (مصطفى: راجع أماكن
   الكتابة بتجربة بشرية): كانت خطوطاً شكلية/ورقة خارجية فقط بلا كتابة على
   الشاشة، بخلاف باقي المواد. تُحقن مساحة كتابة فعلية تُحفظ تلقائياً
   بنظام الحفظ نفسه، مع بقاء خيار الورقة الخارجية. */
(function(){
 function inject(){
  document.querySelectorAll(".writeBox .answerLines:not([data-jarrab-write])").forEach(function(el){
   el.dataset.jarrabWrite="1";
   var ta=document.createElement("textarea");
   ta.className="jarrabWrite";ta.rows=4;
   ta.placeholder="اكتب إجابتك هنا (اختياري) أو في ورقة خارجية…";
   ta.setAttribute("aria-label","مساحة كتابة الإجابة");
   ta.style.cssText="width:100%;box-sizing:border-box;min-height:110px;border:1.5px solid #b9a67f;border-radius:10px;padding:8px 12px;font:inherit;font-size:17px;line-height:1.9;background:repeating-linear-gradient(#fffdf7,#fffdf7 33px,#e7dcc3 34px)";
   el.replaceWith(ta);
   var wb=ta.closest(".writeBox");
   var fb=wb&&wb.parentElement?wb.parentElement.querySelector(".flipBtn"):null;
   if(fb&&/ورقة خارجية/.test(fb.textContent))fb.textContent="👁 اعرض الإجابة (اختياري) — كتبت إجابتي";
  });
  document.querySelectorAll(".writeFirst:not([data-jarrab-write])").forEach(function(el){
   el.dataset.jarrabWrite="1";
   var card=el.closest("article,section,div");
   var isWriting=card&&/Writing/.test(card.textContent||"");
   var ta=document.createElement("textarea");
   ta.className="jarrabWrite";ta.dir="ltr";ta.rows=isWriting?8:4;
   ta.placeholder="Write your answer here (optional) or on external paper…";
   ta.setAttribute("aria-label","Write your answer here");
   ta.style.cssText="display:block;width:100%;box-sizing:border-box;min-height:"+(isWriting?180:100)+"px;margin:10px 0;border:1.5px solid #9fb8cc;border-radius:10px;padding:8px 12px;font:inherit;font-size:17px;line-height:1.8;text-align:left;background:repeating-linear-gradient(#fff,#fff 33px,#d7e6ee 34px)";
   var btn=el.querySelector("button");
   if(btn){el.insertBefore(ta,btn);
    if(/ورقة خارجية/.test(btn.textContent))btn.textContent="👁 اعرض الإجابة (اختياري) — كتبت إجابتي";
   }else el.appendChild(ta);
  });
 }
 inject();
 var pending=false;
 new MutationObserver(function(){
  if(pending)return;pending=true;
  setTimeout(function(){pending=false;inject()},250);
 }).observe(document.body,{childList:true,subtree:true});
 setInterval(inject,3000);
})();

/* ---------- إصلاح تغطية المحتوى في العربية (مصطفى) ----------
   القائمة الرئيسية والمؤقّت كانا position:fixed فيغطيان زر الورقة
   الكاملة والمحتوى مع التمرير. صارا داخل تدفق الصفحة يدفعان المحتوى
   ولا يغطيان أي كلام، وأُلغيت حشوات التعويض العلوية. داخل وضع
   التركيز يبقى المؤقّت لاصقاً كما هو بقاعدة #jarrabFocus الأقوى. */
(function(){
"use strict";
if(!document.getElementById("mainMenu"))return;
var st=document.createElement("style");
st.textContent=
"#mainMenu{position:static!important}"+
"#simTimer{position:static!important}"+
"#crumbBar{position:static!important}"+
"#stage,body.simTimerOn #stage{padding-top:12px!important}"+
"#intro{padding-top:16px!important}"+
"#jarrabFocus #simTimer{position:sticky!important;top:60px!important}";
document.head.appendChild(st);
})();

/* ---------- العربية موحدة مع باقي المواد (مصطفى) ----------
   كانت العربية مختلفة: «أوراق المحاكاة» تفتح مراجعة مخلوطة مفردة
   مفردة (PAGE=1) فلا تُجلب الورقة كما في الاختبار ولا يظهر عدد
   الاختبارات. الآن كباقي المواد بالضبط: قائمة اختبارات واضحة
   (اختبار 1..40 من بيانات الصفحة نفسها)، وكل اختبار ورقة كاملة
   واحدة متصلة 36 مفردة/70 درجة بأقسام الفروع وأوزانها
   (مطالعة 13 · أدب 20 · نحو وصرف 25 · بلاغة 12) وترويسة الورقة
   ومؤقّتها وتركيزها ملء الشاشة، مع بقاء الكتاب التفاعلي والمراجعة
   والاختبارات السابقة ولوحة التقدم كما هي. البطاقات نفسها تُجمّع
   من عرض المفردة الواحدة فتبقى خياراتها وتصحيحها وكتابتها وحفظها. */
(function(){
"use strict";
if(window.__jarrabArabicExams)return;
var review=document.getElementById("review"),sel=document.getElementById("rExam"),
    cardsBox=document.getElementById("rCards"),headBox=document.getElementById("rPaperHead");
if(!review||!sel||!cardsBox||!headBox||!document.querySelector('[data-menu="papers"]'))return;
window.__jarrabArabicExams=1;
var nums=[].slice.call(sel.options).map(function(o){return o.value})
  .filter(function(v){return /^\d+$/.test(v)}).map(Number).sort(function(a,b){return a-b});
if(!nums.length)return;
var COUNT=nums.length,builtFor="",building=false;
var st=document.createElement("style");st.id="jarrabArabicExamsCss";
st.textContent=
"#jarrabArExams{order:2;background:#fff;border:2.5px solid #16324f;border-radius:14px;padding:14px;margin:14px 0;box-shadow:0 14px 32px rgba(22,50,79,.14)}"+
"#jarrabArExams h3{margin:0 0 6px;font-size:21px;color:#16324f}"+
"#jarrabArExams p{margin:0 0 12px;font-weight:800;color:#33536e;line-height:1.9}"+
"#jarrabArGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}"+
"#jarrabArChange{display:none;width:100%;min-height:48px;border:0;border-radius:12px;background:#16324f;color:#fff;font:900 16px system-ui,Tahoma,sans-serif;cursor:pointer;margin-top:8px}"+
"#review.jarrabArExamMode:not(.jarrabArListMode) #jarrabArExams p{display:none}"+
"#review.jarrabArExamMode:not(.jarrabArListMode) #jarrabArGrid{display:none}"+
"#review.jarrabArExamMode:not(.jarrabArListMode) #jarrabArExams.showGrid #jarrabArGrid{display:grid;margin-top:10px}"+
"#review.jarrabArExamMode:not(.jarrabArListMode) #jarrabArChange{display:block}"+
".jarrabArExamBtn{border:2px solid #177a63;border-radius:14px;background:linear-gradient(135deg,#ecfdf5,#e0f2fe);color:#0b3b4f;font:900 17px/1.6 system-ui,Tahoma,sans-serif;padding:12px 8px;cursor:pointer;min-height:64px}"+
".jarrabArExamBtn small{display:block;font-size:12.5px;font-weight:800;color:#33536e}"+
".jarrabArExamBtn.on{background:linear-gradient(120deg,#1d6fb8,#177a63);color:#fff;border-color:#0b4f6e}"+
".jarrabArExamBtn.on small{color:#e8f6ff}"+
"#review.jarrabArExamMode>details{display:none!important}"+
"#review.jarrabArExamMode #rCards,#review.jarrabArExamMode .rpager{display:none!important}"+
"#review.jarrabArListMode #rPaperHead{display:none!important}"+
"#jarrabArSheet{order:4;background:#fff;border:2.5px solid #16324f;border-radius:8px;padding:6px 14px 18px;margin-top:14px;box-shadow:0 18px 40px rgba(22,50,79,.18);color:#10283f}"+
"#jarrabArSheet .jarrabArSec{background:#16324f;color:#fff;font-weight:900;font-size:18px;border-radius:8px;padding:10px 14px;margin:22px 0 6px;line-height:1.7}"+
"#jarrabArSheet .jarrabArSec small{display:block;font-size:13.5px;font-weight:800;color:#cfe6ff}"+
"#jarrabArSheet table{width:100%;border-collapse:collapse;margin:10px 0 4px;font-weight:800}"+
"#jarrabArSheet th,#jarrabArSheet td{border:1.5px solid #16324f;padding:7px 10px;text-align:right}"+
"#jarrabArSheet td:last-child,#jarrabArSheet th:last-child{text-align:center;width:90px}"+
"#jarrabArSheet .jarrabArName{display:flex;gap:18px;flex-wrap:wrap;margin-top:12px;font-weight:800}"+
"#jarrabArSheet .jarrabArName span{border-bottom:1.5px dotted #16324f;flex:1;min-width:150px;padding-bottom:4px}"+
"#jarrabArSheet .rcard{margin:0!important;border-bottom:1.5px solid #c9d8e4;padding:14px 2px}"+
"#jarrabArSheet .examEnd{text-align:center;font-weight:900;font-size:19px;border-top:3px double #16324f;padding:16px 0 6px;margin-top:18px}"+
"#jarrabArSheet .examNote{text-align:center;color:#43586b;font-size:12.5px;font-weight:700;margin:8px 0}"+
"#jarrabArSheet .jarrabArNext{display:block;width:100%;min-height:56px;border:0;border-radius:14px;background:linear-gradient(120deg,#1d6fb8,#177a63);color:#fff;font:900 17px system-ui,Tahoma,sans-serif;cursor:pointer;margin-top:12px}"+
"#jarrabArSheet .jarrabArNext:disabled{background:#94a3b8;cursor:default}";
document.head.appendChild(st);

var papersBtn=document.querySelector('[data-menu="papers"]');
papersBtn.textContent="📝 محاكاة ورقة الاختبار ("+COUNT+" اختباراً)";
var simBtn=document.querySelector('[data-menu="sim"]');
if(simBtn)simBtn.textContent="📖 الكتاب التفاعلي — محاكاة 1";
var startBtn=document.getElementById("jarrabExamStart");
if(startBtn)startBtn.innerHTML="📝 محاكاة ورقة الاختبار الحقيقية — ابدأ الآن"+
 "<small>اللغة العربية · "+COUNT+" اختباراً كاملاً · كل اختبار 36 مفردة · 70 درجة · مؤقّت 3 ساعات</small>";

var panel=document.createElement("div");panel.id="jarrabArExams";panel.style.display="none";
panel.innerHTML="<h3>📝 اختر اختبارك — "+COUNT+" اختباراً كاملاً</h3>"+
 '<button type="button" id="jarrabArChange">🔄 تغيير الاختبار — عرض القائمة كلها</button>'+
 "<p>كل اختبار ورقة واحدة كاملة كما في الاختبار الحقيقي: 36 مفردة · 70 درجة · ثلاث ساعات بالمؤقّت · "+
 "مطالعة 13 + أدب ونصوص 20 + نحو وصرف 25 + بلاغة 12. اضغط رقم الاختبار فتفتح ورقته كاملة.</p>"+
 '<div id="jarrabArGrid">'+nums.map(function(n){
  return '<button type="button" class="jarrabArExamBtn" data-ar-exam="'+n+'">📝 اختبار '+n+
   "<small>36 مفردة · 70 درجة · 3 ساعات</small></button>"}).join("")+"</div>";
headBox.parentNode.insertBefore(panel,headBox);
var sheet=document.createElement("div");sheet.id="jarrabArSheet";sheet.style.display="none";
headBox.parentNode.insertBefore(sheet,headBox.nextSibling);

var h2=review.querySelector("h2"),sub=review.querySelector(".rsub");
var origH2=h2?h2.textContent:"",origSub=sub?sub.innerHTML:"";
function mode(){
 if(!review.classList.contains("open"))return "";
 if(sel.value==="papers")return "list";
 if(/^\d+$/.test(sel.value))return "exam";
 return "";
}
function clearFilters(){
 ["rBranch","rType","rTopic","rKind"].forEach(function(id){
  var el=document.getElementById(id);if(el)el.value="";});
 var q=document.getElementById("rSearch");if(q)q.value="";
}
function examItems(n){
 try{return (BANK.items||[]).filter(function(i){return String(i.exam)===String(n)})}
 catch(e){return []}
}
function buildSheet(n){
 if(building||builtFor===String(n))return;
 var items=examItems(n);
 if(items.length!==36)return;
 /* تأكد أن عرض المفردة الواحدة على هذا الاختبار وحده بلا فلاتر */
 var rc=document.getElementById("rResultCount");
 if(!rc||rc.textContent.indexOf("36")<0){
  clearFilters();sel.value=String(n);
  sel.dispatchEvent(new Event("change",{bubbles:true}));
 }
 building=true;
 var frag=document.createDocumentFragment();
 var marks={"المطالعة":0,"الأدب والنصوص":0,"النحو والصرف":0,"البلاغة":0};
 items.forEach(function(it){
  var k=it.branch.indexOf("الأدب")===0?"الأدب والنصوص":it.branch;
  if(k in marks)marks[k]+=it.marks;
 });
 var top=document.createElement("div");
 top.innerHTML='<div class="jarrabArName"><span>اسم الطالب: </span><span>الشعبة: </span></div>'+
  '<table><tr><th>توزيع الدرجات حسب الفروع</th><th>الدرجة</th></tr>'+
  Object.keys(marks).map(function(k){
   return "<tr><td>"+k+"</td><td>"+marks[k]+"</td></tr>"}).join("")+
  "<tr><td><b>المجموع</b></td><td><b>70</b></td></tr></table>";
 frag.appendChild(top);
 var ORD=["أولاً","ثانياً","ثالثاً","رابعاً","خامساً"],secIdx=-1,lastBranch=null,seenText={};
 var prevBtn=document.getElementById("rPrev"),nextBtn=document.getElementById("rNext");
 var oldScroll=cardsBox.scrollIntoView;
 cardsBox.scrollIntoView=function(){};
 var oldSound=null;
 try{oldSound=soundOn;soundOn=false;}catch(e){}
 try{
  for(var i=0;i<items.length;i++){
   var card=cardsBox.querySelector(".rcard");
   if(!card)break;
   var it=items[i];
   if(it.branch!==lastBranch){
    lastBranch=it.branch;secIdx++;
    var sec=document.createElement("div");sec.className="jarrabArSec";
    var branchMarks=items.filter(function(x){return x.branch===it.branch})
      .reduce(function(a,x){return a+x.marks},0);
    sec.innerHTML=(ORD[secIdx]||"")+" : "+it.branch+" ("+branchMarks+" درجة)"+
     "<small>"+(it.textId?"اقرأ النص الآتي ثم أجب عن المفردات التي تليه. ":"")+
     "أجب عن جميع مفردات هذا الفرع، ودرجة كل مفردة بجانبها.</small>";
    frag.appendChild(sec);
   }
   var clone=card.cloneNode(true);
   clone.classList.remove("highlight");
   var badge=clone.querySelector(".examBadge");if(badge)badge.remove();
   var qnum=clone.querySelector(".qnum");
   if(qnum)qnum.textContent="المفردة "+(i+1)+" من 36";
   var textKey=it.textId||it.context||"";
   if(textKey&&seenText[textKey]){
    var dup=clone.querySelector(".rtext,.rcontext");if(dup)dup.remove();
   }else if(textKey)seenText[textKey]=1;
   frag.appendChild(clone);
   if(i<items.length-1&&nextBtn&&!nextBtn.disabled)nextBtn.click();
  }
  for(var j=0;j<items.length-1;j++){
   if(prevBtn&&!prevBtn.disabled)prevBtn.click();else break;
  }
 }finally{
  cardsBox.scrollIntoView=oldScroll;
  try{if(oldSound!==null)soundOn=oldSound;}catch(e){}
 }
 var end=document.createElement("div");end.className="examEnd";
 end.innerHTML="انتهت الأسئلة — مجموع الدرجات: 70 درجة"+
  '<div class="examNote">محاكاة تدريبية بمواصفات الورقة وأوزانها وعدد مفرداتها — ليست ورقة رسمية صادرة عن الوزارة.</div>';
 frag.appendChild(end);
 if(n<COUNT){
  var nb=document.createElement("button");nb.type="button";nb.className="jarrabArNext";
  nb.textContent="الاختبار التالي: اختبار "+(n+1);
  nb.onclick=function(){
   var seq=headBox.querySelector("[data-next-exam]");
   if(seq&&!seq.disabled){seq.click();setTimeout(sync,80);}
  };
  frag.appendChild(nb);
 }
 sheet.innerHTML="";sheet.appendChild(frag);
 builtFor=String(n);building=false;
 assignWriteIds(n);
}
function assignWriteIds(n){
 var fields={};
 try{fields=(JSON.parse(localStorage.getItem("jarrab-state-arabic")||"{}").fields)||{}}catch(e){}
 sheet.querySelectorAll(".rcard").forEach(function(card){
  var rid=card.getAttribute("data-rid-card")||"";
  card.querySelectorAll("textarea").forEach(function(ta){
   if(!ta.id)ta.id="jarrabArWrite-"+n+"-"+rid;
   if(!ta.value&&fields[ta.id])ta.value=fields[ta.id];
  });
 });
 var seq=headBox.querySelector("[data-next-exam]");
 var nb=sheet.querySelector(".jarrabArNext");
 if(nb&&seq){
  nb.disabled=!!seq.disabled;
  nb.textContent=seq.disabled?
   "أكمل مفردات هذا الاختبار كلها ليُفتح الاختبار التالي":
   "✅ أنهيت هذا الاختبار — انتقل للاختبار التالي";
 }
}
function sync(){
 var m=mode();
 panel.style.display=m?"block":"none";
 review.classList.toggle("jarrabArExamMode",!!m);
 review.classList.toggle("jarrabArListMode",m==="list");
 if(!m){
  sheet.style.display="none";
  if(h2)h2.textContent=origH2;
  if(sub)sub.innerHTML=origSub;
  return;
 }
 if(h2)h2.textContent="📝 محاكاة ورقة الاختبار — اللغة العربية ("+COUNT+" اختباراً)";
 if(sub)sub.textContent=m==="list"?
  "اختر اختباراً من القائمة فتفتح ورقته كاملة كما في الاختبار الحقيقي: 36 مفردة · 70 درجة · ثلاث ساعات بالمؤقّت.":
  "أنت في اختبار "+sel.value+" من "+COUNT+" — ورقة كاملة واحدة: 36 مفردة · 70 درجة · ثلاث ساعات بالمؤقّت. اختر اختباراً آخر من القائمة في أي وقت.";
 panel.querySelectorAll(".jarrabArExamBtn").forEach(function(b){
  b.classList.toggle("on",m==="exam"&&b.getAttribute("data-ar-exam")===sel.value);
 });
 if(m==="list"){sheet.style.display="none";return;}
 buildSheet(+sel.value);
 sheet.style.display="block";
 assignWriteIds(+sel.value);
}
function openExam(n){
 clearFilters();sel.value=String(n);
 sel.dispatchEvent(new Event("change",{bubbles:true}));
 builtFor="";sync();
 setTimeout(function(){
  var target=headBox.getBoundingClientRect().top+(window.scrollY||0)-8;
  window.scrollTo({top:Math.max(0,target),behavior:"smooth"});
 },60);
}
panel.addEventListener("click",function(e){
 if(e.target.closest&&e.target.closest("#jarrabArChange")){
  panel.classList.toggle("showGrid");return;}
 var b=e.target.closest&&e.target.closest(".jarrabArExamBtn");
 if(b){panel.classList.remove("showGrid");openExam(+b.getAttribute("data-ar-exam"));}
});
if(startBtn)startBtn.onclick=function(){
 papersBtn.click();
 setTimeout(function(){openExam(nums[0])},80);
};
/* أرقام المفردات في ترويسة الورقة تودي لمفردتها داخل الورقة الكاملة */
document.addEventListener("click",function(e){
 if(mode()!=="exam")return;
 var pj=e.target.closest&&e.target.closest("[data-paper-jump]");
 if(!pj)return;
 e.preventDefault();e.stopPropagation();
 var card=sheet.querySelector('[data-rid-card="'+pj.getAttribute("data-paper-jump")+'"]');
 if(card)card.scrollIntoView({block:"center",behavior:"smooth"});
},true);
sel.addEventListener("change",function(){builtFor="";setTimeout(sync,60)});
document.addEventListener("click",function(e){
 if(e.target.closest&&e.target.closest('[data-menu="papers"],[data-menu="review"],[data-next-exam]'))
  setTimeout(sync,120);
});
sync();setInterval(sync,700);
})();

/* عدّ الأسئلة المحلولة — إجمالي فقط بلا أي بيانات شخصية.
   موضوعي: عند أول اختيار. كتابي: عند الكتابة في مساحة الإجابة أو كشف الإجابة
   (لا يمكن قياس الكتابة في ورقة خارجية). «حلّوا صح»: اختيار موضوعي صحيح من
   أول مرة أو تقييم ذاتي «إجابتي صحيحة». «راجعوا الإجابة»: كشف الإجابة النموذجية.
   كل سؤال يُحسب مرة واحدة لكل جهاز (مفتاحه محفوظ على الجهاز وحده، لا يُرسل)،
   والإرسال دفعات مجمعة بأعداد فقط. العدّ يبدأ من لحظة نشر هذا الملف مع
   عدّاد الخلفية الجديد، ولا أرقام رجعية. أحداث الإنهاء والصح/المراجعة القديمة
   (مرة بالجلسة) تُلغى هنا قبل خروجها فلا تُحسب ولا تظهر. */
(function(){
"use strict";
if(window.__jarrabAnswered)return;window.__jarrabAnswered=1;
var API="https://grade12-exams-counter.remosh137.workers.dev";
var SUBJECTS=["arabic","english","math-basic","math-advanced","history","biology","social-studies","physics","environmental-science","chemistry","islamic","geography"];
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"";
if(SUBJECTS.indexOf(slug)<0)slug="";
var of=window.fetch?window.fetch.bind(window):null;
if(of){window.fetch=function(u,o){try{
 var url=typeof u==="string"?u:(u&&u.url)||"";
 if(url.indexOf("grade12-exams-counter")>-1&&/\/hit(\?|$)/.test(url)&&o&&o.body){
  var b=JSON.parse(o.body);
  if(b.event==="finish"||b.event==="correct"||b.event==="review")
   return of(url.replace(/\/hit(\?.*)?$/,"/counts"),{cache:"no-store"});
 }}catch(e){}return of(u,o);};}
if(!slug||!of)return;
var SKEY="jarrab-answered-v1",PKEY="jarrab-answered-pending-v1";
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var seen=load(SKEY,{});if(!seen[slug])seen[slug]={a:{},c:{},r:{}};
["a","c","r"].forEach(function(k){if(!seen[slug][k])seen[slug][k]={}});
var pending=load(PKEY,{});if(!pending[slug])pending[slug]={answered:0,correctq:0,reviewq:0};
var EVENT={a:"answered",c:"correctq",r:"reviewq"},timer=null,flushing=false;
function flush(){
 if(flushing)return;
 var jobs=[];
 Object.keys(EVENT).forEach(function(k){var ev=EVENT[k],n=pending[slug][ev]|0;
  if(n>0)jobs.push([ev,Math.min(n,200)]);});
 if(!jobs.length)return;
 flushing=true;
 var left=jobs.length;
 jobs.forEach(function(job){
  of(API+"/hit",{method:"POST",headers:{"Content-Type":"application/json"},keepalive:true,
   body:JSON.stringify({event:job[0],subject:slug,n:job[1]})})
  .then(function(r){if(r.ok){pending[slug][job[0]]=Math.max(0,(pending[slug][job[0]]|0)-job[1]);save(PKEY,pending);}})
  .catch(function(){})
  .then(function(){if(--left===0){flushing=false;
   if(Object.keys(EVENT).some(function(k){return (pending[slug][EVENT[k]]|0)>0}))schedule(15000);}});
 });
}
function schedule(ms){if(timer)clearTimeout(timer);timer=setTimeout(flush,ms||4000);}
function mark(kind,key){
 if(!key||seen[slug][kind][key])return false;
 seen[slug][kind][key]=1;save(SKEY,seen);
 pending[slug][EVENT[kind]]=(pending[slug][EVENT[kind]]|0)+1;save(PKEY,pending);
 schedule(1500);return true;
}
function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36);}
function qkey(el){
 var card=el.closest?el.closest("article,.card,.item,[data-rid-card]"):null,id="";
 if(el.getAttribute)id=el.getAttribute("data-opt")||"";
 if(!id&&el.closest){var ro=el.closest("[data-rid]");
  if(ro)id=ro.getAttribute("data-rid")+(el.getAttribute("data-rsubkey")?":"+el.getAttribute("data-rsubkey"):"");}
 if(!id&&card&&card.getAttribute)id=card.getAttribute("data-rid-card")||"";
 if(!id&&card&&card.id&&/^item-/.test(card.id))id=card.id;
 if(!id&&el.getAttribute){var m=(el.getAttribute("onclick")||"").match(/pick\(this,\d+,\d+,'([^']+)'\)/);if(m)id=m[1];}
 if(id)return slug+":"+id;
 /* العربية: مفردة واحدة فيها جزئيات اختيارية متعددة داخل بطاقة واحدة
    (مثل مفردة الاستخراج 30-أ..30-هـ)، ولكل جزئية مجموعة .opts[data-group]
    مستقلة. المفتاح القديم كان بصمة نص البطاقة كلها فانهارت الجزئيات كلها
    في مفتاح واحد ولم تُحسب إلا مرة. المفتاح الجديد: المجموعة + بصمة
    بدائلها ونص سؤالها، فتتميز الجزئية ولا تتكرر بين الاختبارات. */
 var grp=el.closest?el.closest(".opts[data-group]"):null;
 var scope=card||el.parentElement||el;
 var q=scope.querySelector?scope.querySelector(".qtext,.q,.question,.rtext,h3,h4"):null;
 var txt=((q?q.textContent:scope.textContent)||"").replace(/\s+/g," ").trim().slice(0,400);
 var oscope=grp||scope;
 var opts=oscope.querySelectorAll?oscope.querySelectorAll(".opt,.ropt"):[],ot="";
 for(var i=0;i<Math.min(opts.length,6);i++)ot+="|"+opts[i].textContent.replace(/\s+/g," ").trim().slice(0,80);
 if(grp)return slug+":g"+grp.getAttribute("data-group")+":h"+hash(txt+ot);
 return slug+":h"+hash(txt+ot);
}
document.addEventListener("click",function(e){
 var t=e.target;if(!t||!t.closest)return;
 var opt=t.closest(".opt,.ropt");
 if(opt&&!opt.disabled){
  var key=qkey(opt);if(!mark("a",key))return; /* الصح من أول اختيار فقط */
  setTimeout(function(){
   var b=opt;
   if(!b.isConnected){var id=opt.getAttribute("data-opt");
    if(id)b=document.querySelector('[data-opt="'+id+'"][data-idx="'+opt.getAttribute("data-idx")+'"]')||opt;}
   if(b.classList&&(b.classList.contains("right")||b.classList.contains("correct")))mark("c",key);
  },90);
  return;
 }
 var btn=t.closest("button,a");if(!btn)return;
 var x=(btn.textContent||"").trim();
 if(/اعرض الإجابة|عرض الإجابة/.test(x)){
  var k2=qkey(btn);mark("r",k2);mark("a",k2);
  return;
 }
 if(/إجابتي صحيحة|أجبت.*صح|^(✓\s*)?صحيحة$/.test(x)){var k3=qkey(btn);mark("a",k3);mark("c",k3);return;}
 if(/أخطأت|إجابتي خاطئة/.test(x)){mark("a",qkey(btn));}
},true);
document.addEventListener("input",function(e){
 var t=e.target;
 if(!t||t.tagName!=="TEXTAREA")return;
 if((t.value||"").trim().length>=2)mark("a",qkey(t));
},true);
document.addEventListener("visibilitychange",function(){if(document.hidden)flush();});
window.addEventListener("pagehide",flush);
schedule(2500); /* إعادة محاولة دفعات متبقية من زيارة سابقة */
})();

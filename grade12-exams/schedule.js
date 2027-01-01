/* جرّب ورقتك — جدول الدبلوم العام + حفظ دائم على جهاز الطالب */
(function(){
"use strict";
if(window.__jarrabSchedule)return;window.__jarrabSchedule=1;
var SUBJECTS=[
 {slug:"math-basic",name:"الرياضيات الأساسية",day:"الخميس",date:"31 ديسمبر 2026"},
 {slug:"math-advanced",name:"الرياضيات المتقدمة",day:"الخميس",date:"31 ديسمبر 2026"},
 {slug:"arabic",name:"اللغة العربية",day:"الأحد",date:"3 يناير 2027"},
 {slug:"history",name:"التاريخ (العالم من حولي)",day:"الاثنين",date:"4 يناير 2027"},
 {slug:"biology",name:"الأحياء",day:"الأربعاء",date:"6 يناير 2027"},
 {slug:"social-studies",name:"الدراسات الاجتماعية (هذا وطني)",day:"الخميس",date:"7 يناير 2027"},
 {slug:"physics",name:"الفيزياء",day:"الأحد",date:"10 يناير 2027"},
 {slug:"environmental-science",name:"العلوم البيئية",day:"الاثنين",date:"11 يناير 2027"},
 {slug:"english",name:"اللغة الإنجليزية",day:"الثلاثاء",date:"12 يناير 2027"},
 {slug:"chemistry",name:"الكيمياء",day:"الأحد",date:"17 يناير 2027"},
 {slug:"islamic",name:"التربية الإسلامية",day:"الاثنين",date:"18 يناير 2027"},
 {slug:"geography",name:"الجغرافيا والتقنيات الحديثة",day:"الثلاثاء",date:"19 يناير 2027"}
];
var SKEY="jarrab-schedule-v1";
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var sched=load(SKEY,{done:{},hidden:{}});sched.done=sched.done||{};sched.hidden=sched.hidden||{};
var slug=(location.pathname.match(/grade12-exams\/([^\/]+)\//)||location.pathname.match(/\/([^\/]+)\/?$/)||[])[1]||"home";
if(SUBJECTS.every(function(s){return s.slug!==slug}))slug="home";
var PKEY="jarrab-state-"+slug;
var state=load(PKEY,{fields:{},opts:{},scroll:0,remain:null,ts:0});

/* ---------- حفظ دائم: إجابات + مؤقت + موضع ---------- */
function fieldKey(el,i){return el.id||el.name||(el.tagName+":"+i+":"+(el.placeholder||"").slice(0,30))}
function collect(){
 var f={};
 document.querySelectorAll("textarea,input,select,[contenteditable=true]").forEach(function(el,i){
  if(el.type==="password"||el.type==="file")return;
  var k=fieldKey(el,i);
  f[k]=(el.type==="checkbox"||el.type==="radio")?el.checked:(el.isContentEditable?el.innerHTML:el.value);
 });
 state.fields=f;state.scroll=window.scrollY||0;state.ts=Date.now();
 try{if(typeof remain==="number"&&isFinite(remain))state.remain=remain}catch(e){}
 save(PKEY,state);
}
var collectT=null;
function collectSoon(){clearTimeout(collectT);collectT=setTimeout(collect,250)}
document.addEventListener("input",collectSoon,true);
document.addEventListener("change",collectSoon,true);
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest(".opt,[role=radio]");
 if(b){var card=b.closest("section,article,div");var q=card?(card.querySelector("h1,h2,h3,h4,p")||{}).textContent||"":"";
  state.opts[(q||"").trim().slice(0,120)]=b.textContent.trim().slice(0,200);collectSoon()}
 else collectSoon();
},true);
window.addEventListener("scroll",collectSoon,{passive:true});
document.addEventListener("visibilitychange",function(){if(document.hidden)collect()});
window.addEventListener("beforeunload",collect);
window.addEventListener("pagehide",collect);
setInterval(collect,3000);

var restored=false,scrollRestored=false,userNavigated=false;
function restore(){
 if(restored)return;restored=true;
 document.querySelectorAll("textarea,input,select,[contenteditable=true]").forEach(function(el,i){
  var v=state.fields[fieldKey(el,i)];if(v===undefined)return;
  if(el.type==="checkbox"||el.type==="radio")el.checked=!!v;
  else if(el.isContentEditable)el.innerHTML=v;else if(!el.value)el.value=v;
 });
 document.querySelectorAll(".opt").forEach(function(b){
  var card=b.closest("section,article,div");var q=card?(card.querySelector("h1,h2,h3,h4,p")||{}).textContent||"":"";
  if(state.opts[(q||"").trim().slice(0,120)]===b.textContent.trim().slice(0,200))b.classList.add("jarrab-picked");
 });
 try{if(state.remain!=null&&typeof remain==="number"){remain=state.remain;if(typeof drawTimer==="function")drawTimer()}}catch(e){}
 if(state.scroll>0&&!scrollRestored&&!userNavigated){scrollRestored=true;
  setTimeout(function(){if(!userNavigated)window.scrollTo(0,state.scroll)},350);}
}
/* الصفحة تُبنى على مراحل: جرّب الاستعادة كلما ظهر محتوى، أول 15 ثانية */
var tries=0,iv=setInterval(function(){tries++;restore();restored=false;
 if(tries>15)clearInterval(iv)},1000);
setTimeout(restore,600);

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
"#jarrabDua{position:fixed;inset-inline:16px;top:18vh;z-index:99993;background:linear-gradient(135deg,#fff8e1,#e3f2fd);border:3px solid #f5b301;border-radius:24px;padding:22px 18px;text-align:center;font:900 21px/1.9 system-ui,Tahoma,sans-serif;color:#0a2a5e;box-shadow:0 20px 50px rgba(10,42,94,.35);display:none;direction:rtl}"+
".jarrab-picked{outline:3px solid #f5b301!important;outline-offset:2px}"+
"section[id^='view-'],#review,#dashboard,#pastPapers{min-height:calc(100dvh - 16px)}"+
".jarrab-confetti{position:fixed;z-index:99992;font-size:26px;pointer-events:none;animation:jarrabFall 1.4s ease-in forwards}"+
"@keyframes jarrabFall{to{transform:translateY(46vh) rotate(340deg);opacity:0}}"+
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
  '<div class="jarrab-row"><a class="jarrab-act jarrab-open-b" href="'+base()+s.slug+'/">ادخل المادة</a>'+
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
var bar=document.createElement("div");bar.id="jarrabBar";bar.appendChild(btn);document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(modal);
applyHidden();setTimeout(applyHidden,1200);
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
})();

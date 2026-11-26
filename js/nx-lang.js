/* =====================================================================
   AXIOM · language rules for Axilotti
   1. Axilotti answers in the language the question was written in —
      English, Russian or Uzbek — whatever language the interface uses.
   2. Short follow-ups ("why?", "a", "more") keep the language of the
      conversation; with no clue at all, the interface language is used.
   Loaded after every AI module, so its wrappers are the outermost ones.
   ===================================================================== */
(function(){
var UZW="yech yeching yechib yechgin ajrat ajrating soddalashtir soddalashtiring hisobla hisoblang tekshir tekshiring ning tenglamani tengsizlikni sistemani ifodani nima nimaga nimani nimalar nega qanday qanaqa qachon kim qayer qayerda qaysi haqida tushuntir tushuntiring tushuntirib degani misol misollar bilan uchun va ham bu shu men sen siz biz ber bering qil qiling ayt ayting kerak kerakmi emas bormi yoʻq yordam savol javob dars mavzu farqi farq nechta qancha boʻladi boladi sababi deb edi ekan mumkin oddiy oddiyroq sina meni menga iltimos salom rahmat yaxshi yomon hujayra oqsil ferment kimyo biologiya fizika matematika qanday nimadan nimada qilib qiladi qiladimi boʻlsa nimaga boshqa yana retsept retsepti palov osh pishirish natija natijalar natijalarim holat holatim keyingi qilay oʻqiy oʻqishim boshlay xato xatolar testlar fanlar daraja qiyin oson".split(" ");
var ENW="what why how is are was were the a an of to in on does do did can could would should explain define give tell me example examples quiz who when which where difference between and please help my i you it this that mean means meaning work works about hi hello thanks thank show find solve calculate".split(" ");
var UZ={},EN={};UZW.forEach(function(w){UZ[w]=1});ENW.forEach(function(w){EN[w]=1});
var UZ_CYR=/[ўқғҳ]/i,UZ_CYRW=/(^|[^а-яё])(нима|нега|қандай|учун|билан|ҳақида|тушунтир|керак|эмас|менга|илтимос)(?=$|[^а-яё])/i;

/* returns "en", "ru", "uz" or null when the text gives no clue */
window.axDetectLang=function(q){
  var t=String(q||"").replace(/https?:\/\/\S+/g," ").replace(/`[^`]*`/g," ");
  var cyr=(t.match(/[а-яёўқғҳ]/gi)||[]).length,lat=(t.match(/[a-z]/gi)||[]).length;
  if(cyr&&cyr>=lat*0.3)return UZ_CYR.test(t)||UZ_CYRW.test(t)?"uz":"ru";
  if(!lat)return null;
  var u=0,e=0,words=t.toLowerCase().replace(/[ʼ‘’`']/g,"ʻ").match(/[a-zʻ]+/g)||[];
  if(words.length===1&&words[0].length<=2)return null;
  words.forEach(function(w){if(UZ[w])u++;if(EN[w])e++;if(/[og]ʻ/.test(w))u+=1.5;if(/(lar|ning|dagi|ni|ga|da|dan|imiz|ingiz|sini|ini)$/.test(w)&&w.length>5&&!EN[w])u+=.4});
  if(u>e)return "uz";if(e>u)return "en";
  return null};

var NAMES={en:"English",ru:"Russian",uz:"Uzbek (Latin script)"};
window.AXLANG=window.AXLANG||{reply:null,q:null};

/* LANG() is what every translated string uses; while Axilotti builds an answer it follows the question */
if(typeof LANG==="function"){var _LANG=LANG;window.AXLANG.ui=_LANG;LANG=function(){return AXLANG.reply||_LANG()}}
function ui(){return (AXLANG.ui||LANG)()}
function pick(raw){var d=axDetectLang(raw);if(d)AXLANG.q=d;return d||AXLANG.q||null}

/* the offline brain */
if(typeof BRAIN!=="undefined"&&BRAIN.respond){var _br=BRAIN.respond;BRAIN.respond=function(raw){
  var L=pick(raw),prev=AXLANG.reply,out;AXLANG.reply=L||prev;
  try{out=_br.apply(this,arguments)}catch(e){AXLANG.reply=prev;throw e}
  if(out&&typeof out.then==="function")return out.then(function(v){AXLANG.reply=prev;return note(v,L)},function(e){AXLANG.reply=prev;throw e});
  AXLANG.reply=prev;return note(out,L)}}

/* when only English material exists for a topic, say so plainly in the student's language */
var NOTE={ru:"Подробный материал по этой теме пока есть только на английском — вот он:",uz:"Bu mavzu boʻyicha batafsil material hozircha faqat ingliz tilida — mana u:"};
function note(r,L){try{if(!r||!r.html||!NOTE[L])return r;var d=document.createElement("div");d.innerHTML=r.html;d.querySelectorAll(".ax-k,.axq-c,button").forEach(function(x){x.remove()});
  var txt=d.textContent.replace(/\s+/g," ").trim();if(txt.length<40||axDetectLang(txt)!=="en")return r;
  r.html='<p class="ax-langnote">'+NOTE[L]+'</p>'+r.html;return r}catch(e){return r}}

/* the chat: the language is fixed when the student sends a message */
if(typeof chatSend==="function"){var _cs=chatSend;chatSend=function(text){
  var inp=typeof el==="function"?el("axcIn"):null,raw=String(text!==undefined?text:(inp?inp.value:"")).trim();
  if(raw)pick(raw);return _cs.apply(this,arguments)}}

/* Claude and the on-device model: tell them the language of the question, not the interface */
if(typeof uaiLangName==="function")uaiLangName=function(){return NAMES[AXLANG.reply||AXLANG.q||ui()]||"English"};
if(typeof nxlLangOf==="function")nxlLangOf=function(q){return NAMES[axDetectLang(q)||AXLANG.q||ui()]||"English"};
if(typeof uaiRules==="function"){var _ur=uaiRules;uaiRules=function(){var s=_ur.apply(this,arguments);
  return s+" The student wrote their latest message in "+(NAMES[AXLANG.q||ui()]||"English")+"; reply entirely in that language, including headings and examples. If they switch language later, switch with them."}}

/* switching the interface language resets the conversation language to match */
if(typeof setLang==="function"){var _sl=setLang;setLang=function(l){AXLANG.q=null;return _sl.apply(this,arguments)}}
})();

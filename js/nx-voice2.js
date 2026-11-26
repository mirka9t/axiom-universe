/* =====================================================================
   AXI'S VOICE · clearer speech in three languages (loaded last)
   · the language of each sentence is detected from the text itself, so
     an Uzbek answer is read in Uzbek even when the interface is English
     (Uzbek Cyrillic is read by a Russian voice with the nearest letters)
   · maths, units and symbols are read in the language being spoken:
     "x² = 9" → "x squared equals 9" / "x в квадрате равно 9" /
     "x kvadrat teng 9"; 10²³ → "10 to the power 23"; CO₂ → "CO2";
     5 mmol/L → "5 millimoles per litre"
   · emoji, bullets and decoration are never read aloud; capitals such
     as DNA and ATP are left for the voice to spell
   · Settings shows which voice is used for each language, with a
     "Listen" button and a tip for getting natural voices
   ===================================================================== */
(function(){if(typeof vBuild!=="function")return;
function ui(){return (window.AXLANG&&AXLANG.ui)?AXLANG.ui():(typeof LANG==="function"?LANG():"en")}
function det(t){t=String(t||"");if(/[ўқғҳЎҚҒҲ]/.test(t))return "uzc";if(/[а-яё]/i.test(t))return "ru";var d=window.axDetectLang?axDetectLang(t):null;if(d==="uz"||d==="en")return d;
  if(ui()==="uz"&&!(typeof qLooksEnglish==="function"&&qLooksEnglish(t)))return "uz";return "en"}
window.axSpeechLang=det;

var W={en:{plus:"plus",minus:"minus",times:"times",div:"divided by",eq:"equals",ne:"is not equal to",le:"is less than or equal to",ge:"is greater than or equal to",lt:"is less than",gt:"is greater than",sq:"squared",cu:"cubed",pow:"to the power",root:"the square root of",cbrt:"the cube root of",pi:"pi",deg:"degrees",degC:"degrees Celsius",pct:"percent",approx:"about",gives:"gives",over:"over",pm:"plus or minus",of:"of",abs:"the absolute value of",eg:"for example",ie:"that is",etc:"and so on",vs:"versus",theta:"theta",lambda:"lambda"},
 ru:{plus:"плюс",minus:"минус",times:"умножить на",div:"разделить на",eq:"равно",ne:"не равно",le:"меньше или равно",ge:"больше или равно",lt:"меньше",gt:"больше",sq:"в квадрате",cu:"в кубе",pow:"в степени",root:"корень из",cbrt:"кубический корень из",pi:"пи",deg:"градусов",degC:"градусов Цельсия",pct:"процентов",approx:"примерно",gives:"даёт",over:"делить на",pm:"плюс-минус",of:"от",abs:"модуль",eg:"например",ie:"то есть",etc:"и так далее",vs:"против",theta:"тета",lambda:"лямбда"},
 uz:{plus:"plyus",minus:"minus",times:"koʻpaytirish",div:"boʻlish",eq:"teng",ne:"teng emas",le:"kichik yoki teng",ge:"katta yoki teng",lt:"kichik",gt:"katta",sq:"kvadrat",cu:"kub",pow:"darajasi",root:"kvadrat ildiz",cbrt:"kub ildiz",pi:"pi",deg:"gradus",degC:"gradus Selsiy",pct:"foiz",approx:"taxminan",gives:"beradi",over:"boʻlish",pm:"plyus-minus",of:"dan",abs:"modul",eg:"masalan",ie:"yaʼni",etc:"va hokazo",vs:"qarshi",theta:"teta",lambda:"lyambda"}};
var UNITS=[["mmol/L",["millimoles per litre","миллимоль на литр","millimol litrga"]],["mmHg",["millimetres of mercury","миллиметров ртутного столба","simob ustuni millimetri"]],["g/L",["grams per litre","грамм на литр","gramm litrga"]],["km/h",["kilometres per hour","километров в час","kilometr soatiga"]],["m/s²",["metres per second squared","метров в секунду в квадрате","metr sekund kvadratga"]],["m/s",["metres per second","метров в секунду","metr sekundiga"]],
 ["kcal",["kilocalories","килокалорий","kilokaloriya"]],["kJ",["kilojoules","килоджоулей","kilojoul"]],["kWh",["kilowatt hours","киловатт-часов","kilovatt-soat"]],["kPa",["kilopascals","килопаскалей","kilopaskal"]],["mL",["millilitres","миллилитров","millilitr"]],["µg",["micrograms","микрограммов","mikrogramm"]],["mcg",["micrograms","микрограммов","mikrogramm"]],["mg",["milligrams","миллиграммов","milligramm"]],["kg",["kilograms","килограммов","kilogramm"]],["km",["kilometres","километров","kilometr"]],["nm",["nanometres","нанометров","nanometr"]],["µm",["micrometres","микрометров","mikrometr"]],["mV",["millivolts","милливольт","millivolt"]],["eV",["electronvolts","электронвольт","elektronvolt"]],["Hz",["hertz","герц","gers"]],["J",["joules","джоулей","joul"]]];
var SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","ⁿ":"n","ˣ":"x"},SUB={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9"};
function rxEsc(s){return s.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}

function speakify(text,lang){var L=lang==="uzc"?"ru":lang==="uz"?"uz":lang==="ru"?"ru":"en",w=W[L],i=L==="ru"?1:L==="uz"?2:0,t=" "+String(text||"")+" ";
  /* decoration never read aloud */
  t=t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{FE0F}\u{200D}]/gu," ").replace(/[•·▸►▪◆]/g,", ").replace(/https?:\/\/\S+/g," ");
  /* Uzbek Cyrillic for a Russian voice */
  if(lang==="uzc")t=t.replace(/ў/g,"у").replace(/Ў/g,"У").replace(/ғ/g,"г").replace(/Ғ/g,"Г").replace(/қ/g,"к").replace(/Қ/g,"К").replace(/ҳ/g,"х").replace(/Ҳ/g,"Х");
  /* abbreviations */
  t=t.replace(/\be\.g\.,?/gi," "+w.eg+",").replace(/\bi\.e\.,?/gi," "+w.ie+",").replace(/\betc\./gi,w.etc+".").replace(/\bvs\.?\s/gi," "+w.vs+" ").replace(/\bт\.\s?е\./g,"то есть").replace(/\bт\.\s?д\./g,"так далее");
  /* units after a number */
  UNITS.forEach(function(u){t=t.replace(new RegExp("(\\d)\\s*"+rxEsc(u[0])+"(?![A-Za-zА-я])","g"),"$1 "+u[1][i])});
  t=t.replace(/°\s?C\b/g," "+w.degC+" ").replace(/°/g," "+w.deg+" ").replace(/%/g," "+w.pct+" ");
  /* powers and subscripts */
  t=t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿˣ]+/g,function(m){var v=m.split("").map(function(c){return SUP[c]}).join("");if(v==="2")return " "+w.sq+" ";if(v==="3")return " "+w.cu+" ";return " "+w.pow+" "+v.replace(/^-/,w.minus+" ")+" "});
  t=t.replace(/[₀-₉]/g,function(m){return SUB[m]});
  UNITS.forEach(function(u){t=t.replace(new RegExp("(\\d)\\s*"+rxEsc(u[0])+"(?![A-Za-zА-я])","g"),"$1 "+u[1][i])});
  t=t.replace(/\^\(([^)]{1,12})\)/g," "+w.pow+" $1 ").replace(/\^(-?\w+)/g," "+w.pow+" $1 ");
  /* roots, absolute value, functions */
  t=t.replace(/√\(/g," "+w.root+" (").replace(/√/g," "+w.root+" ").replace(/∛/g," "+w.cbrt+" ").replace(/\|([^|]{1,14})\|/g," "+w.abs+" $1 ");
  if(L==="en")t=t.replace(/\b([fgh])\(([a-z0-9]{1,3})\)/g,"$1 of $2");else if(L==="ru")t=t.replace(/\b([fgh])\(([a-z0-9]{1,3})\)/g,"$1 от $2");
  /* operators */
  t=t.replace(/≈/g," "+w.approx+" ").replace(/±/g," "+w.pm+" ").replace(/[×·]/g," "+w.times+" ").replace(/÷/g," "+w.div+" ").replace(/−/g," "+w.minus+" ")
   .replace(/(\d)\s+-\s+(\d)/g,"$1 "+w.minus+" $2").replace(/(\d|\))\s*\+\s*(?=[\w(√])/g,"$1 "+w.plus+" ").replace(/\s\+\s/g," "+w.plus+" ")
   .replace(/≠/g," "+w.ne+" ").replace(/≤/g," "+w.le+" ").replace(/≥/g," "+w.ge+" ").replace(/\s<\s/g," "+w.lt+" ").replace(/\s>\s/g," "+w.gt+" ")
   .replace(/→|⟹|⇒|⟶/g," "+w.gives+" ").replace(/π/g," "+w.pi+" ").replace(/θ/g," "+w.theta+" ").replace(/λ/g," "+w.lambda+" ")
   .replace(/(\d)\s*\/\s*(\d)/g,"$1 "+w.over+" $2").replace(/\b([a-z])\s*\/\s*([a-z0-9])\b/g,"$1 "+w.over+" $2")
   .replace(/\s*=\s*/g," "+w.eq+" ");
  return t.replace(/\s+([,.!?;:])/g,"$1").replace(/,\s*,/g,",").replace(/\s+/g," ").trim()}
window.axSpeakText=function(t){return speakify(t,det(t))};

/* every spoken chunk goes through speakify in its own language */
mathSpeak=function(t){return speakify(t,det(t))};
var _vb=vBuild;vBuild=function(text,sayFn){return _vb(text,function(s){var r=(sayFn&&sayFn!==mathSpeak)?sayFn(s):s;return speakify(r,det(s))})};
/* routing: decide from the text, not from the interface language */
vLang=function(t){var l=det(t);return l==="uzc"?"ru":l};

/* ---------------- Settings: which voice reads each language ---------------- */
function vName(v){return v?String(v.name).replace(/^Microsoft\s+/,"").replace(/\s*-\s*.*$/,""):""}
function natural(v){return v&&/natural|neural|premium|enhanced/i.test(v.name||"")}
function route(l){try{return qvRoute(l)}catch(e){return {voice:(typeof vPick==="function"?vPick(l):null),lang:l}}}
var SAMPLE={en:"Hi! I'm Axi. Water boils at 100 °C, and x² = 9 means x = 3 or x = −3.",ru:"Привет! Я Акси. Вода кипит при 100 °C, а x² = 9 значит x = 3 или x = −3.",uz:"Salom! Men Aksiman. Suv 100 °C da qaynaydi, x² = 9 boʻlsa, x = 3 yoki x = −3."};
function rows(){var L=[["en","English"],["ru","Русский"],["uz","Oʻzbekcha"]];var anyNat=false;
  var h=L.map(function(p){var r=route(p[0]),v=r.voice,note;anyNat=anyNat||natural(v);
    if(!v)note=T3("No voice for this language on this device — Axi shows captions instead.","Для этого языка на устройстве нет голоса — Акси покажет субтитры.","Bu qurilmada bu til uchun ovoz yoʻq — Aksi taglavha koʻrsatadi.");
    else if(p[0]==="uz"&&r.lang!=="uz")note=(r.lang==="tr"?T3("No Uzbek voice installed — reading with the Turkish voice ","Узбекского голоса нет — читаю турецким голосом ","Oʻzbekcha ovoz yoʻq — turkcha ovoz bilan oʻqiyman: "):T3("No Uzbek voice installed — reading with the Russian voice ","Узбекского голоса нет — читаю русским голосом ","Oʻzbekcha ovoz yoʻq — ruscha ovoz bilan oʻqiyman: "))+vName(v);
    else note=vName(v)+(natural(v)?" · "+T3("natural","естественный","tabiiy"):"");
    return '<div class="axv-row"><b>'+p[1]+'</b><small>'+esc2(note)+'</small><button type="button" class="btn sm" data-axv="'+p[0]+'"'+(v?'':' disabled')+'>'+ic("speak")+T3("Listen","Послушать","Tinglash")+'</button></div>'}).join("");
  return {h:h,nat:anyNat}}
function esc2(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
if(typeof settingsOpen==="function"){var _so=settingsOpen;settingsOpen=function(){var r0=_so.apply(this,arguments);try{var set=document.querySelector(".modal.settings .set");if(!set||set.querySelector(".axv"))return r0;
  var anchor=set.querySelector(".vset")||set.querySelector('[id^="vName_"]');anchor=anchor?(anchor.closest(".setrow")||anchor):null;
  var R=rows(),box=document.createElement("div");box.className="axv";
  box.innerHTML='<div class="axv-h"><b>'+T3("Voices on this device","Голоса на этом устройстве","Bu qurilmadagi ovozlar")+'</b><small>'+T3("Axi reads each sentence in its own language.","Акси читает каждое предложение на его языке.","Aksi har bir gapni oʻz tilida oʻqiydi.")+'</small></div>'+R.h+
   (R.nat?'':'<p class="axv-tip">'+ic("bulb")+'<span>'+T3("For the most natural voice, open AXIOM in Microsoft Edge — it includes free natural voices for English, Russian and Uzbek (Madina, Sardor). On a Mac or iPhone you can download “Enhanced” voices in Settings → Accessibility → Spoken Content.","Для самого естественного голоса открой AXIOM в Microsoft Edge — там есть бесплатные естественные голоса для английского, русского и узбекского (Madina, Sardor). На Mac и iPhone можно скачать «улучшенные» голоса: Настройки → Универсальный доступ → Устный контент.","Eng tabiiy ovoz uchun AXIOMni Microsoft Edge brauzerida och — unda ingliz, rus va oʻzbek tillari uchun bepul tabiiy ovozlar bor (Madina, Sardor). Mac yoki iPhone’da “Enhanced” ovozlarni Sozlamalar → Maxsus imkoniyatlar → Ogʻzaki kontent boʻlimidan yuklab olish mumkin.")+'</span></p>');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor.nextSibling);else set.appendChild(box);
  box.querySelectorAll("[data-axv]").forEach(function(b){b.onclick=function(){VG=true;try{axiHush()}catch(e){}var d=document.querySelector(".modal.settings .vtest .axi");axiSay(SAMPLE[b.getAttribute("data-axv")],{axi:d,force:1,mode:"voice"})}})}catch(e){console.error("voice settings:",e)}return r0}}
})();

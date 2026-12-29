/* محرك الترجمة العربية -> الإنجليزية + كشف الفعل وتصريفه */

function normAr(s){
  return String(s||'').toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[؟?!.,،:;"'()\[\]{}\-–—]/g,' ')
    .replace(/\s+/g,' ').trim()
    .replace(/\bعاوز\b/g,'عايز').replace(/\bنفسي\b/g,'عايز').replace(/\bاريد\b/g,'عايز')
    .replace(/\bهروح\b/g,'اروح').replace(/\bاذهب\b/g,'اروح').replace(/\bاركب\b/g,'اروح');
}

const AR_DICT = {
  "انا":"I","احنا":"we","انت":"you","انتي":"you","هو":"he","هي":"she","هما":"they","انتم":"you",
  "عايز":"want","محتاج":"need","بحب":"like","عندي":"have","عندك":"have","فيه":"there is","في":"in",
  "اروح":"go","اجي":"come","اشتري":"buy","ادفع":"pay","اسال":"ask","اقول":"say","اعرف":"know",
  "افهم":"understand","اشتغل":"work","اذاكر":"study","اكل":"eat","اشرب":"drink","انام":"sleep",
  "اقدر":"can","لازم":"must","ممكن":"can","بس":"but","كمان":"also","برضو":"also","عشان":"because",
  "لو":"if","زي":"like","احسن":"better","اكتر":"more","اقل":"less","اوي":"very","جدا":"very","شويه":"a little","كتير":"a lot",
  "مطار":"the airport","فندق":"the hotel","بيت":"home","شغل":"work","سوق":"the market","مستشفي":"the hospital",
  "بنك":"the bank","مترو":"the metro","محطه":"the station","تذكره":"a ticket","فلوس":"money","سعر":"the price",
  "حساب":"the bill","قهوه":"coffee","مايه":"water","اكل":"food","هدوم":"clothes","مقاس":"the size",
  "فاتوره":"the receipt","شنطه":"the bag","جواز":"the passport","دكتور":"the doctor","دوا":"medicine",
  "صيدليه":"the pharmacy","ميعاد":"an appointment","وقت":"time","يوم":"day","اسبوع":"week","شهر":"month","سنه":"year",
  "بكره":"tomorrow","النهارده":"today","امبارح":"yesterday","الصبح":"in the morning","بالليل":"at night",
  "دلوقتي":"now","بعدين":"later","هنا":"here","هناك":"there","مع":"with","من":"from","علي":"on","عن":"about",
  "قريب":"near","بعيد":"far","كويس":"good","وحش":"bad","كبير":"big","صغير":"small","غالي":"expensive","رخيص":"cheap",
  "جديد":"new","قديم":"old","حار":"spicy","بارد":"cold","سعيد":"happy","تعبان":"tired","جعان":"hungry","عطشان":"thirsty",
  "اسم":"name","صاحب":"friend","صديق":"friend","اخ":"brother","اخت":"sister","اب":"father","ام":"mother",
  "عربيه":"car","تاكسي":"a taxi","طياره":"the plane","قطار":"the train","اوتوبيس":"the bus","طريق":"the road","شارع":"the street",
  "مدينه":"the city","بلد":"country","مصر":"Egypt","القاهره":"Cairo","اسكندريه":"Alexandria","شركه":"a company",
  "مدير":"the manager","عميل":"a customer","اوردر":"an order","منتج":"a product","شحن":"shipping","توصيل":"delivery",
  "خصم":"a discount","عرض":"an offer","ميزانيه":"budget","حملة":"campaign","اعلان":"an ad","فيديو":"a video",
  "صوره":"a photo","رساله":"a message","تليفون":"the phone","موبايل":"a mobile","نت":"internet",
  "فطار":"breakfast","غدا":"lunch","عشا":"dinner","ساعه":"an hour","دقيقه":"a minute","نص":"half",
  "كام":"how much","فين":"where","امتي":"when","ليه":"why","ازاي":"how","مين":"who","ايه":"what",
  "شكرا":"thanks","سلام":"hello","باي":"bye","تمام":"okay","اسف":"sorry","لا":"no","ايوه":"yes",
  "اليوم":"today","الاسبوع":"the week","الجاي":"next","اللي":"that","ده":"this","دي":"this","دول":"these"
};

const AR_PHRASES = {
  "ازيك":"How are you?","ازيك يا صاحبي":"How are you, my friend?","عامل ايه":"How are you?","اخبارك ايه":"How are you?",
  "صباح الخير":"Good morning.","مساء الخير":"Good evening.","تصبح علي خير":"Good night.","مع السلامه":"Goodbye.",
  "شكرا جزيلا":"Thank you very much.","لو سمحت":"Please.","انا اسف":"I'm sorry.","معلش":"Sorry about that.",
  "مش فاهم":"I don't understand.","ممكن تعيد":"Can you repeat that, please?","اتكلم بالراحه":"Please speak slowly.",
  "ممكن تساعدني":"Can you help me?","محتاج مساعده":"I need help.","انا مش عارف":"I don't know.",
  "بكام ده":"How much is this?","عايز الحساب":"Can I have the bill, please?","انا جاهز":"I'm ready.",
  "استني شويه":"Wait a moment, please.","خد وقتك":"Take your time.","خلاص تمام":"That's fine.",
  "انا مش متاكد":"I'm not sure.","انا موافق":"I agree.","انا مش موافق":"I don't agree.",
  "علي حسب":"It depends.","ان شاء الله":"Hopefully.","ربنا يكرمك":"Thank you very much."
};

function wordEn(w){
  if(AR_DICT[w]) return AR_DICT[w];
  if(w.length>2 && w.slice(0,2)==="ال" && AR_DICT[w.slice(2)]) return AR_DICT[w.slice(2)];
  if(w.length>2 && w.slice(0,2)==="و" && AR_DICT[w.slice(1)]) return AR_DICT[w.slice(1)];
  return null;
}
function trWordsInfo(phrase){
  const ws=normAr(phrase).split(' ').filter(Boolean);
  let unknown=0;
  const out=ws.map(function(w){ const e=wordEn(w); if(e) return e; unknown++; return w; });
  return { text:out.join(' '), unknown:unknown, total:ws.length };
}
function trWords(phrase){ return trWordsInfo(phrase).text; }

const PATTERNS = [
  { re:/^عايز اروح (.+)$/, build:m=>"I want to go to "+trWords(m[1]), conf:"high" },
  { re:/^محتاج اروح (.+)$/, build:m=>"I need to go to "+trWords(m[1]), conf:"high" },
  { re:/^ازاي اروح (.+)$/, build:m=>"How do I get to "+trWords(m[1])+"?", conf:"high" },
  { re:/^فين (.+)$/, build:m=>"Where is "+trWords(m[1])+"?", conf:"high" },
  { re:/^بكام (.+)$/, build:m=>"How much is "+trWords(m[1])+"?", conf:"high" },
  { re:/^امتي (.+)$/, build:m=>"When is "+trWords(m[1])+"?", conf:"high" },
  { re:/^ممكن تقولي (.+)$/, build:m=>"Can you tell me "+trWords(m[1])+"?", conf:"high" },
  { re:/^ممكن تقول لي (.+)$/, build:m=>"Can you tell me "+trWords(m[1])+"?", conf:"high" },
  { re:/^محتاج (.+)$/, build:m=>"I need "+trWords(m[1]), conf:"medium" },
  { re:/^عايز (.+)$/, build:m=>"I want "+trWords(m[1]), conf:"medium" },
  { re:/^انا عايز (.+)$/, build:m=>"I want "+trWords(m[1]), conf:"medium" },
  { re:/^انا محتاج (.+)$/, build:m=>"I need "+trWords(m[1]), conf:"medium" },
  { re:/^ايه معني (.+)$/, build:m=>"What does "+trWords(m[1])+" mean?", conf:"high" },
  { re:/^ازاي اقول (.+)$/, build:m=>"How do I say "+trWords(m[1])+"?", conf:"high" },
  { re:/^لو سمحت (.+)$/, build:m=>trWords(m[1])+", please.", conf:"medium" }
];

function cap(s){ return s? s.charAt(0).toUpperCase()+s.slice(1):s; }

function localTranslate(input){
  const n=normAr(input);
  if(!n) return null;
  if(AR_PHRASES[n]) return { en:AR_PHRASES[n], conf:"high", source:"local" };
  for(let i=0;i<PATTERNS.length;i++){
    const m=n.match(PATTERNS[i].re);
    if(m){ const info=trWordsInfo(m[1]); return { en:cap(PATTERNS[i].build(m)), conf:(info.unknown===0?"high":"medium"), source:"local" }; }
  }
  const ws=n.split(' ');
  const known=ws.filter(w=>AR_DICT[w]).length;
  if(ws.length && known/ws.length>=0.6){
    return { en:cap(trWords(n))+".", conf:"low", source:"local" };
  }
  return null;
}

async function fetchJson(url,ms){
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(), ms||7000);
  try{
    const r=await fetch(url,{signal:ctrl.signal,headers:{'Accept':'application/json'}});
    if(!r.ok) return null;
    return await r.json();
  }catch(e){ return null; } finally { clearTimeout(t); }
}

async function onlineTranslate(text){
  const g=await fetchJson("https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q="+encodeURIComponent(text),7000);
  if(g && g[0] && g[0].length){
    let out="";
    for(let i=0;i<g[0].length;i++){ if(g[0][i] && g[0][i][0]) out+=g[0][i][0]; }
    out=out.trim();
    if(out) return out;
  }
  const m=await fetchJson("https://api.mymemory.translated.net/get?q="+encodeURIComponent(text)+"&langpair=ar|en",7000);
  if(m && m.responseData && m.responseData.translatedText){
    const s=String(m.responseData.translatedText).trim();
    if(s && !/MYMEMORY WARNING/i.test(s)) return s;
  }
  return null;
}

async function translateAr(text){
  const n=normAr(text);
  if(AR_PHRASES[n]) return { en:AR_PHRASES[n], conf:"high", source:"local" };
  if(navigator.onLine!==false){
    const on=await onlineTranslate(text);
    if(on) return { en:on, conf:"high", source:"online" };
  }
  const local=localTranslate(text);
  if(local) return local;
  return null;
}

/* ---- كشف الفعل في جملة إنجليزية ---- */
const VERB_INDEX=(function(){
  const idx={};
  const put=(form,verb,label)=>{
    String(form).split("/").forEach(f=>{
      f=f.trim().toLowerCase();
      if(f && !idx[f]) idx[f]={verb,label};
    });
  };
  VERBS.forEach(v=>{
    put(v.b,v,"base"); put(v.past,v,"past"); put(v.pp,v,"pp"); put(v.ing,v,"ing");
  });
  [["am","be"],["is","be"],["are","be"],["has","have"],["does","do"],["'s","be"]].forEach(p=>{
    if(!idx[p[0]]) idx[p[0]]={verb:VERBS.find(v=>v.b===p[1]),label:"base"};
  });
  return idx;
})();

const FORM_LABEL={ base:"المصدر (base)", past:"الماضي (past)", pp:"التصريف التالت (past participle)", ing:"الـ ing" };

function findVerb(text){
  const toks=String(text||"").toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);
  for(let i=0;i<toks.length;i++){
    const hit=VERB_INDEX[toks[i]];
    if(hit && hit.verb) return { verb:hit.verb, label:hit.label, form:toks[i] };
  }
  return null;
}

/* ---- تشابه بين النطق المطلوب والمسموع ---- */
function compareSpeech(target, said){
  const norm=s=>String(s||"").toLowerCase().replace(/[^a-z' ]/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean);
  const t=norm(target), s=norm(said);
  if(!t.length) return { score:0, missed:[] };
  const dp=[];
  for(let i=0;i<=t.length;i++){ dp.push(new Array(s.length+1).fill(0)); }
  for(let i=1;i<=t.length;i++){
    for(let j=1;j<=s.length;j++){
      dp[i][j]= t[i-1]===s[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j],dp[i][j-1]);
    }
  }
  const lcs=dp[t.length][s.length];
  const missed=t.filter(w=>s.indexOf(w)<0);
  return { score:Math.round(lcs/t.length*100), missed };
}

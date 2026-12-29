(function(){
'use strict';

var STORE_KEY='enwork.v1';
var appEl=document.getElementById('app');
var navEl=document.getElementById('nav');

/* ================= state ================= */
function defaultState(){ return {done:{},review:{},streak:{days:0,last:''},sentences:[]}; }
function loadState(){
  try{
    var raw=localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    var s=JSON.parse(raw)||{};
    return {done:s.done||{},review:s.review||{},streak:s.streak||{days:0,last:''},sentences:Array.isArray(s.sentences)?s.sentences:[]};
  }catch(e){ return defaultState(); }
}
var S=loadState();
function save(){ try{ localStorage.setItem(STORE_KEY,JSON.stringify(S)); }catch(e){} }

/* ================= helpers ================= */
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function shuffle(a){ var b=a.slice(); for(var i=b.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=b[i]; b[i]=b[j]; b[j]=t; } return b; }
function dstr(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function today(){ return dstr(new Date()); }
function yday(){ var d=new Date(); d.setDate(d.getDate()-1); return dstr(d); }
function bumpStreak(){ var t=today(), s=S.streak; if(s.last===t) return; s.days=(s.last===yday()?(s.days||0)+1:1); s.last=t; save(); }
function uid(){ return 's'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }

var ALL=[];
LESSONS.forEach(function(l){ l.items.forEach(function(it,i){ ALL.push(Object.assign({},it,{id:l.id+'-'+i,lessonId:l.id})); }); });
function byId(id){ for(var i=0;i<ALL.length;i++){ if(ALL[i].id===id) return ALL[i]; } return null; }

/* ================= speech ================= */
var voices=[];
function refreshVoices(){ try{ voices=window.speechSynthesis?window.speechSynthesis.getVoices():[]; }catch(e){ voices=[]; } }
if(window.speechSynthesis){ refreshVoices(); window.speechSynthesis.onvoiceschanged=refreshVoices; }
function speak(text,rate){
  if(!window.speechSynthesis||!text) return;
  try{
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(String(text));
    u.lang='en-US'; u.rate=rate||0.9;
    var en=voices.filter(function(v){ return /^en[-_]?/i.test(v.lang); });
    var best=en.filter(function(v){ return /google us english|natural|samantha|aria|zira|jenny/i.test(v.name); })[0]
          || en.filter(function(v){ return /^en[-_]US/i.test(v.lang); })[0] || en[0];
    if(best) u.voice=best;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
document.addEventListener('click',function(e){
  var t=e.target.closest?e.target.closest('[data-say]'):null;
  if(t){ e.preventDefault(); speak(t.getAttribute('data-say')); }
});

/* ================= view state ================= */
var view={ name:'home', input:'', busy:false, trans:null, transErr:'', lessonId:null, ci:0, session:null, result:null, practice:null, verb:null, vq:'', flash:'' };

function go(name,extra){
  view.name=name;
  if(extra){ Object.keys(extra).forEach(function(k){ view[k]=extra[k]; }); }
  render();
  try{ window.scrollTo(0,0); }catch(e){}
}

function render(){
  var n=view.name;
  var focus=(n!=='home'&&n!=='sentences'&&n!=='verbs');
  document.body.classList.toggle('focus',focus);
  if(n==='home'){ appEl.innerHTML=htmlHome(); bindHome(); }
  else if(n==='sentences'){ appEl.innerHTML=htmlSentences(); bindSentences(); }
  else if(n==='verbs'){ appEl.innerHTML=htmlVerbs(); bindVerbs(); }
  else if(n==='verb'){ appEl.innerHTML=htmlVerb(); bindVerb(); }
  else if(n==='cards'){ appEl.innerHTML=htmlCards(); bindCards(); }
  else if(n==='quiz'){ drawQuiz(); }
  else if(n==='result'){ appEl.innerHTML=htmlResult(); bindResult(); }
  else if(n==='practice'){ appEl.innerHTML=htmlPractice(); bindPractice(); }
  syncNav();
}

function syncNav(){
  if(!navEl) return;
  var btns=navEl.querySelectorAll('[data-tab]');
  for(var i=0;i<btns.length;i++){
    btns[i].classList.toggle('on', btns[i].getAttribute('data-tab')===view.name);
  }
}

/* ================= shared bits ================= */
function headerHtml(){
  return '<header class="top">'
    + '<div class="brand"><span class="mark">EN</span><div><div class="t">إنجليزي مع سامح</div><div class="s">درس يومي + جملك الخاصة</div></div></div>'
    + '<div class="streak'+(S.streak.days?' on':'')+'">🔥 <b>'+(S.streak.days||0)+'</b></div>'
    + '</header>';
}

function verbCardHtml(info){
  var v=info.verb;
  var forms=[['المصدر',v.b],['الماضي',v.past],['التالت',v.pp],['ing',v.ing]];
  var rows=forms.map(function(f){
    var sayText=String(f[1]).split(' / ')[0];
    return '<div class="vf"><span>'+f[0]+'</span><b dir="ltr">'+esc(f[1])+'</b><button class="mini" data-say="'+esc(sayText)+'">🔊</button></div>';
  }).join('');
  return '<div class="vcard">'
    + '<div class="vtitle">الفعل: <b dir="ltr">'+esc(v.b)+'</b> — '+esc(v.ar)+'</div>'
    + '<div class="vforms">'+rows+'</div>'
    + '<div class="vused">الصيغة المستخدمة في الجملة: <b>'+esc(FORM_LABEL[info.label]||info.label)+'</b></div>'
    + '<div class="vex"><b dir="ltr">'+esc(v.ex)+'</b> <button class="mini" data-say="'+esc(v.ex)+'">🔊</button><div class="exar">'+esc(v.exAr)+'</div></div>'
    + '</div>';
}

/* ================= home ================= */
function htmlHome(){
  var next=null;
  for(var i=0;i<LESSONS.length;i++){ if(!S.done[LESSONS[i].id]){ next=LESSONS[i]; break; } }
  var doneCount=LESSONS.filter(function(l){ return !!S.done[l.id]; }).length;
  var rw=Object.keys(S.review).length;
  var sp=S.sentences.filter(function(x){ return !x.mastered; }).length;
  var rc=rw+sp;

  var say=htmlSayCard();

  var lessonCard=next
    ? '<section class="card hero">'
      + '<div class="eyebrow">درس النهاردة · '+esc(next.level)+'</div>'
      + '<h1>'+esc(next.title)+'</h1>'
      + '<p class="muted">'+esc(next.goal)+'</p>'
      + '<div class="meta"><span>'+next.items.length+' عناصر</span><span>·</span><span>٥ دقايق</span></div>'
      + '<button class="btn primary wide" id="startLesson" data-lesson="'+next.id+'">ابدأ الدرس</button>'
      + '</section>'
    : '<section class="card hero"><div class="eyebrow">خلصت الدروس</div><h1>كل الدروس خلصت 🎉</h1><p class="muted">راجع الكلمات الصعبة أو ابدأ من الأول.</p><button class="btn ghost wide" id="resetAll">ابدأ من الأول</button></section>';

  var reviewCard='<section class="card">'
    + '<div class="row between"><div><div class="eyebrow">مراجعة</div><h2>الكلمات الصعبة</h2><p class="muted">'
    + (rc? rc+' عنصر محتاج مراجعة ('+rw+' كلمة · '+sp+' جملة)' : 'مفيش حاجة محتاجة مراجعة دلوقتي')
    + '</p></div><button class="btn '+(rc?'primary':'ghost')+'" id="startReview"'+(rc?'':' disabled')+'>راجع</button></div>'
    + '</section>';

  var list='<section class="card"><div class="eyebrow">الدروس</div><div class="lessons">'
    + LESSONS.map(function(l,idx){
        var d=!!S.done[l.id];
        return '<button class="lrow'+(d?' done':'')+'" data-lesson="'+l.id+'">'
          + '<span class="lnum">'+(d?'✓':(idx+1))+'</span>'
          + '<span class="lt"><b>'+esc(l.title)+'</b><i>'+esc(l.level)+' · '+l.items.length+' عناصر</i></span>'
          + '<span class="lscore">'+(d?S.done[l.id].score+'%':'')+'</span>'
          + '</button>';
      }).join('')
    + '</div><div class="muted small">خلصت '+doneCount+' من '+LESSONS.length+' درس</div></section>';

  return headerHtml()+say+lessonCard+reviewCard+list+'<p class="foot">تقدمك وجملك محفوظين على جهازك بس.</p>';
}

function htmlSayCard(){
  var t=view.trans;
  var out='';
  if(view.busy){ out='<div class="note">بطلّع الجملة…</div>'; }
  if(view.transErr){ out+='<div class="note bad">'+esc(view.transErr)+'</div>'; }
  if(t && !view.busy){
    var tag='';
    if(t.source==='online') tag='<span class="tag">ترجمة أونلاين</span>';
    else if(t.conf!=='high') tag='<span class="tag warn">من القاموس المحلي — راجعها</span>';
    out+='<div class="sayresult">';
    if(t.en){
      out+='<div class="eyebrow">الجملة بالإنجليزي '+tag+'</div>'
        + '<div class="enbig" dir="ltr">'+esc(t.en)+'</div>'
        + '<button class="speakbtn" data-say="'+esc(t.en)+'">🔊 اسمع النطق</button>';
    }
    if(t.verbInfo){ out+=verbCardHtml(t.verbInfo); }
    else if(t.en){ out+='<div class="note small">مفيش فعل من بنك الأفعال في الجملة دي.</div>'; }
    out+='<label class="lbl">الجملة النهائية (تقدر تعدّلها قبل الحفظ)</label>'
      + '<input id="enEdit" class="eninput" dir="ltr" value="'+esc(t.en||'')+'" placeholder="Type the English sentence">'
      + '<div class="row gap">'
      + '<button class="btn primary" id="saveSentence">احفظها في جملّي</button>'
      + '<button class="btn ghost" id="practiceOne">تمرّن عليها</button>'
      + '</div></div>';
  }
  return '<section class="card say">'
    + '<div class="eyebrow">قول اللي عايز تقوله</div>'
    + '<p class="hint">اكتب بالعربي وأنا أطلّعلك الجملة بالإنجليزي مع النطق وتصريف الفعل، وتتحفظ في جملّي.</p>'
    + '<textarea id="arInput" rows="2" placeholder="مثال: عايز أروح المطار بكرة الصبح">'+esc(view.input)+'</textarea>'
    + '<div class="row gap"><button class="btn primary" id="doTranslate"'+(view.busy?' disabled':'')+'>طلّع الجملة</button>'
    + '<button class="btn ghost" id="clearInput">مسح</button></div>'
    + out
    + '</section>';
}

function bindHome(){
  var b=document.getElementById('doTranslate'); if(b) b.onclick=doTranslate;
  var c=document.getElementById('clearInput');
  if(c) c.onclick=function(){ view.input=''; view.trans=null; view.transErr=''; render(); };
  var sv=document.getElementById('saveSentence');
  if(sv) sv.onclick=function(){
    var en=(document.getElementById('enEdit').value||'').trim();
    if(!en){ alert('اكتب الجملة بالإنجليزي الأول'); return; }
    saveNewSentence(en,false);
  };
  var p=document.getElementById('practiceOne');
  if(p) p.onclick=function(){
    var en=(document.getElementById('enEdit').value||'').trim();
    if(!en){ alert('اكتب الجملة بالإنجليزي الأول'); return; }
    saveNewSentence(en,true);
  };
  var rv=document.getElementById('startReview'); if(rv) rv.onclick=startReview;
  var rs=document.getElementById('resetAll');
  if(rs) rs.onclick=function(){ if(confirm('تمسح كل التقدم والجمل المحفوظة؟')){ S=defaultState(); save(); render(); } };
}

function saveNewSentence(en,thenPractice){
  var s={ id:uid(), ar:view.input, en:en, verb:(view.trans&&view.trans.verbInfo)?view.trans.verbInfo.verb.b:null, created:Date.now(), mastered:false, best:0, said:0 };
  S.sentences.unshift(s); save();
  view.input=''; view.trans=null; view.transErr='';
  if(thenPractice){ startPractice([s.id]); }
  else { view.flash='اتحفظت في جملّي ✅'; go('sentences'); }
}

function doTranslate(){
  var el=document.getElementById('arInput');
  var ar=(el?el.value:view.input||'').trim();
  if(!ar){ return; }
  view.input=ar; view.busy=true; view.trans=null; view.transErr='';
  render();
  translateAr(ar).then(function(res){
    view.busy=false;
    if(res){
      var v=findVerb(res.en);
      res.verbInfo=v?{verb:v.verb,label:v.label,form:v.form}:null;
      view.trans=res;
    }else{
      view.transErr='مش عارف أترجم الجملة دي دلوقتي. اكتبها بالإنجليزي بنفسك تحت.';
      view.trans={en:'',source:'local',conf:'low',verbInfo:null};
    }
    render();
  }).catch(function(){
    view.busy=false;
    view.transErr='حصلت مشكلة في الترجمة. اكتبها بالإنجليزي بنفسك تحت.';
    view.trans={en:'',source:'local',conf:'low',verbInfo:null};
    render();
  });
}

/* ================= sentences ================= */
function htmlSentences(){
  var list=S.sentences;
  var need=list.filter(function(x){ return !x.mastered; }).length;
  var rows=list.map(sentenceRow).join('');
  return headerHtml()
    + (view.flash? '<div class="flash">'+esc(view.flash)+'</div>' : '')
    + '<section class="card"><div class="row between"><div><div class="eyebrow">جملّي</div><h2>'+list.length+' جملة محفوظة</h2>'
    + '<p class="muted">'+(need? need+' محتاجة تمرين نطق' : 'كلهم متقنين 👏')+'</p></div>'
    + (need? '<button class="btn primary small" id="practiceAll">تمرّن على الكل</button>' : '')
    + '</div></section>'
    + (list.length? rows : '<div class="empty">لسه مفيش جمل محفوظة.<br>اكتب اللي عايز تقوله من الرئيسية.</div>')
    + '<button class="btn ghost wide" id="toSay">+ اكتب جملة جديدة</button>';
}

function bindSentences(){
  var all=document.getElementById('practiceAll');
  if(all) all.onclick=function(){
    var ids=S.sentences.filter(function(x){ return !x.mastered; }).map(function(x){ return x.id; });
    startPractice(ids);
  };
  var s=document.getElementById('toSay');
  if(s) s.onclick=function(){
    go('home');
    setTimeout(function(){ var t=document.getElementById('arInput'); if(t) t.focus(); },180);
  };
}

function sentenceRow(s){
  return '<section class="card sent'+(s.mastered?' done':'')+'">'
    + '<div class="row between start">'
    + '<div class="sentin"><div class="en" dir="ltr">'+esc(s.en)+'</div><div class="ar">'+esc(s.ar)+'</div>'
    + (s.verb? '<div class="chip">الفعل: '+esc(s.verb)+'</div>':'')+'</div>'
    + '<div class="sentside">'
    + '<button class="mini" data-say="'+esc(s.en)+'" title="اسمع">🔊</button>'
    + '<button class="mini" data-prac="'+s.id+'" title="تمرّن">🎤</button>'
    + '<button class="mini del" data-del="'+s.id+'" title="امسح">🗑</button>'
    + '</div></div>'
    + '<div class="smeta">'+(s.mastered?'<span class="ok">متقنة ✓</span>':'<span class="warn">محتاجة تمرين</span>')
    + (s.best? ' <span>أحسن نتيجة '+s.best+'%</span>':'')+'</div>'
    + '</section>';
}

/* ================= practice ================= */
function startPractice(ids){
  if(!ids.length) return;
  view.practice={ ids:ids.slice(), pos:0, hide:false, last:null };
  view.flash='';
  go('practice');
}

function htmlPractice(){
  var p=view.practice;
  if(!p) return '<div class="empty">مفيش تمرين.</div>';
  var s=S.sentences.filter(function(x){ return x.id===p.ids[p.pos]; })[0];
  if(!s){ return '<div class="empty">خلص التمرين.</div>'; }
  return '<div class="screen">'
    + '<header class="lessonbar"><button class="iconbtn" id="pquit">✕</button>'
    + '<div class="lessonbar-t"><b>تمرين النطق</b><span>'+(p.pos+1)+' من '+p.ids.length+'</span></div></header>'
    + '<section class="card pcard">'
    + '<div class="eyebrow">عايز أقول</div>'
    + '<div class="arbig">'+esc(s.ar)+'</div>'
    + '<div class="divider"></div>'
    + '<div class="en'+(p.hide?' hidden-text':'')+'" dir="ltr">'+esc(s.en)+'</div>'
    + '<div class="row gap"><button class="speakbtn" data-say="'+esc(s.en)+'">🔊 اسمع</button>'
    + '<button class="btn ghost small" id="toggleHide">'+(p.hide?'اظهر النص':'غطّي النص')+'</button></div>'
    + '</section>'
    + '<div class="micwrap"><button class="mic" id="micBtn">🎤</button>'
    + '<div class="michint">'+(p.hide?'قولها من غير ما تقرا':'اقراها بصوت عالي')+'</div></div>'
    + '<button class="btn ghost wide" id="recBtn">🎙️ سجّل صوتك واسمعه</button>'
    + '<div id="micout">'+micOutHtml(p.last)+'</div>'
    + '<div class="row gap"><button class="btn primary wide" id="pnext">'+(p.pos+1>=p.ids.length?'خلصت':'التالي')+'</button></div>'
    + '</div>';
}

function micOutHtml(last){
  if(!last) return '';
  if(last.err) return '<div class="note bad">'+esc(last.err)+'</div>';
  if(last.rec) return '<div class="note"><audio controls src="'+last.rec+'"></audio><div class="small">اسمع صوتك وقارنه بالنطق الصح.</div></div>';
  var cls=last.score>=80?'good':(last.score>=50?'mid':'bad');
  return '<div class="scorebox '+cls+'">'
    + '<div class="score">'+last.score+'%</div>'
    + '<div class="said">سمعتك بتقول: <i dir="ltr">'+esc(last.said||'—')+'</i></div>'
    + (last.missed&&last.missed.length? '<div class="missed">كلمات ناقصة: <b dir="ltr">'+esc(last.missed.join(', '))+'</b></div>':'')
    + (last.score>=80? '<div class="okline">نطق كويس 👏</div>':'<div class="warnline">جرّب تاني بالراحة</div>')
    + '</div>';
}

function bindPractice(){
  var q=document.getElementById('pquit'); if(q) q.onclick=function(){ go('sentences'); };
  var t=document.getElementById('toggleHide');
  if(t) t.onclick=function(){ view.practice.hide=!view.practice.hide; view.practice.last=null; render(); };
  var m=document.getElementById('micBtn');
  if(m) m.onclick=function(){
    var p=view.practice;
    var s=S.sentences.filter(function(x){ return x.id===p.ids[p.pos]; })[0];
    if(!s) return;
    listenFor(s.en);
  };
  var r=document.getElementById('recBtn'); if(r) r.onclick=recordOnce;
  var n=document.getElementById('pnext');
  if(n) n.onclick=function(){
    var p=view.practice;
    p.pos++; p.last=null;
    if(p.pos>=p.ids.length){ view.flash='خلصت التمرين ✅'; view.practice=null; go('sentences'); }
    else render();
  };
}

function listenFor(target){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
    view.practice.last={err:'المتصفح ده مش بيدعم مقارنة النطق. استخدم زرار التسجيل واسمعه.'};
    render(); return;
  }
  var btn=document.getElementById('micBtn'); if(btn){ btn.classList.add('rec'); btn.textContent='…'; }
  var r=new SR();
  r.lang='en-US'; r.interimResults=false; r.maxAlternatives=1; r.continuous=false;
  var handled=false;
  r.onresult=function(e){
    handled=true;
    var said=(e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||'';
    var cmp=compareSpeech(target,said);
    view.practice.last={said:said,score:cmp.score,missed:cmp.missed};
    afterSay(cmp.score);
  };
  r.onerror=function(e){
    handled=true;
    view.practice.last={err:'مسمعتش صوت واضح ('+(e.error||'error')+'). جرّب تاني في مكان هادي.'};
    render();
  };
  r.onend=function(){ if(!handled){ view.practice.last={err:'مسمعتش حاجة. اضغط المايك واتكلم.'}; render(); } };
  try{ r.start(); }catch(err){ view.practice.last={err:'مش عارف أشغّل المايك.'}; render(); }
}

function afterSay(score){
  var p=view.practice;
  var s=S.sentences.filter(function(x){ return x.id===p.ids[p.pos]; })[0];
  if(s){
    if(score>(s.best||0)) s.best=score;
    if(score>=80 && p.hide){ s.said=(s.said||0)+1; if(s.said>=2) s.mastered=true; }
    save();
  }
  render();
}

var rec=null, chunks=[], recUrl=null;
function recordOnce(){
  if(!navigator.mediaDevices||!window.MediaRecorder){
    view.practice.last={err:'التسجيل مش مدعوم في المتصفح ده.'}; render(); return;
  }
  if(rec && rec.state==='recording'){ rec.stop(); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    chunks=[]; rec=new MediaRecorder(stream);
    rec.ondataavailable=function(e){ if(e.data && e.data.size) chunks.push(e.data); };
    rec.onstop=function(){
      stream.getTracks().forEach(function(t){ t.stop(); });
      var blob=new Blob(chunks,{type:'audio/webm'});
      if(recUrl) URL.revokeObjectURL(recUrl);
      recUrl=URL.createObjectURL(blob);
      view.practice.last={rec:recUrl};
      render();
    };
    rec.start();
    var b=document.getElementById('recBtn'); if(b) b.textContent='⏹ وقّف التسجيل';
    setTimeout(function(){ if(rec && rec.state==='recording') rec.stop(); },8000);
  }).catch(function(){
    view.practice.last={err:'محتاج إذن المايك من المتصفح.'}; render();
  });
}

/* ================= verbs ================= */
function htmlVerbs(){
  var q=(view.vq||'').trim().toLowerCase();
  var list=VERBS.filter(function(v){ return !q || v.b.indexOf(q)>=0 || v.ar.indexOf(q)>=0; });
  return headerHtml()
    + '<section class="card"><div class="eyebrow">بنك الأفعال</div>'
    + '<h2>'+VERBS.length+' فعل أساسي</h2>'
    + '<p class="hint">المصدر والماضي والتصريف التالت والـ ing، مع مثال ونطق.</p>'
    + '<input id="vq" class="eninput" placeholder="دور على فعل بالعربي أو الإنجليزي" value="'+esc(view.vq||'')+'">'
    + '<button class="btn primary wide" id="vdrill">اتمرّن على ١٠ أفعال</button></section>'
    + '<div class="vlist">'+list.map(function(v){
        return '<button class="vrow" data-v="'+esc(v.b)+'"><b dir="ltr">'+esc(v.b)+'</b><span>'+esc(v.ar)+'</span><i>›</i></button>';
      }).join('')+'</div>';
}

function bindVerbs(){
  var i=document.getElementById('vq');
  if(i) i.oninput=function(){ view.vq=this.value; var list=document.getElementById('vq'); var pos=this.selectionStart; render(); var el=document.getElementById('vq'); if(el){ el.focus(); try{ el.setSelectionRange(pos,pos); }catch(e){} } };
  var d=document.getElementById('vdrill'); if(d) d.onclick=startDrill;
}

function htmlVerb(){
  var v=view.verb;
  if(!v) return '<div class="empty">مفيش فعل.</div>';
  var forms=[['المصدر (base)',v.b],['الماضي (past)',v.past],['التصريف التالت (past participle)',v.pp],['الـ ing',v.ing]];
  return '<div class="screen">'
    + '<header class="lessonbar"><button class="iconbtn" id="vback">→</button>'
    + '<div class="lessonbar-t"><b dir="ltr">'+esc(v.b)+'</b><span>'+esc(v.ar)+'</span></div></header>'
    + '<section class="card"><div class="vforms big">'+forms.map(function(f){
        var s=String(f[1]).split(' / ')[0];
        return '<div class="vf"><span>'+f[0]+'</span><b dir="ltr">'+esc(f[1])+'</b><button class="mini" data-say="'+esc(s)+'">🔊</button></div>';
      }).join('')+'</div></section>'
    + '<section class="card"><div class="eyebrow">في جملة</div>'
    + '<div class="enbig" dir="ltr">'+esc(v.ex)+'</div>'
    + '<button class="speakbtn" data-say="'+esc(v.ex)+'">🔊 اسمع</button>'
    + '<div class="ar">'+esc(v.exAr)+'</div></section>'
    + '<button class="btn primary wide" id="vdrill2">اتمرّن على الأفعال</button>'
    + '</div>';
}

function bindVerb(){
  var b=document.getElementById('vback'); if(b) b.onclick=function(){ go('verbs'); };
  var d=document.getElementById('vdrill2'); if(d) d.onclick=startDrill;
}

function startDrill(){
  var pool=shuffle(VERBS).slice(0,10);
  var qs=pool.map(function(v){
    var kind=Math.random();
    var others=shuffle(VERBS.filter(function(x){ return x.b!==v.b; })).slice(0,3);
    if(kind<0.45){
      return { key:'past:'+v.b, prompt:'الماضي من «'+v.b+'»؟', promptEn:v.b, promptRtl:true,
        options:shuffle([{id:'ok',text:v.past}].concat(others.map(function(o){ return {id:'x'+o.b,text:o.past}; }))),
        answerId:'ok', note:v.b+' → '+v.past };
    } else if(kind<0.75){
      return { key:'pp:'+v.b, prompt:'التصريف التالت من «'+v.b+'»؟', promptEn:v.b, promptRtl:true,
        options:shuffle([{id:'ok',text:v.pp}].concat(others.map(function(o){ return {id:'x'+o.b,text:o.pp}; }))),
        answerId:'ok', note:v.b+' → '+v.pp };
    }
    return { key:'ar:'+v.b, prompt:'إيه معنى «'+v.b+'»؟', promptEn:v.b, promptRtl:true,
      options:shuffle([{id:'ok',text:v.ar}].concat(others.map(function(o){ return {id:'x'+o.b,text:o.ar}; }))),
      answerId:'ok', note:v.b+' = '+v.ar };
  });
  view.session={ kind:'verbs', title:'تمرين الأفعال', questions:qs, pos:0, unique:qs.length, firstTry:0, wrong:{}, retried:{}, locked:false };
  go('quiz');
}

/* ================= lesson cards ================= */
function openLesson(id){ view.lessonId=id; view.ci=0; go('cards'); }

function htmlCards(){
  var l=LESSONS.filter(function(x){ return x.id===view.lessonId; })[0];
  if(!l) return '<div class="empty">الدرس مش موجود.</div>';
  var it=l.items[view.ci];
  var last=view.ci===l.items.length-1;
  return '<div class="screen">'
    + '<header class="lessonbar"><button class="iconbtn" id="cback">→</button>'
    + '<div class="lessonbar-t"><b>'+esc(l.title)+'</b><span>'+(view.ci+1)+' من '+l.items.length+'</span></div></header>'
    + '<div class="bar"><i style="width:'+Math.round((view.ci+1)/l.items.length*100)+'%"></i></div>'
    + (view.ci===0 && l.tip? '<div class="tip"><b>قاعدة سريعة:</b> '+esc(l.tip)+'</div>' : '')
    + '<section class="card wordcard">'
    + '<div class="eyebrow">'+esc(l.level)+'</div>'
    + '<h1 class="enbig" dir="ltr">'+esc(it.en)+'</h1>'
    + '<button class="speakbtn" data-say="'+esc(it.en)+'">🔊 اسمع النطق</button>'
    + '<div class="arbig">'+esc(it.ar)+'</div>'
    + '<div class="divider"></div>'
    + '<div class="exlabel">مثال</div>'
    + '<p class="ex" dir="ltr">'+esc(it.ex)+' <button class="mini" data-say="'+esc(it.ex)+'">🔊</button></p>'
    + '<p class="exar">'+esc(it.exAr)+'</p>'
    + '</section>'
    + '<div class="row gap"><button class="btn ghost" id="cprev"'+(view.ci===0?' disabled':'')+'>السابق</button>'
    + '<button class="btn primary wide" id="cnext">'+(last?'ابدأ الاختبار':'التالي')+'</button></div>'
    + '</div>';
}

function bindCards(){
  var b=document.getElementById('cback'); if(b) b.onclick=function(){ go('home'); };
  var p=document.getElementById('cprev');
  if(p) p.onclick=function(){ if(view.ci>0){ view.ci--; render(); } };
  var n=document.getElementById('cnext');
  if(n) n.onclick=function(){
    var l=LESSONS.filter(function(x){ return x.id===view.lessonId; })[0];
    if(view.ci<l.items.length-1){ view.ci++; render(); }
    else startLessonQuiz(l.id);
  };
}

/* ================= quizzes ================= */
function buildItemQuestions(ids){
  return ids.map(function(id){
    var it=byId(id);
    if(!it) return null;
    var pool=ALL.filter(function(x){ return x.id!==id; });
    var dis=shuffle(pool).slice(0,3);
    var rev=Math.random()<0.4;
    var opts=shuffle([it].concat(dis));
    return {
      key:id,
      prompt: rev? it.ar : it.en,
      promptEn: rev? null : it.en,
      options: opts.map(function(o){ return {id:o.id,text:rev?o.en:o.ar}; }),
      answerId:id,
      item:it
    };
  }).filter(Boolean);
}

function startLessonQuiz(lessonId){
  var l=LESSONS.filter(function(x){ return x.id===lessonId; })[0];
  var ids=l.items.map(function(_,i){ return l.id+'-'+i; });
  var extra=Object.keys(S.review).filter(function(id){ return ids.indexOf(id)<0; }).slice(0,3);
  var all=ids.concat(extra);
  var qs=buildItemQuestions(all);
  view.session={ kind:'lesson', lessonId:lessonId, title:l.title, questions:qs, pos:0, unique:all.length, firstTry:0, wrong:{}, retried:{}, locked:false };
  go('quiz');
}

function startReview(){
  var ids=Object.keys(S.review).slice(0,12);
  if(!ids.length){ return; }
  var qs=buildItemQuestions(ids);
  view.session={ kind:'review', title:'مراجعة الكلمات الصعبة', questions:qs, pos:0, unique:ids.length, firstTry:0, wrong:{}, retried:{}, locked:false };
  go('quiz');
}

function drawQuiz(){
  var s=view.session;
  if(!s){ go('home'); return; }
  if(s.pos>=s.questions.length){ finishQuiz(); return; }
  var q=s.questions[s.pos];
  var pct=Math.round(s.pos/s.questions.length*100);
  var dir=q.promptEn?'ltr':'rtl';
  var label=q.promptEn?'اختار المعنى بالعربي':'اختار بالإنجليزي';
  appEl.innerHTML='<div class="screen">'
    + '<header class="lessonbar"><button class="iconbtn" id="qquit">✕</button>'
    + '<div class="lessonbar-t"><b>'+esc(s.title||'اختبار')+'</b><span>سؤال '+(s.pos+1)+' من '+s.questions.length+'</span></div></header>'
    + '<div class="bar"><i style="width:'+pct+'%"></i></div>'
    + '<section class="card qcard"><div class="eyebrow">'+label+'</div>'
    + '<div class="qprompt" dir="'+dir+'">'+esc(q.prompt)+'</div>'
    + (q.promptEn? '<button class="speakbtn" data-say="'+esc(q.promptEn)+'">🔊 اسمع</button>':'')
    + '</section>'
    + '<div class="options">'+q.options.map(function(o){
        return '<button class="opt" data-opt="'+esc(o.id)+'" dir="'+(q.promptEn?'rtl':'ltr')+'">'+esc(o.text)+'</button>';
      }).join('')+'</div>'
    + '</div>';
  var opts=appEl.querySelector('.options');
  if(opts) opts.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('[data-opt]'):null;
    if(b) answerQuiz(b.getAttribute('data-opt'));
  });
  var qq=document.getElementById('qquit');
  if(qq) qq.onclick=function(){ if(confirm('تخرج من الاختبار؟')){ view.session=null; go('home'); } };
}

function answerQuiz(id){
  var s=view.session;
  if(!s||s.locked) return;
  s.locked=true;
  var q=s.questions[s.pos];
  var ok=(id===q.answerId);
  var opts=appEl.querySelectorAll('[data-opt]');
  for(var i=0;i<opts.length;i++){
    var b=opts[i];
    b.classList.add('locked');
    if(b.getAttribute('data-opt')===q.answerId) b.classList.add('ok');
    if(b.getAttribute('data-opt')===id && !ok) b.classList.add('bad');
  }
  if(ok){
    if(!q.retry) s.firstTry++;
    var r=S.review[q.key];
    if(r){ r.streak=(r.streak||0)+1; if(r.streak>=2) delete S.review[q.key]; }
  }else{
    s.wrong[q.key]=true;
    if(s.kind!=='verbs'){
      var rr=S.review[q.key]||{streak:0,added:today()};
      rr.streak=0; S.review[q.key]=rr;
      if(!q.retry && !s.retried[q.key]){
        s.retried[q.key]=true;
        s.questions.push(Object.assign({},q,{retry:true,options:shuffle(q.options)}));
      }
    }
  }
  save();
  setTimeout(function(){
    s.pos++; s.locked=false;
    if(s.pos>=s.questions.length) finishQuiz(); else drawQuiz();
  }, ok?600:1200);
}

function finishQuiz(){
  var s=view.session;
  if(!s){ go('home'); return; }
  var pct=Math.round(s.firstTry/Math.max(1,s.unique)*100);
  if(s.kind==='lesson'){ S.done[s.lessonId]={score:pct,date:today(),total:s.unique}; }
  bumpStreak(); save();
  var wrong=Object.keys(s.wrong).map(function(k){ return byId(k); }).filter(Boolean);
  view.result={ pct:pct, firstTry:s.firstTry, unique:s.unique, wrong:wrong, kind:s.kind, title:s.title };
  view.session=null;
  go('result');
}

function htmlResult(){
  var r=view.result;
  if(!r) return '<div class="empty">مفيش نتيجة.</div>';
  var msg = r.pct>=80? 'ممتاز 👏' : (r.pct>=50? 'كويس، كمّل' : 'محتاج مراجعة');
  return '<div class="screen">'
    + '<section class="card resultcard">'
    + '<div class="bigscore">'+r.pct+'%</div>'
    + '<h1>'+msg+'</h1>'
    + '<p class="muted">'+r.firstTry+' صح من '+r.unique+' من أول مرة</p>'
    + '</section>'
    + (r.wrong.length? '<section class="card"><div class="eyebrow">هترجع في المراجعة</div>'
        + r.wrong.map(function(it){
            return '<div class="wrow"><b dir="ltr">'+esc(it.en)+'</b> <button class="mini" data-say="'+esc(it.en)+'">🔊</button><span>'+esc(it.ar)+'</span></div>';
          }).join('')+'</section>' : '')
    + '<div class="row gap"><button class="btn primary wide" id="rHome">الرئيسية</button></div>'
    + (r.wrong.length? '<button class="btn ghost wide" id="rReview">راجع الأخطاء دلوقتي</button>' : '')
    + '</div>';
}

function bindResult(){
  var h=document.getElementById('rHome'); if(h) h.onclick=function(){ go('home'); };
  var r=document.getElementById('rReview');
  if(r) r.onclick=function(){
    var ids=Object.keys(S.review).slice(0,12);
    if(!ids.length){ go('home'); return; }
    var qs=buildItemQuestions(ids);
    view.session={ kind:'review', title:'مراجعة', questions:qs, pos:0, unique:ids.length, firstTry:0, wrong:{}, retried:{}, locked:false };
    go('quiz');
  };
}

/* ================= global delegation ================= */
appEl.addEventListener('click',function(e){
  var el=e.target;
  var p=el.closest?el.closest('[data-prac]'):null;
  if(p){ startPractice([p.getAttribute('data-prac')]); return; }
  var d=el.closest?el.closest('[data-del]'):null;
  if(d){
    var id=d.getAttribute('data-del');
    if(confirm('تمسح الجملة دي؟')){ S.sentences=S.sentences.filter(function(x){ return x.id!==id; }); save(); render(); }
    return;
  }
  var v=el.closest?el.closest('[data-v]'):null;
  if(v){
    var base=v.getAttribute('data-v');
    var verb=VERBS.filter(function(x){ return x.b===base; })[0];
    if(verb){ view.verb=verb; go('verb'); }
    return;
  }
  var l=el.closest?el.closest('[data-lesson]'):null;
  if(l){ openLesson(l.getAttribute('data-lesson')); return; }
});

if(navEl){
  navEl.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('[data-tab]'):null;
    if(b){ view.flash=''; go(b.getAttribute('data-tab')); }
  });
}

/* ================= init ================= */
render();

if('serviceWorker' in navigator){
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  });
}
})();

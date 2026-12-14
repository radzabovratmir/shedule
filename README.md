<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Расписание 9А</title>
<meta name="claude:search" content="Школьное расписание 9А в реальном времени. Большие часы с секундами, текущий урок, внеурочки и классный час, таймер до конца урока или перемены и следующий урок. Тёмный стеклянный дизайн, вкладки Пн–Сб, у предметов свои цвета. Есть вкладка домашних заданий и голосовой помощник, который отвечает про расписание. Похоже на школьный дневник или трекер расписания.">
<meta name="color-scheme" content="dark">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));min-height:100vh;color:#f2f4ff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
background:radial-gradient(circle at 20% 0%,#2a2f6b 0%,transparent 55%),radial-gradient(circle at 100% 30%,#5b2a6b 0%,transparent 50%),#0e0f1a;background-attachment:fixed}
.clock{text-align:center;margin:2px 0 12px}
.clock .c{font-size:46px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:.02em;line-height:1}
.clock .d{font-size:13px;opacity:.65;margin-top:4px;text-transform:capitalize}
.hero{border-radius:22px;padding:16px;margin-bottom:12px;background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(12px)}
.hero .tag{font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.75}
.hero .title{font-size:22px;font-weight:800;margin:4px 0 0;line-height:1.15}
.hero .lbl{font-size:13px;opacity:.8;margin-top:10px}
.hero .time{font-size:38px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1}
.hero .sub{font-size:13px;opacity:.8;margin-top:4px}
.hero.brk{border-color:#fbbf24;box-shadow:0 0 18px rgba(251,191,36,.25)}
.hero.les{border-color:#6ee7b7;box-shadow:0 0 18px rgba(110,231,183,.25)}
.bar{height:8px;border-radius:8px;background:rgba(255,255,255,.15);margin-top:12px;overflow:hidden}
.bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#6ee7b7,#3b82f6);transition:width 1s linear}
.hero.brk .bar i{background:linear-gradient(90deg,#fbbf24,#f87171)}
#tabs{display:flex;gap:6px;margin-bottom:10px}
#tabs button{flex:1;padding:10px 0;border:1px solid rgba(255,255,255,.12);border-radius:12px;background:rgba(255,255,255,.06);color:#c9cdf0;font-weight:600;font-size:13px}
#tabs button.on{background:#fff;color:#14152a;border-color:#fff}
#tabs button.td{box-shadow:0 0 0 2px #6ee7b7 inset}
.l{display:flex;align-items:center;gap:12px;padding:11px 12px;margin:7px 0;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);transition:.3s}
.l.ex{border-style:dashed;border-color:rgba(251,191,36,.5)}
.n{width:36px;height:36px;flex:none;border-radius:11px;display:grid;place-items:center;font-weight:800;color:#14152a}
.t{flex:1;min-width:0}
.t b{display:block;font-size:15px}
.t small{opacity:.65;font-size:12px}
.tm{font-size:12px;text-align:right;opacity:.8;font-variant-numeric:tabular-nums}
.l.cur{background:rgba(110,231,183,.18);border-color:#6ee7b7;box-shadow:0 0 18px rgba(110,231,183,.35);transform:scale(1.02)}
.l.next{border-color:#3b82f6;box-shadow:0 0 14px rgba(59,130,246,.35)}
.l.done{opacity:.35}
.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:#6ee7b7;margin-right:6px;animation:p 1.2s infinite}
@keyframes p{50%{opacity:.2}}
.ask{display:flex;gap:6px;margin-bottom:6px}
.ask input{flex:1;min-width:0;padding:11px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.07);color:#fff;font-size:14px}
.ask button{padding:0 14px;border:0;border-radius:12px;background:#3b82f6;color:#fff;font-size:18px}
#mic{background:#6ee7b7;color:#14152a}
#mic.rec{background:#f87171;animation:p 1s infinite}
#ans{font-size:13px;opacity:.9;margin:0 2px 10px}
#ans:empty{display:none}
#mode{display:flex;gap:6px;margin-bottom:10px}
#mode button{flex:1;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#c9cdf0;font-weight:700}
#mode button.on{background:#3b82f6;color:#fff;border-color:#3b82f6}
.hwb{font-size:12px;color:#fbbf24;margin-top:3px}
.hwform{display:flex;gap:6px;margin-bottom:8px}
.hwform select,.hwform input{padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.07);color:#fff;font-size:14px;min-width:0}
.hwform select{max-width:42%}
.hwform input{flex:1}
.hwform button{padding:0 14px;border:0;border-radius:12px;background:#6ee7b7;color:#14152a;font-size:20px;font-weight:800}
.hwr{display:flex;align-items:center;gap:10px;padding:10px 12px;margin:6px 0;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.hwr.dn{opacity:.45}
.hwr.dn small{text-decoration:line-through}
.hwr input{width:22px;height:22px;flex:none}
.hwr button{border:0;background:none;color:#f87171;font-size:16px}
.empty{text-align:center;opacity:.6;padding:14px;font-size:13px}
select option{color:#000}
</style>
</head>
<body>
<div class="clock"><div class="c" id="clk"></div><div class="d" id="dt"></div></div>
<div class="hero" id="hero"></div>
<div class='ask'><input id='q' placeholder='Спроси: что дальше? Запиши дз…' enterkeyhint='send'><button id='mic' style='display:none' title='Голос'>🎤</button><button id='go'>➤</button></div>
<div id='ans'></div>
<div id='mode'><button id='m1' class='on' onclick='setMode(0)'>📅 Расписание</button><button id='m2' onclick='setMode(1)'>📝 ДЗ</button></div>
<div id='hwv' style='display:none'></div>
<div id="tabs"></div>
<div id="list"></div>
<script>
// Слоты уроков (минуты от полуночи)
const T=[[540,585],[595,640],[660,705],[725,770],[790,835],[845,890],[900,945],[955,1000],[1010,1055]];
// Уроки по дням (в понедельник первым идёт классный час в 9:00)
const S=[
["Классный час|","Литература|320","Химия|317","Русский язык|320","Английский|312/309/329","Алгебра|208","Вероят. и ст.|208"],
["Информатика|202","Физкультура|Зал 3","География|208","Биология|208","История|302","Второй иностр.|304","Русский язык|320"],
["Химия|317","Геометрия|208","Физика|105","ОБЗР|306","Алгебра|208","Английский|304/329","Литература|320"],
["Труд / технология|106","Геометрия|208","Физкультура|Зал 3","Алгебра|208","Литература|320","Английский|315/329","Инд. проект|310"],
["Физика|105","Русский язык|320","Биология|208","География|208","Английский|312/303/329"],
["Физика|105","Второй иностр.|304","История|302","Обществознание|302"]];
// Внеурочки: [день, название, кабинет, начало, конец] в минутах
const E=[
[0,"Внеурочка: ОГЭ география","210",495,540],   // 8:15–9:00
[2,"Внеурочка: ОГЭ физика","105",490,540],      // 8:10–9:00
[3,"Внеурочка: ОГЭ русский","320",500,540],     // 8:20–9:00
[4,"Внеурочка: ОГЭ математика","208",845,890]   // 14:05–14:50
];
const D=["Пн","Вт","Ср","Чт","Пт","Сб"];
// Собираем день: уроки + внеурочки, по времени
const I=S.map((day,d)=>{
  let k=0;
  const a=day.map((x,i)=>{const[n,r]=x.split("|");const kc=n==="Классный час";return{n,r,s:T[i][0],e:T[i][1],t:kc?2:0,num:kc?"КЧ":++k}});
  const b=E.filter(x=>x[0]===d).map(x=>({n:x[1],r:x[2],s:x[3],e:x[4],t:1,num:"★"}));
  return a.concat(b).sort((p,q)=>p.s-q.s);
});
const COL=[["Литер","#fdd9a8"],["Хим","#a7f0c4"],["Рус","#f6b0b0"],["Англ","#c8b8ff"],["Алг","#a9c7ff"],["Геом","#a9c7ff"],["Вероят","#c8b8ff"],["Информ","#9fe8e0"],["Физк","#a9d8ff"],["Геогр","#fbe9a0"],["Биол","#a7f0c4"],["Истор","#e6d3b0"],["Второй","#c8b8ff"],["Физика","#9ed4ff"],["ОБЗР","#ffcf99"],["Труд","#d9b8ff"],["Инд","#d5d5d5"],["Общ","#e6d3b0"],["Класс","#ffd6e8"]];
const color=x=>{if(x.t===1)return"#fbbf24";for(const[k,c]of COL)if(x.n.startsWith(k))return c;return"#ddd"};
const p2=x=>String(x).padStart(2,"0");
const f=m=>p2(Math.floor(m/60))+":"+p2(m%60);
const fmt=x=>{const s=Math.max(0,Math.ceil(x*60));return p2(Math.floor(s/60))+":"+p2(s%60)};
let sel=null;
const today=()=>{const d=new Date().getDay();return d===0?-1:d-1};
function render(){
  const n=new Date(),m=n.getHours()*60+n.getMinutes()+n.getSeconds()/60;
  document.getElementById("clk").textContent=p2(n.getHours())+":"+p2(n.getMinutes())+":"+p2(n.getSeconds());
  document.getElementById("dt").textContent=n.toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"});
  const td=today(),day=sel===null?(td<0?0:td):sel,it=I[day],isT=day===td;
  let cur=-1,next=-1;
  if(isT)for(let i=0;i<it.length;i++){
    if(m>=it[i].s&&m<it[i].e)cur=i;
    if(next<0&&m<it[i].s)next=i;
  }
  const hero=document.getElementById("hero");
  let h,cls="hero";
  if(td<0)h='<div class="tag">Сегодня</div><div class="title">Воскресенье 😎</div><div class="sub">Уроков нет, отдыхай, братан</div>';
  else if(cur>=0){
    cls+=" les";
    const c=it[cur],p=(m-c.s)/(c.e-c.s)*100,nx=it[cur+1];
    const tag=c.t===1?"Идёт внеурочка":c.t===2?"Идёт классный час":"Идёт урок "+c.num;
    h='<div class="tag"><span class="live"></span>'+tag+'</div><div class="title">'+c.n+'</div>'
     +'<div class="lbl">До конца '+(c.t===0?"урока":"занятия")+'</div><div class="time">'+fmt(c.e-m)+'</div>'
     +'<div class="sub">'+(nx?'Дальше: '+nx.n+' в '+f(nx.s):'Это последнее на сегодня 🔥')+'</div><div class="bar"><i style="width:'+p+'%"></i></div>';
  }else if(next>=0){
    cls+=" brk";
    const x=it[next],st=next===0?x.s-60:it[next-1].e,p=Math.min(100,Math.max(0,(m-st)/(x.s-st)*100));
    h='<div class="tag">'+(next===0?'Утро':'Перемена')+'</div><div class="title">'+(next===0?'Скоро начало занятий':'Отдыхай')+'</div>'
     +'<div class="lbl">'+(next===0?'До начала':'До конца перемены')+'</div><div class="time">'+fmt(x.s-m)+'</div>'
     +'<div class="sub">Дальше: '+x.n+' в '+f(x.s)+'</div><div class="bar"><i style="width:'+p+'%"></i></div>';
  }else h='<div class="tag">Сегодня</div><div class="title">Всё, на сегодня кончили ✅</div><div class="sub">Го домой</div>';
  hero.className=cls;hero.innerHTML=h;const hid=mode==='hw'?'none':'';document.getElementById('tabs').style.display=hid;document.getElementById('list').style.display=hid;
  document.getElementById("tabs").innerHTML=D.map((d,i)=>'<button class="'+(i===day?"on ":"")+(i===td?"td":"")+'" onclick="sel='+i+';render()">'+d+'</button>').join("");
  document.getElementById("list").innerHTML=it.map((x,i)=>{
    let c="l"+(x.t===1?" ex":"");
    if(isT){if(i===cur)c+=" cur";else if(i===next&&cur<0)c+=" next";else if(m>=x.e)c+=" done"}
    return '<div class="'+c+'"><div class="n" style="background:'+color(x)+'">'+x.num+'</div><div class="t"><b>'+x.n+'</b><small>'+(x.r?"каб. "+x.r:"&nbsp;")+'</small>'+hwBadge(x)+'</div><div class="tm">'+f(x.s)+'<br>'+f(x.e)+'</div></div>';
  }).join("");
}
let mode='sch',HW=[],dbDoc=null,dict=null,listening=false,base='',seq=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>\x22\x27]/g,c=>'&#'+c.charCodeAt(0)+';');
const SUBJ=[...new Set(I.flat().filter(x=>x.t===0).map(x=>x.n))];
const dkey=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const dlabel=k=>{const a=k.split('-');return new Date(+a[0],a[1]-1,+a[2]).toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'})};
function nextDate(sub){const n=new Date();for(let k=1;k<=14;k++){const d=new Date(n.getFullYear(),n.getMonth(),n.getDate()+k),w=(d.getDay()+6)%7;if(w<6&&I[w].some(x=>x.t===0&&x.n===sub))return d}return new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)}
function hwBadge(x){if(x.t!==0)return '';const p=HW.filter(h=>!h.done&&h.sub===x.n);return p.length?`<div class='hwb'>📝 ${esc(p.map(h=>h.text).join('; '))}</div>`:''}
function matchSubj(s){s=String(s||'').toLowerCase();return SUBJ.find(x=>x.toLowerCase()===s)||SUBJ.find(x=>x.toLowerCase().includes(s)||s.includes(x.toLowerCase()))}
function save(){try{localStorage.setItem('hw9a',JSON.stringify(HW))}catch(e){}if(dbDoc)dbDoc.set({items:HW}).catch(()=>{})}
function addHW(sub,text){HW.push({id:Date.now()+(seq++),sub,text,due:dkey(nextDate(sub)),done:false});save();renderAll()}
function tog(id){const h=HW.find(x=>x.id===id);if(h){h.done=!h.done;save();renderAll()}}
function del(id){HW=HW.filter(x=>x.id!==id);save();renderAll()}
function addFromForm(){const t=$('ht').value.trim();if(t)addHW($('hs').value,t)}
function setMode(i){mode=i?'hw':'sch';$('m1').className=i?'':'on';$('m2').className=i?'on':'';renderAll()}
function row(h){return `<div class='hwr${h.done?' dn':''}'><input type='checkbox' ${h.done?'checked':''} onchange='tog(${h.id})'><div class='t'><b>${esc(h.sub)}</b><small>${esc(h.text)} · к ${esc(dlabel(h.due))}</small></div><button onclick='del(${h.id})'>✕</button></div>`}
function renderHw(){const el=$('hwv');if(mode!=='hw'){el.style.display='none';return}el.style.display='';const a=HW.filter(h=>!h.done).sort((p,q)=>p.due<q.due?-1:1),d=HW.filter(h=>h.done);
el.innerHTML=`<div class='hwform'><select id='hs'>${SUBJ.map(s=>`<option>${esc(s)}</option>`).join('')}</select><input id='ht' placeholder='Что задали'><button onclick='addFromForm()'>＋</button></div>`+(a.length?a.map(row).join(''):`<div class='empty'>ДЗ нет, красота 😎</div>`)+(d.length?`<div class='empty'>Сделано</div>`+d.map(row).join(''):'')}
function renderAll(){render();renderHw()}
async function ask(q,spoken){const box=$('ans');box.textContent='Думаю…';
try{const sm=await claude.use('sample');if(!sm){box.textContent='Вопросы и голос работают, когда страница открыта в аккаунте Claude';return}
const n=new Date(),ctx={now:n.toLocaleString('ru-RU'),weekday:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][(n.getDay()+6)%7],schedule:I.map((d,i)=>({day:D[i],items:d.map(x=>x.n+' '+f(x.s)+'-'+f(x.e)+(x.r?' каб.'+x.r:''))})),hw:HW.filter(h=>!h.done).map(h=>({sub:h.sub,text:h.text,due:h.due})),subjects:SUBJ};
const r=await sm.json(`Ты помощник школьника, отвечай по-русски, коротко (1-2 предложения), по-дружески. Данные: ${JSON.stringify(ctx)}. Вопрос: ${q}. Верни ТОЛЬКО JSON: {"say":"ответ","add_hw":null или {"subject":"предмет из subjects","text":"что задали"}}. add_hw заполняй только если просят записать домашку.`);
let say=String((r&&r.say)||'Не понял, повтори');
if(r&&r.add_hw){const s=matchSubj(r.add_hw.subject);if(s&&r.add_hw.text){addHW(s,String(r.add_hw.text));say+=' ✅'}}
box.textContent=say;
if(spoken){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(say);u.lang='ru-RU';speechSynthesis.speak(u)}catch(e){}}
}catch(e){box.textContent=e&&e.code==='not_granted'?'Нужно разрешить доступ к Claude':'Не вышло, попробуй ещё раз'}}
$('go').onclick=()=>{const v=$('q').value.trim();if(v)ask(v,false)};
$('q').onkeydown=e=>{if(e.key==='Enter'){const v=$('q').value.trim();if(v)ask(v,false)}};
(async()=>{try{dict=await claude.use('dictation')}catch(e){}
if(!dict)return;const mic=$('mic');mic.style.display='';
dict.onPartial(({text})=>{$('q').value=(base+' '+text).trim()});
dict.onFinal(({text})=>{base=(base+' '+text).trim();$('q').value=base});
dict.onState(({state})=>{listening=state==='listening';mic.className=listening?'rec':''});
mic.onclick=()=>{if(!listening){base='';$('q').value='';dict.start().catch(()=>{})}else{dict.stop().then(()=>{const v=$('q').value.trim();if(v)ask(v,true)}).catch(()=>{})}}})();
async function load(){try{const r=localStorage.getItem('hw9a');if(r)HW=JSON.parse(r)||[]}catch(e){}
renderAll();
try{const db=await claude.use('db'),us=await claude.use('user');if(db&&us){const id=await us.id();dbDoc=db.doc('data/users/'+id+'/hw');const s=await dbDoc.get();if(s.exists){HW=JSON.parse(JSON.stringify(s.data().items||[]));renderAll()}}}catch(e){}}
render();setInterval(render,1000);load();
</script>
</body>
</html>

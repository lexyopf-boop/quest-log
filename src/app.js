import {T,LANG,LOC,startI18n} from './i18n.js';
import {initializeApp} from 'firebase/app';
import {initializeAppCheck,ReCaptchaV3Provider,ReCaptchaEnterpriseProvider,getToken as getACToken} from 'firebase/app-check';
import {getAI,getGenerativeModel,GoogleAIBackend,Schema} from 'firebase/ai';
import {deleteUser,getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signInWithRedirect,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,connectAuthEmulator} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,connectFirestoreEmulator,collection,doc,setDoc,deleteDoc,onSnapshot,query,where,orderBy,limit,addDoc,updateDoc,arrayUnion,arrayRemove,getDoc,getDocs,documentId} from 'firebase/firestore';
const $=id=>document.getElementById(id),K='questlog-v2';
startI18n();
const I={today:'<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',focus:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',proof:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l2-3h4l2 3"/>',shop:'<path d="M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0"/>',badges:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8a7 7 0 0 0 7 7z"/>',cam:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
const ic=(k,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
I.groups='<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.5.6 4 2.8 4 6"/>';
I.heart='<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>';
I.install='<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>';
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const V=[['today','Today',1],['focus','Focus',1],['groups','Groups',1],['shop','Shop',1],['progress','Progress',1],['proof','Proof wall',0],['badges','Badges',0]].concat(standalone?[]:[['install','Get app',1]]);
const navA=([k,n])=>`<a href="#${k}" data-v="${k}" aria-label="${n}">${ic(k)}<span>${n}</span></a>`;
$('tabs').innerHTML=V.map(navA).join('');$('bot').innerHTML=V.filter(x=>x[2]).map(navA).join('');
let onRoute=()=>{};
const route=()=>{const h=location.hash.slice(1),grp=h.startsWith('group-'),v=V.some(x=>x[0]==h)||h=='profile'||h=='settings'||h=='admin'?h:grp?'group':'today';
 document.body.classList.toggle('noh',v=='profile'||v=='group'||v=='install'||v=='settings'||v=='admin');document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id=='v-'+v));
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.v==v||(grp&&a.dataset.v=='groups')));onRoute(v,grp?h.slice(6):null)};
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
const dk=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),today=()=>dk(new Date());
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
let S=null;
try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!S){let o=null;try{o=JSON.parse(localStorage.getItem('questlog-v1'))}catch(e){}
 if(o){S={habits:o.habits.map((h,i)=>({id:String(h.id),n:h.n,p:h.p,c:i})),log:o.log.map((l,i)=>({id:'m'+i,h:String(l.h),d:l.d,img:l.img||'',g:0,t:i}))};if(o.pts)S.log.push({id:'legacy',h:'',d:'',img:'',g:o.pts,t:0})}
 else S={rewards:[],habits:[['1','Morning workout',50],['2','Read 20 pages',25],['3','Make the bed',10]].map(([id,n,p],c)=>({id,n:T(n),p,c})),log:[]}}
const RW0=[['r1','30 minutes of gaming',150],['r2','Favourite snack',100],['r3','Movie night',400],['r4','Lazy morning, no alarm',600]].map(([id,n,c],o)=>({id,n:T(n),c,o}));if(!S.profile)S.profile=[];if(!S.rewards||!S.rewards.length&&!S.rwInit){S.rewards=RW0;S.rwInit=1}
const SK=[['cobalt','Cobalt',0,'#2b3cff','#ff5a4e'],['forest','Forest',300,'#11734b','#ffb020'],['ocean','Ocean',300,'#0b6e99','#ff7a59'],['sunset','Sunset',500,'#c92a5b','#ffb020'],['midnight','Midnight',800,'#3b2b8f','#2fd3c4']];
let skin='cobalt';try{skin=localStorage.getItem('questlog-skin')||'cobalt'}catch(e){}
const owns=k=>k=='cobalt'||S.log.some(l=>l.h=='theme'&&l.n==k);
const applySkin=()=>{if(!owns(skin))skin='cobalt';document.documentElement.dataset.skin=skin};
const saveLocal=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const u=s=>'<span translate="no">'+esc(s)+'</span>';
const okImg=s=>/^data:image\/jpeg;base64,[\w+/=]+$/.test(s||'');
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2000)};
const setSync=t=>{$('sync').textContent=t};
const pts=()=>S.log.reduce((a,l)=>a+Math.max(0,+l.g||0),0),bal=()=>S.log.reduce((a,l)=>a+(+l.g||0),0);
const dOf=k=>{const[a,m,d]=String(k).split('-');return new Date(a,m-1,d)};
const wkStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const hab=h=>typeof h=='object'?h:S.habits.find(x=>x.id==h)||{id:h};
const isDue=(h,d)=>!h.sch||h.sch=='daily'||h.sch=='weekly'||(h.sch=='days'&&(h.dw||[]).includes(d.getDay()));
const doneOn=(h,k)=>S.log.some(l=>l.h==h.id&&l.d==k&&!l.st);
const frozen=k=>S.log.some(l=>l.h=='freeze'&&l.d==k);
const weekDone=(h,ws)=>{let c=0;for(let i=0;i<7;i++){const d=new Date(ws);d.setDate(d.getDate()+i);const k=dk(d);if(doneOn(h,k)||frozen(k))c++}return c};
const dueToday=h=>h.sch=='weekly'?(weekDone(h,wkStart(new Date()))<(h.wn||1)||doneOn(h,today())):isDue(h,new Date());
const schLabel=h=>h.sch=='days'?(h.dw||[]).slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map(i=>new Date(2024,0,i+7).toLocaleDateString(LOC,{weekday:'short'})).join(', '):h.sch=='weekly'?(h.wn||1)+'× a week':'Every day';
function slots(h){const own=S.log.filter(l=>l.h==h.id&&!l.st);if(!own.length)return[];const first=own.reduce((m,l)=>Math.min(m,dOf(l.d).getTime()),Infinity),out=[];
 if(h.sch=='weekly'){for(let w=wkStart(new Date(first));w<=wkStart(new Date());w.setDate(w.getDate()+7))out.push(weekDone(h,w)>=(h.wn||1));return out}
 for(let d=new Date(first);d<=new Date();d.setDate(d.getDate()+1)){if(!isDue(h,d))continue;const k=dk(d);out.push(doneOn(h,k)||frozen(k))}return out}
const streakOf=(hh,best)=>{const h=hab(hh),a=slots(h);if(best){let b=0,c=0;a.forEach(x=>{c=x?c+1:0;b=Math.max(b,c)});return b}
 const x=a.slice();if(x.length&&!x[x.length-1])x.pop();let n=0;for(let i=x.length-1;i>=0&&x[i];i--)n++;return n};
const unitOf=h=>h.sch=='weekly'?'week':'day';
const hname=l=>l.n||(S.habits.find(h=>h.id==l.h)||{}).n||'Quest';
const fmtD=s=>{const[a,m,d]=(s||'').split('-');return a?new Date(a,m-1,d).toLocaleDateString(LOC,{month:'short',day:'numeric'}):''};
function render(){
 if(typeof saveRemState=='function'){clearTimeout(render.rt);render.rt=setTimeout(()=>{try{saveRemState()}catch(e){}},1500)}
 const P=pts(),lv=Math.floor(P/200)+1,r=P%200,hs=[...S.habits].sort((a,b)=>a.c-b.c),td=today(),due=hs.filter(dueToday),rest=hs.filter(h=>!dueToday(h));
 const doneT=due.filter(h=>doneOn(h,td)).length;
 applySkin();const B0=bal();$('lv').textContent=lv;$('pts').textContent=B0.toLocaleString(LOC);$('lvring').style.strokeDashoffset=276.5*(1-r/200);
 $('xpt').textContent=(200-r)+' points to level '+(lv+1);$('tdy').textContent=doneT+'/'+due.length;
 $('stk').textContent=Math.max(0,...hs.map(h=>streakOf(h.id)));
 $('greet').textContent=due.length&&doneT==due.length?'All quests done today. Nice work!':doneT?'Keep going, you\'re on a roll.':'Ready for today\'s quests?';
 $('date').textContent=new Date().toLocaleDateString(LOC,{weekday:'long',month:'long',day:'numeric'});
 $('dprog').style.width=(due.length?doneT/due.length*100:0)+'%';
 $('list').innerHTML=due.map(h=>{const l=S.log.find(l=>l.h==h.id&&l.d==td),s=streakOf(h.id),lvl=h.p>=50?'Hard':h.p>=25?'Medium':'Easy';
  const st=l&&l.st;
  return `<div class="q ${l&&!st?'done':''}">${l&&okImg(l.img)?`<img class="th" src="${l.img}" alt="">`:`<div class="th">${ic('cam')}</div>`}<div class="t"><b><button class="hname" data-ed="${esc(h.id)}">${u(h.n)}</button></b><div class="meta"><span class="pill ${h.p>=50?'h':''}">${lvl} · ${+h.p}</span><span class="sch">${esc(schLabel(h))}${h.sch=='weekly'?' · '+weekDone(h,wkStart(new Date()))+'/'+(h.wn||1):''}</span>${s?`<span class="fl">${ic('flame','i')}${s} ${unitOf(h)}${s>1?'s':''}</span>`:''}${s>=2&&!l?'<span>+50% bonus</span>':''}${st=='checking'?'<span class="pill wait">Checking photo…</span>':st=='pending'?`<span class="pill wait">Waiting for a check · +${+l.pend}</span>`:''}</div>${st=='pending'&&l.why?`<small class="mut why">${esc(l.why)}</small>`:''}${st=='pending'&&l.ai?`<small class="mut why">Photo checker: ${u(l.ai)}</small>`:''}</div>${st=='pending'?`<button data-rc="${esc(l.id)}">Check again</button>${live&&myGroups.length&&!l.vp?`<button class="alt" data-ag="${esc(l.id)}">Ask group</button>`:''}`:''}${l?`<button class="alt" data-u="${esc(l.id)}">Undo</button>`:`<button data-p="${esc(h.id)}">Prove it</button>`}<button class="ghost" data-x="${esc(h.id)}" aria-label="Delete quest">${ic('x')}</button></div>`}).join('')+(rest.length?`<details class="rest"><summary>Not due today (${rest.length})</summary>${rest.map(h=>`<div class="q off"><div class="th">${ic('today')}</div><div class="t"><b><button class="hname" data-ed="${esc(h.id)}">${u(h.n)}</button></b><div class="meta"><span class="sch">${esc(schLabel(h))}</span><span>${h.sch=='weekly'?'Weekly goal reached':'Rest day'}</span></div></div></div>`).join('')}</details>`:'')||'<div class="empty">No quests yet. Add your first one.</div>';
 if(!hs.length)$('list').innerHTML='<div class="empty">No quests yet. Add your first one.</div>';
 // focus
 const fl=S.log.filter(l=>l.h=='focus'&&l.d==td);$('fs').textContent=fl.length;$('fm').textContent=fl.reduce((a,l)=>a+(+l.g||0),0);
 // progress
 const proofs=S.log.filter(l=>!l.st&&(S.habits.some(h=>h.id==l.h)||(l.img&&l.h!='focus'))),focusAll=S.log.filter(l=>l.h=='focus'),best=Math.max(0,...hs.map(h=>streakOf(h.id,1)));
 $('stats').innerHTML=[[P.toLocaleString(LOC),'total points'],[proofs.length,'quests proven'],[focusAll.reduce((a,l)=>a+(+l.g||0),0),'focus minutes'],[best,'longest streak (days)']].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
 const wk=[6,5,4,3,2,1,0].map(n=>{const d=ago(n),k=dk(d);return{l:n?d.toLocaleDateString(LOC,{weekday:'short'}):'Today',v:S.log.filter(x=>x.d==k).reduce((a,x)=>a+Math.max(0,+x.g||0),0),t:!n}}),mx=Math.max(1,...wk.map(x=>x.v));
 $('week').innerHTML=wk.map(x=>`<div class="${x.t?'td':''}"><em>${x.v||''}</em><i style="height:${x.v/mx*80}%"></i>${x.l}</div>`).join('');
 $('wk').textContent=wk.reduce((a,x)=>a+x.v,0)+' this week';
 const d30=new Set([...Array(30)].map((_,i)=>dk(ago(i))));
 $('hbars').innerHTML=hs.map(h=>{const n=new Set(S.log.filter(l=>l.h==h.id&&d30.has(l.d)).map(l=>l.d)).size,p=Math.round(n/30*100);return`<div class="hb"><span>${u(h.n)}</span><div class="prog"><i style="width:${p}%"></i></div><span>${p}%</span></div>`}).join('')||'<div class="empty">Add quests to see stats.</div>';
 // proof wall
 const g=S.log.filter(l=>okImg(l.img)&&!l.st).sort((a,b)=>b.t-a.t);
 $('pc').textContent=g.length+' photo'+(g.length==1?'':'s');
 $('gal').innerHTML=g.slice(0,120).map(l=>`<button data-g="${esc(l.id)}"><img src="${l.img}" alt=""><span>${u(hname(l))}<small>${fmtD(l.d)} · +${+l.g}</small></span></button>`).join('')||'<div class="empty">Your proof photos will show here.</div>';
 // shop
 $('bal').textContent=B0.toLocaleString(LOC);$('earned').textContent=P.toLocaleString(LOC)+' earned all time';
 const buy=(c,attr)=>`<button ${attr} ${B0<c?'disabled':''}>${c?c.toLocaleString(LOC):'Free'}</button>`;
 $('rw').innerHTML=[...S.rewards].sort((a,b)=>a.c-b.c).map(r=>`<div class="it"><div class="t"><b>${u(r.n)}</b><small>${+r.c} points</small></div>${buy(+r.c,`data-r="${esc(r.id)}"`)}<button class="ghost" data-rx="${esc(r.id)}" aria-label="Remove reward">${ic('x')}</button></div>`).join('')||'<div class="empty">Add a reward you want to work toward.</div>';
 const yk=dk(ago(1)),fz=S.log.some(l=>l.h=='freeze'&&l.d==yk);
 $('pu').innerHTML=`<div class="it"><span class="sw" style="background:var(--coral)">${ic('flame')}</span><div class="t"><b>Streak saver</b><small>${fz?'Yesterday is covered':'Counts yesterday as done for every quest'}</small></div>${fz?'<small>Active</small>':buy(250,'data-f="1"')}</div>`;
 $('sk').innerHTML=SK.map(([k,n,c,a,b])=>`<div class="it"><span class="sw" style="background:linear-gradient(135deg,${a} 55%,${b} 55%)"></span><div class="t"><b>${n}</b><small>${skin==k?'In use':owns(k)?'Owned':c+' points'}</small></div>${skin==k?'':owns(k)?`<button class="alt" data-use="${k}">Use</button>`:buy(c,`data-th="${k}"`)}</div>`).join('');
 const hs2=S.log.filter(l=>+l.g<0).sort((a,b)=>b.t-a.t).slice(0,15);
 $('hist').innerHTML=hs2.map(l=>`<div><span>${l.h=='theme'?'Theme: '+esc((SK.find(x=>x[0]==l.n)||[0,l.n])[1]):esc(l.n||'Purchase')}<small class="mut"> · ${fmtD(l.d)}</small></span><b>${+l.g}</b></div>`).join('')||'<div class="empty">Nothing bought yet.</div>';
 // badges
 const B=[['First proof','Prove your first quest',proofs.length>=1],['On fire','3-day streak',best>=3],['Unstoppable','7-day streak',best>=7],['Monthly master','30-day streak',best>=30],['Getting started','Reach level 2',lv>=2],['Rising star','Reach level 5',lv>=5],['Legend','Reach level 10',lv>=10],['Deep work','Finish 1 focus session',focusAll.length>=1],['In the zone','Finish 10 focus sessions',focusAll.length>=10],['Clean sweep','Finish every quest in a day',due.length>0&&doneT==due.length],['Collector','Post 25 proof photos',g.length>=25],['Thousand club','Earn 1,000 points',P>=1000],['Treat yourself','Redeem your first reward',S.log.some(l=>l.h=='reward')]];
 $('bc').textContent=B.filter(b=>b[2]).length+' of '+B.length+' unlocked';
 renderProfile(B,P,lv,best,proofs.length);renderCal();if(typeof renderSettings=='function'&&$('sskin'))try{renderSettings()}catch(e){}
 $('bad').innerHTML=B.map(([n,d,o])=>`<div class="${o?'got':''}"><span class="md">${ic('star')}</span><span><b>${n}</b><small>${o?'Unlocked':d}</small></span></div>`).join('');
}
const prof=()=>S.profile.find(x=>x.id=='me')||{id:'me',name:'',bio:'',av:'',bn:''};
const initial=n=>esc((n||'?').trim().charAt(0).toUpperCase()||'?');
function renderProfile(B,P,lv,best,np){const p=prof(),av=okImg(p.av)?`<img src="${p.av}" alt="">`:initial(p.name);
 $('tav').innerHTML=av;$('pav').innerHTML=av;$('pban').style.backgroundImage=okImg(p.bn)?`url("${p.bn}")`:'';
 $('pname').textContent=p.name||'Your name';$('psub').textContent='Level '+lv+' · '+P.toLocaleString(LOC)+' points earned';
 $('pbio').textContent=p.bio||'Add a short bio from Edit profile.';
 $('pstats').innerHTML=[[lv,'level'],[np,'quests proven'],[best,'longest streak'],[B.filter(b=>b[2]).length,'badges']].map(([b,t])=>`<div><b>${b}</b><span>${t}</span></div>`).join('');
 $('pbad').innerHTML=B.filter(b=>b[2]).map(b=>`<span>${ic('star')}${b[0]}</span>`).join('')||'<span class="mut">None yet. Prove a quest to earn your first.</span>'}
let draft=null,pk='';
const openEdit=()=>{draft={...prof()};$('fn').value=draft.name;$('fb').value=draft.bio;$('pform').hidden=false;$('pedit').hidden=true;$('fn').focus()};
const closeEdit=()=>{draft=null;$('pform').hidden=true;$('pedit').hidden=false;render()};
const preview=()=>{const av=okImg(draft.av)?`<img src="${draft.av}" alt="">`:initial($('fn').value);$('pav').innerHTML=av;$('pban').style.backgroundImage=okImg(draft.bn)?`url("${draft.bn}")`:''};
$('pedit').onclick=openEdit;$('pcancel').onclick=closeEdit;
$('bav').onclick=()=>{pk='av';$('pfile').value='';$('pfile').click()};$('bbn').onclick=()=>{pk='bn';$('pfile').value='';$('pfile').click()};
$('bclr').onclick=()=>{draft.av='';draft.bn='';preview()};
$('pfile').onchange=e=>{const f=e.target.files[0];if(!f||!draft)return;const img=new Image();img.onerror=()=>toast('That file isn\'t a photo');
 img.onload=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');
  if(pk=='av'){const m=Math.min(img.width,img.height);c.width=c.height=200;x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,200,200)}
  else{const W=900,H=300,r=Math.max(W/img.width,H/img.height),w=img.width*r,h=img.height*r;c.width=W;c.height=H;x.drawImage(img,(W-w)/2,(H-h)/2,w,h)}
  draft[pk]=c.toDataURL('image/jpeg',pk=='av'?.8:.68);URL.revokeObjectURL(img.src);preview()};
 img.src=URL.createObjectURL(f)};
$('pform').onsubmit=e=>{e.preventDefault();put('profile',{...draft,id:'me',name:$('fn').value.trim(),bio:$('fb').value.trim()});closeEdit();toast('Profile saved')};
// ---------- Firebase sync ----------
const CFG=window.FIREBASE_CONFIG,EMU=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).has('emu');
let appCheck=null,fb=null,auth=null,db=null,me=null,live=false,unsubs=[];
if(CFG&&CFG.apiKey){
 fb=initializeApp(CFG);
 if(window.RECAPTCHA_SITE_KEY&&!EMU)try{appCheck=initializeAppCheck(fb,{provider:window.RECAPTCHA_V3?new ReCaptchaV3Provider(window.RECAPTCHA_SITE_KEY):new ReCaptchaEnterpriseProvider(window.RECAPTCHA_SITE_KEY),isTokenAutoRefreshEnabled:true})}catch(e){}
 auth=getAuth(fb);
 db=initializeFirestore(fb,EMU?{}:{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
 if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080)}
}
const COLS=['habits','log','rewards','profile'];let chT=null;
const strip=o=>{const c=JSON.parse(JSON.stringify(o));delete c.id;return c};
const fail=()=>setSync('Sync failed · saved here');
const put=(k,o)=>{S[k]=S[k].filter(x=>x.id!=o.id).concat(o);saveLocal();render();
 if(live)setDoc(doc(db,'users',me.uid,k,String(o.id)),strip(o)).catch(fail)};
const del=(k,id)=>{S[k]=S[k].filter(x=>x.id!=id);saveLocal();render();
 if(live)deleteDoc(doc(db,'users',me.uid,k,String(id))).catch(fail)};
function startSync(){
 setSync('Syncing…');const fresh={},R={};
 const tm=setTimeout(()=>{if(!live)setSync('Offline · saved here')},10000);
 const start=()=>{clearTimeout(tm);
  if(!R.habits.length&&!R.log.length){live=true;COLS.forEach(k=>S[k].forEach(o=>put(k,o)))}
  else{const ids=new Set(R.log.map(l=>l.id)),extra=S.log.filter(l=>!ids.has(l.id)&&l.d==today()&&(l.h=='focus'||R.habits.some(h=>h.id==l.h)));
   const lr=S.rewards,lp=S.profile;S={habits:R.habits,log:R.log,rewards:R.rewards,profile:R.profile,rwInit:1};live=true;
   extra.forEach(l=>put('log',l));if(!R.rewards.length)lr.forEach(r=>put('rewards',r));if(!R.profile.length)lp.forEach(x=>put('profile',x))}
  saveLocal();render();setSync('Synced');pushPublic();setTimeout(checkPending,1500);setTimeout(syncAllChallenges,4000);checkAdmin()};
 COLS.forEach(k=>unsubs.push(onSnapshot(collection(db,'users',me.uid,k),{includeMetadataChanges:true},s=>{
  R[k]=s.docs.map(x=>({...x.data(),id:x.id}));
  if(!s.metadata.fromCache)fresh[k]=true;
  if(!live){if(COLS.every(c=>fresh[c]))start();return}
  if(s.metadata.hasPendingWrites)return;
  S[k]=R[k];saveLocal();render();setSync(s.metadata.fromCache?'Offline · will sync':'Synced');pushPublic();if(k=='log'){clearTimeout(chT);chT=setTimeout(syncAllChallenges,3000)}
 },()=>{clearTimeout(tm);fail()})));
}
// public profile, shown to group members
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const weekKey=()=>dk(weekStart());
const weekPts=()=>{const s=weekStart().getTime();return S.log.filter(l=>{const[a,m,d]=(l.d||'').split('-');return a&&new Date(a,m-1,d).getTime()>=s}).reduce((a,l)=>a+Math.max(0,+l.g||0),0)};
let lastPub='',pubT=null;
function pushPublic(){if(!live)return;clearTimeout(pubT);pubT=setTimeout(()=>{if(!live||!me)return;const p=prof(),P=pts(),best=Math.max(0,...S.habits.map(h=>streakOf(h.id))),
 cut=Date.now()-62*864e5,o={name:p.name||'Quester',bio:p.bio||'',av:okImg(p.av)?p.av:'',xp:P,lv:Math.floor(P/200)+1,streak:best,wk:weekKey(),wkPts:weekPts(),days:[...new Set(S.log.filter(l=>!l.st&&l.img&&+l.g>0&&dOf(l.d).getTime()>cut).map(l=>l.d))]},j=JSON.stringify(o);
 if(j!=lastPub){lastPub=j;setDoc(doc(db,'profiles',me.uid),{...o,t:Date.now()}).catch(fail)}},1200)}
// auth
const authCard=()=>!auth?`<div class="card"><h3>Accounts aren't set up yet</h3><p class="mut">Add your Firebase settings to <code>firebase-config.js</code> to turn on sign-in, sync and groups. Until then everything is saved on this device.</p></div>`
 :me?`<div class="card acct"><h3>Account</h3><p class="mut" style="margin:6px 0 12px">Signed in as ${u(me.email||me.displayName||'you')}. Your progress syncs to every device you sign in on.</p><button class="alt" data-out="1">Sign out</button></div>`
 :`<div class="card acct"><h3>Sign in to sync and join groups</h3><p class="mut" style="margin:6px 0 14px">Your progress on this device is kept and uploaded the first time you sign in.</p>
 <button data-google="1" style="width:100%">Continue with Google</button><p class="mut" style="text-align:center;margin:10px 0">or with email</p>
 <form class="af"><input type="email" name="em" placeholder="Email" required autocomplete="email"><input type="password" name="pw" placeholder="Password (6+ characters)" required minlength="6" autocomplete="current-password">
 <div class="row"><button name="in" style="flex:1">Sign in</button><button name="up" class="alt" style="flex:1">Create account</button></div><button type="button" class="ghost" data-reset="1">Forgot password?</button><p class="mut legal">By continuing you agree to the <a href="terms.html">Terms of Use</a> and <a href="privacy.html">Privacy Policy</a>, and that you're at least 15 (or have a parent's permission).</p></form></div>`;
const authMsg=e=>({'auth/invalid-credential':'Wrong email or password.','auth/email-already-in-use':'That email already has an account. Sign in instead.','auth/weak-password':'Use at least 6 characters.','auth/popup-closed-by-user':'Sign-in was cancelled.','auth/network-request-failed':'No connection. Try again when you\'re online.'}[e.code]||'Sign-in failed: '+(e.code||e.message));
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!auth||!b.closest('.acct'))return;
 if(b.dataset.out){await signOut(auth);toast('Signed out')}
 if(b.dataset.google){const pv=new GoogleAuthProvider();try{await signInWithPopup(auth,pv)}catch(err){if(err.code=='auth/popup-blocked'||err.code=='auth/operation-not-supported-in-this-environment')signInWithRedirect(auth,pv);else toast(authMsg(err))}}
 if(b.dataset.reset){const em=b.form.em.value.trim();if(!em){toast('Type your email first');return}try{await sendPasswordResetEmail(auth,em);toast('Reset email sent')}catch(err){toast(authMsg(err))}}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.classList.contains('af'))return;e.preventDefault();
 const up=e.submitter&&e.submitter.name=='up',em=f.em.value.trim(),pw=f.pw.value;
 try{up?await createUserWithEmailAndPassword(auth,em,pw):await signInWithEmailAndPassword(auth,em,pw)}catch(err){toast(authMsg(err))}});
const renderAuth=()=>{const h=authCard();document.querySelectorAll('.authslot').forEach(x=>x.innerHTML=h)};
// ---------- Groups ----------
let myGroups=[],curG=null,curPosts=[],gUnsub=[],gTab='feed';const PC={};
const getProf=async uid=>{if(PC[uid])return PC[uid];try{const s=await getDoc(doc(db,'profiles',uid));PC[uid]=s.exists()?s.data():{name:'Quester'}}catch(e){PC[uid]={name:'Quester'}}return PC[uid]};
const avHtml=p=>okImg(p&&p.av)?`<img src="${p.av}" alt="">`:initial(p&&p.name);
const ago2=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+' min ago':m<1440?Math.round(m/60)+' h ago':Math.round(m/1440)+' d ago'};
function renderGroups(){
 $('gauth').hidden=!!me&&!!auth;$('gmain').hidden=!me;
 if(!me)return;
 $('gmine').innerHTML=myGroups.map(g=>`<a class="gcard" href="#group-${esc(g.id)}"><b>${u(g.name)}</b><small>${(g.members||[]).length} member${(g.members||[]).length==1?'':'s'}${g.private?' · private':''}</small></a>`).join('')||'<div class="empty">You haven\'t joined a group yet. Create one or join one below.</div>';
}
async function loadDiscover(){if(!me)return;$('gdisc').innerHTML='<div class="empty">Loading…</div>';
 try{const s=await getDocs(query(collection(db,'groups'),where('private','==',false),limit(50)));
  const gs=s.docs.map(d=>({...d.data(),id:d.id})).filter(g=>!(g.members||[]).includes(me.uid)).sort((a,b)=>(b.members||[]).length-(a.members||[]).length);
  $('gdisc').innerHTML=gs.map(g=>`<div class="it"><div class="t"><b>${u(g.name)}</b><small>${u(g.desc||'')}${g.desc?' · ':''}${(g.members||[]).length} members</small></div><button data-join="${esc(g.id)}">Join</button></div>`).join('')||'<div class="empty">No public groups to join yet. Start one!</div>'}
 catch(e){$('gdisc').innerHTML='<div class="empty">Couldn\'t load groups. Check your connection.</div>'}}
const joinGroup=async gid=>{try{const r=doc(db,'groups',gid),s=await getDoc(r);if(!s.exists()){toast('That group doesn\'t exist');return}
 await updateDoc(r,{members:arrayUnion(me.uid)});toast('Joined '+s.data().name);location.hash='group-'+gid}catch(e){toast('Couldn\'t join that group')}};
$('gcreate').onsubmit=async e=>{e.preventDefault();const name=$('gn').value.trim();if(!name)return;
 try{const r=await addDoc(collection(db,'groups'),{name,desc:$('gd').value.trim(),private:$('gp').checked,owner:me.uid,members:[me.uid],created:Date.now()});
  $('gn').value='';$('gd').value='';toast('Group created');location.hash='group-'+r.id}catch(err){toast('Couldn\'t create the group')}};
$('gjoin').onsubmit=e=>{e.preventDefault();let c=$('gc').value.trim();const m=c.match(/join=([\w-]+)/);if(m)c=m[1];if(c)joinGroup(c)};
$('v-groups').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.join)joinGroup(b.dataset.join)});
let postsOn=false,curChal=[],curMembers=[],memFor='';
async function loadMembers(g,force){const ids=g.members||[],key=g.id+':'+ids.join(',');if(!force&&memFor==key&&curMembers.length)return curMembers;const P=[];
 for(let i=0;i<ids.length;i+=30){try{const s=await getDocs(query(collection(db,'profiles'),where(documentId(),'in',ids.slice(i,i+30))));s.docs.forEach(d=>{PC[d.id]=d.data();P.push({...d.data(),id:d.id})})}catch(e){}}
 ids.filter(id=>!P.some(p=>p.id==id)).forEach(id=>P.push({id,name:'Quester',xp:0,lv:1}));curMembers=P;memFor=key;return P}
function gStreak(P){if(!P.length)return{n:0,today:0};const has=(p,k)=>(p.days||[]).includes(k),tk=today(),tdone=P.filter(p=>has(p,tk)).length;let n=0;const d=new Date();if(tdone<P.length)d.setDate(d.getDate()-1);
 for(let i=0;i<60;i++){const k=dk(d);if(P.every(p=>has(p,k))){n++;d.setDate(d.getDate()-1)}else break}return{n,today:tdone}}
function drawGStreak(){const el=$('gstreak');if(!el||!curMembers.length)return;const{n,today:t}=gStreak(curMembers),tot=curMembers.length;
 el.innerHTML=`<span class="fl">${ic('flame')} Group streak: ${n} day${n==1?'':'s'}</span><span class="mut">${t}/${tot} done a quest today${t==tot?' · streak safe!':''}</span>`}
function openGroup(gid){gUnsub.forEach(u=>u());gUnsub=[];curG=null;curPosts=[];postsOn=false;renderGroup();if(!me||!gid)return;
 gUnsub.push(onSnapshot(doc(db,'groups',gid),{includeMetadataChanges:true},s=>{curG=s.exists()?{...s.data(),id:s.id}:{missing:1};renderGroup();
  if(!postsOn&&!s.metadata.hasPendingWrites&&!s.metadata.fromCache&&curG.members&&curG.members.includes(me.uid)){postsOn=true;
   gUnsub.push(onSnapshot(query(collection(db,'groups',gid,'posts'),orderBy('t','desc'),limit(60)),ps=>{curPosts=ps.docs.map(d=>({...d.data(),id:d.id}));renderGroup()},()=>{postsOn=false}));
   gUnsub.push(onSnapshot(query(collection(db,'groups',gid,'challenges'),orderBy('end','desc'),limit(20)),cs=>{curChal=cs.docs.map(d=>({...d.data(),id:d.id}));syncChallenges(gid,curChal);if(gTab=='chal')drawChal()},()=>{}));
   loadMembers(curG,true).then(()=>{drawGStreak();if(gTab=='chal')drawChal()})}},
  ()=>{curG={missing:1};renderGroup()}))}
async function renderGroup(){const g=curG;
 if(!me){$('ghead').innerHTML=authCard();$('gbody').innerHTML='';return}
 if(!g){$('ghead').innerHTML='<div class="empty">Loading group…</div>';$('gbody').innerHTML='';return}
 if(g.missing){$('ghead').innerHTML='<div class="empty">This group doesn\'t exist or was deleted. <a href="#groups">Back to groups</a></div>';$('gbody').innerHTML='';return}
 const mem=(g.members||[]).includes(me.uid),own=g.owner==me.uid;
 $('ghead').innerHTML=`<a href="#groups" class="mut back">← All groups</a><div class="gh"><div class="t"><h2>${u(g.name)}</h2><p class="mut">${u(g.desc||'')}</p><small class="mut">${(g.members||[]).length} member${(g.members||[]).length==1?'':'s'}${g.private?' · private, invite only':' · public'}</small>${mem?`<div class="gstreak" id="gstreak"></div>`:''}</div>
 <div class="row">${mem?`<button data-inv="1">Copy invite link</button>${own?'<button class="ghost" data-gdel="1">Delete group</button>':'<button class="ghost" data-leave="1">Leave</button>'}`:`<button data-join="${esc(g.id)}">Join group</button>`}</div></div>
 ${mem?`<div class="seg">${[['feed','Feed'],['chal','Challenges'],['board','Leaderboard'],['members','Members']].map(([k,n])=>`<button class="${gTab==k?'on':''}" data-gt="${k}">${n}</button>`).join('')}</div>`:''}`;
 if(!mem){$('gbody').innerHTML='<div class="empty">Join to see the feed and leaderboard.</div>';return}
 const ids=g.members||[];
 drawGStreak();
 if(gTab=='chal'){drawChal();return}
 if(gTab=='feed'){
  const ps=curPosts;await Promise.all([...new Set(ps.map(p=>p.uid))].map(getProf));
  const keep=$('gtxt')?$('gtxt').value:'',foc=document.activeElement&&document.activeElement.id=='gtxt';
  $('gbody').innerHTML=`<form class="card post" id="gpost"><textarea id="gtxt" maxlength="500" placeholder="Cheer the group on, or share how today went…"></textarea><div id="gprev" class="gprev" ${okImg(postImg)?'':'hidden'}>${okImg(postImg)?`<img src="${postImg}" alt=""><button type="button" class="ghost" data-pimgx="1" aria-label="Remove photo">${ic('x')}</button>`:''}</div><div class="row" style="justify-content:space-between"><button type="button" class="alt" data-pimg="1">${ic('cam')} Photo</button><button id="gsend">Post</button></div><p class="mut legal">Photos are checked to keep the group safe for everyone.</p></form>
  ${ps.map(p=>{const pu=PC[p.uid]||{},lk=p.likes||[],mine=lk.includes(me.uid);return`<div class="card pst"><div class="ph"><span class="av sm">${avHtml(pu)}</span><div class="t"><b>${u(pu.name||T('Quester'))}</b><small class="mut">${p.type=='proof'?'proved a quest · ':''}${ago2(p.t)}</small></div>${p.uid==me.uid||own?`<button class="ghost" data-pdel="${esc(p.id)}" aria-label="Delete post">${ic('x')}</button>`:''}${p.uid!=me.uid?`<button class="ghost rep" data-rep="${esc(p.id)}">Report</button>`:''}</div>
   ${p.type=='proof'?`<p class="pq">${ic('star')} ${u(p.text)}${p.pend?'<span class="pill wait">Needs a check</span>':''}</p>`:`<p>${u(p.text)}</p>`}${okImg(p.img)?`<img class="pimg" src="${p.img}" alt="${p.type=='proof'?'Proof photo':'Photo'}">`:''}
   <div class="row"><button class="cheer ${mine?'on':''}" data-like="${esc(p.id)}">${ic('heart')} ${lk.length||''} Cheer</button>${p.pend?(p.uid==me.uid?`<span class="mut" style="align-self:center;font-size:14px">${(p.ok||[]).length?'Verified by a groupmate':'Waiting for a groupmate to verify'}</span>`:`<button class="cheer ok ${(p.ok||[]).includes(me.uid)?'on':''}" data-okp="${esc(p.id)}">✓ ${(p.ok||[]).length||''} Looks legit</button>`):''}</div></div>`}).join('')||'<div class="empty">No posts yet. Say hi, or share a photo!</div>'}`;
  $('gtxt').value=keep;if(foc)$('gtxt').focus();
  $('gpost').onsubmit=async e=>{e.preventDefault();const t=$('gtxt').value.trim(),img=okImg(postImg)?postImg:'';if(!t&&!img)return;const btn=$('gsend');btn.disabled=true;
   if(img){btn.textContent='Checking photo…';let v;try{v=await sfwCheck(img.split(',')[1])}catch(err){btn.disabled=false;btn.textContent='Post';vd('Couldn\'t check the photo','The photo checker isn\'t available right now. Try again in a moment, or post without the photo.','',[['ok','OK']]);return}
    if(!v.safe){btn.disabled=false;btn.textContent='Post';vd('Photo not allowed',(v.reason||'This photo doesn\'t look safe for the group.')+' See the Community Guidelines.',img,[['ok','OK']]);return}}
   btn.textContent='Posting…';try{await addDoc(collection(db,'groups',g.id,'posts'),{uid:me.uid,type:'msg',text:t,img,t:Date.now(),likes:[]});$('gtxt').value='';postImg=''}catch(err){toast('Couldn\'t post')}renderGroup()};
 }else{
  $('gbody').innerHTML='<div class="empty">Loading…</div>';const P=await loadMembers(g);
  if(gTab!='board'&&gTab!='members')return;
  if(gTab=='board'){const wk=weekKey(),rows=P.map(p=>({...p,w:p.wk==wk?+p.wkPts||0:0})).sort((a,b)=>b.w-a.w||b.xp-a.xp),mx=Math.max(1,...rows.map(r=>r.w));
   $('gbody').innerHTML=`<div class="card"><div class="hd"><h3>This week</h3><span class="mut">Resets every Monday</span></div>${rows.map((r,i)=>`<div class="lb"><span class="rk ${i<3?'top':''}">${i+1}</span><span class="av sm">${avHtml(r)}</span><div class="t"><b>${u(r.name||T('Quester'))}${r.id==me.uid?' (you)':''}</b><div class="prog"><i style="width:${r.w/mx*100}%"></i></div></div><b>${r.w}</b></div>`).join('')}</div>`}
  else $('gbody').innerHTML=`<div class="shop">${P.sort((a,b)=>(b.xp||0)-(a.xp||0)).map(p=>`<div class="it"><span class="av md2">${avHtml(p)}</span><div class="t"><b>${u(p.name||T('Quester'))}${p.id==g.owner?' · owner':''}</b><small>Level ${+p.lv||1} · ${+p.streak||0} day streak</small>${p.bio?`<small class="bio2">${u(p.bio)}</small>`:''}</div></div>`).join('')}</div>`;
 }}
let postImg='';
$('pimgf').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();img.onerror=()=>toast('That file isn\'t a photo');
 img.onload=()=>{URL.revokeObjectURL(img.src);const c=document.createElement('canvas'),k=Math.min(1,900/Math.max(img.width,img.height));c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);let q=.78,u=c.toDataURL('image/jpeg',q);while(u.length>600000&&q>.4){q-=.1;u=c.toDataURL('image/jpeg',q)}postImg=u;renderGroup()};img.src=URL.createObjectURL(f)};
$('v-group').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!curG)return;const d=b.dataset,g=curG;
 if(d.pimg){$('pimgf').value='';$('pimgf').click();return}
 if(d.pimgx){postImg='';renderGroup();return}
 if(d.gt){gTab=d.gt;renderGroup()}
 if(d.chdel&&confirm2(b,'ch'+d.chdel)){sure=null;deleteDoc(doc(db,'groups',g.id,'challenges',d.chdel)).catch(()=>toast('Couldn\'t delete'))}
 if(d.join)joinGroup(d.join);
 if(d.inv){const url=location.origin+location.pathname+'?join='+g.id;try{await navigator.clipboard.writeText(url);toast('Invite link copied')}catch(err){$('gc').value=url;toast(url)}}
 if(d.leave&&confirm2(b,'leave')){sure=null;await updateDoc(doc(db,'groups',g.id),{members:arrayRemove(me.uid)}).catch(()=>toast('Couldn\'t leave'));location.hash='groups'}
 if(d.gdel&&confirm2(b,'gdel')){sure=null;try{await deleteDoc(doc(db,'groups',g.id));toast('Group deleted');location.hash='groups'}catch(err){toast('Couldn\'t delete')}}
 if(d.pdel&&confirm2(b,'p'+d.pdel)){sure=null;deleteDoc(doc(db,'groups',g.id,'posts',d.pdel)).catch(()=>toast('Couldn\'t delete'))}
 if(d.rep&&confirm2(b,'r'+d.rep)){sure=null;const p=curPosts.find(p=>p.id==d.rep);if(p)addDoc(collection(db,'reports'),{gid:g.id,pid:p.id,author:p.uid,text:String(p.text||'').slice(0,300),by:me.uid,t:Date.now()}).then(()=>toast('Reported. Thanks for keeping groups friendly.')).catch(()=>toast('Couldn\'t send the report'))}
 if(d.okp){const p=curPosts.find(p=>p.id==d.okp);if(!p||p.uid==me.uid)return;const on=(p.ok||[]).includes(me.uid);updateDoc(doc(db,'groups',g.id,'posts',p.id),{ok:on?arrayRemove(me.uid):arrayUnion(me.uid)}).then(()=>{if(!on)toast('Thanks for verifying!')}).catch(()=>{})}
 if(d.like){const p=curPosts.find(p=>p.id==d.like);if(!p)return;const on=(p.likes||[]).includes(me.uid);updateDoc(doc(db,'groups',g.id,'posts',p.id),{likes:on?arrayRemove(me.uid):arrayUnion(me.uid)}).catch(()=>{})}});

onRoute=(v,gid)=>{if(v=='admin')checkAdmin().then(renderAdmin);if(v=='settings'||v=='groups')checkAdmin();if(v=='groups'){renderGroups();loadDiscover()}if(v=='group')openGroup(gid);else if(gUnsub.length){gUnsub.forEach(u=>u());gUnsub=[]}};
// ---------- Group challenges ----------
const myCount=c=>S.log.filter(l=>!l.st&&l.img&&+l.g>0&&l.t>=c.start&&l.t<c.end).length;
function syncChallenges(gid,list){if(!live)return;const now=Date.now();list.filter(c=>c.end>now&&c.start<=now).forEach(c=>{const n=myCount(c);if((c.progress||{})[me.uid]!==n)updateDoc(doc(db,'groups',gid,'challenges',c.id),{['progress.'+me.uid]:n}).catch(()=>{})})}
async function syncAllChallenges(){if(!live)return;for(const g of myGroups){try{const s=await getDocs(query(collection(db,'groups',g.id,'challenges'),where('end','>',Date.now())));syncChallenges(g.id,s.docs.map(d=>({...d.data(),id:d.id})))}catch(e){}}}
const timeLeft=ms=>{const h=Math.round(ms/36e5);return h<1?'less than an hour left':h<48?h+' hours left':Math.round(h/24)+' days left'};
function drawChal(){const g=curG;if(!g||gTab!='chal')return;const now=Date.now(),P=curMembers,nm=id=>(P.find(p=>p.id==id)||PC[id]||{}).name||'Quester';
 const card=c=>{const pr=c.progress||{},tot=Object.values(pr).reduce((a,b)=>a+(+b||0),0),act=c.end>now,mine=c.by==me.uid||g.owner==me.uid;
  let body,done;
  if(c.kind=='each'){const rows=(g.members||[]).map(id=>({id,n:+pr[id]||0})).sort((a,b)=>b.n-a.n),fin=rows.filter(r=>r.n>=c.target).length;done=fin==rows.length&&rows.length>0;
   body=`<div class="mut">${fin}/${rows.length} members reached ${c.target}</div>`+rows.map(r=>`<div class="lb"><span class="av sm">${avHtml(PC[r.id]||{name:nm(r.id)})}</span><div class="t"><b>${u(nm(r.id))}${r.id==me.uid?' (you)':''}</b><div class="prog"><i style="width:${Math.min(100,r.n/c.target*100)}%"></i></div></div><b>${r.n}/${c.target}</b></div>`).join('')}
  else{done=tot>=c.target;body=`<div class="big">${tot} <span class="mut">/ ${c.target} quests together</span></div><div class="prog"><i style="width:${Math.min(100,tot/c.target*100)}%"></i></div>`}
  return`<div class="card ch ${done?'won':''}"><div class="hd"><div><h3>${u(c.title)}</h3><small class="mut">${c.kind=='each'?'Everyone completes '+c.target+' quests':'Complete '+c.target+' quests together'} · ${done?'Challenge complete!':act?timeLeft(c.end-now):'Ended'}</small></div>${mine?`<button class="ghost" data-chdel="${esc(c.id)}" aria-label="Delete challenge">${ic('x')}</button>`:''}</div>${body}</div>`};
 const act=curChal.filter(c=>c.end>now),old=curChal.filter(c=>c.end<=now);
 $('gbody').innerHTML=`<form class="card" id="chform"><h3>Start a challenge</h3><label>Name<input id="cht" maxlength="60" required placeholder="e.g. Workout week"></label>
 <div class="row"><label style="flex:1 1 180px">Type<select id="chk"><option value="total">Together: reach a total</option><option value="each">Everyone: each reaches a goal</option></select></label>
 <label style="flex:1 1 100px">Quests<input id="chn" type="number" min="1" max="500" value="20" required></label><label style="flex:1 1 120px">Length<select id="chd"><option value="7">7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label></div>
 <button>Start challenge</button><p class="mut legal">Every quest you prove with a photo during the challenge counts.</p></form>
 ${act.map(card).join('')||'<div class="empty">No active challenges. Start one above!</div>'}${old.length?`<h3 class="sec">Past challenges</h3>${old.slice(0,5).map(card).join('')}`:''}`;
 $('chform').onsubmit=async e=>{e.preventDefault();const t=$('cht').value.trim();if(!t)return;const n=Math.max(1,Math.min(500,Math.round(+$('chn').value||1))),d=+$('chd').value,st=Date.now();
  try{await addDoc(collection(db,'groups',g.id,'challenges'),{title:t,kind:$('chk').value,target:n,start:st,end:st+d*864e5,by:me.uid,progress:{},created:st});toast('Challenge started!')}catch(err){toast('Couldn\'t start the challenge')}}}
// ---------- Admin & moderation ----------
let isAdmin=false,banned=false;
async function checkAdmin(){if(!live)return;try{isAdmin=(await getDoc(doc(db,'admins',me.uid))).exists()}catch(e){isAdmin=false}
 try{banned=(await getDoc(doc(db,'bans',me.uid))).exists()}catch(e){banned=false}
 document.querySelectorAll('.adminonly').forEach(e=>e.hidden=!isAdmin);if($('gban'))$('gban').hidden=!banned}
async function renderAdmin(){if(!isAdmin){$('adm').innerHTML='<div class="empty">This page is only for app admins.</div>';return}
 $('adm').innerHTML='<div class="empty">Loading reports…</div>';
 let reps=[];try{reps=(await getDocs(query(collection(db,'reports'),orderBy('t','desc'),limit(50)))).docs.map(d=>({...d.data(),id:d.id}))}catch(e){$('adm').innerHTML='<div class="empty">Couldn\'t load reports. Check the Firestore rules are published.</div>';return}
 const rows=await Promise.all(reps.map(async r=>{let post=null,grp=null;try{const ps=await getDoc(doc(db,'groups',r.gid,'posts',r.pid));post=ps.exists()?ps.data():null}catch(e){}
  try{const gs=await getDoc(doc(db,'groups',r.gid));grp=gs.exists()?gs.data():null}catch(e){}await getProf(r.author);await getProf(r.by);return{...r,post,grp}}));
 let bans=[];try{bans=(await getDocs(collection(db,'bans'))).docs.map(d=>({...d.data(),id:d.id}));await Promise.all(bans.map(b=>getProf(b.id)))}catch(e){}
 $('adm').innerHTML=`<h3 class="sec" style="margin-top:0">Reports (${rows.length})</h3>`+(rows.map(r=>`<div class="card rep1"><div class="hd"><div><b>${u((PC[r.author]||{}).name||T('Quester'))}</b> <small class="mut">in ${u(r.grp?r.grp.name:T('deleted group'))} · reported by ${u((PC[r.by]||{}).name||T('Quester'))} · ${ago2(r.t)}</small></div></div>
  ${r.post?`<p>${u(r.post.text||'')}</p>${okImg(r.post.img)?`<img class="pimg" src="${r.post.img}" alt="Reported photo">`:''}`:`<p class="mut">The post was already deleted. Reported text: “${u(r.text||'')}”</p>`}
  <div class="row">${r.post?`<button class="c" data-adel="${esc(r.id)}">Delete post</button>`:''}<button class="alt" data-aban="${esc(r.id)}">Ban author</button><button class="ghost" data-adis="${esc(r.id)}">Dismiss</button></div></div>`).join('')||'<div class="empty">No reports. All quiet!</div>')
  +`<h3 class="sec">Banned users (${bans.length})</h3>`+(bans.map(b=>`<div class="it"><span class="av md2">${avHtml(PC[b.id])}</span><div class="t"><b>${u((PC[b.id]||{}).name||T('Quester'))}</b><small>${u(b.id)}</small></div><button class="alt" data-unban="${esc(b.id)}">Unban</button></div>`).join('')||'<div class="empty">Nobody is banned.</div>');
 $('adm').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,rep=rows.find(x=>x.id==(d.adel||d.aban||d.adis));
  try{if(d.adel&&confirm2(b,'ad'+d.adel)){sure=null;await deleteDoc(doc(db,'groups',rep.gid,'posts',rep.pid));await deleteDoc(doc(db,'reports',rep.id));toast('Post deleted')}
   else if(d.aban&&confirm2(b,'ab'+d.aban)){sure=null;await setDoc(doc(db,'bans',rep.author),{by:me.uid,t:Date.now(),why:String(rep.text||'').slice(0,200)});if(rep.post)await deleteDoc(doc(db,'groups',rep.gid,'posts',rep.pid)).catch(()=>{});await deleteDoc(doc(db,'reports',rep.id));toast('User banned and post removed')}
   else if(d.adis){await deleteDoc(doc(db,'reports',rep.id));toast('Report dismissed')}
   else if(d.unban&&confirm2(b,'ub'+d.unban)){sure=null;await deleteDoc(doc(db,'bans',d.unban));toast('User unbanned')}
   else return;renderAdmin()}catch(err){toast('That didn\'t work. Are the latest rules published?')}}}
// sign-in state
const pendingJoin=new URLSearchParams(location.search).get('join');
if(auth)onAuthStateChanged(auth,u=>{unsubs.forEach(x=>x());unsubs=[];live=false;me=u;lastPub='';renderAuth();
 if(u){startSync();unsubs.push(onSnapshot(query(collection(db,'groups'),where('members','array-contains',u.uid)),s=>{myGroups=s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.created-b.created);renderGroups()},()=>{}));
  if(pendingJoin){history.replaceState(null,'',location.pathname+'#groups');joinGroup(pendingJoin)}}
 else{setSync('Saved on this device');myGroups=[]}
 route()});
else{setSync('Saved on this device');renderAuth()}
let pending=null;
$('list').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{p,x,u,rc,ed,ag}=b.dataset;
 if(ed){openHabit(ed);return}
 if(ag){const l=S.log.find(l=>l.id==ag);if(l)askGroups(l);return}
 if(rc){const l=S.log.find(l=>l.id==rc);if(!l||b.disabled)return;b.disabled=true;b.textContent='Checking…';
  try{const v=await aiCheck(l.n,l.img.split(',')[1]);if(v.verdict=='pass')approve(l,v.reason);else if(v.verdict=='fail'){del('log',l.id);vdCtx={h:S.habits.find(h=>h.id==l.h)};vd('Proof not accepted',v.reason,l.img,[['retake','Take a new photo'],['ok','OK','alt']])}else{put('log',{...l,ai:'unsure: '+v.reason});vd('Still not sure',v.reason+' You can ask a group to verify it, or tap Undo and take a clearer photo.',l.img,[['ok','OK']])}}
  catch(err){let ac='';if(appCheck){try{await getACToken(appCheck,true);ac=' | App Check token: OK'}catch(e2){ac=' | App Check: '+String(e2&&(e2.message||e2.code)||e2).slice(0,220)}}else ac=' | App Check: not set up in app';
  const m=String(err&&(err.message||err.code)||err).replace(/^.*?\(fetch-error\)\s*/,'').slice(0,200);put('log',{...l,ai:'error: '+m});vd('Photo checker error',m+ac+' | '+(window.RECAPTCHA_V3?'v3':'Fraud Defense')+' key …'+String(window.RECAPTCHA_SITE_KEY).slice(-6)+' | v3.0','',[['ok','OK']])}
  finally{render()}return}
 if(p){pending=p;$('file').value='';$('file').click()}
 if(u){const l=S.log.find(l=>l.id==u);del('log',u);if(l)toast('Undone · −'+l.g)}
 if(x){const h=S.habits.find(h=>h.id==x);if(b.dataset.sure){del('habits',x);toast('Deleted '+(h?h.n:''))}else{b.dataset.sure=1;b.style.color='var(--coral)';b.setAttribute('aria-label','Tap again to delete');toast('Tap ✕ again to delete');setTimeout(()=>{delete b.dataset.sure;b.style.color=''},2500)}}};
// ---------- Proof verification ----------
const MODELS={};
const mkModel=(k,schema)=>{if(k in MODELS)return MODELS[k];try{const ai=getAI(fb,{backend:new GoogleAIBackend()});MODELS[k]=getGenerativeModel(ai,{model:window.QUEST_AI_MODEL||'gemini-3.5-flash-lite',generationConfig:{temperature:0,responseMimeType:'application/json',responseSchema:schema}})}catch(e){MODELS[k]=false}return MODELS[k]};
const getModel=()=>mkModel('proof',Schema.object({properties:{verdict:Schema.enumString({enum:['pass','fail','unsure']}),reason:Schema.string()}}));
const withTimeout=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),20000))]);
async function sfwCheck(b64){const m=fb&&mkModel('sfw',Schema.object({properties:{safe:Schema.boolean(),reason:Schema.string()}}));if(!m)throw new Error('noai');
 const prompt=`You moderate photos for a friendly habit-tracking community used by teenagers and adults. Any everyday topic is fine (people, pets, food, places, memes, hobbies, sports, selfies).
Mark the photo NOT safe if it shows nudity or sexual content, underwear-focused or sexually suggestive poses, graphic violence, blood or gore, self-harm, weapons used to threaten, hate symbols, illegal drug use, or anything shocking or disturbing.
Write the reason as one short, friendly sentence to the user (max 15 words), in ${LANG=='cs'?'Czech':'English'}.`;
 const r=await withTimeout(m.generateContent([prompt,{inlineData:{mimeType:'image/jpeg',data:b64}}]));const j=JSON.parse(r.response.text());if(typeof j.safe!='boolean')throw new Error('bad');return j}
async function aiCheck(habit,b64){const m=fb&&getModel();if(!m)throw new Error('noai');
 const hb=String(habit).replace(/["\n]/g,' ').slice(0,60);
 const prompt=`You check photo proof in a habit-tracking game. The user says they just did this habit: "${hb}".
Decide whether this photo is believable evidence that a real person actually did this habit in real life.
Answer "fail" if the photo is a drawing, sketch, cartoon, painting, screenshot, a photo of a screen or of another photo, a stock or internet image, only text, or clearly unrelated to the habit.
Answer "pass" if it plausibly shows the habit being done or its direct real-world result (for example: a workout scene or exercise equipment in use for a workout, an open book for reading, a made bed for making the bed, a full water bottle or glass for drinking water).
Answer "unsure" only if it could be related but you really can't tell.
Write the reason as one short, friendly sentence to the user (max 15 words), in ${LANG=='cs'?'Czech':'English'}.`;
 const r=await Promise.race([m.generateContent([prompt,{inlineData:{mimeType:'image/jpeg',data:b64}}]),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),20000))]);const j=JSON.parse(r.response.text());
 if(!['pass','fail','unsure'].includes(j.verdict))throw new Error('bad');return j}
const dhash=img=>{const c=document.createElement('canvas');c.width=9;c.height=8;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,9,8);const d=x.getImageData(0,0,9,8).data;let h='';
 for(let y=0;y<8;y++)for(let i=0;i<8;i++){const a=(y*9+i)*4,b=a+4;h+=(d[a]+d[a+1]+d[a+2])>(d[b]+d[b+1]+d[b+2])?'1':'0'}return h};
const ham=(a,b)=>{let n=0;for(let i=0;i<64;i++)if(a[i]!=b[i])n++;return n};
async function exifDate(f){try{if(!/jpe?g/i.test(f.type))return null;const b=new DataView(await f.slice(0,262144).arrayBuffer());if(b.getUint16(0)!=0xFFD8)return null;let o=2;
 while(o<b.byteLength-10){const mk=b.getUint16(o),len=b.getUint16(o+2);
  if(mk==0xFFE1&&b.getUint32(o+4)==0x45786966){const t=o+10,le=b.getUint16(t)==0x4949,g16=p=>b.getUint16(t+p,le),g32=p=>b.getUint32(t+p,le);let alt=null;
   const rd=off=>{let s='';for(let k=0;k<19;k++)s+=String.fromCharCode(b.getUint8(t+off+k));const m=s.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/);return m?new Date(m[1],m[2]-1,m[3],m[4],m[5]):null};
   const scan=(ifd,depth)=>{if(depth>2)return null;const n=g16(ifd);for(let i=0;i<n;i++){const e=ifd+2+i*12,tag=g16(e);
     if(tag==0x9003){const d=rd(g32(e+8));if(d)return d}if(tag==0x0132)alt=rd(g32(e+8));if(tag==0x8769){const r=scan(g32(e+8),depth+1);if(r)return r}}return null};
   return scan(g32(4),0)||alt}
  if((mk&0xFF00)!=0xFF00)break;o+=2+len}}catch(e){}return null}
const vd=(title,msg,img,btns)=>{$('vdt').textContent=title;$('vdm').textContent=msg;$('vdi').src=img||'';$('vdi').hidden=!img;$('vdb').innerHTML=btns.map(([k,t,c])=>`<button class="${c||''}" data-vk="${k}">${t}</button>`).join('');$('vd').showModal()};
let vdCtx=null;
$('vd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target==$('vd'))$('vd').close();return}const k=b.dataset.vk;$('vd').close();
 if(k=='retake'&&vdCtx){pending=vdCtx.h.id;$('file').value='';$('file').click()}
 if(k=='ask'&&vdCtx)askGroups({...vdCtx.entry,st:'pending',why:'Sent to your groups to verify.'})});
async function askGroups(entry){if(!live||!myGroups.length){put('log',{...entry,st:'pending'});return}
 const vp=[];for(const g of myGroups){try{const r=await addDoc(collection(db,'groups',g.id,'posts'),{uid:me.uid,type:'proof',text:entry.n,img:entry.img,t:Date.now(),likes:[],ok:[],pend:true});vp.push(g.id+'/'+r.id)}catch(e){}}
 put('log',{...entry,st:'pending',vp,why:vp.length?'Waiting for a groupmate to tap "Looks legit".':entry.why});toast(vp.length?'Sent to your groups for a quick check':'Couldn\'t reach your groups. Try again later.')}
const approve=(l,why)=>{const c={...l,g:+l.pend||0};delete c.st;delete c.vp;c.why=why||'';put('log',c);const h=S.habits.find(h=>h.id==l.h);toast('“'+(l.n||'Quest')+'” verified · +'+c.g+' points')};
let checking=false;
async function checkPending(){if(checking)return;checking=true;try{for(const l of S.log.filter(l=>l.st=='pending'||l.st=='checking')){
 if(l.vp&&live){for(const ref of l.vp){try{const[gid,pid]=ref.split('/');const s=await getDoc(doc(db,'groups',gid,'posts',pid));if(s.exists()&&(s.data().ok||[]).some(u=>u!=me.uid)){approve(l,'group');break}}catch(e){}}continue}
 if(!l.vp&&navigator.onLine&&okImg(l.img)){try{const v=await aiCheck(l.n,l.img.split(',')[1]);if(v.verdict=='pass')approve(l,v.reason);
  else if(v.verdict=='fail'){del('log',l.id);vdCtx=null;vd('Proof not accepted',v.reason,l.img,[['ok','OK']])}else put('log',{...l,st:'pending',ai:'unsure: '+v.reason})}catch(e){put('log',{...l,st:'pending',why:'Photo checker unavailable ('+String(e&&(e.message||e.code)||e).replace(/^.*?\(fetch-error\)\s*/,'').slice(0,90)+'). Retrying soon.'})}}}}finally{checking=false}}
addEventListener('online',()=>setTimeout(checkPending,1000));setInterval(()=>{if(S.log.some(l=>l.st))checkPending()},60000);
$('file').onchange=e=>{const f=e.target.files[0];if(!f||!pending)return;const h=S.habits.find(h=>h.id==pending);if(!h)return;const img=new Image();
 img.onerror=()=>toast('That file isn\'t a photo');
 img.onload=async()=>{URL.revokeObjectURL(img.src);
  const sz=(m,q)=>{const c=document.createElement('canvas'),s=Math.min(1,m/Math.max(img.width,img.height));c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q)};
  const im=sz(320,.72),big=sz(640,.8),hash=dhash(img);vdCtx={h};
  if(S.log.some(l=>l.ph&&ham(l.ph,hash)<=4)){vd('Photo already used','You\'ve used this photo before. Take a new one of today\'s quest.',im,[['retake','Take a new photo'],['ok','Cancel','alt']]);return}
  const dt=await exifDate(f);if(dt&&Date.now()-dt>36*36e5){vd('Photo is too old','This photo was taken on '+dt.toLocaleDateString(LOC)+'. Proofs need a fresh photo.',im,[['retake','Take a new photo'],['ok','Cancel','alt']]);return}
  const gain=Math.round(h.p*(streakOf(h.id)>=2?1.5:1)),entry={id:Date.now()+'',h:h.id,n:h.n,d:today(),img:im,g:0,pend:gain,ph:hash,t:Date.now()};
  vdCtx.entry=entry;
  if(!fb){const c={...entry,g:gain};delete c.pend;put('log',c);toast('+'+gain+' points');return}
  put('log',{...entry,st:'checking'});
  let v;try{v=await aiCheck(h.n,big.split(',')[1])}catch(err){console.warn('AI check failed',err);put('log',{...entry,st:'pending',ai:'error: '+String(err&&(err.message||err.code)||err).replace(/^.*?\(fetch-error\)\s*/,'').slice(0,120),why:navigator.onLine?'Photo checker unavailable ('+String(err&&(err.message||err.code)||err).replace(/^.*?\(fetch-error\)\s*/,'').slice(0,90)+'). Retrying soon.':'You\'re offline. We\'ll check your photo when you\'re back online.'});return}
  if(v.verdict=='pass'){const old=Math.floor(pts()/200);const c={...entry,g:gain,why:v.reason};delete c.pend;put('log',c);toast((Math.floor(pts()/200)>old?'Level up! ':'Verified! ')+'+'+gain+' points')}
  else if(v.verdict=='fail'){del('log',entry.id);vd('Proof not accepted',v.reason,im,[['retake','Take a new photo']].concat(live&&myGroups.length?[['ask','Ask my group to check','alt']]:[]).concat([['ok','Cancel','ghost']]))}
  else put('log',{...entry,st:'pending',ai:'unsure: '+v.reason,why:'The checker wasn\'t sure. Tap Check again, ask a group, or Undo and take a clearer photo.'})};
 img.src=URL.createObjectURL(f)};
const readSch=pre=>{const sc=$(pre+'sc').value,o={sch:sc};if(sc=='days'){o.dw=[...document.querySelectorAll('#'+pre+'dw input:checked')].map(i=>+i.value);if(!o.dw.length)return null}if(sc=='weekly')o.wn=+$(pre+'wn').value;return o};
const schUI=pre=>{const sc=$(pre+'sc').value;$(pre+'dw').hidden=sc!='days';$(pre+'wn').hidden=sc!='weekly'};
const dayChips=id=>{$(id).innerHTML=[1,2,3,4,5,6,0].map(i=>`<label class="dchip"><input type="checkbox" value="${i}" ${i>0&&i<6?'checked':''}><span>${new Date(2024,0,i+7).toLocaleDateString(LOC,{weekday:'short'})}</span></label>`).join('')};
dayChips('adw');dayChips('edw');['a','e'].forEach(p=>$(p+'sc').onchange=()=>schUI(p));schUI('a');
$('add').onsubmit=e=>{e.preventDefault();const n=$('nm').value.trim();if(!n)return;const sc=readSch('a');if(!sc){toast('Pick at least one day');return}
 const o={id:Date.now()+'',n,p:+$('pv').value,c:Date.now(),...sc};if(o.sch=='daily')delete o.sch;put('habits',o);$('nm').value='';toast('Quest added')};
let edId=null;
const openHabit=id=>{const h=S.habits.find(x=>x.id==id);if(!h)return;edId=id;$('en').value=h.n;$('ep').value=String(h.p>=50?50:h.p>=25?25:10);$('esc').value=h.sch||'daily';
 document.querySelectorAll('#edw input').forEach(i=>i.checked=h.sch=='days'?(h.dw||[]).includes(+i.value):(+i.value>0&&+i.value<6));$('ewn').value=String(h.wn||3);schUI('e');$('hdlg').showModal()};
$('hform').onsubmit=e=>{e.preventDefault();const h=S.habits.find(x=>x.id==edId);if(!h)return;const sc=readSch('e');if(!sc){toast('Pick at least one day');return}
 const o={...h,n:$('en').value.trim()||h.n,p:+$('ep').value};delete o.dw;delete o.wn;Object.assign(o,sc);if(o.sch=='daily')delete o.sch;
 put('habits',o);$('hdlg').close();toast('Quest updated')};
$('hcancel').onclick=()=>$('hdlg').close();
// ---------- Calendar ----------
let calM=new Date();calM.setDate(1);let calSel=null;
function renderCal(){if(!$('cal'))return;const y=calM.getFullYear(),m=calM.getMonth(),hs=[...S.habits].sort((a,b)=>a.c-b.c),f=$('calh').value,now=new Date();now.setHours(23,59,59);
 const opts='<option value="">All quests</option>'+hs.map(h=>`<option translate="no" value="${esc(h.id)}">${esc(h.n)}</option>`).join('');if($('calh').dataset.o!=opts){$('calh').innerHTML=opts;$('calh').dataset.o=opts;$('calh').value=f}
 $('calt').textContent=calM.toLocaleDateString(LOC,{month:'long',year:'numeric'});
 const first=new Date(y,m,1),pad=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),hd=[1,2,3,4,5,6,0].map(i=>`<b>${new Date(2024,0,i+7).toLocaleDateString(LOC,{weekday:'narrow'})}</b>`).join('');
 let cells='';for(let i=0;i<pad;i++)cells+='<span></span>';
 for(let d=1;d<=days;d++){const dt=new Date(y,m,d),k=dk(dt),fut=dt>now;let cls='',lab='';
  if(f){const h=S.habits.find(x=>x.id==f);const done=h&&doneOn(h,k);cls=fut?'fut':done?'l4':(h&&h.sch!='weekly'&&isDue(h,dt)&&dt<new Date(new Date().setHours(0,0,0,0))&&dt>=new Date(new Date(h.c||0).setHours(0,0,0,0)))?'miss':'';lab=done?'done':cls=='miss'?'missed':''}
  else{const dueH=hs.filter(h=>h.sch!='weekly'&&isDue(h,dt)),dn=hs.filter(h=>doneOn(h,k)).length,ratio=dueH.length?Math.min(1,dn/dueH.length):dn?1:0;cls=fut?'fut':ratio==0?'':ratio<.34?'l1':ratio<.67?'l2':ratio<1?'l3':'l4';lab=dn+' done'}
  cells+=`<button class="${cls}${k==today()?' td':''}${calSel==k?' sel':''}" data-cd="${k}" aria-label="${dt.toLocaleDateString(LOC)} ${lab}">${d}</button>`}
 $('cal').innerHTML=hd+cells;
 if(calSel){const dt=dOf(calSel),list=hs.filter(h=>doneOn(h,calSel)||(h.sch!='weekly'&&isDue(h,dt)));
  $('cald').innerHTML=`<b>${dt.toLocaleDateString(LOC,{weekday:'long',month:'long',day:'numeric'})}</b>`+(list.map(h=>`<div class="cdrow ${doneOn(h,calSel)?'ok':''}"><span>${doneOn(h,calSel)?'✓':'·'}</span>${u(h.n)}</div>`).join('')||'<div class="mut">Nothing scheduled.</div>')}else $('cald').innerHTML='<span class="mut">Tap a day to see what you did.</span>'}
$('calp').onclick=()=>{calM.setMonth(calM.getMonth()-1);renderCal()};$('caln').onclick=()=>{calM.setMonth(calM.getMonth()+1);renderCal()};
$('calh').onchange=renderCal;$('cal').onclick=e=>{const b=e.target.closest('button');if(!b)return;calSel=calSel==b.dataset.cd?null:b.dataset.cd;renderCal()};
const spend=(h,n,c,extra)=>{if(bal()<c){toast('Not enough points');return false}put('log',Object.assign({id:Date.now()+'',h,n,d:today(),img:'',g:-c,t:Date.now()},extra||{}));return true};
let sure=null;const confirm2=(b,key)=>{if(sure==key)return true;sure=key;const o=b.textContent;b.textContent='Confirm?';setTimeout(()=>{if(sure==key){sure=null;b.textContent=o}},2500);return false};
$('v-shop').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.r){const r=S.rewards.find(r=>r.id==d.r);if(r&&confirm2(b,'r'+r.id)&&spend('reward',r.n,+r.c)){sure=null;toast('Enjoy: '+r.n)}}
 if(d.rx){if(confirm2(b,'x'+d.rx)){sure=null;del('rewards',d.rx)}}
 if(d.f&&confirm2(b,'f')&&spend('spend','Streak saver',250)){sure=null;put('log',{id:Date.now()+'f',h:'freeze',n:'Streak saver',d:dk(ago(1)),img:'',g:0,t:Date.now()});toast('Yesterday is covered')}
 if(d.th){const t=SK.find(x=>x[0]==d.th);if(t&&confirm2(b,'t'+t[0])&&spend('theme',t[0],t[2],{n:t[0]})){sure=null;skin=t[0];try{localStorage.setItem('questlog-skin',skin)}catch(e){}render();toast(t[1]+' theme unlocked')}}
 if(d.use){skin=d.use;try{localStorage.setItem('questlog-skin',skin)}catch(e){}render()}};
$('radd').onsubmit=e=>{e.preventDefault();const n=$('rn').value.trim(),c=Math.max(10,Math.round(+$('rc').value||0));if(!n)return;put('rewards',{id:Date.now()+'',n,c,o:Date.now()});$('rn').value='';toast('Reward added')};
$('gal').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=S.log.find(l=>l.id==b.dataset.g);if(!l)return;$('lbi').src=l.img;$('lbt').textContent=hname(l)+' · '+fmtD(l.d);$('lb').showModal()};
$('lbc').onclick=()=>$('lb').close();$('lb').onclick=e=>{if(e.target==$('lb'))$('lb').close()};
// timer
let len=25*60,left=len,tick=null;const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const draw=()=>{$('clock').textContent=fmt(left);$('fring').style.strokeDashoffset=282.7*(1-left/len)};
const setLen=m=>{clearInterval(tick);tick=null;len=left=m*60;$('go').textContent='Start';$('fstate').textContent='Ready';document.querySelectorAll('#presets button').forEach(b=>b.classList.toggle('on',+b.dataset.m==m));draw()};
$('presets').innerHTML=[5,15,25,50].map(m=>`<button class="alt${m==25?' on':''}" data-m="${m}">${m} min</button>`).join('');
$('presets').onclick=e=>{const b=e.target.closest('button');if(b)setLen(+b.dataset.m)};
$('cust').onsubmit=e=>{e.preventDefault();const m=Math.min(180,Math.max(1,Math.round(+$('cm').value||1)));setLen(m)};
$('go').onclick=()=>{if(tick){clearInterval(tick);tick=null;$('go').textContent='Resume';$('fstate').textContent='Paused';return}
 $('go').textContent='Pause';$('fstate').textContent='Focusing';const end=Date.now()+left*1000;
 tick=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));draw();
  if(!left){clearInterval(tick);tick=null;const g=Math.round(len/60);put('log',{id:Date.now()+'',h:'focus',n:'Focus session',d:today(),img:'',g,t:Date.now()});toast('Focus done! +'+g+' points');ding();left=len;$('go').textContent='Start';$('fstate').textContent='Done';draw()}},250)};
$('rs').onclick=()=>{clearInterval(tick);tick=null;left=len;$('go').textContent='Start';$('fstate').textContent='Ready';draw()};
// ---------- Settings ----------
const OK='questlog-opts';let OPT={mode:'system',focus:25,sound:true,vib:true,rem:false,remH:19,lang:'auto'};try{Object.assign(OPT,JSON.parse(localStorage.getItem(OK)||'{}'))}catch(e){}
const saveOpt=()=>{try{localStorage.setItem(OK,JSON.stringify(OPT))}catch(e){}};
const applyMode=()=>{if(OPT.mode=='system')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=OPT.mode};applyMode();
function ding(){if(OPT.vib&&navigator.vibrate)navigator.vibrate([200,100,200]);if(!OPT.sound)return;
 try{const a=new(window.AudioContext||window.webkitAudioContext)();[0,.18,.36].forEach((t,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=[660,880,1100][i];g.gain.setValueAtTime(.0001,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.25,a.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t+.3);o.connect(g).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.32)})}catch(e){}}
function renderSettings(){
 document.querySelectorAll('#smode button').forEach(b=>b.classList.toggle('on',b.dataset.mode==OPT.mode));
 $('sskin').innerHTML=SK.filter(x=>owns(x[0])).map(([k,n,,a,b2])=>`<button class="${skin==k?'on':''}" data-skin="${k}"><span class="sw" style="background:linear-gradient(135deg,${a} 55%,${b2} 55%)"></span>${n}</button>`).join('');
 $('sfocus').value=String(OPT.focus);$('ssound').checked=OPT.sound;$('svib').checked=OPT.vib;
  $('slang').value=OPT.lang||'auto';$('srem').checked=!!OPT.rem;$('sremh').value=String(OPT.remH);$('sremh').disabled=!OPT.rem;$('sremn').textContent=remNote();
 $('sdel').hidden=!me;$('suid').hidden=!me;if(me)$('suidv').textContent=me.uid}
$('slang').onchange=()=>{OPT.lang=$('slang').value;saveOpt();location.reload()};
$('smode').onclick=e=>{const b=e.target.closest('button');if(!b)return;OPT.mode=b.dataset.mode;saveOpt();applyMode();renderSettings()};
$('sskin').onclick=e=>{const b=e.target.closest('button');if(!b)return;skin=b.dataset.skin;try{localStorage.setItem('questlog-skin',skin)}catch(err){}render()};
$('sfocus').onchange=()=>{OPT.focus=+$('sfocus').value;saveOpt();if(!tick)setLen(OPT.focus);toast('Default focus length saved')};
$('ssound').onchange=()=>{OPT.sound=$('ssound').checked;saveOpt();if(OPT.sound)ding()};
$('svib').onchange=()=>{OPT.vib=$('svib').checked;saveOpt()};
$('sexp').onclick=()=>{const blob=new Blob([JSON.stringify({app:'Quest log',exported:new Date().toISOString(),habits:S.habits,log:S.log,rewards:S.rewards,profile:S.profile},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='quest-log-backup-'+today()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Backup downloaded')};
$('simp').onclick=()=>{$('simpf').value='';$('simpf').click()};
$('simpf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!Array.isArray(d.habits)||!Array.isArray(d.log))throw 0;
 const ok=o=>o&&typeof o=='object'&&o.id!=null;let n=0;
 d.habits.filter(ok).forEach(h=>{put('habits',{id:String(h.id),n:String(h.n||'Quest').slice(0,60),p:+h.p||10,c:+h.c||0});n++});
 d.log.filter(ok).forEach(l=>{put('log',{id:String(l.id),h:String(l.h||''),n:String(l.n||'').slice(0,60),d:String(l.d||''),img:okImg(l.img)?l.img:'',g:+l.g||0,t:+l.t||0});n++});
 (d.rewards||[]).filter(ok).forEach(r=>put('rewards',{id:String(r.id),n:String(r.n||'Reward').slice(0,50),c:Math.max(10,+r.c||10),o:+r.o||0}));
 toast('Restored '+n+' items')}catch(err){toast('That file isn\'t a Quest log backup')}};
$('sreset').onclick=e=>{const b=e.currentTarget;if(!confirm2(b,'reset'))return;sure=null;S.log.map(l=>l.id).forEach(id=>del('log',id));toast('Progress reset. Your quests and rewards are kept.')};
$('sdel').onclick=async e=>{const b=e.currentTarget;if(!me||!confirm2(b,'delacct'))return;sure=null;b.disabled=true;b.textContent='Deleting…';const uid=me.uid;
 try{for(const g of myGroups){try{const ps=await getDocs(query(collection(db,'groups',g.id,'posts'),where('uid','==',uid)));await Promise.all(ps.docs.map(d=>deleteDoc(d.ref)));
   if(g.owner==uid)await deleteDoc(doc(db,'groups',g.id));else await updateDoc(doc(db,'groups',g.id),{members:arrayRemove(uid)})}catch(err){}}
  for(const k of COLS){const s=await getDocs(collection(db,'users',uid,k));await Promise.all(s.docs.map(d=>deleteDoc(d.ref)))}
  await deleteDoc(doc(db,'profiles',uid)).catch(()=>{});
  await deleteUser(auth.currentUser);
  try{localStorage.removeItem(K)}catch(err){}toast('Your account and data were deleted');setTimeout(()=>location.reload(),1500)}
 catch(err){b.disabled=false;b.textContent='Delete my account';toast(err.code=='auth/requires-recent-login'?'For safety, sign out and back in, then try again.':'Couldn\'t finish deleting. Try again.')}};
// ---------- Reminders ----------
const remSupport=()=>'Notification' in window&&'serviceWorker' in navigator;
const remNote=()=>!remSupport()?'Your browser doesn\'t support notifications.':Notification.permission=='denied'?'Notifications are blocked. Allow them for this site in your browser settings.':
 ('ServiceWorkerRegistration' in window&&'periodicSync' in ServiceWorkerRegistration.prototype)?'Works best with the app installed. Your phone decides the exact time, so it may arrive a bit later.':'Your device only shows reminders while Quest log is open or in the background. On iPhone, keep the app installed.';
const remMsg=n=>n==1?T('You have 1 quest left today. Keep your streak alive!'):T('You have '+n+' quests left today. Keep your streak alive!');
async function saveRemState(){try{const due=S.habits.filter(dueToday),left=due.filter(h=>!doneOn(h,today())).length;
 const c=await caches.open('questlog-state');await c.put('/__state',new Response(JSON.stringify({on:!!OPT.rem,h:OPT.remH,date:today(),left,total:due.length,last:OPT.remLast||'',mLeft:remMsg(left),mTotal:remMsg(due.length)})))}catch(e){}}
async function setupRem(){if(!OPT.rem)return saveRemState();try{const reg=await navigator.serviceWorker.ready;if('periodicSync' in reg){try{const st=await navigator.permissions.query({name:'periodic-background-sync'});if(st.state=='granted')await reg.periodicSync.register('questlog-remind',{minInterval:3*36e5})}catch(e){}}}catch(e){}saveRemState()}
async function remTick(){if(!OPT.rem||!remSupport()||Notification.permission!='granted')return;const now=new Date();if(now.getHours()<OPT.remH||OPT.remLast==today())return;
 const left=S.habits.filter(dueToday).filter(h=>!doneOn(h,today())).length;if(!left)return;OPT.remLast=today();saveOpt();
 try{const reg=await navigator.serviceWorker.ready;reg.showNotification('Quest log',{body:remMsg(left),icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'questlog-remind'})}catch(e){}saveRemState()}
setInterval(remTick,60000);setTimeout(remTick,5000);
$('srem').onchange=async()=>{if($('srem').checked){if(!remSupport()){$('srem').checked=false;toast('Notifications aren\'t supported here');return}
  const p=await Notification.requestPermission();if(p!='granted'){$('srem').checked=false;toast('Allow notifications to get reminders');return}OPT.rem=true}else OPT.rem=false;saveOpt();setupRem();renderSettings();toast(OPT.rem?'Daily reminder on':'Reminder off')};
$('sremh').onchange=()=>{OPT.remH=+$('sremh').value;saveOpt();saveRemState();toast('Reminder time saved')};
setupRem();
$('suidc').onclick=async()=>{try{await navigator.clipboard.writeText(me.uid);toast('User ID copied')}catch(e){toast(me.uid)}};
$('sver').textContent='Version 3.0 · '+(standalone?'installed app':'web');
// ---------- First-time walkthrough ----------
const PICKS=[['Work out',50],['Read 20 pages',25],['Drink 2 litres of water',10],['Meditate 10 minutes',25],['Walk 8,000 steps',25],['Make the bed',10],['Study 30 minutes',25],['No phone before bed',25],['Journal',10],['Eat a fruit or vegetable',10],['Stretch 10 minutes',10],['Practise an instrument',25]];
const ONB=[['today','Welcome to Quest log','Turn your habits into quests. Do them every day to earn points, level up and keep your streaks alive.'],
 ['proof','Prove it with a photo','Finished a quest? Take a fresh photo. Our AI checker makes sure it really shows the habit, so no drawings or old pictures.'],
 ['shop','Spend your points','Use points in the Shop on your own rewards, streak savers and colour themes. Spending never lowers your level.'],
 ['groups','Team up','Join groups with friends to chat, share photos, take on challenges and climb the weekly leaderboard.'],
 ['star','Pick your first quests','Choose a few to start with. You can change them anytime.']];
let onbI=0;
const showOnb=()=>{onbI=0;$('onb').hidden=false;drawOnb()};
function drawOnb(){const [k,t,d]=ONB[onbI],last=onbI==ONB.length-1;
 $('onbs').innerHTML=`<div class="art">${ic(k)}</div><h2>${t}</h2><p>${d}</p>`+(last?`<div class="picks">${PICKS.map(([n,p],i)=>`<label><input type="checkbox" value="${i}" ${i<3?'checked':''}><span>${n}</span></label>`).join('')}</div>`:'');
 $('onbd').innerHTML=ONB.map((_,i)=>`<i class="${i==onbI?'on':''}"></i>`).join('');$('onbnext').textContent=last?'Start my quests':'Next';$('onbskip').hidden=last}
const endOnb=()=>{$('onb').hidden=true;try{localStorage.setItem('questlog-onb','1')}catch(e){}};
$('onbskip').onclick=endOnb;
$('onbnext').onclick=()=>{if(onbI<ONB.length-1){onbI++;drawOnb();return}
 const sel=[...document.querySelectorAll('#onbs .picks input:checked')].map(i=>PICKS[+i.value]);
 if(sel.length){const used=S.log.some(l=>S.habits.some(h=>h.id==l.h));if(!used)S.habits.slice().forEach(h=>del('habits',h.id));
  sel.forEach(([n,p],i)=>{n=T(n);if(!S.habits.some(h=>h.n==n))put('habits',{id:Date.now()+i+'',n,p,c:Date.now()+i})})}
 endOnb();location.hash='today';toast('Your quests are ready. Good luck!')};
let seenOnb=false;try{seenOnb=!!localStorage.getItem('questlog-onb')}catch(e){}
if(!seenOnb&&!S.log.length)showOnb();
$('sonb').onclick=showOnb;
// install page
document.body.classList.toggle('inapp',standalone);
const ua=navigator.userAgent,os=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'ios':/Android/.test(ua)?'android':'pc';
const showOS=o=>{document.querySelectorAll('#iseg button').forEach(b=>b.classList.toggle('on',b.dataset.os==o));['ios','android','pc'].forEach(k=>document.querySelector('[data-'+k+']').hidden=k!=o)};
showOS(os);$('iseg').onclick=e=>{const b=e.target.closest('button');if(b)showOS(b.dataset.os)};
$('idone').hidden=!standalone;
let dismissed=false;try{dismissed=!!localStorage.getItem('questlog-ibar')}catch(e){}
$('ibar').hidden=standalone||dismissed;$('ibx').onclick=()=>{$('ibar').hidden=true;try{localStorage.setItem('questlog-ibar','1')}catch(e){}};
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;$('ibtn').hidden=false});
$('ibtn').onclick=async()=>{if(!bip)return;bip.prompt();const r=await bip.userChoice;bip=null;$('ibtn').hidden=true;if(r.outcome=='accepted')toast('Installing Quest log…')};
addEventListener('appinstalled',()=>{$('ibar').hidden=true;toast('Quest log installed!')});
$('icopy').onclick=async()=>{const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);toast('Link copied')}catch(e){toast(u)}};
render();draw();setLen(OPT.focus);renderSettings();route();

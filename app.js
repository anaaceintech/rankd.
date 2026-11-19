const T=[["#e9dfc9","#0e0e0d"],["#0e0e0d","#e9dfc9"],["#3d5afe","#f3ecdc"],["#c4b28a","#0e0e0d"],["#2a2622","#e9dfc9"],["#f3ecdc","#2f48f0"]];
const tone=i=>`background:${T[i%6][0]};color:${T[i%6][1]}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n>=1000?(n/1000).toFixed(1).replace('.0','')+'k':n;
const seed=()=>({me:'you',bio:'New here. Climbing the ranks.',followers:12,
users:{'amaka.eats':{f:2400,g:310,bio:'Jollof critic. Suya loyalist.'},'tobi.codes':{f:890,g:120,bio:'Building in public.'},'zara.lens':{f:5100,g:240,bio:'Light chaser. Abuja.'},'chidi.fit':{f:1300,g:90,bio:'Day by day.'}},
posts:[
{id:1,user:'amaka.eats',cap:'Jollof wars: the party rice always wins',g:0,likes:128,sc:1050,cm:[{u:'tobi.codes',t:'Smoky or nothing'}]},
{id:2,user:'tobi.codes',cap:'Shipped my first app today. My hands are shaking',g:2,likes:94,sc:980,cm:[]},
{id:3,user:'zara.lens',cap:'Golden hour in Abuja hits different',g:3,likes:211,sc:1120,cm:[{u:'amaka.eats',t:'Stunning'}]},
{id:4,user:'chidi.fit',cap:'Day 30. Still showing up.',g:1,likes:67,sc:1000,cm:[],reel:1},
{id:5,user:'zara.lens',cap:'Three tips for shooting in low light',g:4,likes:342,sc:1075,cm:[],reel:1},
{id:6,user:'amaka.eats',cap:'Suya in 15 seconds',g:5,likes:580,sc:1210,cm:[],reel:1}]});
let S;try{S=JSON.parse(localStorage.getItem('rankd1'))}catch(e){}
S=S&&S.posts?S:seed();
const save=()=>{try{localStorage.setItem('rankd1',JSON.stringify(S))}catch(e){}};
let tab='feed',sub='all',who=null,open=new Set(),draft={cap:'',g:0,reel:0},pair=null;
const $=id=>document.getElementById(id),P=id=>S.posts.find(p=>p.id==id);
const rank=id=>[...S.posts].sort((a,b)=>b.sc-a.sc).findIndex(p=>p.id==id)+1;
const fols=()=>Object.keys(S.users).filter(u=>S.users[u].fol);
S.name=S.name||S.me;
const cap1=s=>s?s[0].toUpperCase()+s.slice(1):s;
const dn=u=>u===S.me?S.name:(S.users[u]&&S.users[u].n)||cap1(u.split('.')[0]);
const rk=id=>{const r=rank(id);return r<=10?`<span class="rk ${r<=3?'t3':''}">#${r}</span>`:''};
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1500)}
const av=(u,g)=>`<i class="av" style="${tone(g)}">${esc(u[0].toUpperCase())}</i>`;
const folBtn=u=>u===S.me||!S.users[u]?'':`<button class="fol ${S.users[u].fol?'on':''}" data-act="follow" data-u="${esc(u)}">${S.users[u].fol?'Following':'Follow'}</button>`;
function post(p){const o=open.has(p.id);return `<article class="post"><div class="ph">${av(dn(p.user),p.g)}<button class="u" data-user="${esc(p.user)}">${esc(dn(p.user))}<small>@${esc(p.user)}</small></button>${folBtn(p.user)}${rk(p.id)}</div>
<div class="art" data-dbl="${p.id}" style="${tone(p.g)}">${esc(p.cap)}</div>
<div class="bar"><button data-like="${p.id}" data-act="like" class="${p.liked?'on':''}">${p.liked?'♥':'♡'} ${p.likes}</button><button data-act="cm" data-id="${p.id}">💬 ${p.cm.length}</button><button data-act="share" data-id="${p.id}">↗ Share</button><button class="sv ${p.saved?'on':''}" data-act="save" data-id="${p.id}">${p.saved?'Saved':'Save'}</button></div>
${o?`<div class="cms">${p.cm.map(c=>`<p><b>${esc(c.u)}</b>${esc(c.t)}</p>`).join('')||'<p style="color:var(--mute)">No comments yet. Start the gist.</p>'}<input data-cin="${p.id}" placeholder="Add a comment" maxlength="140"></div>`:''}</article>`}
function reel(p){return `<section class="reel" data-dbl="${p.id}" style="${tone(p.g)}"><div style="position:absolute;top:14px;left:14px">${rk(p.id)}</div>${esc(p.cap)}<div class="by"><button data-user="${esc(p.user)}">@${esc(p.user)}</button>${folBtn(p.user)}</div><div class="rail"><button data-like="${p.id}" data-act="like" class="${p.liked?'on':''}"><span>${p.liked?'♥':'♡'}</span>${p.likes}</button><button data-act="share" data-id="${p.id}"><span>↗</span>Share</button></div></section>`}
function profile(name){const me=name===S.me,u=S.users[name]||{f:0,g:0,bio:''};const ps=S.posts.filter(p=>me?p.mine:p.user===name);
 const f=me?S.followers:u.f,g=me?fols().length:u.g;
 const best=ps.length?Math.min(...ps.map(p=>rank(p.id))):99;
 return `${me?'':'<button class="back" data-act="back">‹ Back</button>'}<div class="name">${av(dn(name),me?1:S.posts.find(p=>p.user===name)?.g||0)}<div style="flex:1;min-width:0">${me?`<input id="dn" value="${esc(S.name)}" maxlength="24" aria-label="Name" placeholder="Name"><div class="hd">@<input id="nm" value="${esc(S.me)}" maxlength="20" aria-label="Handle"></div>`:`<h2 style="margin:0">${esc(dn(name))}</h2><div class="hd">@${esc(name)}</div>`}</div></div>
${best<=10?`<div class="chip">Top 10 creator, rank #${best}</div>`:''}
${me?`<textarea id="bio" class="bioe" maxlength="120" placeholder="Add a bio">${esc(S.bio)}</textarea>`:`<p class="bio">${esc(u.bio)}</p>`}${me?'':folBtn(name)}
<div class="stats"><div><b>${ps.length}</b><span>Posts</span></div><div><b>${fmt(f)}</b><span>Followers</span></div><div><b>${fmt(g)}</b><span>Following</span></div><div><b>${fmt(ps.reduce((a,p)=>a+p.likes,0))}</b><span>Likes</span></div></div>
${ps.length?`<div class="grid">${ps.map(p=>`<div style="${tone(p.g)};position:relative">${rank(p.id)<=10?`<span class="rk sm">#${rank(p.id)}</span>`:''}${esc(p.cap)}</div>`).join('')}</div>`:'<p class="empty">No posts yet.</p>'}`}
function newPair(){const a=S.posts.slice().sort(()=>Math.random()-.5);pair=[a[0].id,a[1].id]}
function duel(){if(!pair||!P(pair[0])||!P(pair[1]))newPair();
 const c=id=>{const p=P(id);return `<button class="c" data-act="vote" data-id="${id}"><div class="art" style="${tone(p.g)}">${esc(p.cap)}</div><div class="ft"><span>@${esc(p.user)}</span>${rk(id)||'<span>Unranked</span>'}</div></button>`};
 const top=[...S.posts].sort((a,b)=>b.sc-a.sc).slice(0,10);
 return `<h2>Duel</h2><p class="sub">Tap the post that deserves the higher rank. The top 10 earn a rank tag.</p><div class="duel">${c(pair[0])}<div class="vs">VS</div>${c(pair[1])}</div>
<div class="lb"><h2>Top 10</h2>${top.map((p,i)=>`<div class="r"><span class="n">${i+1}</span><div class="t">${esc(p.cap)}<small>@${esc(p.user)}</small></div><b>${Math.round(p.sc)}</b></div>`).join('')}</div>`}
function render(){
 const m=$('main'),sg=$('seg');sg.innerHTML=tab==='feed'?`<button data-sub="all" class="${sub==='all'?'on':''}">For you</button><button data-sub="fol" class="${sub==='fol'?'on':''}">Following</button>`:'';
 if(tab==='feed'){const l=S.posts.filter(p=>!p.reel&&(sub==='all'||p.mine||fols().includes(p.user)));m.innerHTML=l.length?l.map(post).join(''):'<p class="empty">Nothing here yet. Follow a few people or tap + to post.</p>'}
 else if(tab==='reels'){const l=S.posts.filter(p=>p.reel);m.innerHTML=l.length?`<div class="reels">${l.map(reel).join('')}</div>`:'<p class="empty">No reels yet.</p>'}
 else if(tab==='create'){m.innerHTML=`<h2>New post</h2><div class="seg" style="margin-bottom:14px"><button data-act="kind" data-v="0" class="${draft.reel?'':'on'}">Post</button><button data-act="kind" data-v="1" class="${draft.reel?'on':''}">Reel</button></div>
<textarea id="cap" maxlength="120" placeholder="What’s the gist?">${esc(draft.cap)}</textarea><div class="sw">${T.map((_,i)=>`<button aria-label="Style ${i+1}" data-act="color" data-v="${i}" class="${draft.g===i?'on':''}" style="${tone(i)}"></button>`).join('')}</div>
<button class="go" data-act="publish">Publish</button><div class="prev" id="prev" style="${tone(draft.g)}">${esc(draft.cap)||'Your caption shows here'}</div>`}
 else if(tab==='duel')m.innerHTML=duel();
 else m.innerHTML=profile(who&&who!==S.me?who:S.me);
 $('nav').innerHTML=[['feed','⌂','Home'],['reels','▶','Reels'],['create','+','Post','plus'],['duel','vs','Duel'],['me','☺','Me']].map(([k,i,l,c])=>`<button data-tab="${k}" class="${c||''} ${tab===k?'on':''}"><span>${i}</span>${l}</button>`).join('')}
function like(id){const p=P(id);p.liked=!p.liked;p.likes+=p.liked?1:-1;save();document.querySelectorAll(`[data-like="${id}"]`).forEach(b=>{b.classList.toggle('on',p.liked);const s=b.querySelector('span');if(s){s.textContent=p.liked?'♥':'♡';b.lastChild.textContent=p.likes}else b.textContent=(p.liked?'♥':'♡')+' '+p.likes})}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;who=null;render();scrollTo(0,0);return}
 const s=e.target.closest('[data-sub]');if(s){sub=s.dataset.sub;render();return}
 const us=e.target.closest('[data-user]');if(us){who=us.dataset.user;tab='me';render();scrollTo(0,0);return}
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id||b.dataset.like;
 if(a==='like')like(id);
 else if(a==='cm'){open.has(+id)?open.delete(+id):open.add(+id);render()}
 else if(a==='save'){const p=P(id);p.saved=!p.saved;save();render();toast(p.saved?'Saved':'Removed from saved')}
 else if(a==='follow'){const u=S.users[b.dataset.u];u.fol=!u.fol;u.f+=u.fol?1:-1;save();const y=scrollY;render();scrollTo(0,y);toast(u.fol?'Following':'Unfollowed')}
 else if(a==='back'){who=null;tab='feed';render()}
 else if(a==='share'){const p=P(id),x=`@${p.user} on RANKD: ${p.cap}`;(navigator.share?navigator.share({text:x}):Promise.reject()).catch(()=>{try{navigator.clipboard.writeText(x);toast('Copied to clipboard')}catch(z){toast('Sharing is not available here')}})}
 else if(a==='kind'){draft.cap=$('cap').value;draft.reel=+b.dataset.v;render()}
 else if(a==='color'){draft.cap=$('cap').value;draft.g=+b.dataset.v;render()}
 else if(a==='vote'){const w=P(id),l=P(pair.find(x=>x!=id)),ex=1/(1+Math.pow(10,(l.sc-w.sc)/400)),d=Math.round(32*(1-ex));w.sc+=d;l.sc-=d;save();toast(`+${d} for @${w.user}`);newPair();render()}
 else if(a==='publish'){const c=$('cap').value.trim();if(!c){toast('Write a caption first');return}
  S.posts.unshift({id:Date.now(),user:S.me||'you',cap:c,g:draft.g,likes:0,sc:1000,cm:[],mine:1,reel:draft.reel});save();draft={cap:'',g:0,reel:draft.reel};tab=draft.reel?'reels':'feed';sub='all';render();toast('Published')}
});
document.addEventListener('dblclick',e=>{const d=e.target.closest('[data-dbl]');if(d){const p=P(d.dataset.dbl);if(!p.liked)like(p.id)}});
document.addEventListener('input',e=>{if(e.target.id==='cap'){draft.cap=e.target.value;$('prev').textContent=draft.cap||'Your caption shows here'}if(e.target.id==='nm'){const v=e.target.value.trim().toLowerCase().replace(/[^a-z0-9._]/g,'')||'you';S.posts.forEach(p=>{if(p.mine)p.user=v});S.me=v;save()}
if(e.target.id==='dn'){S.name=e.target.value.trim()||'You';save()}
if(e.target.id==='bio'){S.bio=e.target.value;save()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.cin){const v=e.target.value.trim();if(!v)return;P(e.target.dataset.cin).cm.push({u:S.me||'you',t:v});save();render()}});
render();
(function(){const s=$('splash'),w=$('word');let gone=0;const done=()=>{if(gone)return;gone=1;s.classList.add('out');setTimeout(()=>s.remove(),500)};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){s.remove();return}
s.onclick=done;const L='RANKD';
const sp=[3,4,1,0,2].map(i=>{const e=document.createElement('span');e.textContent=L[i];e.dataset.i=i;w.appendChild(e);return e});
sp.forEach(e=>e._x=e.getBoundingClientRect().left);
setTimeout(()=>{if(gone)return;sp.slice().sort((a,b)=>a.dataset.i-b.dataset.i).forEach(e=>w.appendChild(e));
sp.forEach(e=>{e.style.transition='none';e.style.transform=`translateX(${e._x-e.getBoundingClientRect().left}px)`});w.offsetWidth;
sp.forEach(e=>{e.style.transition=`transform .8s cubic-bezier(.7,0,.2,1) ${e.dataset.i*90}ms,opacity .5s`;e.style.transform=''});
w.classList.add('ok');setTimeout(()=>s.classList.add('pop'),1300);setTimeout(done,2400)},600)})();

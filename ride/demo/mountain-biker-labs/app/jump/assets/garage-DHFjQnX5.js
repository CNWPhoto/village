const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/view-Dm0n97k7.js","assets/wheels-BLnBuJ0X.js","assets/three.webgpu-XBd_VeZw.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-XKyaHtl9.js";import{A as t,C as n,D as r,O as i,S as a,T as o,a as s,b as c,c as l,d as u,f as d,i as f,k as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,v as C,vt as w,w as T,y as E}from"./wheels-BLnBuJ0X.js";import{t as D}from"./preload-helper-Ku2Ig5sf.js";import{T as O,_ as k,n as A,t as j,v as M,y as N}from"./tire-lp7dRYHV.js";import{t as P}from"./feel-CmTItI4W.js";var F=`
@property --gar-paint { syntax: '<color>'; inherits: true; initial-value: #1c6a78; }
.gar, .gar-solo {
  --g-bg: var(--garage-bg, var(--bg-0, #0c1012));
  --g-side: var(--garage-side, var(--bg-1, #12171a));
  --g-line: var(--garage-line, var(--line-2, var(--line, #2e363e)));
  --g-text: var(--garage-text, var(--text, var(--ink, #e9edf0)));
  --g-dim: var(--garage-dim, var(--text-2, var(--dim, #a4aeb8)));
  --g-hot: var(--garage-hot, var(--accent, var(--hot, #ff5a1f)));
  --g-on-hot: var(--garage-on-hot, #140700);
  --g-warn: var(--warn, #ffb020);
  --g-round: var(--garage-round, var(--radius, 4px));
}
.gar {
  position: fixed; inset: 0; box-sizing: border-box; width: 100vw; height: 100vh; height: 100dvh; max-width: none; max-height: none;
  margin: 0; padding: 0; border: 0; overflow: hidden; overscroll-behavior: contain;
  background: var(--g-bg); color: var(--g-text); color-scheme: dark;
  font-size: 14px; font-weight: 400; line-height: 1.45; font-family: var(--font-ui, var(--ui, inherit)); text-align: left; text-shadow: none;
  -webkit-font-smoothing: antialiased; transition: --gar-paint .5s;
}
.gar[open] { display: grid; grid-template: minmax(0, 1fr) auto / minmax(0, 1fr) clamp(320px, 28vw, 430px); animation: gar-in .22s ease-out; }
.gar::backdrop { background: #000; }
@keyframes gar-in { from { opacity: 0; } }
.gar *, .gar *::before, .gar *::after, .gar-solo * { box-sizing: border-box; }
.gar h2, .gar h3, .gar-solo ul, .gar-solo li, .gar p, .gar dl, .gar dd, .gar dt, .gar ul, .gar li { margin: 0; padding: 0; list-style: none; font-size: inherit; font-weight: inherit; letter-spacing: normal; text-transform: none; }
.gar button { appearance: none; margin: 0; font: inherit; letter-spacing: normal; text-transform: none; text-shadow: none; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.gar :focus { outline: none; }
.gar :focus-visible, .by-pad .gar :focus { outline: 2px solid var(--g-hot); outline-offset: 2px; }
.gar [hidden] { display: none !important; }
.gar-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The bike */
.gar-stage { position: relative; grid-area: 1 / 1; min-width: 0; min-height: 0; overflow: hidden; background:
  radial-gradient(64% 58% at 50% 46%, color-mix(in oklab, var(--gar-paint) 30%, transparent), transparent 74%),
  linear-gradient(180deg, color-mix(in oklab, var(--g-bg) 72%, #000) 0%, var(--g-bg) 62%, color-mix(in oklab, var(--g-bg) 80%, #000)); }
.gar-view { position: absolute; inset: 0; }
.gar-canvas { display: block; width: 100%; height: 100%; opacity: 0; cursor: grab; touch-action: pan-y; }
.gar-canvas:active { cursor: grabbing; }
.gar-big { position: absolute; left: 50%; top: 53%; width: min(76%, 125vh); transform: translate(-50%, -50%); color: var(--g-text); opacity: 0; transition: opacity .25s; pointer-events: none; }
.gar[data-view='wait'] .gar-big { opacity: .28; transition-delay: .25s; }
.gar[data-view='lines'] .gar-big { opacity: .95; }
.gar[data-view='lines'] .gar-canvas { visibility: hidden; }
.gar-top { position: absolute; z-index: 2; inset: 0 0 auto; padding: clamp(16px, 2.4vw, 34px) clamp(16px, 2.6vw, 40px); pointer-events: none; }
.gar-top h2 { color: var(--g-dim); font-weight: 500; }
.gar-top h3 { margin: .1em 0 .12em -.03em; max-width: 14ch; font-size: clamp(38px, 5.6vw, 104px); line-height: .94; font-weight: 720; font-stretch: 82%; letter-spacing: -.025em; text-wrap: balance; overflow-wrap: anywhere; }
.gar[data-framed] .gar-top { padding-top: max(50px, clamp(16px, 2.4vw, 34px)); }
.gar-top h3[data-long] { max-width: 20ch; font-size: clamp(28px, 3.4vw, 60px); line-height: 1; }
.gar-corner { position: absolute; z-index: 2; left: clamp(16px, 2.6vw, 40px); right: clamp(12px, 1.6vw, 24px); bottom: clamp(10px, 1.4vw, 20px); display: flex; align-items: center; justify-content: space-between; gap: 12px; pointer-events: none; }
.gar-on { display: inline-flex; align-items: center; gap: 8px; font-weight: 550; }
.gar-on::before { content: ''; width: 9px; height: 9px; border-radius: 50%; background: var(--g-hot); }
.gar-note { color: var(--g-dim); }
.gar .gar-small { display: inline-flex; align-items: center; gap: 7px; min-height: 34px; padding: 0 12px; margin-left: auto; border: 1px solid transparent; border-radius: var(--g-round); background: none; color: var(--g-dim); font-size: 13px; pointer-events: auto; transition: color .12s, background .12s; }
.gar .gar-small:hover { color: var(--g-text); background: color-mix(in oklab, var(--g-text) 9%, transparent); }
.gar-small svg { width: 16px; height: 16px; flex: none; }

/* What it says about it */
.gar-side { grid-area: 1 / 2; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 0; border-left: 1px solid var(--g-line); background: var(--g-side); }
.gar-shut { display: flex; justify-content: flex-end; padding: 10px 10px 0; }
.gar-shut .gar-small { margin: 0; }
.gar-facts { min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px clamp(18px, 1.8vw, 30px) 20px; scrollbar-width: thin; }
.gar-facts .gar-for { margin-bottom: clamp(14px, 2.4vh, 26px); font-size: 1.15em; line-height: 1.4; text-wrap: pretty; }
.gar-facts > h4 { margin: 0 0 12px; color: var(--g-dim); font-size: 13px; line-height: 1.3; font-weight: 450; }
.gar-bars { display: grid; gap: clamp(9px, 1.5vh, 16px); }
.gar-bars li { display: grid; grid-template-columns: 8.2em minmax(0, 1fr); align-items: center; gap: 12px; }
.gar-bar { position: relative; height: 10px; border-radius: 2px; background: color-mix(in oklab, var(--g-text) 10%, transparent); }
.gar-bar i { position: absolute; inset: 0 auto 0 0; transition: width .4s cubic-bezier(.2, .8, .2, 1), left .4s cubic-bezier(.2, .8, .2, 1); }
.gar-has { border-radius: 2px 0 0 2px; background: var(--g-text); }
.gar-more { background: var(--g-hot); border-radius: 0 2px 2px 0; }
.gar-less { background: repeating-linear-gradient(115deg, color-mix(in oklab, var(--g-text) 38%, transparent) 0 1.5px, transparent 1.5px 5px); }
.gar-bar .gar-mark { inset: -5px auto -5px 0; width: 2px; margin-left: -1px; background: var(--g-text); box-shadow: 0 0 0 1.5px var(--g-side); }
.gar-key { display: flex; align-items: center; gap: 9px; min-height: 1.45em; margin: 14px 0 0 !important; color: var(--g-dim); font-size: 13px; }
.gar-key::before { content: ''; flex: none; width: 2px; height: 15px; background: var(--g-text); }
.gar-key[data-same]::before { display: none; }
.gar-figures { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 18px; margin-top: 20px !important; padding-top: 18px !important; border-top: 1px solid var(--g-line); }
.gar-figures dt { color: var(--g-dim); font-size: 13px; }
.gar-figures dd { font-size: 14px; line-height: 1.35; }
.gar-figures b { white-space: nowrap; font-variant-numeric: tabular-nums; font-size: 21px; line-height: 1.25; font-weight: 500; letter-spacing: -.02em; }
.gar-figures small { font-size: 13px; color: var(--g-dim); }
.gar-warn { display: flex; gap: 10px; margin-top: 18px !important; font-weight: 500; text-wrap: pretty; }
.gar-warn svg { flex: none; width: 18px; height: 18px; margin-top: 1px; color: var(--g-warn); }
.gar-go { padding: 14px clamp(18px, 1.8vw, 30px) clamp(16px, 1.6vw, 26px); border-top: 1px solid var(--g-line); }
.gar .gar-main { display: block; width: 100%; min-height: 52px; padding: 8px 20px; border: 0; border-radius: var(--g-round); background: var(--g-hot); color: var(--g-on-hot); font-size: 17px; font-weight: 680; transition: filter .12s, background .2s, color .2s; }
.gar .gar-main:hover { filter: brightness(1.1); }
.gar .gar-main:active { filter: brightness(.94); }
.gar .gar-main[data-same] { background: color-mix(in oklab, var(--g-text) 13%, var(--g-side)); color: var(--g-text); }
.gar-go p { margin-top: 9px; color: var(--g-dim); font-size: 13px; text-align: center; text-wrap: balance; }
.gar-more-link { display: flex; justify-content: center; margin-top: 6px; }
.gar-more-link .gar-small { margin: 0; text-decoration: none; }

/* All of them */
.gar-rail { grid-area: 2 / 1 / 3 / 3; display: flex; gap: clamp(20px, 2.4vw, 44px); min-width: 0; overflow-x: auto; overscroll-behavior-x: contain; padding: 12px clamp(12px, 2vw, 32px) 14px; border-top: 1px solid var(--g-line); background: var(--g-bg); scrollbar-width: thin; scroll-padding: 0 32px; }
.gar-rail > section { flex: none; }
.gar-rail h4 { position: sticky; left: 0; width: max-content; margin: 0 0 7px; padding: 0 8px; color: var(--g-dim); font-size: 13px; line-height: 1.3; font-weight: 450; }
.gar-rail ul { display: flex; gap: 4px; }
.gar .gar-pick { position: relative; display: block; width: clamp(118px, 10.5vw, 176px); padding: 8px 8px 10px; border: 0; border-radius: var(--g-round); background: none; text-align: left; transition: background .15s; }
.gar .gar-pick:hover { background: color-mix(in oklab, var(--g-text) 6%, transparent); }
.gar .gar-pick[aria-pressed='true'] { background: color-mix(in oklab, var(--g-text) 11%, transparent); }
.gar-pick svg { display: block; width: 100%; height: auto; margin-bottom: 7px; opacity: .72; transition: opacity .15s; }
.gar-pick:hover svg, .gar-pick[aria-pressed='true'] svg { opacity: 1; }
.gar-pick b { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; font-size: 14px; line-height: 1.25; font-weight: 600; }
.gar-pick small { display: block; margin-top: 1px; color: var(--g-dim); font-size: 12.5px; line-height: 1.3; }
.gar-pick[data-on] small { color: var(--g-hot); }

@media (min-width: 1900px) and (min-height: 1000px) {
  .gar { font-size: 16px; }
  .gar-bars { gap: 20px; }
  .gar-bar { height: 13px; }
  .gar-facts .gar-for { margin-bottom: clamp(14px, 2.4vh, 26px); font-size: 1.15em; line-height: 1.4; text-wrap: pretty; }
.gar-facts > h4 { font-size: 21px; margin-bottom: 20px; }
  .gar-figures { gap: 20px; }
  .gar-figures dd, .gar-pick b { font-size: 16px; }
  .gar-figures b { font-size: 26px; }
  .gar-figures dt, .gar-figures small, .gar-key, .gar-facts > h4, .gar-rail h4, .gar-pick small, .gar .gar-small, .gar-go p { font-size: 14.5px; }
  .gar .gar-main { min-height: 62px; font-size: 20px; }
}
@media (max-height: 940px) and (min-width: 821px) {
  .gar-shut { padding: 6px 8px 0; }
  .gar-facts { padding-top: 0; padding-bottom: 14px; }
  .gar-facts .gar-for { margin-bottom: 14px; }
  .gar-bars { gap: 10px; }
  .gar-key { margin-top: 11px !important; }
  .gar-warn { margin-top: 12px !important; }
  .gar-figures { margin-top: 15px !important; padding-top: 14px !important; gap: 11px 16px; }
  .gar .gar-pick { width: clamp(118px, 9.6vw, 150px); }
}
/* A low window: the list gets lower too, so that the bike keeps its room */
@media (max-height: 700px) and (min-width: 821px) {
  .gar .gar-pick { width: 104px; padding: 5px 7px 7px; }
  .gar-rail { padding: 8px 16px; }
  .gar-rail h4 { margin-bottom: 3px; }
  .gar-shut { padding-top: 6px; }
  .gar-top h3 { font-size: clamp(34px, 4.4vw, 60px); }
  .gar-figures { margin-top: 14px !important; padding-top: 12px !important; gap: 9px 16px; }
  .gar-go { padding-block: 10px 12px; }
  .gar .gar-main { min-height: 44px; }
}
/* One column: a phone, or half a screen */
@media (max-width: 820px) {
  .gar[open] { display: block; overflow-y: auto; padding-bottom: env(safe-area-inset-bottom); }
  .gar-stage { height: clamp(270px, 47vh, 560px); height: clamp(270px, 47dvh, 560px); }
  .gar-view { top: 62px; }
  .gar-big { top: 62%; width: 88%; }
  .gar-top { padding-right: 104px; }
  .gar[data-framed] .gar-top { padding-top: 13px; }
  .gar[data-framed] .gar-top h2 { padding-left: 36px; }
  .gar[data-framed] .gar-top h3 { margin-top: 11px; }
  .gar[data-framed] .gar-view { top: 72px; }
  .gar-top h3 { font-size: clamp(34px, 10.5vw, 60px); }
  .gar-side { display: contents; }
  .gar-shut { position: fixed; z-index: 5; top: 0; right: 0; padding: 8px; }
  .gar-shut .gar-small { background: color-mix(in oklab, var(--g-side) 88%, transparent); }
  .gar-rail { border-bottom: 1px solid var(--g-line); }
  .gar .gar-pick { width: 116px; }
  .gar-pick b { -webkit-line-clamp: 1; }
  .gar-facts { overflow: visible; padding: 16px 16px 24px; background: var(--g-side); }
  .gar-go { position: sticky; z-index: 4; bottom: 0; padding: 10px 16px 12px; background: var(--g-side); }
}
@media (prefers-reduced-motion: reduce) { .gar, .gar * { animation: none !important; transition: none !important; } }
`;function I(){if(document.getElementById(`gar-style`))return;let e=document.createElement(`style`);e.id=`gar-style`,e.textContent=F,document.head.append(e)}var L=[{id:`speed`,name:`Speeds up`,good:`getting up to speed`},{id:`climb`,name:`Climbs`,good:`climbing`},{id:`turn`,name:`Turns quickly`,good:`quick turns`},{id:`calm`,name:`Calm at speed`,good:`going fast`},{id:`rough`,name:`Rough ground`,good:`rough ground`},{id:`land`,name:`Big landings`,good:`big landings`}],R={ready:`Ready to ride`,sent:`From Bike Lab`,saved:`Saved in My Garage`},z={"":`A bit of everything, and the one the others are measured against.`,downhill:`For the steepest and roughest trails, taken fast. Heavy work everywhere else.`,enduro:`For rough trails down, and light enough to pedal back up.`,"all-mountain":`For a whole day out. Easy to climb on and easy to turn.`,"cross-country":`For going far and climbing fast. You feel every bump.`},B=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`;function V(e){if(!e)return`A bike of your own.`;let t=[...L].sort((t,n)=>e.bars[n.id]-e.bars[t.id]),n=t.filter(t=>e.bars[t.id]>.57).slice(0,2),r=t.at(-1),i=e.bars[r.id]<.3?` Not the one for ${r.good}.`:``;return n.length?`Good at ${B(n.map(e=>e.good))}.${i}`:i?`Close to the trail bike.${i}`:`Rides much like the trail bike.`}var H=e=>(e*2.20462).toFixed(1),U=(e,t=``,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n),r},W=e=>`${(e*100).toFixed(1)}%`,ee=class{el=U(`ul`,`gar-bars`);rows;constructor(){I(),this.rows=L.map(({name:e})=>{let[t,n,r,i,a]=[U(`i`,`gar-has`),U(`i`,`gar-more`),U(`i`,`gar-less`),U(`i`,`gar-mark`),U(`span`,`gar-sr`)],o=U(`span`,`gar-bar`,r,t,n,i);return o.setAttribute(`aria-hidden`,`true`),this.el.append(U(`li`,``,U(`span`,``,e),o,a)),{has:t,more:n,less:r,mark:i,said:a}})}set(e,t,n=``){L.forEach(({id:r},i)=>{let{has:a,more:o,less:s,mark:c,said:l}=this.rows[i],u=e.bars[r],d=t?.bars[r]??u,f=Math.min(u,d);a.style.width=W(f),o.style.left=W(f),o.style.width=W(Math.max(u-d,0)),s.style.left=W(f),s.style.width=W(Math.max(d-u,0)),c.hidden=!t,c.style.left=W(d);let p=Math.round((u-d)*100);l.textContent=`${Math.round(u*100)} of 100${t&&p?`, ${Math.abs(p)} ${p>0?`more`:`less`} than ${n}`:``}`})}},G=`-1060 -1105 2120 1135`,K=`#1c6a78`,q=(e,t)=>parseInt(e.slice(1+2*t,3+2*t),16)/255;function J(e){let[t,n,r]=[0,1,2].map(t=>q(e,t)),i=.3*t+.59*n+.11*r,a=Math.min(Math.max(.42-i,0)*.9,.4);return`#${[t,n,r].map(e=>Math.round((e+(1-e)*a)*255).toString(16).padStart(2,`0`)).join(``)}`}var Y=0;function te(e){let t=o(e),{look:n}=e,r=n?.paint?.frame?.color??K,i=(t=>e.nodes.find(e=>e.id===t))(e.axleNode)??{x:-440,y:27},[a,s,c,l]=[i.x,i.y,t.axle.x*1e3,t.axle.y*1e3],[u,d]=[c-a,l-s],f=Math.asin((e.wheelF-e.wheelR)/Math.hypot(u,d))-Math.atan2(d,u),[p,m]=[Math.cos(f),Math.sin(f)],[h,g]=[-(p*(a+c)-m*(s+l))/2,e.wheelR-(m*a+p*s)],_=(e,t)=>`${(h+p*e-m*t).toFixed(0)} ${(-(g+m*e+p*t)).toFixed(0)}`,v=e=>_(e.x*1e3,e.y*1e3),y=(e,t,n=``)=>`<path d="M${e.join(`L`)}" stroke-width="${t}"${n}/>`,b=(e,t,n,r,i=``)=>{let[a,o]=_(e,t).split(` `);return`<circle cx="${a}" cy="${o}" r="${n.toFixed(0)}" stroke-width="${r}"${i}/>`},x=`gar-fade-${++Y}`,S=n?.paint?.frame?.fade,C=S?`url(#${x})`:J(r),[w]=_(-260,0).split(` `),[E]=_(360,0).split(` `),D=S?`<linearGradient id="${x}" gradientUnits="userSpaceOnUse" x1="${w}" y1="0" x2="${E}" y2="0"><stop stop-color="${J(S)}"/><stop offset="1" stop-color="${J(r)}"/></linearGradient>`:``,O=(e,t,n,r)=>b(e,t,n-r*.42,r*.84,` opacity=".34"`)+b(e,t,n-r-14,12,` opacity=".5"`)+b(e,t,24,14,` opacity=".6"`),k=e.bodies.map(t=>e.nodes.filter(e=>e.bodies.includes(t))).filter(e=>e.length>1),A=e.nodes.filter(t=>t.bodies.length===1&&t.id!==e.axleNode),j=n?.parts?.fork===`dual`,M=t.crown.clone().lerp(t.foot,.42),N=t.seatFoot.clone().addScaledVector(t.seatDir,.569);return{lines:`${D}<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${O(a,s,e.wheelR,e.tireR)}${O(c,l,e.wheelF,e.tireF)}`+y([v(j?t.headTop:t.crown),v(M)],30,` opacity=".55"`)+y([v(M),v(t.foot),v(t.axle)],44,` opacity=".9"`)+(A.length===2?y(A.map(e=>_(e.x,e.y)),40,` opacity=".62"`):``)+`<g stroke="${C}">${k.map(e=>y([...e.map(e=>_(e.x,e.y)),...e.length>2?[`${_(e[0].x,e[0].y)}Z`]:[]],25,e.length>2?` fill="${C}" fill-opacity=".35"`:``)).join(``)}${y([v(t.dtTop),v(t.bb)],54)}${y([v(t.ttFront),v(t.ttRear)],38)}${y([v(t.bb),v(t.seatTop)],38)}${y([v(t.headTop),v(t.headLow)],52)}</g>`+y([v(t.seatTop),v(N)],26,` opacity=".6"`)+y([_(N.x*1e3-130,N.y*1e3+22),_(N.x*1e3+130,N.y*1e3+16)],30)+y([v(t.headTop),v(t.stemBase),v(t.bar)],34)+b(t.bar.x*1e3,t.bar.y*1e3,15,20)+b(0,0,T(e.ring),13,` opacity=".75"`)+y([_(0,0),_(170,0)],26)+y([_(130,0),_(210,0)],20)+e.nodes.filter(e=>e.bodies.includes(`frame`)||e.bodies.length>1).map(e=>b(e.x,e.y,9,9)).join(``)+`</g>`,paint:r}}var X={shut:`m5 5 10 10M15 5 5 15`,stop:`M7.5 5v10M12.5 5v10`,go:`M15.6 8.2A6 6 0 1 0 16 10.6M16 4.4v4h-4`,warn:`M10 3.6 2.6 16.4h14.8zM10 8.4v3.8M10 14.3v.1`},ne=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 20 20`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`<path d="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,t},re=(e,t=``)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return n.setAttribute(`viewBox`,G),n.setAttribute(`aria-hidden`,`true`),t&&n.setAttribute(`class`,t),n.innerHTML=e?.lines??``,n};function Z(e,...t){let n=U(`button`,e,...t);return n.type=`button`,n}var ie=null;function Q(e){ie?.garage.close(),I();let{bikes:t,ridden:n,words:r={}}=e,{title:i=`Bike garage`,ride:a=`Ride this bike`,on:o=`You're on this one`,keep:s=`Keep this bike`,mark:c=`the one you're on`}=r,l=t.find(e=>e.key===n)??null,u=t.find(t=>t.key===e.show)??l??t[0];if(!u)throw Error(`There are no bikes to show.`);let d=U(`dialog`,`gar`);d.setAttribute(`aria-label`,i),d.toggleAttribute(`data-framed`,window.parent!==window);let f=U(`h3`),p=U(`p`,`gar-for`),m=U(`div`,`gar-top`,U(`h2`,``,i),f);m.setAttribute(`aria-live`,`polite`);let h=U(`div`,`gar-view`),g=U(`div`),_=U(`span`,`gar-on`,o),v=U(`span`,`gar-note`),y=Z(`gar-small`),b=U(`div`,`gar-stage`,h,g,m,U(`div`,`gar-corner`,_,v,y)),x=new Map,S=U(`nav`,`gar-rail`);S.setAttribute(`aria-label`,`All bikes`);let C=new Map;for(let e of t)C.set(e.name,(C.get(e.name)??0)+1);for(let e of new Set(t.map(e=>e.group))){let n=U(`ul`);for(let r of t.filter(t=>t.group===e)){let t=r===l?o:r.card?`${r.card.figures.front} mm, ${Math.round(+H(r.card.figures.kg))} lb`:``,i=Z(`gar-pick`,re(r.sketch),U(`b`,``,r.name),...t?[` `,U(`small`,``,t)]:[]);r===l&&(i.dataset.on=``),C.get(r.name)>1&&i.setAttribute(`aria-label`,`${r.name}, ${e}${t?`, ${t}`:``}`),i.addEventListener(`click`,()=>K(r)),x.set(r,i),n.append(U(`li`,``,i))}S.append(U(`section`,``,U(`h4`,``,e),n))}let w=Z(`gar-small`,`Close`,ne(X.shut)),T=new ee,E=U(`p`,`gar-key`),O=U(`p`,``,`There are no numbers for how this one rides.`),k=U(`dl`,`gar-figures`),A=U(`p`,`gar-warn`),j=Z(`gar-main`),M=U(`div`,`gar-go`,j),N=U(`p`,``,e.note??``);if(e.note&&M.append(N),e.link){let{text:t,href:n,onClick:r}=e.link,i=n?U(`a`,`gar-small`,t):Z(`gar-small`,t);n&&(i.href=n),r&&i.addEventListener(`click`,r),M.append(U(`div`,`gar-more-link`,i))}let P=U(`h4`,``,`How it rides`);d.append(b,S,U(`div`,`gar-side`,U(`div`,`gar-shut`,w),U(`div`,`gar-facts`,p,P,T.el,O,E,A,k),M));let F=null,L=!1,R=!1,z=!matchMedia(`(prefers-reduced-motion: reduce)`).matches;function B(){let e=u,{card:t,sketch:n}=e;f.textContent=e.name,f.toggleAttribute(`data-long`,e.name.length>16),p.textContent=e.blurb??V(t),_.hidden=e!==l,d.style.setProperty(`--gar-paint`,n?.paint??`#1c6a78`),g.replaceChildren(re(n,`gar-big`));for(let[t,n]of x)n.setAttribute(`aria-pressed`,String(t===e));j.textContent=e===l?s:typeof a==`function`?a(e):a,j.toggleAttribute(`data-same`,e===l),N.hidden=e===l;let r=l&&l!==e?l.card:void 0;for(let e of[P,T.el,E,k])e.hidden=!t;if(O.hidden=!!t,A.hidden=!t?.warning,!t)return;T.set(t,r,l?.name),E.hidden=!r&&e!==l,E.toggleAttribute(`data-same`,!r),E.textContent=r?`${l.name}, ${c}`:`The others are compared with this one.`,A.replaceChildren(ne(X.warn),t.warning??``);let i=t.figures,o=(e,...t)=>U(`div`,``,U(`dt`,``,e),U(`dd`,``,...t)),m=Math.abs(i.front-i.back)<3;k.replaceChildren(o(`Travel`,U(`b`,``,m?`${i.front} mm`:`${i.front} / ${i.back} mm`),U(`br`),U(`small`,``,m?`front and back`:`front / back`)),o(`Weight`,U(`b`,``,`${H(i.kg)} lb`),U(`br`),U(`small`,``,`${i.kg.toFixed(1)} kg`)),o(`Wheels`,i.wheels),o(`Tires`,i.tires))}async function W(){let e=u;if(!R&&F){v.textContent=``,d.dataset.view=`wait`;try{await F.show(()=>e.draw())&&e===u&&(d.dataset.view=`lit`)}catch(t){if(console.warn(`This bike could not be drawn:`,t),e!==u||L)return;F.clear(),d.dataset.view=`lines`,v.textContent=`This bike can't be shown in 3D.`}}}function G(){L||R||(R=!0,F?.dispose(),F=null,d.dataset.view=`lines`,y.hidden=!0,v.textContent=`This browser can't show it in 3D right now. You can still pick a bike.`)}function K(e,t=!1){let n=x.get(e);t&&n.focus({preventScroll:!0});let[r,i]=[S.getBoundingClientRect(),n.getBoundingClientRect()],a=i.left<r.left+24?i.left-r.left-32:i.right>r.right-24?i.right-r.right+32:0;a&&S.scrollBy({left:a,behavior:`instant`}),e!==u&&(u=e,B(),W())}let q=e=>{let t=[...x.keys()];K(t[(t.indexOf(u)+e+t.length)%t.length],!0)};function J(){(u===l||e.pick(u.key,u)!==!1)&&Y()}function Y(){L||(L=!0,F?.dispose(),F=null,d.close(),d.remove(),ie?.garage===Q&&(ie=null),e.onClose?.())}let te=()=>{y.replaceChildren(ne(z?X.stop:X.go),z?`Stop turning`:`Turn it`),F&&(F.turning=z)};y.addEventListener(`click`,()=>{z=!z,te()}),w.addEventListener(`click`,Y),j.addEventListener(`click`,J),d.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.metaKey||e.ctrlKey||e.altKey)return;let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],n=document.activeElement;t?(e.preventDefault(),q(t)):e.key!==`Enter`||e.repeat||n!==d&&n!==x.get(u)||(e.preventDefault(),J())}),d.addEventListener(`keyup`,e=>e.stopPropagation());let Q={root:d,close:Y,step:q,turn:e=>F?.turnBy(e)};return d.addEventListener(`cancel`,e=>{e.target===d&&(e.preventDefault(),Y())}),d.addEventListener(`close`,e=>{e.target===d&&Y()}),ie={garage:Q},document.body.append(d),B(),te(),d.dataset.view=`wait`,d.showModal(),K(u,!0),(async()=>{try{let{Turntable:e}=await D(async()=>{let{Turntable:e}=await import(`./view-Dm0n97k7.js`);return{Turntable:e}},__vite__mapDeps([0,1,2]));if(L)return;let t=new e(h,{onLost:G});if(F=t,await t.start(),L)return;t.turning=z}catch(e){return console.warn(`No 3D in the garage:`,e),G()}await W()})(),Q}var ae=80,oe=.025,se=550,ce=.55*.55,le=9.81,ue=.15,de=300,fe=55,pe=2*Math.PI;function me(e,t){let n=P(e),{front:r,rear:i}=e.tires,a=e=>.5*(e[r.casing]+e[i.casing]),{masses:o}=e,s=ae+o.frame+o.rear+o.wheelRear+o.wheelFront+o.forkLowers,c=oe+a(A),l=(se*n.pedal/5-c*s*le-ce*n.air*25)/(s+.6*(o.wheelRear+o.wheelFront)),u=de*n.pedal/(s*le*(ue+c)),{chainrings:d,cassette:f}=e.drivetrain,p=60*u/(Math.min(...d)/Math.max(...f)*pe*(e.wheels.rear.radius/1e3)),m=e.linkage.nodes.find(t=>t.id===e.linkage.axle),h=t.front.axleX-(m?.x??0);return{speed:l,cadence:p,climb:u*Math.min(p/fe,1)**.3,turn:Math.sqrt(n.quick*n.turn)/n.tightest,calm:h/Math.sqrt(n.knock*n.quick),rough:n.strike*a(j)/n.knock,land:n.landing}}var he={speed:10,climb:8,turn:5,calm:4.2,rough:3.6,land:6.5},ge,_e,ve={light:`thin and fast`,trail:`all round`,enduro:`tough, more grip`,dh:`thick and soft, most grip`},ye=e=>e[0].toUpperCase()+e.slice(1);function be(e,t){let n=t(e);_e??=t(O(`horst-four-bar`)),ge??=me(O(`horst-four-bar`),_e);let r=me(e,n),i=e=>{let t=Math.max(r[e]/ge[e],.001)**he[e];return+(t/(1+t)).toFixed(3)},{front:a,rear:o}=e.wheels,[s,c]=[ve[e.tires.front.casing],ve[e.tires.rear.casing]],{masses:l}=e,u=r.cadence<42?`Its gears are too tall for steep climbs.`:r.land<.86?`Not made for big drops.`:void 0;return{figures:{front:Math.round(e.front.forkTravel),back:Math.round(n.summary?.travel??0),kg:+(l.frame+l.rear+l.wheelRear+l.wheelFront+l.forkLowers).toFixed(2),wheels:a.size===o.size?`${a.size} in`:`${a.size} in front, ${o.size} in back`,tires:s===c?ye(s):`${ye(s)} in front, ${c} in back`},bars:{speed:i(`speed`),climb:i(`climb`),turn:i(`turn`),calm:i(`calm`),rough:i(`rough`),land:i(`land`)},...u&&{warning:u}}}var xe=e=>{let t=e.compiled,n=({body:e,x:t,y:n})=>({body:e,x:t,y:n});return t&&e.n>1?{n:e.n,nb:e.nb,travel:e.travel,pose:e.pose,axle:n(t.axle),shock:[n(t.shockA),n(t.shockB)],...t.idler?{idler:{...n(t.idler),r:t.idler.r}}:{}}:null};function Se(e,t,n){if(n<0)return[0,0,0];let r=(e.travel[1]-e.travel[0])*a,i=Math.min(Math.max(t/r,0),e.n-1),o=Math.min(Math.floor(i),e.n-2),s=t=>e.pose[(o*e.nb+n)*3+t]*(1-(i-o))+e.pose[((o+1)*e.nb+n)*3+t]*(i-o);return[s(0)*a,s(1)*a,s(2)]}function Ce(e,t,n,r,i){let[o,s,c]=Se(e,t,n),[l,u]=[Math.cos(c),Math.sin(c)];return[(l*r-u*i)*a+o,(u*r+l*i)*a+s]}var we=(e,t)=>Ce(e,t,e.axle.body,e.axle.x,e.axle.y),Te=(e,t)=>[e.front.axleX*a-t*e.front.steerX,e.front.axleY*a-t*e.front.steerY];function Ee(e,t,n,r){let[i,o]=we(t,n),[s,c]=Te(e,r),[l,u]=[s-i,c-o],d=Math.asin((e.wheelF-e.wheelR)*a/Math.hypot(l,u))-Math.atan2(u,l),[f,p]=[Math.cos(d),Math.sin(d)];return{x:-(f*(i+s)-p*(o+c))/2,y:e.wheelR*a-(p*i+f*o),pitch:d}}var De=.6;Array.from({length:17},(e,t)=>t/16),[0,.15,.3,.45,.6,.8,1].flatMap(e=>e?[e*De,-e*De]:[0]);var Oe=.569;function ke({spec:e,motion:T,cog:D,stroke:O,coil:k,idler:A}){i(S);let j=new w,M=p(),N=m(M,e.look),P=o(e),F=r(u,e,`frame`);j.add(...N.frame([...F.tubes(P,N.of(`frame`)),...F.mounts(P,N.of(`frame`))])),e.bodies.forEach((t,n)=>{let i=new w;i.add(...N.frame(r(d,e,`links`).body(P,N.of(`links`),t)));let[a,o,s]=Se(T,0,n);i.position.set(a,o,0),i.rotation.z=s,j.add(i)});let I=r(C,e,`fork`),L=r(h,e,`cockpit`),R=new w;R.position.copy(P.bar),R.add(...L.controls(P,N.of(`cockpit`))),j.add(...I.upper(P,N.of(`fork`)),...I.lowers(P,N.of(`fork`)),...L.bar(P,N.of(`cockpit`),.778),R,...r(b,e,`saddle`).build(P,M,.41,Oe));let z=Ee(e,T,0,0),B=r(x,e,`wheels`),V=g(B,e.wheelR*a,e.tireR*a,.148,!0,M,e.cassette),H=g(B,e.wheelF*a,e.tireF*a,.11,!1,M,[]),[U,W]=Ce(T,0,T.axle.body,T.axle.x,T.axle.y);V.group.position.set(U,W,0),H.group.position.copy(P.axle);for(let e of[V,H])f(e,.003,Math.sin(z.pitch),Math.cos(z.pitch));if(j.add(V.group,H.group),T.shock){let[n,i]=T.shock.map(e=>t(...Ce(T,0,e.body,e.x,e.y))),o=new _(r(s,e,`shock`),e,n,i,O*a,k,M);o.place(n,i),j.add(o.group)}let ee=r(c,e,`cranks`).build(P,N.of(`cranks`)),G=e.nodes.find(t=>t.id===e.axleNode),K=T.idler?Ce(T,0,T.idler.body,T.idler.x,T.idler.y):null,q={x:U,y:W,tilt:Se(T,0,T.axle.body)[2],idler:K,crank:0},J=new E({ring:e.ring,cassette:e.cassette,cog:D,cogZ:y(e.cassette,D),hangerZ:v(P,G.x*a,G.y*a),idler:A},q,M);return J.place(q),j.add(...ee.all,J.group),j.position.set(z.x,z.y,0),j.rotation.z=z.pitch,j.traverse(e=>{let t=e;t.isMesh&&!t.userData.own&&(t.geometry=t.geometry.clone(),n(t))}),{root:j,dispose(){Ae(j);for(let e of[V,H])e.tread?.dispose();l(M);for(let e of Object.values(M))e.dispose()}}}function Ae(e){e.traverse(e=>{let t=e;t.isMesh&&t.userData.own&&(t.isInstancedMesh&&t.dispose(),t.geometry.dispose())})}var je=new WeakMap,Me=e=>{let t=je.get(e);return t||je.set(e,t=N(e,2)),t},Ne=new WeakMap;function Pe(e){let t=Ne.get(e);return!t&&Me(e).summary&&Ne.set(e,t=be(e,Me)),t}var Fe=({look:e},t)=>!t||e?.paint?.frame?e:{...e,paint:{...e?.paint,frame:{color:t}}};function Ie(e,t){let{front:n,linkage:r,wheels:i,tires:a,drivetrain:o}=e;return{headAngle:n.headAngle,seatAngle:n.seatAngle,forkOffset:n.forkOffset,front:Me(e).front,nodes:r.nodes,bodies:r.bodies.map(e=>e.id),axleNode:r.axle,brakeBody:r.brake,wheelR:i.rear.radius,wheelF:i.front.radius,tireR:a.rear.width??61,tireF:a.front.width??61,ring:o.chainrings[o.refGear[0]]??32,cassette:o.cassette,look:Fe(e,t)}}var Le=(e,t)=>te(Ie(e,t));function Re(e,t){let n=Me(e),r=xe(n);if(!r)throw Error(`Its suspension doesn't move.`);let i=n.gears[n.refGear];return ke({spec:Ie(e,t),motion:r,cog:i?.cog??e.drivetrain.cassette[0],stroke:e.shock.stroke,coil:e.shock.spring.type===`coil`,idler:e.drivetrain.idler?.teeth??null})}function $(e,t){let n;return{...e,get card(){return Pe(e.design)},get sketch(){return n??=Le(e.design,t)},draw:()=>Re(e.design,t)}}var ze=new Map;function Be(e=[],t){let n=ze.get(t);return n||ze.set(t,n=[$({key:``,name:`Trail bike`,blurb:z[``],group:R.ready,design:O(`horst-four-bar`)},t),...M.map(e=>$({key:e.id,name:e.name,blurb:z[e.id],group:R.ready,design:e.design},t)),...k.map(e=>$({...e,group:R.sent},t))]),[...n,...e.map(e=>$({key:`saved-${e.id}`,name:e.name,group:R.saved,design:e.design},t))]}var Ve=e({BARS:()=>L,BLURBS:()=>z,Bars:()=>ee,GROUPS:()=>R,SKETCH_BOX:()=>G,blurbOf:()=>V,cardOf:()=>be,designBike:()=>$,designCard:()=>Pe,designPicture:()=>Re,designSketch:()=>Le,garageBikes:()=>Be,openGarage:()=>Q});export{L as BARS,z as BLURBS,ee as Bars,R as GROUPS,G as SKETCH_BOX,V as blurbOf,be as cardOf,$ as designBike,Pe as designCard,Re as designPicture,Le as designSketch,Be as garageBikes,Ae as n,Q as openGarage,Ve as t};
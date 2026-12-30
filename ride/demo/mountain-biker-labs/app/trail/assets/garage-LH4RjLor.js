const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/view-BTBI5zW7.js","assets/three.core-CZ_oRzBi.js","assets/three.webgpu-D0zjGRsO.js"])))=>i.map(i=>d[i]);
import{c as e}from"./catalog-8UV4ohzM.js";import{A as t,C as n,D as r,O as i,S as a,T as o,a as s,b as c,c as l,d as u,f as d,i as f,k as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,v as C,w,y as T}from"./wheels-e5dUO3sK.js";import{f as E,g as D,h as O}from"./index-BksdYX5x.js";import{B as k}from"./three.core-CZ_oRzBi.js";import{h as A,l as j,n as M,t as N,u as P}from"./tire-CiRGXovB.js";var F=e=>{let t=e.compiled,n=({body:e,x:t,y:n})=>({body:e,x:t,y:n});return t&&e.n>1?{n:e.n,nb:e.nb,travel:e.travel,pose:e.pose,axle:n(t.axle),shock:[n(t.shockA),n(t.shockB)],...t.idler?{idler:{...n(t.idler),r:t.idler.r}}:{}}:null};function I(e,t,n){if(n<0)return[0,0,0];let r=(e.travel[1]-e.travel[0])*a,i=Math.min(Math.max(t/r,0),e.n-1),o=Math.min(Math.floor(i),e.n-2),s=t=>e.pose[(o*e.nb+n)*3+t]*(1-(i-o))+e.pose[((o+1)*e.nb+n)*3+t]*(i-o);return[s(0)*a,s(1)*a,s(2)]}function L(e,t,n,r,i){let[o,s,c]=I(e,t,n),[l,u]=[Math.cos(c),Math.sin(c)];return[(l*r-u*i)*a+o,(u*r+l*i)*a+s]}var R=(e,t)=>L(e,t,e.axle.body,e.axle.x,e.axle.y),z=(e,t)=>[e.front.axleX*a-t*e.front.steerX,e.front.axleY*a-t*e.front.steerY];function ee(e,t,n,r){let[i,o]=R(t,n),[s,c]=z(e,r),[l,u]=[s-i,c-o],d=Math.asin((e.wheelF-e.wheelR)*a/Math.hypot(l,u))-Math.atan2(u,l),[f,p]=[Math.cos(d),Math.sin(d)];return{x:-(f*(i+s)-p*(o+c))/2,y:e.wheelR*a-(p*i+f*o),pitch:d}}var B=.6;Array.from({length:17},(e,t)=>t/16),[0,.15,.3,.45,.6,.8,1].flatMap(e=>e?[e*B,-e*B]:[0]);var V=.569;function H({spec:e,motion:w,cog:E,stroke:D,coil:O,idler:A}){i(S);let j=new k,M=p(),N=m(M,e.look),P=o(e),F=r(u,e,`frame`);j.add(...N.frame([...F.tubes(P,N.of(`frame`)),...F.mounts(P,N.of(`frame`))])),e.bodies.forEach((t,n)=>{let i=new k;i.add(...N.frame(r(d,e,`links`).body(P,N.of(`links`),t)));let[a,o,s]=I(w,0,n);i.position.set(a,o,0),i.rotation.z=s,j.add(i)});let R=r(C,e,`fork`),z=r(h,e,`cockpit`),B=new k;B.position.copy(P.bar),B.add(...z.controls(P,N.of(`cockpit`))),j.add(...R.upper(P,N.of(`fork`)),...R.lowers(P,N.of(`fork`)),...z.bar(P,N.of(`cockpit`),.778),B,...r(b,e,`saddle`).build(P,M,.41,V));let H=ee(e,w,0,0),W=r(x,e,`wheels`),G=g(W,e.wheelR*a,e.tireR*a,.148,!0,M,e.cassette),K=g(W,e.wheelF*a,e.tireF*a,.11,!1,M,[]),[q,J]=L(w,0,w.axle.body,w.axle.x,w.axle.y);G.group.position.set(q,J,0),K.group.position.copy(P.axle);for(let e of[G,K])f(e,.003,Math.sin(H.pitch),Math.cos(H.pitch));if(j.add(G.group,K.group),w.shock){let[n,i]=w.shock.map(e=>t(...L(w,0,e.body,e.x,e.y))),o=new _(r(s,e,`shock`),e,n,i,D*a,O,M);o.place(n,i),j.add(o.group)}let te=r(c,e,`cranks`).build(P,N.of(`cranks`)),Y=e.nodes.find(t=>t.id===e.axleNode),ne=w.idler?L(w,0,w.idler.body,w.idler.x,w.idler.y):null,X={x:q,y:J,tilt:I(w,0,w.axle.body)[2],idler:ne,crank:0},Z=new T({ring:e.ring,cassette:e.cassette,cog:E,cogZ:y(e.cassette,E),hangerZ:v(P,Y.x*a,Y.y*a),idler:A},X,M);return Z.place(X),j.add(...te.all,Z.group),j.position.set(H.x,H.y,0),j.rotation.z=H.pitch,j.traverse(e=>{let t=e;t.isMesh&&!t.userData.own&&(t.geometry=t.geometry.clone(),n(t))}),{root:j,dispose(){U(j);for(let e of[G,K])e.tread?.dispose();l(M);for(let e of Object.values(M))e.dispose()}}}function U(e){e.traverse(e=>{let t=e;t.isMesh&&t.userData.own&&(t.isInstancedMesh&&t.dispose(),t.geometry.dispose())})}var W=`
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
`;function G(){if(document.getElementById(`gar-style`))return;let e=document.createElement(`style`);e.id=`gar-style`,e.textContent=W,document.head.append(e)}var K=[{id:`speed`,name:`Speeds up`,good:`getting up to speed`},{id:`climb`,name:`Climbs`,good:`climbing`},{id:`turn`,name:`Turns quickly`,good:`quick turns`},{id:`calm`,name:`Calm at speed`,good:`going fast`},{id:`rough`,name:`Rough ground`,good:`rough ground`},{id:`land`,name:`Big landings`,good:`big landings`}],q={ready:`Ready to ride`,sent:`From Bike Lab`,saved:`Saved in My Garage`},J={"":`A bit of everything, and the one the others are measured against.`,downhill:`For the steepest and roughest trails, taken fast. Heavy work everywhere else.`,enduro:`For rough trails down, and light enough to pedal back up.`,"all-mountain":`For a whole day out. Easy to climb on and easy to turn.`,"cross-country":`For going far and climbing fast. You feel every bump.`},te=e=>e.length<2?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`;function Y(e){if(!e)return`A bike of your own.`;let t=[...K].sort((t,n)=>e.bars[n.id]-e.bars[t.id]),n=t.filter(t=>e.bars[t.id]>.57).slice(0,2),r=t.at(-1),i=e.bars[r.id]<.3?` Not the one for ${r.good}.`:``;return n.length?`Good at ${te(n.map(e=>e.good))}.${i}`:i?`Close to the trail bike.${i}`:`Rides much like the trail bike.`}var ne=e=>(e*2.20462).toFixed(1),X=(e,t=``,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n),r},Z=e=>`${(e*100).toFixed(1)}%`,re=class{el=X(`ul`,`gar-bars`);rows;constructor(){G(),this.rows=K.map(({name:e})=>{let[t,n,r,i,a]=[X(`i`,`gar-has`),X(`i`,`gar-more`),X(`i`,`gar-less`),X(`i`,`gar-mark`),X(`span`,`gar-sr`)],o=X(`span`,`gar-bar`,r,t,n,i);return o.setAttribute(`aria-hidden`,`true`),this.el.append(X(`li`,``,X(`span`,``,e),o,a)),{has:t,more:n,less:r,mark:i,said:a}})}set(e,t,n=``){K.forEach(({id:r},i)=>{let{has:a,more:o,less:s,mark:c,said:l}=this.rows[i],u=e.bars[r],d=t?.bars[r]??u,f=Math.min(u,d);a.style.width=Z(f),o.style.left=Z(f),o.style.width=Z(Math.max(u-d,0)),s.style.left=Z(f),s.style.width=Z(Math.max(d-u,0)),c.hidden=!t,c.style.left=Z(d);let p=Math.round((u-d)*100);l.textContent=`${Math.round(u*100)} of 100${t&&p?`, ${Math.abs(p)} ${p>0?`more`:`less`} than ${n}`:``}`})}},ie=`-1060 -1105 2120 1135`,ae=`#1c6a78`,oe=(e,t)=>parseInt(e.slice(1+2*t,3+2*t),16)/255;function se(e){let[t,n,r]=[0,1,2].map(t=>oe(e,t)),i=.3*t+.59*n+.11*r,a=Math.min(Math.max(.42-i,0)*.9,.4);return`#${[t,n,r].map(e=>Math.round((e+(1-e)*a)*255).toString(16).padStart(2,`0`)).join(``)}`}var ce=0;function le(e){let t=o(e),{look:n}=e,r=n?.paint?.frame?.color??ae,i=(t=>e.nodes.find(e=>e.id===t))(e.axleNode)??{x:-440,y:27},[a,s,c,l]=[i.x,i.y,t.axle.x*1e3,t.axle.y*1e3],[u,d]=[c-a,l-s],f=Math.asin((e.wheelF-e.wheelR)/Math.hypot(u,d))-Math.atan2(d,u),[p,m]=[Math.cos(f),Math.sin(f)],[h,g]=[-(p*(a+c)-m*(s+l))/2,e.wheelR-(m*a+p*s)],_=(e,t)=>`${(h+p*e-m*t).toFixed(0)} ${(-(g+m*e+p*t)).toFixed(0)}`,v=e=>_(e.x*1e3,e.y*1e3),y=(e,t,n=``)=>`<path d="M${e.join(`L`)}" stroke-width="${t}"${n}/>`,b=(e,t,n,r,i=``)=>{let[a,o]=_(e,t).split(` `);return`<circle cx="${a}" cy="${o}" r="${n.toFixed(0)}" stroke-width="${r}"${i}/>`},x=`gar-fade-${++ce}`,S=n?.paint?.frame?.fade,C=S?`url(#${x})`:se(r),[T]=_(-260,0).split(` `),[E]=_(360,0).split(` `),D=S?`<linearGradient id="${x}" gradientUnits="userSpaceOnUse" x1="${T}" y1="0" x2="${E}" y2="0"><stop stop-color="${se(S)}"/><stop offset="1" stop-color="${se(r)}"/></linearGradient>`:``,O=(e,t,n,r)=>b(e,t,n-r*.42,r*.84,` opacity=".34"`)+b(e,t,n-r-14,12,` opacity=".5"`)+b(e,t,24,14,` opacity=".6"`),k=e.bodies.map(t=>e.nodes.filter(e=>e.bodies.includes(t))).filter(e=>e.length>1),A=e.nodes.filter(t=>t.bodies.length===1&&t.id!==e.axleNode),j=n?.parts?.fork===`dual`,M=t.crown.clone().lerp(t.foot,.42),N=t.seatFoot.clone().addScaledVector(t.seatDir,.569);return{lines:`${D}<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${O(a,s,e.wheelR,e.tireR)}${O(c,l,e.wheelF,e.tireF)}`+y([v(j?t.headTop:t.crown),v(M)],30,` opacity=".55"`)+y([v(M),v(t.foot),v(t.axle)],44,` opacity=".9"`)+(A.length===2?y(A.map(e=>_(e.x,e.y)),40,` opacity=".62"`):``)+`<g stroke="${C}">${k.map(e=>y([...e.map(e=>_(e.x,e.y)),...e.length>2?[`${_(e[0].x,e[0].y)}Z`]:[]],25,e.length>2?` fill="${C}" fill-opacity=".35"`:``)).join(``)}${y([v(t.dtTop),v(t.bb)],54)}${y([v(t.ttFront),v(t.ttRear)],38)}${y([v(t.bb),v(t.seatTop)],38)}${y([v(t.headTop),v(t.headLow)],52)}</g>`+y([v(t.seatTop),v(N)],26,` opacity=".6"`)+y([_(N.x*1e3-130,N.y*1e3+22),_(N.x*1e3+130,N.y*1e3+16)],30)+y([v(t.headTop),v(t.stemBase),v(t.bar)],34)+b(t.bar.x*1e3,t.bar.y*1e3,15,20)+b(0,0,w(e.ring),13,` opacity=".75"`)+y([_(0,0),_(170,0)],26)+y([_(130,0),_(210,0)],20)+e.nodes.filter(e=>e.bodies.includes(`frame`)||e.bodies.length>1).map(e=>b(e.x,e.y,9,9)).join(``)+`</g>`,paint:r}}var ue={shut:`m5 5 10 10M15 5 5 15`,stop:`M7.5 5v10M12.5 5v10`,go:`M15.6 8.2A6 6 0 1 0 16 10.6M16 4.4v4h-4`,warn:`M10 3.6 2.6 16.4h14.8zM10 8.4v3.8M10 14.3v.1`},de=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 20 20`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`<path d="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,t},fe=(e,t=``)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return n.setAttribute(`viewBox`,ie),n.setAttribute(`aria-hidden`,`true`),t&&n.setAttribute(`class`,t),n.innerHTML=e?.lines??``,n};function Q(e,...t){let n=X(`button`,e,...t);return n.type=`button`,n}var pe=null;function me(e){pe?.garage.close(),G();let{bikes:t,ridden:n,words:r={}}=e,{title:i=`Bike garage`,ride:a=`Ride this bike`,on:o=`You're on this one`,keep:s=`Keep this bike`,mark:c=`the one you're on`}=r,l=t.find(e=>e.key===n)??null,u=t.find(t=>t.key===e.show)??l??t[0];if(!u)throw Error(`There are no bikes to show.`);let d=X(`dialog`,`gar`);d.setAttribute(`aria-label`,i),d.toggleAttribute(`data-framed`,window.parent!==window);let f=X(`h3`),p=X(`p`,`gar-for`),m=X(`div`,`gar-top`,X(`h2`,``,i),f);m.setAttribute(`aria-live`,`polite`);let h=X(`div`,`gar-view`),g=X(`div`),_=X(`span`,`gar-on`,o),v=X(`span`,`gar-note`),y=Q(`gar-small`),b=X(`div`,`gar-stage`,h,g,m,X(`div`,`gar-corner`,_,v,y)),x=new Map,S=X(`nav`,`gar-rail`);S.setAttribute(`aria-label`,`All bikes`);let C=new Map;for(let e of t)C.set(e.name,(C.get(e.name)??0)+1);for(let e of new Set(t.map(e=>e.group))){let n=X(`ul`);for(let r of t.filter(t=>t.group===e)){let t=r===l?o:r.card?`${r.card.figures.front} mm, ${Math.round(+ne(r.card.figures.kg))} lb`:``,i=Q(`gar-pick`,fe(r.sketch),X(`b`,``,r.name),...t?[` `,X(`small`,``,t)]:[]);r===l&&(i.dataset.on=``),C.get(r.name)>1&&i.setAttribute(`aria-label`,`${r.name}, ${e}${t?`, ${t}`:``}`),i.addEventListener(`click`,()=>V(r)),x.set(r,i),n.append(X(`li`,``,i))}S.append(X(`section`,``,X(`h4`,``,e),n))}let w=Q(`gar-small`,`Close`,de(ue.shut)),T=new re,D=X(`p`,`gar-key`),O=X(`p`,``,`There are no numbers for how this one rides.`),k=X(`dl`,`gar-figures`),A=X(`p`,`gar-warn`),j=Q(`gar-main`),M=X(`div`,`gar-go`,j),N=X(`p`,``,e.note??``);if(e.note&&M.append(N),e.link){let{text:t,href:n,onClick:r}=e.link,i=n?X(`a`,`gar-small`,t):Q(`gar-small`,t);n&&(i.href=n),r&&i.addEventListener(`click`,r),M.append(X(`div`,`gar-more-link`,i))}let P=X(`h4`,``,`How it rides`);d.append(b,S,X(`div`,`gar-side`,X(`div`,`gar-shut`,w),X(`div`,`gar-facts`,p,P,T.el,O,D,A,k),M));let F=null,I=!1,L=!1,R=!matchMedia(`(prefers-reduced-motion: reduce)`).matches;function z(){let e=u,{card:t,sketch:n}=e;f.textContent=e.name,f.toggleAttribute(`data-long`,e.name.length>16),p.textContent=e.blurb??Y(t),_.hidden=e!==l,d.style.setProperty(`--gar-paint`,n?.paint??`#1c6a78`),g.replaceChildren(fe(n,`gar-big`));for(let[t,n]of x)n.setAttribute(`aria-pressed`,String(t===e));j.textContent=e===l?s:typeof a==`function`?a(e):a,j.toggleAttribute(`data-same`,e===l),N.hidden=e===l;let r=l&&l!==e?l.card:void 0;for(let e of[P,T.el,D,k])e.hidden=!t;if(O.hidden=!!t,A.hidden=!t?.warning,!t)return;T.set(t,r,l?.name),D.hidden=!r&&e!==l,D.toggleAttribute(`data-same`,!r),D.textContent=r?`${l.name}, ${c}`:`The others are compared with this one.`,A.replaceChildren(de(ue.warn),t.warning??``);let i=t.figures,o=(e,...t)=>X(`div`,``,X(`dt`,``,e),X(`dd`,``,...t)),m=Math.abs(i.front-i.back)<3;k.replaceChildren(o(`Travel`,X(`b`,``,m?`${i.front} mm`:`${i.front} / ${i.back} mm`),X(`br`),X(`small`,``,m?`front and back`:`front / back`)),o(`Weight`,X(`b`,``,`${ne(i.kg)} lb`),X(`br`),X(`small`,``,`${i.kg.toFixed(1)} kg`)),o(`Wheels`,i.wheels),o(`Tires`,i.tires))}async function ee(){let e=u;if(!L&&F){v.textContent=``,d.dataset.view=`wait`;try{await F.show(()=>e.draw())&&e===u&&(d.dataset.view=`lit`)}catch(t){if(console.warn(`This bike could not be drawn:`,t),e!==u||I)return;F.clear(),d.dataset.view=`lines`,v.textContent=`This bike can't be shown in 3D.`}}}function B(){I||L||(L=!0,F?.dispose(),F=null,d.dataset.view=`lines`,y.hidden=!0,v.textContent=`This browser can't show it in 3D right now. You can still pick a bike.`)}function V(e,t=!1){let n=x.get(e);t&&n.focus({preventScroll:!0});let[r,i]=[S.getBoundingClientRect(),n.getBoundingClientRect()],a=i.left<r.left+24?i.left-r.left-32:i.right>r.right-24?i.right-r.right+32:0;a&&S.scrollBy({left:a,behavior:`instant`}),e!==u&&(u=e,z(),ee())}let H=e=>{let t=[...x.keys()];V(t[(t.indexOf(u)+e+t.length)%t.length],!0)};function U(){(u===l||e.pick(u.key,u)!==!1)&&W()}function W(){I||(I=!0,F?.dispose(),F=null,d.close(),d.remove(),pe?.garage===q&&(pe=null),e.onClose?.())}let K=()=>{y.replaceChildren(de(R?ue.stop:ue.go),R?`Stop turning`:`Turn it`),F&&(F.turning=R)};y.addEventListener(`click`,()=>{R=!R,K()}),w.addEventListener(`click`,W),j.addEventListener(`click`,U),d.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.metaKey||e.ctrlKey||e.altKey)return;let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],n=document.activeElement;t?(e.preventDefault(),H(t)):e.key!==`Enter`||e.repeat||n!==d&&n!==x.get(u)||(e.preventDefault(),U())}),d.addEventListener(`keyup`,e=>e.stopPropagation());let q={root:d,close:W,step:H,turn:e=>F?.turnBy(e)};return d.addEventListener(`cancel`,e=>{e.target===d&&(e.preventDefault(),W())}),d.addEventListener(`close`,e=>{e.target===d&&W()}),pe={garage:q},document.body.append(d),z(),K(),d.dataset.view=`wait`,d.showModal(),V(u,!0),(async()=>{try{let{Turntable:e}=await E(async()=>{let{Turntable:e}=await import(`./view-BTBI5zW7.js`);return{Turntable:e}},__vite__mapDeps([0,1,2]));if(I)return;let t=new e(h,{onLost:B});if(F=t,await t.start(),I)return;t.turning=R}catch(e){return console.warn(`No 3D in the garage:`,e),B()}await ee()})(),q}var he=80,ge=.025,_e=550,ve=.55*.55,ye=9.81,be=.15,xe=300,Se=55,Ce=2*Math.PI;function we(e,t){let n=j(e),{front:r,rear:i}=e.tires,a=e=>.5*(e[r.casing]+e[i.casing]),{masses:o}=e,s=he+o.frame+o.rear+o.wheelRear+o.wheelFront+o.forkLowers,c=ge+a(M),l=(_e*n.pedal/5-c*s*ye-ve*n.air*25)/(s+.6*(o.wheelRear+o.wheelFront)),u=xe*n.pedal/(s*ye*(be+c)),{chainrings:d,cassette:f}=e.drivetrain,p=60*u/(Math.min(...d)/Math.max(...f)*Ce*(e.wheels.rear.radius/1e3)),m=e.linkage.nodes.find(t=>t.id===e.linkage.axle),h=t.front.axleX-(m?.x??0);return{speed:l,cadence:p,climb:u*Math.min(p/Se,1)**.3,turn:Math.sqrt(n.quick*n.turn)/n.tightest,calm:h/Math.sqrt(n.knock*n.quick),rough:n.strike*a(N)/n.knock,land:n.landing}}var Te={speed:10,climb:8,turn:5,calm:4.2,rough:3.6,land:6.5},Ee,De,Oe={light:`thin and fast`,trail:`all round`,enduro:`tough, more grip`,dh:`thick and soft, most grip`},ke=e=>e[0].toUpperCase()+e.slice(1);function Ae(e,t){let n=t(e);De??=t(A(`horst-four-bar`)),Ee??=we(A(`horst-four-bar`),De);let r=we(e,n),i=e=>{let t=Math.max(r[e]/Ee[e],.001)**Te[e];return+(t/(1+t)).toFixed(3)},{front:a,rear:o}=e.wheels,[s,c]=[Oe[e.tires.front.casing],Oe[e.tires.rear.casing]],{masses:l}=e,u=r.cadence<42?`Its gears are too tall for steep climbs.`:r.land<.86?`Not made for big drops.`:void 0;return{figures:{front:Math.round(e.front.forkTravel),back:Math.round(n.summary?.travel??0),kg:+(l.frame+l.rear+l.wheelRear+l.wheelFront+l.forkLowers).toFixed(2),wheels:a.size===o.size?`${a.size} in`:`${a.size} in front, ${o.size} in back`,tires:s===c?ke(s):`${ke(s)} in front, ${c} in back`},bars:{speed:i(`speed`),climb:i(`climb`),turn:i(`turn`),calm:i(`calm`),rough:i(`rough`),land:i(`land`)},...u&&{warning:u}}}var je=new WeakMap,Me=e=>{let t=je.get(e);return t||je.set(e,t=P(e,2)),t},Ne=new WeakMap;function Pe(e){let t=Ne.get(e);return!t&&Me(e).summary&&Ne.set(e,t=Ae(e,Me)),t}var Fe=({look:e},t)=>!t||e?.paint?.frame?e:{...e,paint:{...e?.paint,frame:{color:t}}};function Ie(e,t){let{front:n,linkage:r,wheels:i,tires:a,drivetrain:o}=e;return{headAngle:n.headAngle,seatAngle:n.seatAngle,forkOffset:n.forkOffset,front:Me(e).front,nodes:r.nodes,bodies:r.bodies.map(e=>e.id),axleNode:r.axle,brakeBody:r.brake,wheelR:i.rear.radius,wheelF:i.front.radius,tireR:a.rear.width??61,tireF:a.front.width??61,ring:o.chainrings[o.refGear[0]]??32,cassette:o.cassette,look:Fe(e,t)}}var Le=(e,t)=>le(Ie(e,t));function Re(e,t){let n=Me(e),r=F(n);if(!r)throw Error(`Its suspension doesn't move.`);let i=n.gears[n.refGear];return H({spec:Ie(e,t),motion:r,cog:i?.cog??e.drivetrain.cassette[0],stroke:e.shock.stroke,coil:e.shock.spring.type===`coil`,idler:e.drivetrain.idler?.teeth??null})}function $(e,t){let n;return{...e,get card(){return Pe(e.design)},get sketch(){return n??=Le(e.design,t)},draw:()=>Re(e.design,t)}}var ze=new Map;function Be(e=[],t){let n=ze.get(t);return n||ze.set(t,n=[$({key:``,name:`Trail bike`,blurb:J[``],group:q.ready,design:A(`horst-four-bar`)},t),...D.map(e=>$({key:e.id,name:e.name,blurb:J[e.id],group:q.ready,design:e.design},t)),...O.map(e=>$({...e,group:q.sent},t))]),[...n,...e.map(e=>$({key:`saved-${e.id}`,name:e.name,group:q.saved,design:e.design},t))]}var Ve=e({BARS:()=>K,BLURBS:()=>J,Bars:()=>re,GROUPS:()=>q,SKETCH_BOX:()=>ie,blurbOf:()=>Y,cardOf:()=>Ae,designBike:()=>$,designCard:()=>Pe,designPicture:()=>Re,designSketch:()=>Le,garageBikes:()=>Be,openGarage:()=>me});export{K as BARS,J as BLURBS,re as Bars,q as GROUPS,ie as SKETCH_BOX,Y as blurbOf,Ae as cardOf,$ as designBike,Pe as designCard,Re as designPicture,Le as designSketch,Be as garageBikes,U as n,me as openGarage,Ve as t};
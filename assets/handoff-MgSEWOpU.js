import"./ui-CD-bmRlL.js";const x="/village/ride";function S(n){if(!["bike","suspension","jump","trail","vail"].includes(n))throw Error("Unknown receiver");return x+(n==="vail"?"/play/both-sides/":"/demo/mountain-biker-labs/"+n+"/")}const h="village.selected.v1",k=n=>"village.run."+n,C=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,"0")).join(""),j=n=>n instanceof SyntaxError?"This file is not valid JSON. Choose a bike, trail or exported setup.":n instanceof Error?n.message:"Could not read the setup.";async function I(){if(document.getElementById("transfer-desk"))return;const n=document.createElement("dialog");n.id="transfer-desk",n.setAttribute("aria-labelledby","ride-heading"),n.innerHTML=`<style>
    #transfer-desk {width:min(94vw,520px);max-height:90svh;background:#13202b;color:#fff8e9;padding:24px;border:1px solid #ffffff35;border-radius:14px;box-shadow:0 22px 70px #080d14aa;text-align:left;font:14px/1.44 system-ui}
    #transfer-desk::backdrop {background:#0c141ba8;backdrop-filter:blur(6px)}
    #transfer-desk h2{font:800 39px/1.1 Shoulders,sans-serif;text-transform:uppercase;margin:2px 0 10px}
    #transfer-desk small{font:650 11px system-ui;letter-spacing:1.6px;color:#ffc400;text-transform:uppercase}
    #transfer-desk p{font-size:13px;color:#c5ced2;margin:8px 0 14px}
    #transfer-desk [role=status]{color:#ffd449;margin:10px 0 0}
    #transfer-desk button,#transfer-desk select{font:600 13px/1.2 system-ui;padding:10px 12px;cursor:pointer}
    #transfer-desk select{max-width:100%;width:100%;margin:10px 0 0;color:white}
    #transfer-desk .row{display:flex;flex-wrap:wrap;gap:8px}
    #transfer-desk button.close {float:right}
    #transfer-desk section{padding:12px 0;border-top:1px solid #ffffff2b}
    #transfer-desk section:last-child{padding-bottom:0}
    #transfer-desk label{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px}
    #transfer-desk input[type=range]{flex:1;accent-color:#ffc400}
    #transfer-desk .launch{width:100%;font-size:15px;margin-bottom:10px}
    #transfer-desk button:disabled{opacity:.5}
  </style>
  <button class="close" autofocus>Close</button><small>Connected ride · Vail</small>
  <h2 id="ride-heading">Build a ride</h2>
  <p>Choose a setup or edit it in the labs. Each lab has a yellow button to take your work to the next stop. Return to village leaves unconfirmed changes behind.</p>
  <div role="status">Reading the bike and trail formats…</div>
  <div class="controls" hidden>
    <section><small>01 &nbsp; Bike and suspension</small>
      <select aria-label="Bike"></select>
      <p class="setup"></p>
      <div class="row"><button data-open="bike">Design in Bike Lab</button><button data-open="suspension">Tune suspension</button></div>
    </section>
    <section><small>02 &nbsp; Jump and trail</small>
      <p class="shape"></p>
      <label>Approach starts at <input type="range" aria-label="Approach starts at" min="10" max="110" step="1"><output></output></label>
      <p class="line"></p>
      <div class="row"><button data-open="jump">Shape jump</button><button data-open="trail">Edit in Trail Lab</button></div>
    </section>
    <section><p>This tab carries the bike, rider and one jump. The ground shapes the landing. Hold W to ride the starter line. Export to keep a copy after closing the tab.</p>
      <button data-open="vail" class="primary launch">Ride in Vail Valley</button>
      <div class="row"><button data-file="export">Export setup</button><button data-file="import">Import file</button><button data-file="reset">Reset setup</button></div>
      <input type="file" hidden accept="application/json,.json">
    </section>
  </div>`,document.body.append(n);const r=e=>n.querySelector(e),o=r("[role=status]");n.onclose=()=>n.remove(),n.onkeydown=e=>e.stopPropagation(),r(".close").onclick=()=>n.close(),n.showModal();const y=x+"/connect/codec.js";let s;try{s=await import(y)}catch{o.textContent="Connected ride files are unavailable. Check your connection or choose a standalone build.";return}if(!n.isConnected)return;const c=r("select"),l=r("[type=range]"),f=()=>{const e=s.tabletop();return{format:"village.ride",version:1,units:"mm-kg-bar",id:C(),bike:s.stock()[2],jump:e,trail:s.starter(e),link:""}};let t=f();function b(e){if(e?.format!=="village.ride"||e.version!==1||e.units!=="mm-kg-bar")throw Error("Choose a version 1 village ride.");return s.trail(e.trail),{...f(),bike:s.bike(e.bike),jump:s.jump(e.trail.features[0].feature),trail:e.trail}}o.textContent="";try{const e=sessionStorage.getItem(h);if(e&&/^[a-f0-9]{16}$/.test(e)){const a=JSON.parse(sessionStorage.getItem(k(e))||"null");t={...b(a),id:e}}}catch{o.textContent="The previous ride is unavailable. A fresh setup is ready."}const m=s.stock().map(e=>({title:e.name,data:e}));try{const e=s.garage(localStorage.getItem("pbl.garage.v1"));for(const a of e.bikes.slice(0,24))a.format==="pbl.suspension.bike"&&m.push({title:"My Garage · "+a.name.slice(0,80),data:a.data})}catch{}const d=()=>{c.replaceChildren(new Option("Selected · "+t.bike.name,"-1"),...m.map((g,w)=>new Option(g.title,String(w))));const e=t.bike,a=t.jump,i=t.trail;r(".setup").textContent=e.front.forkTravel+" / "+s.travel(e)+" mm travel · "+e.wheels.front.size+"″ / "+e.wheels.rear.size+"″ wheels · "+e.rider.mass+" kg rider · "+e.sag.rearPct+"% rear sag · "+(e.shock.damper.dyno?"measured damping":e.shock.damper.rebound.low+" N·s/m rebound"),r(".shape").textContent=a.style+" · "+a.lipAngle+"° lip · "+a.lipHeight+" m rise · "+a.deck+" m deck",r(".line").textContent=i.name+" · "+i.points.length+" points · Vail, Eagle Bahn",l.max=String(Math.max(i.features[0].at,110)),l.min=String(Math.min(i.features[0].at,10)),l.value=String(i.features[0].at),r("output").textContent=i.features[0].at+" m"},v=async()=>{t.bike=s.bike(t.bike),s.trail(t.trail),t.link=await s.toLink(t.trail);try{const e=sessionStorage.getItem(h);sessionStorage.setItem(k(t.id),JSON.stringify(t)),sessionStorage.setItem(h,t.id),e&&e!==t.id&&/^[a-f0-9]{16}$/.test(e)&&sessionStorage.removeItem(k(e))}catch{throw Error("Session storage is unavailable. Export a file or open a standalone lab.")}},p=e=>{o.textContent=j(e),o.scrollIntoView({block:"nearest"})};c.onchange=()=>{try{const e=m[Number(c.value)];if(!e)return;t.bike=s.bike(e.data),d(),o.textContent=""}catch(e){c.value="-1",p(e)}},l.oninput=()=>{const e={...t.trail,features:[{...t.trail.features[0],at:Number(l.value)}]};try{s.trail(e),t.trail=e,o.textContent="",r("output").textContent=l.value+" m"}catch(a){l.value=String(t.trail.features[0].at),p(a)}};for(const e of n.querySelectorAll("[data-open]"))e.onclick=async()=>{const a=e.dataset.open;e.disabled=!0;try{const i=S(a);await s.verifyReceiver(i),await v(),a==="bike"&&sessionStorage.setItem("village.bike.workspace",JSON.stringify([{id:"selected",design:t.bike,changed:new Date().toISOString()}]));const g=a==="vail"?"#t="+t.link:a==="trail"?"&pack=vail-eagle-bahn&stage=design&units=metric":"";location.assign(i+"?transfer="+t.id+g)}catch(i){p(i)}finally{e.disabled=!1}};r("[data-file=export]").onclick=()=>{const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify({...t,link:void 0,id:void 0},null,2)],{type:"application/json"})),e.download="vail.ride.json",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e4)};const u=r("[type=file]");r("[data-file=import]").onclick=()=>u.click(),u.onchange=async()=>{const e=u.files?.[0];if(e)try{if(e.size>85e4)throw Error("Choose a setup under 850 kB.");const a=JSON.parse(await e.text());a?.format==="pbl.suspension.bike"?t.bike=s.bike(a):a?.format==="pbl.trail"?t=b({...t,trail:a}):t=b(a),d(),o.textContent="File opened. Your garage is unchanged."}catch(a){p(a)}finally{u.value=""}},r("[data-file=reset]").onclick=()=>{t=f(),d(),o.textContent="Fresh setup selected."},r(".controls").hidden=!1,d()}export{I as openHandoff};

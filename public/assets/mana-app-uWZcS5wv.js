const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/tables-D2emgc0r.js","assets/db-DHWx8Fue.js","assets/mana-chat-BDh_LTND.js","assets/about-content-D18HeNQS.js","assets/public-api-Ce_Kcsxi.js","assets/been-to-bIB5Vt1F.js","assets/index-BzYW9wKE.js","assets/index-DSHWaYij.css","assets/mana-store-hk3n9w_i.js","assets/models-wT6desCg.js","assets/notes-media-TYGNySFe.js","assets/been-to-section-SlrY-PH_.js","assets/been-to-countries-DBhfeZXM.js","assets/been-to-section-Demh_FsV.css","assets/about-section-CMyp1Ez7.js","assets/about-section-BIUdPZf7.css","assets/quran-section-4VAHjxD7.js","assets/types-DtAlaxnT.js","assets/quran-section-CsWQBrmt.css","assets/newsroom-section-wD8TJ5Zd.js","assets/layout-BZI9hgye.js","assets/demo-example-gate-DkXp8Sjq.js","assets/seed-JXy-E2Yd.js","assets/office-projects-Be-wPEtD.js"])))=>i.map(i=>d[i]);
import{n as b,j as Cd,e as rs,i as vn,A as c,c as Pe,t as tr,E as ir,D as fe,b as r,f as k,o as V,_ as me,d as Ne,g as ri,L as ai,a as Ed,w as zt,r as Dd,p as jr}from"./index-BzYW9wKE.js";import{m as f,b as qe,P as Kl,a as sr,c as Gt,d as yn,p as Yi}from"./mana-store-hk3n9w_i.js";import{g as Us,f as Br,e as Ad,C as Wl,d as Md,a as Pd,b as Id,n as _d,k as Od}from"./models-wT6desCg.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function h(e){return b({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ld=(e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,i),i);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function W(e,t){return(i,s,n)=>{const o=a=>a.renderRoot?.querySelector(e)??null;return Ld(i,s,{get(){return o(this)}})}}const Rd="mana",Si="kv";let Ur=null;function Gl(){return Ur??=new Promise((e,t)=>{const i=indexedDB.open(Rd,1);i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(Si)||i.result.createObjectStore(Si)},i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error),i.onblocked=()=>t(new Error("indexedDB blocked"))}),Ur}function Nd(e){return new Promise((t,i)=>{e.oncomplete=()=>t(),e.onerror=()=>i(e.error),e.onabort=()=>i(e.error)})}async function Fd(e){const i=(await Gl()).transaction(Si,"readonly"),s=IDBKeyRange.bound(e,`${e}￿`),n=new Map;return await new Promise((o,a)=>{const l=i.objectStore(Si).openCursor(s);l.onsuccess=()=>{const d=l.result;if(!d)return o();typeof d.value=="string"&&n.set(String(d.key),d.value),d.continue()},l.onerror=()=>a(l.error)}),n}const Hs=new Map;let Vl=null;function wo(e,t){Hs.set(e,t),Vl??=setTimeout(()=>void jd(),50)}async function jd(){if(Vl=null,!Hs.size)return;const e=[...Hs];Hs.clear();try{const i=(await Gl()).transaction(Si,"readwrite"),s=i.objectStore(Si);for(const[n,o]of e)o==null?s.delete(n):s.put(o,n);await Nd(i)}catch{}}class Bd{constructor(t){this.map=t}get length(){return this.map.size}key(t){let i=0;for(const s of this.map.keys())if(i++===t)return s;return null}getItem(t){return this.map.get(t)??null}setItem(t,i){this.map.set(t,i),wo(t,i)}removeItem(t){this.map.delete(t)&&wo(t,null)}}async function Ud(e,t=[]){try{if(typeof indexedDB>"u")return null;const i=await Fd(e);try{const s=[];for(let n=0;n<localStorage.length;n++){const o=localStorage.key(n);o&&(o.startsWith(e)||t.includes(o))&&s.push(o)}for(const n of s){const o=localStorage.getItem(n);o!=null&&!i.has(n)&&(i.set(n,o),wo(n,o)),localStorage.removeItem(n)}}catch{}return new Bd(i)}catch{return null}}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Hd}=Cd,Hr=e=>e,gy=e=>e.strings===void 0,qr=()=>document.createComment(""),Li=(e,t,i)=>{const s=e._$AA.parentNode,n=t===void 0?e._$AB:t._$AA;if(i===void 0){const o=s.insertBefore(qr(),n),a=s.insertBefore(qr(),n);i=new Hd(o,a,e,e.options)}else{const o=i._$AB.nextSibling,a=i._$AM,l=a!==e;if(l){let d;i._$AQ?.(e),i._$AM=e,i._$AP!==void 0&&(d=e._$AU)!==a._$AU&&i._$AP(d)}if(o!==n||l){let d=i._$AA;for(;d!==o;){const u=Hr(d).nextSibling;Hr(s).insertBefore(d,n),d=u}}}return i},Ht=(e,t,i=e)=>(e._$AI(t,i),e),qd={},Yl=(e,t=qd)=>e._$AH=t,zd=e=>e._$AH,In=e=>{e._$AR(),e._$AA.remove()};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const nr=rs(class extends vn{constructor(){super(...arguments),this.key=c}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(Yl(e),this.key=t),i}});class S extends Pe{createRenderRoot(){return this}}class Kd{constructor(t,i){this.onKeydown=s=>{const n=s.key;if(n!=="ArrowDown"&&n!=="ArrowUp"&&n!==" "&&n!=="Enter")return;const o=s.target;if(o&&(o.tagName==="INPUT"||o.tagName==="TEXTAREA"||o.isContentEditable))return;const a=this.opts.keyAttr??"data-row-key",l=this.opts.scope?.()??document,d=Array.from(l.querySelectorAll(`[${a}]`));if(!d.length)return;const u=this.opts.getKey();if(n===" "||n==="Enter"){if(!u)return;const v=n===" "?this.opts.onToggle:this.opts.onEnter;if(!v)return;s.preventDefault(),v(u);return}const p=d.map(v=>v.getAttribute(a)).filter(v=>!!v),m=u?p.indexOf(u):-1,g=n==="ArrowDown"?m<0?0:Math.min(m+1,p.length-1):m<=0?0:m-1;if(p[g]&&p[g]!==u){s.preventDefault(),this.opts.setKey(p[g]);const v=p[g];queueMicrotask(()=>{(this.opts.scope?.()??document).querySelector(`[${a}="${CSS.escape(v)}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"})})}},this.host=t,this.opts=i,t.addController(this)}hostConnected(){document.addEventListener("keydown",this.onKeydown)}hostDisconnected(){document.removeEventListener("keydown",this.onKeydown)}}function by(e){}function N(e,t,i){let s=i?i(t.getState()):void 0;return t.subscribe(n=>{if(!i){e.requestUpdate();return}const o=i(n);Object.is(o,s)||(s=o,e.requestUpdate())})}class Ql{constructor(t,i,s){this.host=t,this.store=i,this.selector=s,t.addController(this)}hostConnected(){this.unsubscribe=N(this.host,this.store,this.selector)}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0}get state(){return this.store.getState()}}const or=new Set(["about","been-to","quran","goals","canvas","grocery","finance","circle","learn","office","members","publisher","newsroom","inbox","notify","settings"]),Wd=new Set(["office","members","publisher","newsroom","inbox"]);function Gd(e,t){return(e==="tools"||or.has(e))&&(!Wd.has(e)||t)}function ko(e){const t=e.match(/^#\/notes\/([^/]+)$/);if(!t)return null;try{const i=decodeURIComponent(t[1]);return/^[\w.-]+$/.test(i)?`${i}.md`:null}catch{return null}}function Ri(e){if(ko(e))return{mode:"canvas",fromTools:!1,standalone:!1};if(e===""||e==="#"||e==="#/")return{mode:"about",fromTools:!1,standalone:!1};if(e==="#/tools")return{mode:"tools",fromTools:!1,standalone:!1};const t=e.match(/^#\/(tools|app|t)\/([\w-]+)$/);if(!t)return null;const i=t[2];return or.has(i)?{mode:i,fromTools:t[1]!=="app",standalone:t[1]==="t"}:null}function Jl(e){return e.type==="view"&&e.panel&&or.has(e.name)?`#/tools/${e.name}`:null}function bs(e){return e==="tools"?"#/tools":`#/app/${e}`}const Vd=new Set(["about","quran","canvas","goals","circle","finance","notify","grocery","learn","office","publisher","been-to","newsroom","members","inbox","steaksauce","autotakt","settings"]);function At(e){return Vd.has(e)?`/tool-icons/${e}.webp`:null}function Xl(e){const t=e.itemEl.getBoundingClientRect(),i=e.start.clientX-t.left,s=e.start.clientY-t.top,n=e.order.join(`
`);let o=[...e.order];const a=(x,y)=>({key:e.key,order:o,x:x-i,y:y-s,w:t.width,h:t.height}),l=document.body.style.userSelect;document.body.style.userSelect="none";const d=e.mode==="swap"?[...e.items()].map((x,y)=>({i:y,key:e.keyOf(x),r:x.getBoundingClientRect()})):[],u=(x,y)=>{const C=q=>x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom,K=q=>Math.hypot(x-(q.left+q.width/2),y-(q.top+q.height/2));let z=d.find(q=>C(q.r));if(z||(z=d.filter(Ie=>Ie.key===e.key||Ie.key&&e.isEmpty?.(Ie.key)).sort((Ie,Oi)=>K(Ie.r)-K(Oi.r))[0]),!z?.key||z.key===e.key)return[...e.order];const M=[...e.order],le=M.indexOf(e.key),E=M.indexOf(z.key);return M[le]=z.key,M[E]=e.key,M},p=x=>{if(x.pointerId===e.start.pointerId){if(x.preventDefault(),e.elsewhere?.(x.clientX,x.clientY)){o=[...e.order],e.onChange(a(x.clientX,x.clientY));return}if(e.mode==="swap"){o=u(x.clientX,x.clientY),e.onChange(a(x.clientX,x.clientY));return}for(const y of e.items()){const C=e.keyOf(y);if(!C||C===e.key)continue;const K=y.getBoundingClientRect();if(x.clientX<K.left||x.clientX>K.right||x.clientY<K.top||x.clientY>K.bottom)continue;if(e.canSwap&&!e.canSwap(e.key,C))break;const z=o.filter(M=>M!==e.key);z.splice(o.indexOf(C),0,e.key),o=z;break}e.onChange(a(x.clientX,x.clientY))}},m=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),window.removeEventListener("keydown",w),document.body.style.userSelect=l,e.onChange(null)},g=x=>{if(x.pointerId!==e.start.pointerId)return;const y=e.elsewhere?.(x.clientX,x.clientY);if(m(),y){e.onDropElsewhere?.(x.clientX,x.clientY);return}o.join(`
`)!==n&&e.onDrop(o)},v=()=>m(),w=x=>{x.key==="Escape"&&(x.preventDefault(),m())};return window.addEventListener("pointermove",p,{passive:!1}),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",v),window.addEventListener("keydown",w),e.onChange(a(e.start.clientX,e.start.clientY)),m}function Zl(e,t){const i=new Map;for(const s of e){const n=t(s);n&&i.set(n,s.getBoundingClientRect())}return s=>{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)for(const n of s){const o=t(n),a=o?i.get(o):void 0;if(!a)continue;const l=n.getBoundingClientRect(),d=a.left-l.left,u=a.top-l.top;Math.abs(d)<1&&Math.abs(u)<1||n.animate([{transform:`translate(${d}px, ${u}px)`},{transform:"none"}],{duration:180,easing:"cubic-bezier(.2, .8, .2, 1)"})}}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const zr=(e,t,i)=>{const s=new Map;for(let n=t;n<=i;n++)s.set(e[n],n);return s},rr=rs(class extends vn{constructor(e){if(super(e),e.type!==tr.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let s;i===void 0?i=t:t!==void 0&&(s=t);const n=[],o=[];let a=0;for(const l of e)n[a]=s?s(l,a):a,o[a]=i(l,a),a++;return{values:o,keys:n}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,s]){const n=zd(e),{values:o,keys:a}=this.dt(t,i,s);if(!Array.isArray(n))return this.ut=a,o;const l=this.ut??=[],d=[];let u,p,m=0,g=n.length-1,v=0,w=o.length-1;for(;m<=g&&v<=w;)if(n[m]===null)m++;else if(n[g]===null)g--;else if(l[m]===a[v])d[v]=Ht(n[m],o[v]),m++,v++;else if(l[g]===a[w])d[w]=Ht(n[g],o[w]),g--,w--;else if(l[m]===a[w])d[w]=Ht(n[m],o[w]),Li(e,d[w+1],n[m]),m++,w--;else if(l[g]===a[v])d[v]=Ht(n[g],o[v]),Li(e,n[m],n[g]),g--,v++;else if(u===void 0&&(u=zr(a,v,w),p=zr(l,m,g)),u.has(l[m]))if(u.has(l[g])){const x=p.get(a[v]),y=x!==void 0?n[x]:null;if(y===null){const C=Li(e,n[m]);Ht(C,o[v]),d[v]=C}else d[v]=Ht(y,o[v]),Li(e,n[m],y),n[x]=null;v++}else In(n[g]),g--;else In(n[m]),m++;for(;v<=w;){const x=Li(e,d[w+1]);Ht(x,o[v]),d[v++]=x}for(;m<=g;){const x=n[m++];x!==null&&In(x)}return this.ut=a,Yl(e,d),ir}}),Gi=4,Yd=6;function Qd(e,t){const i=new Set(e),s=(t??[]).map(l=>l&&i.has(l)?l:null),n=new Set(s.filter(Boolean));for(const l of e){if(n.has(l))continue;const d=s.indexOf(null);d>=0?s[d]=l:s.push(l),n.add(l)}const o=s.reduce((l,d,u)=>d?u:l,-1),a=Math.max(Yd,Math.ceil((o+1)/Gi)+1);return Array.from({length:a*Gi},(l,d)=>s[d]??null)}function Jd(e){const t=e.reduce((i,s,n)=>s?n:i,-1);return e.slice(0,t+1)}function Xd(e){if(!e)return null;try{const t=JSON.parse(e);return Array.isArray(t)?t.map(i=>typeof i=="string"?i:null):null}catch{return null}}function Zd(e,t,i){const s=[...e];return[s[t],s[i]]=[s[i]??null,s[t]??null],s}let vs;function ec(e){vs?.();const{anchor:t}=e,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(t).fontFamily,i.style.width=`${Math.min(232,window.innerWidth-16)}px`,i.style.maxHeight=`${window.innerHeight-16}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label",`Options for ${e.label}`),document.body.appendChild(i);let s=!1,n=!1,o="";const a=(y=!1)=>{n||(n=!0,document.removeEventListener("pointerdown",d,!0),document.removeEventListener("keydown",g,!0),window.removeEventListener("scroll",u,!0),window.removeEventListener("resize",p),fe(c,i),i.remove(),vs===l&&(vs=void 0),e.onClose(),y&&t.isConnected&&t.focus({preventScroll:!0}))},l=()=>a();vs=l;const d=y=>{!y.composedPath().includes(i)&&!y.composedPath().includes(t)&&a()},u=y=>{(!(y.target instanceof Node)||!i.contains(y.target))&&a()},p=()=>a(),m=()=>i.querySelector("button")?.focus({preventScroll:!0}),g=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),a(!0);else if(y.key==="Tab")a(!0);else if(i.contains(document.activeElement)&&["ArrowDown","ArrowUp","Home","End"].includes(y.key)){y.preventDefault();const C=[...i.querySelectorAll("button:not(:disabled)")],K=C.indexOf(document.activeElement),z=y.key==="Home"?0:y.key==="End"?C.length-1:(K+(y.key==="ArrowUp"?-1:1)+C.length)%C.length;C[z]?.focus()}},v=async()=>{if(!s){s=!0,o="",x();try{await e.onToggle(),a(!0)}catch{n||(s=!1,o="Could not update the sidebar. Please try again.",x(),m())}}},w=()=>{const y=t.getBoundingClientRect(),C=i.getBoundingClientRect();if(e.position){i.style.left=`${Math.max(8,Math.min(e.position.x,window.innerWidth-C.width-8))}px`,i.style.top=`${Math.max(8,Math.min(e.position.y,window.innerHeight-C.height-8))}px`;return}const K=y.bottom+6+C.height>window.innerHeight-8?y.top-C.height-6:y.bottom+6;i.style.left=`${Math.max(8,Math.min(y.right-C.width,window.innerWidth-C.width-8))}px`,i.style.top=`${Math.max(8,Math.min(K,window.innerHeight-C.height-8))}px`},x=()=>{fe(r`
      ${e.onArrange?r`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        @click=${()=>{e.onArrange?.(),a(!0)}}>Arrange apps</button>`:c}
      <button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
        ?disabled=${s} @click=${()=>void v()}>${e.pinned?"Remove from sidebar":"Pin to sidebar"}</button>
      ${o?r`<p role="alert" class="px-3 pt-2 text-sm text-red-600">${o}</p>`:c}
    `,i),w()};return x(),document.addEventListener("pointerdown",d,!0),document.addEventListener("keydown",g,!0),window.addEventListener("scroll",u,!0),window.addEventListener("resize",p),m(),l}const Ws="mana-pin-hover",$o="mana-pin-drop";function tc(e,t,i){if(!e)return!1;const s=e.getBoundingClientRect();return s.width>0&&s.height>0&&t>=s.left&&t<=s.right&&i>=s.top&&i<=s.bottom}const eh=(e,t)=>tc(document.querySelector(".mana-sidebar"),e,t),th=(e,t)=>tc(document.querySelector("tools-launcher .mana-launcher-scroll"),e,t);function Kr(e){document.querySelector("tools-launcher")?.toggleAttribute("data-drop-target",e)}function _n(e,t){window.dispatchEvent(new CustomEvent(e,{detail:t}))}var ih=Object.defineProperty,sh=Object.getOwnPropertyDescriptor,Ai=(e,t,i,s)=>{for(var n=s>1?void 0:s?sh(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ih(t,i,n),n};const So="mana-open-settings",Wr={name:"settings",label:"Settings",icon:"settings",type:"link",placement:"standalone",target:"#/tools/settings",scope:"all",order:1e4},On="cockpit.tools_grid";let Vt=class extends S{constructor(){super(...arguments),this.heldUntil=0,this.saving=!1,this.editing=!1,this.error="",this.announcement="",this.live=null,this.clickBlockedUntil=0}visibleTools(){const e=f.getState().tools.filter(t=>this.placeable(t));return e.length?[...e,Wr]:e}spots(){const e=Xd(f.getState().settings[On]);return Qd(this.visibleTools().map(t=>t.name),e)}keys(e){return e.map((t,i)=>t??`empty:${i}`)}async saveSpots(e,t){this.error="";try{await f.getState().setSetting(On,JSON.stringify(Jd(e))),t&&(this.announcement=`${this.labelOf(t)} moved`)}catch{this.error="Could not save where your apps are. Please try again."}}labelOf(e){return this.visibleTools().find(i=>i.name===e)?.label||e}slotEls(){return[...this.renderRoot.querySelectorAll("[data-spot]")]}beginDrag(e,t){const i=this.slotEls().find(a=>a.dataset.spot===t);if(!i)return;this.dismissMenu?.(),this.stopDrag?.();const s=this.visibleTools().find(a=>a.name===t),n=s?.type==="view"&&!!s.panel;let o=!1;this.stopDrag=Xl({start:e,key:t,order:this.keys(this.spots()),itemEl:i,mode:"swap",isEmpty:a=>a.startsWith("empty:"),items:()=>this.slotEls(),keyOf:a=>a.dataset.spot,elsewhere:n?(a,l)=>{const d=eh(a,l);return(d||o)&&_n(Ws,d?{name:t,x:a,y:l}:null),o=d,d}:void 0,onDropElsewhere:(a,l)=>{_n($o,{name:t,x:a,y:l}),this.announcement=`${this.labelOf(t)} added to the sidebar`},onChange:a=>{const l=a?.order.join()!==this.live?.order.join()?Zl(this.slotEls(),d=>d.dataset.spot):null;this.live=a,a||(this.stopDrag=void 0,this.clickBlockedUntil=Date.now()+400,o&&(o=!1,_n(Ws,null))),l&&this.updateComplete.then(()=>l(this.slotEls()))},onDrop:a=>void this.saveSpots(a.map(l=>l.startsWith("empty:")?null:l),t)})}moveWithKey(e,t){const i=e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:e.key==="ArrowUp"?-Gi:e.key==="ArrowDown"?Gi:0;if(!i)return;e.preventDefault();const s=this.spots(),n=s.indexOf(t),o=n+i;n<0||o<0||o>=s.length||this.saveSpots(Zd(s,n,o),t).then(async()=>{await this.updateComplete,this.renderRoot.querySelector(`a[data-tool-name="${t}"]`)?.focus()})}connectedCallback(){super.connectedCallback(),f.getState().loadTools(),this.unsub=N(this,f,e=>[e.tools,e.settings[On]])}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.cancelPress?.(),this.stopDrag?.(),this.dismissMenu?.()}placeable(e){return e.type!=="view"||!!e.panel}async toggle(e){if(this.saving)return;this.saving=!0,this.error="";const t=e.placement==="cockpit"?"standalone":"cockpit";try{await f.getState().setToolPlacement(e.name,t)}finally{this.saving=!1,await this.updateComplete}}showMenu(e,t){this.dismissMenu?.(),this.dismissMenu=ec({label:e.label||e.name,pinned:e.placement==="cockpit",anchor:t.currentTarget,position:t instanceof MouseEvent&&t.type==="contextmenu"&&(t.clientX||t.clientY)?{x:t.clientX,y:t.clientY}:void 0,onToggle:()=>this.toggle(e),onArrange:()=>{this.editing=!0},onClose:()=>{this.dismissMenu=void 0}})}onIconPress(e,t){if(this.saving||e.button!==0)return;if(this.cancelPress?.(),this.editing){e.preventDefault(),this.beginDrag(e,t);return}const i=()=>{clearTimeout(n),window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),this.cancelPress=void 0},s=o=>{o.pointerId!==e.pointerId||Math.hypot(o.clientX-e.clientX,o.clientY-e.clientY)<=8||(i(),e.pointerType==="mouse"&&(this.beginDrag(e,t),window.dispatchEvent(new PointerEvent("pointermove",o))))},n=setTimeout(()=>{i(),this.editing=!0,this.heldUntil=Date.now()+1e3,this.announcement="Arrange apps. Drag an icon anywhere or use the arrow keys. Choose Done when finished.",this.beginDrag(e,t)},450);this.cancelPress=i,window.addEventListener("pointermove",s),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i)}render(){const e=new Map(this.visibleTools().map(s=>[s.name,s])),t=this.live?.order??this.keys(this.spots()),i=this.live?e.get(this.live.key):void 0;return r`
      <div class="mana-launcher-scroll">
        <div class="mana-launcher-content">
          <h2 class="sr-only">Tools</h2>
          ${this.editing?r`
          <div class="mana-launcher-heading">
            <button type="button" class="mana-launcher-edit" aria-pressed=${this.editing}
              ?disabled=${this.saving} @click=${()=>{this.cancelPress?.(),this.dismissMenu?.(),this.editing=!this.editing}}>
              Done
            </button>
          </div>
          `:c}
          ${this.error?r`<p role="alert" class="text-sm text-red-600 mb-3">${this.error}</p>`:c}
          <span role="status" aria-live="polite" class="sr-only">${this.announcement}</span>
          <div data-tools-grid class="mana-launcher-grid ${this.editing?"is-editing":""} ${this.live?"is-dragging":""}"
            style=${`--launcher-columns: ${Gi}`} aria-busy=${this.saving}>
            ${rr(t,s=>s,s=>{const n=e.get(s);return r`<div class="mana-launcher-tile ${n?"":"is-empty"} ${this.live?.key===s?"is-gap":""}" data-spot=${s}>${n?this.tile(n):c}</div>`})}
          </div>
          ${i?r`<div class="mana-launcher-lifted" aria-hidden="true"
            style=${`left:${this.live.x}px;top:${this.live.y}px;width:${this.live.w}px;height:${this.live.h}px`}>${this.tile(i,!0)}</div>`:c}
        </div>
      </div>
    `}tile(e,t=!1){const i=Jl(e),s=e.label||e.name,n=At(e.name),a=n?r`<span class="mana-launcher-icon is-art" @pointerdown=${d=>this.onIconPress(d,e.name)}><img src=${n} alt="" draggable="false" /></span>`:r`<span class="mana-launcher-icon" data-colour=${{settings:"slate",notify:"red",goals:"orange",circle:"indigo",finance:"green","been-to":"teal",quran:"green",grocery:"blue",members:"pink",learn:"violet",office:"slate",publisher:"teal"}[e.name]||"blue"} @pointerdown=${d=>this.onIconPress(d,e.name)}><sc-icon name="lucide-${e.icon||"layout-grid"}"></sc-icon></span>`,l=r`<span class="mana-launcher-label">${s}
      ${i?c:r`<sc-icon name="lucide-external-link" class="w-3 h-3 align-middle"></sc-icon>`}</span>`;return t?r`<span class="mana-launcher-app">${a}${l}</span>`:e===Wr?r`
        <a href="#/tools/settings" class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${e.name}
          @keydown=${d=>{this.editing&&this.moveWithKey(d,e.name)}}
          @contextmenu=${d=>{d.preventDefault(),this.cancelPress?.()}}
          @click=${d=>{d.preventDefault(),!this.editing&&Date.now()>=this.clickBlockedUntil&&window.dispatchEvent(new CustomEvent(So,{detail:{fromTools:!0}}))}}>
          ${a}<span class="mana-launcher-label">${s}</span>
        </a>`:r`
        <a href=${i||e.target} target=${i?c:"_blank"} rel=${i?c:"noopener"}
          class="mana-launcher-app" aria-label=${this.editing?`Move ${s}`:s} draggable="false" data-tool-name=${e.name}
          aria-description=${this.editing?"Drag the icon anywhere, or use the arrow keys.":"Drag or press and hold to arrange apps. Right-click for sidebar options."}
          @keydown=${d=>{this.editing&&this.moveWithKey(d,e.name)}}
          @contextmenu=${d=>{d.preventDefault(),this.cancelPress?.(),Date.now()>this.heldUntil&&this.showMenu(e,d)}}
          @click=${d=>{(this.editing||Date.now()<this.clickBlockedUntil)&&d.preventDefault()}}>
          ${a}${l}
        </a>`}};Ai([h()],Vt.prototype,"saving",2);Ai([h()],Vt.prototype,"editing",2);Ai([h()],Vt.prototype,"error",2);Ai([h()],Vt.prototype,"announcement",2);Ai([h()],Vt.prototype,"live",2);Vt=Ai([k("tools-launcher")],Vt);const Gr=16e3,nh=.001,ic=3e4,oh=1600;class rh{constructor(){this.voicedMs=0,this.quietMs=0,this.done=!1}feed(t,i){return this.done?!1:(t>=(this.voicedMs?.01:.018)?(this.voicedMs+=i,this.quietMs=0):(this.quietMs+=i,this.voicedMs<300&&this.quietMs>=300&&(this.voicedMs=0)),this.voicedMs>=300&&this.quietMs>=oh?this.done=!0:!1)}}const Gs="Meta+D",Vs="companion.dictate_shortcut",To="Meta+J",Co="companion.open_shortcut";function ah(e,t,i){if(t===i)return e;const s=t/i,n=new Float32Array(Math.floor(e.length/s));for(let o=0;o<n.length;o++)if(t>i){const a=Math.floor(o*s),l=Math.min(e.length,Math.floor((o+1)*s));let d=0;for(let u=a;u<l;u++)d+=e[u];n[o]=l>a?d/(l-a):0}else{const a=o*s,l=Math.floor(a),d=Math.min(l+1,e.length-1);n[o]=e[l]+(e[d]-e[l])*(a-l)}return n}function lh(e){let t=0;for(let i=0;i<e.length;i++)t+=e[i];t/=e.length||1;for(let i=0;i<e.length;i++)if(Math.abs(e[i]-t)>=nh)return!1;return!0}function sc(e){return/\(virtual\)|zoomaudiodevice|teams audio/i.test(e)}function ch(e){const t=e.filter(i=>i.kind==="audioinput"&&i.deviceId!=="default"&&i.deviceId!=="communications"&&i.label&&!sc(i.label));return(t.find(i=>/built-in/i.test(i.label))??t[0])?.deviceId??null}function nc(e){return`I heard only silence from ${e?`“${e}”`:"the mic"}. Is it muted, or the wrong mic?`}function Vr(e,t){const i=new ArrayBuffer(44+e.length*2),s=new DataView(i),n=(o,a)=>{for(let l=0;l<a.length;l++)s.setUint8(o+l,a.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,36+e.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,t,!0),s.setUint32(28,t*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,e.length*2,!0);for(let o=0;o<e.length;o++){const a=Math.max(-1,Math.min(1,e[o]));s.setInt16(44+o*2,a<0?a*32768:a*32767,!0)}return new Uint8Array(i)}function vy(e,t){const i=new ArrayBuffer(46+e.length+(e.length&1)),s=new DataView(i),n=(o,a)=>{for(let l=0;l<a.length;l++)s.setUint8(o+l,a.charCodeAt(l))};n(0,"RIFF"),s.setUint32(4,i.byteLength-8,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,18,!0),s.setUint16(20,7,!0),s.setUint16(22,1,!0),s.setUint32(24,t,!0),s.setUint32(28,t,!0),s.setUint16(32,1,!0),s.setUint16(34,8,!0),s.setUint16(36,0,!0),n(38,"data"),s.setUint32(42,e.length,!0);for(let o=0;o<e.length;o++)s.setUint8(46+o,dh(e[o]));return new Uint8Array(i)}function dh(e){let t=Math.round(Math.max(-1,Math.min(1,e))*32767);const i=t<0?128:0;t<0&&(t=-t),t=Math.min(t,32635)+132;let s=7;for(let o=16384;(t&o)===0&&s>0;o>>=1)s--;const n=t>>s+3&15;return~(i|s<<4|n)&255}function hh(e){return e.replace(/\[[^\]]*\]/g," ").replace(/\s+/g," ").trim()}function Ot(e){const t=(e??"").split("+").map(o=>o.trim()).filter(Boolean),i=t.pop();if(!i)return null;const s=new Set(t.map(o=>o.toLowerCase())),n={meta:s.has("meta")||s.has("cmd"),ctrl:s.has("ctrl")||s.has("control"),alt:s.has("alt")||s.has("option"),shift:s.has("shift"),key:i.length===1?i.toLowerCase():i};return n.meta||n.ctrl||n.alt?n:null}function ar(e,t){if(t.metaKey!==e.meta||t.ctrlKey!==e.ctrl||t.altKey!==e.alt||t.shiftKey!==e.shift)return!1;const i=t.key.length===1?t.key.toLowerCase():t.key,s=t.code?.startsWith("Key")?t.code.slice(3).toLowerCase():t.code?.startsWith("Digit")?t.code.slice(5):null;return i===e.key||s===e.key}function Vi(e){const t=Ot(e);return t?`${t.ctrl?"⌃":""}${t.alt?"⌥":""}${t.shift?"⇧":""}${t.meta?"⌘":""}${t.key.length===1?t.key.toUpperCase():t.key}`:""}async function oc(e,t){const i=await fetch("/api/voice/stt",{method:"POST",headers:{"content-type":"audio/wav"},body:e,signal:t});if(!i.ok)throw new Error(`stt ${i.status}`);const s=await i.json();return hh(s.text??"")}const st=12,uh=320,Ys=360,ph=400,Yr=600,Qs=260,Eo=e=>uh+(e.list?Qs:0),mh=16,Pt=(e,t,i)=>Math.max(t,Math.min(i,e));function lr(e,t="open"){return{mode:t,right:24,bottom:0,w:ph,h:e<Ys+80?Yr:Math.min(Yr,e-80)}}function bt(e,t,i){const s=Pt(e.w,Math.min(Eo(e),t-2*st),t-2*st),n=Pt(e.h,Math.min(Ys,i-2*st),i-2*st);return{...e,w:s,h:n,right:Pt(e.right,st,t-s-st),bottom:Pt(e.bottom,0,i-n-st)}}function fh(e,t,i,s,n){const o=e.bottom-i;return bt({...e,right:e.right-t,bottom:o<mh?0:o},s,n)}function gh(e,t,i,s,n,o){const a=bt(e,n,o);let l=n-a.right-a.w,d=o-a.bottom-a.h,u=n-a.right,p=o-a.bottom;return t.includes("w")&&(l=Pt(l+i,st,u-Eo(a))),t.includes("e")&&(u=Pt(u+i,l+Eo(a),n-st)),t.includes("n")&&(d=Pt(d+s,st,p-Ys)),t.includes("s")&&(p=Pt(p+s,d+Ys,o)),bt({...a,w:u-l,h:p-d,right:n-u,bottom:o-p},n,o)}function rc(e,t,i){const s=lr(i,e.mode);return bt({...s,list:e.list,w:s.w+(e.list?Qs:0)},t,i)}function bh(e,t,i){const s=rc(e,t,i),n=bt(e,t,i);return n.right!==s.right||n.bottom!==s.bottom||n.w!==s.w||n.h!==s.h}function vh(e,t,i){const s=!e.list;return bt({...e,list:s,w:e.w+(s?Qs:-Qs)},t,i)}function yh(e,t,i){if(e)try{const s=JSON.parse(e),n=[s.right,s.bottom,s.w,s.h];if((s.mode==="min"||s.mode==="open"||s.mode==="max")&&n.every(o=>typeof o=="number"&&Number.isFinite(o)))return s}catch{}return lr(t,i)}const gt="cockpit.theme",xh="cockpit.theme.dark";function wh(e){return e==="light"||e==="dark"||e==="auto"}function kh(){try{const e=localStorage.getItem(gt);return wh(e)?e:"auto"}catch{return"auto"}}const Yt=Math.PI/180,cr=864e5,ac=2440588,lc=2451545,$h=Yt*23.4397,Ln=9e-4,Sh=-.833*Yt,Th=e=>e.valueOf()/cr-.5+ac,Qr=e=>new Date((e+.5-ac)*cr),Ch=e=>Th(e)-lc,Eh=e=>Yt*(357.5291+.98560028*e);function Dh(e){const t=Yt*(1.9148*Math.sin(e)+.02*Math.sin(2*e)+3e-4*Math.sin(3*e));return e+t+Yt*102.9372+Math.PI}const Ah=e=>Math.asin(Math.sin(e)*Math.sin($h)),Jr=(e,t,i)=>lc+e+.0053*Math.sin(t)-.0069*Math.sin(2*i),Mh=(e,t,i)=>Math.acos((Math.sin(e)-Math.sin(t)*Math.sin(i))/(Math.cos(t)*Math.cos(i)));function Do(e,t,i){const s=Yt*-i,n=Yt*t,o=Ch(e),a=Math.round(o-Ln-s/(2*Math.PI)),l=Ln+(0+s)/(2*Math.PI)+a,d=Eh(l),u=Dh(d),p=Ah(u),m=Jr(l,d,u),g=Mh(Sh,n,p);if(Number.isNaN(g))return null;const v=Jr(Ln+(g+s)/(2*Math.PI)+a,d,u),w=m-(v-m);return{sunrise:Qr(w),sunset:Qr(v)}}function cc(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{return""}}function dc(e){const t=Oh[e];if(t)return{lat:t[0],lng:t[1]};let i=0;try{i=-new Date().getTimezoneOffset()/4}catch{i=0}return{lat:40,lng:i}}function Ph(){try{return window.matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}}function Ih(e,t=new Date){if(e==="dark")return!0;if(e==="light")return!1;const{lat:i,lng:s}=dc(cc()),n=Do(t,i,s);return n?t<n.sunrise||t>=n.sunset:Ph()}function _h(e=new Date){const{lat:t,lng:i}=dc(cc()),s=Do(e,t,i);if(!s)return null;if(e<s.sunrise)return s.sunrise;if(e<s.sunset)return s.sunset;const n=Do(new Date(e.getTime()+cr),t,i);return n?n.sunrise:null}const Oh={"Asia/Kuala_Lumpur":[3.14,101.69],"Europe/Dublin":[53.33,-6.25],"Europe/Istanbul":[41.01,28.96],"Europe/Vienna":[48.21,16.37],"Europe/London":[51.51,-.13],"Europe/Lisbon":[38.72,-9.14],"Europe/Madrid":[40.42,-3.7],"Europe/Paris":[48.85,2.35],"Europe/Berlin":[52.52,13.41],"Europe/Rome":[41.9,12.5],"Europe/Athens":[37.98,23.73],"Europe/Moscow":[55.76,37.62],"America/New_York":[40.71,-74.01],"America/Chicago":[41.88,-87.63],"America/Denver":[39.74,-104.99],"America/Los_Angeles":[34.05,-118.24],"America/Sao_Paulo":[-23.55,-46.63],"Africa/Cairo":[30.04,31.24],"Asia/Jerusalem":[31.78,35.22],"Asia/Dubai":[25.2,55.27],"Asia/Karachi":[24.86,67],"Asia/Kolkata":[22.57,88.36],"Asia/Bangkok":[13.76,100.5],"Asia/Jakarta":[-6.21,106.85],"Asia/Singapore":[1.35,103.82],"Asia/Hong_Kong":[22.32,114.17],"Asia/Shanghai":[31.23,121.47],"Asia/Tokyo":[35.68,139.69],"Australia/Sydney":[-33.87,151.21],"Pacific/Auckland":[-36.85,174.76]};var Lh=Object.defineProperty,Rh=Object.getOwnPropertyDescriptor,dr=(e,t,i,s)=>{for(var n=s>1?void 0:s?Rh(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Lh(t,i,n),n};function Wt(e){return e.title?e.title:new Date(e.started_at*1e3).toLocaleString("en-CA",{hour12:!1,timeZone:"Asia/Kuala_Lumpur",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function Ao(e,t){const i=e.pinned_at!=null;return r`
    <button type="button" role="menuitem" @click=${()=>t("pin")}>
      <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>${i?"Unpin":"Pin"}
    </button>
    <button type="button" role="menuitem" @click=${()=>t("rename")}>
      <sc-icon name="lucide-pencil"></sc-icon>Rename
    </button>
    <hr />
    <button type="button" role="menuitem" class="is-danger" @click=${()=>t("delete")}>
      <sc-icon name="lucide-trash-2"></sc-icon>Delete
    </button>`}function Mo(e){return f.getState().pinThread(e.id,e.pinned_at==null).catch(t=>{console.warn("[chat] pin failed",t)})}async function hc(e,t){const i=t.replace(/\s+/g," ").trim();!i||i===e.title||await f.getState().renameThread(e.id,i).catch(s=>{console.warn("[chat] rename failed",s)})}function uc(e){const t=document.createElement("chat-delete-dialog");t.thread=e,document.body.append(t)}let Js=class extends S{constructor(){super(...arguments),this.thread=null,this.deleting=!1}close(){this.deleting||this.remove()}async doDelete(){if(!(!this.thread||this.deleting)){this.deleting=!0;try{await f.getState().deleteThread(this.thread.id),this.remove()}catch(e){console.warn("[chat] delete failed",e),this.deleting=!1}}}render(){const e=this.thread;return r`<sc-dialog label="Delete this chat?" open @sc-hide=${this.close}>
      <p class="text-muted leading-relaxed">“${e?Wt(e):""}” and all its messages will be deleted. This can't be undone.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class="px-3 py-1.5 rounded-md text-sm border border-line hover:bg-hover" @click=${this.close}>Cancel</button>
        <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.deleting} @click=${()=>void this.doDelete()}>
          ${this.deleting?"Deleting…":"Delete"}
        </button>
      </div>
    </sc-dialog>`}};dr([b({attribute:!1})],Js.prototype,"thread",2);dr([h()],Js.prototype,"deleting",2);Js=dr([k("chat-delete-dialog")],Js);var Nh=Object.defineProperty,Fh=Object.getOwnPropertyDescriptor,li=(e,t,i,s)=>{for(var n=s>1?void 0:s?Fh(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Nh(t,i,n),n};const jh={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher"},Bh={notes:"canvas"};function hr(e){const t=e.tool??jh[e.persona]??null;return t?Bh[t]??t:null}const Uh={label:"Mana",icon:"sparkles"},Xr="cockpit.sidebar_chat_groups",Zr=15;function pc(e,t=Date.now()){const i=Math.floor((t-e*1e3)/6e4);if(i<1)return"now";if(i<60)return`${i}m`;if(i<1440)return`${Math.floor(i/60)}h`;const s=new Date(e*1e3);return i<8640?s.toLocaleDateString("en-GB",{weekday:"short"}):s.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}let vt=class extends S{constructor(){super(...arguments),this.tools=[],this.query="",this.open=vt.loadOpen(),this.recentsShown=Zr,this.menu=null,this.renamingId=null,this.closeMenu=()=>{this.menu=null},this.onOutside=e=>{this.menu&&!e.composedPath().some(t=>t instanceof HTMLElement&&t.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onMenuKey=e=>{e.key==="Escape"&&this.menu&&(e.preventDefault(),this.menu=null)}}static loadOpen(){try{const e=localStorage.getItem(Xr);if(e)return new Set(JSON.parse(e))}catch{}return new Set(["pinned","recents"])}connectedCallback(){super.connectedCallback(),this.unsubThreads=N(this,f,e=>e.threads),this.unsubCurrent=N(this,f,e=>e.currentThreadId),f.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onMenuKey),window.addEventListener("blur",this.closeMenu)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onMenuKey),window.removeEventListener("blur",this.closeMenu)}onContextMenu(e,t){e.preventDefault(),this.menu={thread:t,x:Math.min(e.clientX,window.innerWidth-180),y:Math.min(e.clientY,window.innerHeight-140)}}menuAction(e){const t=this.menu?.thread;this.menu=null,t&&(e==="pin"?Mo(t):e==="rename"?(this.renamingId=t.id,this.updateComplete.then(()=>{const i=this.querySelector("input.mana-chat-rename");i?.focus(),i?.select()})):uc(t))}async saveRename(e,t){this.renamingId===e.id&&(this.renamingId=null,await hc(e,t))}toggle(e){const t=new Set(this.open);t.has(e)?t.delete(e):t.add(e),this.open=t;try{localStorage.setItem(Xr,JSON.stringify([...t]))}catch{}}openThread(e){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:e.id,tool:hr(e)},bubbles:!0,composed:!0}))}onPin(e,t){e.stopPropagation(),Mo(t)}section(e,t,i){const s=this.open.has(e);return r`<div class="mana-chats-section">
      <button type="button" class="mana-chats-heading" aria-expanded=${s} @click=${()=>this.toggle(e)}>
        <span>${t}</span>
        <sc-icon name=${s?"lucide-chevron-down":"lucide-chevron-right"}></sc-icon>
      </button>
      ${s?i():c}
    </div>`}row(e,t){const i=e.pinned_at!=null;return this.renamingId===e.id?r`<div class="mana-chat-row is-active">
        <input class="mana-chat-rename" aria-label="Chat name" .value=${e.title??""}
          @keydown=${s=>{s.key==="Enter"?(s.preventDefault(),this.saveRename(e,s.target.value)):s.key==="Escape"&&(s.preventDefault(),s.stopPropagation(),this.renamingId=null)}}
          @blur=${s=>void this.saveRename(e,s.target.value)} />
      </div>`:r`<div class="mana-chat-row ${t===e.id?"is-active":""} ${this.menu?.thread.id===e.id?"is-menu":""}"
      @contextmenu=${s=>this.onContextMenu(s,e)}>
      <button type="button" class="mana-chat-open" title=${Wt(e)} aria-current=${t===e.id?"true":c}
        @click=${()=>this.openThread(e)}>
        <span class="mana-sidebar-label">${Wt(e)}</span>
        <span class="mana-chat-when">${pc(e.last_msg_at)}</span>
      </button>
      <button type="button" class="mana-chat-pin ${i?"is-pinned":""}" aria-label=${i?"Unpin chat":"Pin chat"}
        title=${i?"Unpin":"Pin"} @click=${s=>this.onPin(s,e)}>
        <sc-icon name=${i?"lucide-pin-off":"lucide-pin"}></sc-icon>
      </button>
    </div>`}renderMenu(){const e=this.menu;return e?r`<div class="mana-chat-menu" role="menu" style="left:${e.x}px;top:${e.y}px">
      ${Ao(e.thread,t=>this.menuAction(t))}
    </div>`:c}render(){const{threads:e,currentThreadId:t}=f.getState(),i=e.filter(o=>o.pinned_at!=null).sort((o,a)=>(a.pinned_at??0)-(o.pinned_at??0)),s=e.slice(0,this.recentsShown),n=this.query.trim().toLowerCase();if(n){const o=e.filter(a=>Wt(a).toLowerCase().includes(n));return r`
        ${o.length?o.map(a=>this.row(a,t)):r`<p class="mana-chats-empty">No chats match "${this.query.trim()}"</p>`}
        ${this.renderMenu()}
      `}return r`
      ${i.length?this.section("pinned","Pinned",()=>i.map(o=>this.row(o,t))):c}
      ${this.section("recents","Recents",()=>r`
        ${s.length?s.map(o=>this.row(o,t)):r`<p class="mana-chats-empty">No chats yet</p>`}
        ${e.length>this.recentsShown?r`<button type="button" class="mana-chats-more" @click=${()=>{this.recentsShown+=Zr}}>Show more</button>`:c}
      `)}
      ${this.renderMenu()}
    `}};li([b({attribute:!1})],vt.prototype,"tools",2);li([b()],vt.prototype,"query",2);li([h()],vt.prototype,"open",2);li([h()],vt.prototype,"recentsShown",2);li([h()],vt.prototype,"menu",2);li([h()],vt.prototype,"renamingId",2);vt=li([k("sidebar-threads")],vt);var Hh=Object.defineProperty,qh=Object.getOwnPropertyDescriptor,Mi=(e,t,i,s)=>{for(var n=s>1?void 0:s?qh(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Hh(t,i,n),n};let Qt=class extends S{constructor(){super(...arguments),this.tools=[],this.q="",this.hits=null,this.active=0,this.timer=null,this.seq=0}firstUpdated(){this.input?.focus()}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearTimeout(this.timer)}close(){this.dispatchEvent(new CustomEvent("search-close",{bubbles:!0,composed:!0}))}onInput(e){this.q=e.target.value,this.active=0,this.timer&&clearTimeout(this.timer);const t=this.q.trim();if(!t){this.hits=null;return}this.timer=setTimeout(()=>{const i=++this.seq;qe.threads.search(t).then(s=>{i===this.seq&&(this.hits=s)}).catch(()=>{i===this.seq&&(this.hits=[])})},180)}results(){return this.hits??f.getState().threads.slice(0,8)}pick(e){this.dispatchEvent(new CustomEvent("thread-open",{detail:{id:e.id,tool:hr(e)},bubbles:!0,composed:!0})),this.close()}onKey(e){const t=this.results();if(e.key==="Escape")e.preventDefault(),this.close();else if(e.key==="ArrowDown")e.preventDefault(),this.active=Math.min(this.active+1,t.length-1);else if(e.key==="ArrowUp")e.preventDefault(),this.active=Math.max(this.active-1,0);else if(e.key==="Enter"){const i=t[this.active];i&&(e.preventDefault(),this.pick(i))}}render(){const e=this.results();return r`<div class="mana-search-backdrop" @click=${this.close}>
      <div class="mana-search" role="dialog" aria-label="Search chats" @click=${t=>t.stopPropagation()}>
        <div class="mana-search-input">
          <sc-icon name="lucide-search"></sc-icon>
          <input type="text" placeholder="Search chats" aria-label="Search chats" .value=${this.q}
            @input=${this.onInput} @keydown=${this.onKey} />
        </div>
        <p class="mana-search-heading">${this.hits?"Results":"Recent chats"}</p>
        <ul role="listbox" class="mana-search-list">
          ${e.length===0?r`<li class="mana-search-empty">No chats match "${this.q.trim()}"</li>`:e.map((t,i)=>r`<li role="option" aria-selected=${i===this.active}
                class="mana-search-row ${i===this.active?"is-active":""}"
                @mouseenter=${()=>{this.active=i}} @click=${()=>this.pick(t)}>
                <span class="mana-search-text">
                  <span class="mana-search-title">${Wt(t)}</span>
                  ${t.snippet?r`<span class="mana-search-snippet">${t.snippet}</span>`:c}
                </span>
                <span class="mana-search-tool">${pc(t.last_msg_at)}</span>
              </li>`)}
        </ul>
      </div>
    </div>`}};Mi([b({attribute:!1})],Qt.prototype,"tools",2);Mi([h()],Qt.prototype,"q",2);Mi([h()],Qt.prototype,"hits",2);Mi([h()],Qt.prototype,"active",2);Mi([W("input")],Qt.prototype,"input",2);Qt=Mi([k("thread-search")],Qt);var zh=Object.defineProperty,Kh=Object.getOwnPropertyDescriptor,as=(e,t,i,s)=>{for(var n=s>1?void 0:s?Kh(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&zh(t,i,n),n};let Ti=class extends S{constructor(){super(...arguments),this.tools=null,this.box=!1,this.menuOpen=!1,this.renaming=!1,this.onOutside=e=>{this.menuOpen&&!e.composedPath().includes(this)&&(this.menuOpen=!1)},this.onKey=e=>{e.key==="Escape"&&this.menuOpen&&(e.preventDefault(),this.menuOpen=!1)}}connectedCallback(){super.connectedCallback(),this.unsubThreads=N(this,f,e=>e.threads),this.unsubCurrent=N(this,f,e=>e.currentThreadId),this.unsubMode=N(this,f,e=>e.rightPaneMode),f.getState().initThreads(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),this.unsubThreads?.(),this.unsubCurrent?.(),this.unsubMode?.(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey)}current(){const{threads:e,currentThreadId:t}=f.getState();return t==null?null:e.find(i=>i.id===t)??null}run(e){const t=this.current();this.menuOpen=!1,t&&(e==="pin"?Mo(t):e==="delete"?uc(t):(this.renaming=!0,this.updateComplete.then(()=>{const i=this.querySelector("input");i?.focus(),i?.select()})))}async save(e){const t=this.current();this.renaming&&(this.renaming=!1,t&&await hc(t,e))}toolIcon(e){if(!this.tools)return c;const t=e?hr(e):f.getState().rightPaneMode,i=t&&this.tools.find(s=>s.key===t)||Uh;return r`<sc-icon class="mana-chat-title-tool" name="lucide-${i.icon}" title=${i.label} aria-label=${`In ${i.label}`}></sc-icon>`}newChatButton(){return r`<button type="button" class="mana-chat-title-btn mana-chat-new-btn" aria-label="New chat" title="New chat (⌘N)"
      @click=${()=>document.dispatchEvent(new CustomEvent("mana-new-chat"))}>
      <sc-icon name="lucide-square-pen"></sc-icon>
    </button>`}renderBox(e){return r`<div class="mana-chat-titlebar is-box">
      <span class="mana-chat-avatar" aria-hidden="true"><img src=${"/office-avatars/mana-owl.webp"} alt="" /><i></i></span>
      ${e?r`<button type="button" class="mana-chat-who" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
            title="Chat options" @click=${()=>{this.menuOpen=!this.menuOpen}}>
            <span class="mana-chat-who-name">Mana</span>
            <span class="mana-chat-who-sub"><span>${Wt(e)}</span><sc-icon name="lucide-chevron-down"></sc-icon></span>
          </button>`:r`<span class="mana-chat-who"><span class="mana-chat-who-name">Mana</span><span class="mana-chat-who-sub">New chat</span></span>`}
      ${this.menuOpen&&e?r`<div class="mana-chat-menu is-anchored" role="menu">${Ao(e,t=>this.run(t))}</div>`:c}
      ${this.newChatButton()}
    </div>`}render(){const e=this.current();return this.box&&!this.renaming?this.renderBox(e):e?this.renaming?r`<input class="mana-chat-title-input" aria-label="Chat name" .value=${e.title??""}
        @keydown=${t=>{t.key==="Enter"?(t.preventDefault(),this.save(t.target.value)):t.key==="Escape"&&(t.preventDefault(),this.renaming=!1)}}
        @blur=${t=>void this.save(t.target.value)} />`:r`<div class="mana-chat-titlebar">
      ${this.toolIcon(e)}
      <span class="mana-chat-title" title="Double-click to rename" @dblclick=${()=>this.run("rename")}>${Wt(e)}</span>
      <button type="button" class="mana-chat-title-btn" aria-label="Chat options" aria-haspopup="menu" aria-expanded=${this.menuOpen}
        @click=${()=>{this.menuOpen=!this.menuOpen}}>
        <sc-icon name="lucide-chevron-down"></sc-icon>
      </button>
      ${this.menuOpen?r`<div class="mana-chat-menu is-anchored" role="menu">${Ao(e,t=>this.run(t))}</div>`:c}
      ${this.newChatButton()}
    </div>`:r`<div class="mana-chat-titlebar">${this.toolIcon(e)}<span class="mana-chat-title is-new">New chat</span>${this.newChatButton()}</div>`}};as([b({attribute:!1})],Ti.prototype,"tools",2);as([b({type:Boolean})],Ti.prototype,"box",2);as([h()],Ti.prototype,"menuOpen",2);as([h()],Ti.prototype,"renaming",2);Ti=as([k("chat-title-bar")],Ti);const Wh=(...e)=>e.map(t=>`[${t}](#ask)`).join(" "),Gh=Wh("Who's Serdar?","Add a task: call the bank","What are my goals this week?","What is Mana?"),Vh=`Hi, I'm Mana, Serdar's assistant. This is his workspace, open for you to look around. I'm scripted here, no AI model behind me, but what I do in the tools is real and stays in your browser.

${Gh}`;function ur(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ci=ur();function mc(e){ci=e}var Kt={exec:()=>null};function gi(e){let t=[];return i=>{let s=Math.max(0,Math.min(3,i-1)),n=t[s];return n||(n=e(s),t[s]=n),n}}function j(e,t=""){let i=typeof e=="string"?e:e.source,s={replace:(n,o)=>{let a=typeof o=="string"?o:o.source;return a=a.replace(pe.caret,"$1"),i=i.replace(n,a),s},getRegex:()=>new RegExp(i,t)};return s}var Yh=((e="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+e)}catch{return!1}})(),pe={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:gi(e=>new RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:gi(e=>new RegExp(`^ {0,${e}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)),fencesBeginRegex:gi(e=>new RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:gi(e=>new RegExp(`^ {0,${e}}#`)),htmlBeginRegex:gi(e=>new RegExp(`^ {0,${e}}<(?:[a-z].*>|!--)`,"i")),blockquoteBeginRegex:gi(e=>new RegExp(`^ {0,${e}}>`))},Qh=/^(?:[ \t]*(?:\n|$))+/,Jh=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Xh=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,ls=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Zh=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,pr=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,fc=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,gc=j(fc).replace(/bull/g,pr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),eu=j(fc).replace(/bull/g,pr).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),mr=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,tu=/^[^\n]+/,fr=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,iu=j(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",fr).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),su=j(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,pr).getRegex(),xn="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",gr=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,nu=j("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",gr).replace("tag",xn).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),bc=j(mr).replace("hr",ls).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex(),ou=j(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",bc).getRegex(),br={blockquote:ou,code:Jh,def:iu,fences:Xh,heading:Zh,hr:ls,html:nu,lheading:gc,list:su,newline:Qh,paragraph:bc,table:Kt,text:tu},ea=j("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",ls).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex(),ru={...br,lheading:eu,table:ea,paragraph:j(mr).replace("hr",ls).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",ea).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",xn).getRegex()},au={...br,html:j(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",gr).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Kt,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:j(mr).replace("hr",ls).replace("heading",` *#{1,6} *[^
]`).replace("lheading",gc).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},lu=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,cu=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,vc=/^( {2,}|\\)\n(?!\s*$)/,du=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Pi=/[\p{P}\p{S}]/u,wn=/[\s\p{P}\p{S}]/u,vr=/[^\s\p{P}\p{S}]/u,hu=j(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,wn).getRegex(),yc=/(?!~)[\p{P}\p{S}]/u,uu=/(?!~)[\s\p{P}\p{S}]/u,pu=/(?:[^\s\p{P}\p{S}]|~)/u,mu=j(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Yh?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),xc=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,fu=j(xc,"u").replace(/punct/g,Pi).getRegex(),gu=j(xc,"u").replace(/punct/g,yc).getRegex(),wc="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",bu=j(wc,"gu").replace(/notPunctSpace/g,vr).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),vu=j(wc,"gu").replace(/notPunctSpace/g,pu).replace(/punctSpace/g,uu).replace(/punct/g,yc).getRegex(),yu=j("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,vr).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),xu=j(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,Pi).getRegex(),wu="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",ku=j(wu,"gu").replace(/notPunctSpace/g,vr).replace(/punctSpace/g,wn).replace(/punct/g,Pi).getRegex(),$u=j(/\\(punct)/,"gu").replace(/punct/g,Pi).getRegex(),Su=j(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Tu=j(gr).replace("(?:-->|$)","-->").getRegex(),Cu=j("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Tu).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Xs=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,Eu=j(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",Xs).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),kc=j(/^!?\[(label)\]\[(ref)\]/).replace("label",Xs).replace("ref",fr).getRegex(),$c=j(/^!?\[(ref)\](?:\[\])?/).replace("ref",fr).getRegex(),Du=j("reflink|nolink(?!\\()","g").replace("reflink",kc).replace("nolink",$c).getRegex(),ta=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,yr={_backpedal:Kt,anyPunctuation:$u,autolink:Su,blockSkip:mu,br:vc,code:cu,del:Kt,delLDelim:Kt,delRDelim:Kt,emStrongLDelim:fu,emStrongRDelimAst:bu,emStrongRDelimUnd:yu,escape:lu,link:Eu,nolink:$c,punctuation:hu,reflink:kc,reflinkSearch:Du,tag:Cu,text:du,url:Kt},Au={...yr,link:j(/^!?\[(label)\]\((.*?)\)/).replace("label",Xs).getRegex(),reflink:j(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Xs).getRegex()},Po={...yr,emStrongRDelimAst:vu,emStrongLDelim:gu,delLDelim:xu,delRDelim:ku,url:j(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",ta).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:j(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",ta).getRegex()},Mu={...Po,br:j(vc).replace("{2,}","*").getRegex(),text:j(Po.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ys={normal:br,gfm:ru,pedantic:au},Ni={normal:yr,gfm:Po,breaks:Mu,pedantic:Au},Pu={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ia=e=>Pu[e];function it(e,t){if(t){if(pe.escapeTest.test(e))return e.replace(pe.escapeReplace,ia)}else if(pe.escapeTestNoEncode.test(e))return e.replace(pe.escapeReplaceNoEncode,ia);return e}function sa(e){try{e=encodeURI(e).replace(pe.percentDecode,"%")}catch{return null}return e}function na(e,t){let i=e.replace(pe.findPipe,(o,a,l)=>{let d=!1,u=a;for(;--u>=0&&l[u]==="\\";)d=!d;return d?"|":" |"}),s=i.split(pe.splitPipe),n=0;if(s[0].trim()||s.shift(),s.length>0&&!s.at(-1)?.trim()&&s.pop(),t)if(s.length>t)s.splice(t);else for(;s.length<t;)s.push("");for(;n<s.length;n++)s[n]=s[n].trim().replace(pe.slashPipe,"|");return s}function Ct(e,t,i){let s=e.length;if(s===0)return"";let n=0;for(;n<s&&e.charAt(s-n-1)===t;)n++;return e.slice(0,s-n)}function oa(e){let t=e.split(`
`),i=t.length-1;for(;i>=0&&pe.blankLine.test(t[i]);)i--;return t.length-i<=2?e:t.slice(0,i+1).join(`
`)}function Iu(e,t){if(e.indexOf(t[1])===-1)return-1;let i=0;for(let s=0;s<e.length;s++)if(e[s]==="\\")s++;else if(e[s]===t[0])i++;else if(e[s]===t[1]&&(i--,i<0))return s;return i>0?-2:-1}function _u(e,t=0){let i=t,s="";for(let n of e)if(n==="	"){let o=4-i%4;s+=" ".repeat(o),i+=o}else s+=n,i++;return s}function ra(e,t,i,s,n){let o=t.href,a=t.title||null,l=e[1].replace(n.other.outputLinkReplace,"$1");s.state.inLink=!0;let d={type:e[0].charAt(0)==="!"?"image":"link",raw:i,href:o,title:a,text:l,tokens:s.inlineTokens(l)};return s.state.inLink=!1,d}function Ou(e,t,i){let s=e.match(i.other.indentCodeCompensation);if(s===null)return t;let n=s[1];return t.split(`
`).map(o=>{let a=o.match(i.other.beginningSpace);if(a===null)return o;let[l]=a;return l.length>=n.length?o.slice(n.length):o}).join(`
`)}var Zs=class{options;rules;lexer;constructor(e){this.options=e||ci}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let i=this.options.pedantic?t[0]:oa(t[0]),s=i.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:i,codeBlockStyle:"indented",text:s}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let i=t[0],s=Ou(i,t[3]||"",this.rules);return{type:"code",raw:i,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:s}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let i=t[2].trim();if(this.rules.other.endingHash.test(i)){let s=Ct(i,"#");(this.options.pedantic||!s||this.rules.other.endingSpaceChar.test(s))&&(i=s.trim())}return{type:"heading",raw:Ct(t[0],`
`),depth:t[1].length,text:i,tokens:this.lexer.inline(i)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:Ct(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let i=Ct(t[0],`
`).split(`
`),s="",n="",o=[];for(;i.length>0;){let a=!1,l=[],d;for(d=0;d<i.length;d++)if(this.rules.other.blockquoteStart.test(i[d]))l.push(i[d]),a=!0;else if(!a)l.push(i[d]);else break;i=i.slice(d);let u=l.join(`
`),p=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");s=s?`${s}
${u}`:u,n=n?`${n}
${p}`:p;let m=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(p,o,!0),this.lexer.state.top=m,i.length===0)break;let g=o.at(-1);if(g?.type==="code")break;if(g?.type==="blockquote"){let v=g,w=v.raw+`
`+i.join(`
`),x=this.blockquote(w);o[o.length-1]=x,s=s.substring(0,s.length-v.raw.length)+x.raw,n=n.substring(0,n.length-v.text.length)+x.text;break}else if(g?.type==="list"){let v=g,w=v.raw+`
`+i.join(`
`),x=this.list(w);o[o.length-1]=x,s=s.substring(0,s.length-g.raw.length)+x.raw,n=n.substring(0,n.length-v.raw.length)+x.raw,i=w.substring(o.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:s,tokens:o,text:n}}}list(e){let t=this.rules.block.list.exec(e);if(t){let i=t[1].trim(),s=i.length>1,n={type:"list",raw:"",ordered:s,start:s?+i.slice(0,-1):"",loose:!1,items:[]};i=s?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=s?i:"[*+-]");let o=this.rules.other.listItemRegex(i),a=!1;for(;e;){let d=!1,u="",p="";if(!(t=o.exec(e))||this.rules.block.hr.test(e))break;u=t[0],e=e.substring(u.length);let m=_u(t[2].split(`
`,1)[0],t[1].length),g=e.split(`
`,1)[0],v=!m.trim(),w=0;if(this.options.pedantic?(w=2,p=m.trimStart()):v?w=t[1].length+1:(w=m.search(this.rules.other.nonSpaceChar),w=w>4?1:w,p=m.slice(w),w+=t[1].length),v&&this.rules.other.blankLine.test(g)&&(u+=g+`
`,e=e.substring(g.length+1),d=!0),!d){let x=this.rules.other.nextBulletRegex(w),y=this.rules.other.hrRegex(w),C=this.rules.other.fencesBeginRegex(w),K=this.rules.other.headingBeginRegex(w),z=this.rules.other.htmlBeginRegex(w),M=this.rules.other.blockquoteBeginRegex(w);for(;e;){let le=e.split(`
`,1)[0],E;if(g=le,this.options.pedantic?(g=g.replace(this.rules.other.listReplaceNesting,"  "),E=g):E=g.replace(this.rules.other.tabCharGlobal,"    "),C.test(g)||K.test(g)||z.test(g)||M.test(g)||x.test(g)||y.test(g))break;if(E.search(this.rules.other.nonSpaceChar)>=w||!g.trim())p+=`
`+E.slice(w);else{if(v||m.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||C.test(m)||K.test(m)||y.test(m))break;p+=`
`+g}v=!g.trim(),u+=le+`
`,e=e.substring(le.length+1),m=E.slice(w)}}n.loose||(a?n.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(a=!0)),n.items.push({type:"list_item",raw:u,task:!!this.options.gfm&&this.rules.other.listIsTask.test(p),loose:!1,text:p,tokens:[]}),n.raw+=u}let l=n.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;n.raw=n.raw.trimEnd();for(let d of n.items){this.lexer.state.top=!1,d.tokens=this.lexer.blockTokens(d.text,[]);let u=d.tokens[0];if(d.task&&(u?.type==="text"||u?.type==="paragraph")){d.text=d.text.replace(this.rules.other.listReplaceTask,""),u.raw=u.raw.replace(this.rules.other.listReplaceTask,""),u.text=u.text.replace(this.rules.other.listReplaceTask,"");for(let m=this.lexer.inlineQueue.length-1;m>=0;m--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[m].src)){this.lexer.inlineQueue[m].src=this.lexer.inlineQueue[m].src.replace(this.rules.other.listReplaceTask,"");break}let p=this.rules.other.listTaskCheckbox.exec(d.raw);if(p){let m={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};d.checked=m.checked,n.loose?d.tokens[0]&&["paragraph","text"].includes(d.tokens[0].type)&&"tokens"in d.tokens[0]&&d.tokens[0].tokens?(d.tokens[0].raw=m.raw+d.tokens[0].raw,d.tokens[0].text=m.raw+d.tokens[0].text,d.tokens[0].tokens.unshift(m)):d.tokens.unshift({type:"paragraph",raw:m.raw,text:m.raw,tokens:[m]}):d.tokens.unshift(m)}}else d.task&&(d.task=!1);if(!n.loose){let p=d.tokens.filter(g=>g.type==="space"),m=p.length>0&&p.some(g=>this.rules.other.anyLine.test(g.raw));n.loose=m}}if(n.loose)for(let d of n.items){d.loose=!0;for(let u of d.tokens)u.type==="text"&&(u.type="paragraph")}return n}}html(e){let t=this.rules.block.html.exec(e);if(t){let i=oa(t[0]);return{type:"html",block:!0,raw:i,pre:t[1]==="pre"||t[1]==="script"||t[1]==="style",text:i}}}def(e){let t=this.rules.block.def.exec(e);if(t){let i=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),s=t[2]?t[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",n=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:i,raw:Ct(t[0],`
`),href:s,title:n}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let i=na(t[1]),s=t[2].replace(this.rules.other.tableAlignChars,"").split("|"),n=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],o={type:"table",raw:Ct(t[0],`
`),header:[],align:[],rows:[]};if(i.length===s.length){for(let a of s)this.rules.other.tableAlignRight.test(a)?o.align.push("right"):this.rules.other.tableAlignCenter.test(a)?o.align.push("center"):this.rules.other.tableAlignLeft.test(a)?o.align.push("left"):o.align.push(null);for(let a=0;a<i.length;a++)o.header.push({text:i[a],tokens:this.lexer.inline(i[a]),header:!0,align:o.align[a]});for(let a of n)o.rows.push(na(a,o.header.length).map((l,d)=>({text:l,tokens:this.lexer.inline(l),header:!1,align:o.align[d]})));return o}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let i=t[1].trim();return{type:"heading",raw:Ct(t[0],`
`),depth:t[2].charAt(0)==="="?1:2,text:i,tokens:this.lexer.inline(i)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let i=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:i,tokens:this.lexer.inline(i)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let i=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(i)){if(!this.rules.other.endAngleBracket.test(i))return;let o=Ct(i.slice(0,-1),"\\");if((i.length-o.length)%2===0)return}else{let o=Iu(t[2],"()");if(o===-2)return;if(o>-1){let a=(t[0].indexOf("!")===0?5:4)+t[1].length+o;t[2]=t[2].substring(0,o),t[0]=t[0].substring(0,a).trim(),t[3]=""}}let s=t[2],n="";if(this.options.pedantic){let o=this.rules.other.pedanticHrefTitle.exec(s);o&&(s=o[1],n=o[3])}else n=t[3]?t[3].slice(1,-1):"";return s=s.trim(),this.rules.other.startAngleBracket.test(s)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(i)?s=s.slice(1):s=s.slice(1,-1)),ra(t,{href:s&&s.replace(this.rules.inline.anyPunctuation,"$1"),title:n&&n.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(e,t){let i;if((i=this.rules.inline.reflink.exec(e))||(i=this.rules.inline.nolink.exec(e))){let s=(i[2]||i[1]).replace(this.rules.other.multipleSpaceGlobal," "),n=t[s.toLowerCase()];if(!n){let o=i[0].charAt(0);return{type:"text",raw:o,text:o}}return ra(i,n,i[0],this.lexer,this.rules)}}emStrong(e,t,i=""){let s=this.rules.inline.emStrongLDelim.exec(e);if(!(!s||!s[1]&&!s[2]&&!s[3]&&!s[4]||s[4]&&i.match(this.rules.other.unicodeAlphaNumeric))&&(!(s[1]||s[3])||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,a,l=n,d=0,u=s[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(u.lastIndex=0,t=t.slice(-1*e.length+n);(s=u.exec(t))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o)continue;if(a=[...o].length,s[3]||s[4]){l+=a;continue}else if((s[5]||s[6])&&n%3&&!((n+a)%3)){d+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l+d);let p=[...s[0]][0].length,m=e.slice(0,n+s.index+p+a);if(Math.min(n,a)%2){let v=m.slice(1,-1);return{type:"em",raw:m,text:v,tokens:this.lexer.inlineTokens(v)}}let g=m.slice(2,-2);return{type:"strong",raw:m,text:g,tokens:this.lexer.inlineTokens(g)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let i=t[2].replace(this.rules.other.newLineCharGlobal," "),s=this.rules.other.nonSpaceChar.test(i),n=this.rules.other.startingSpaceChar.test(i)&&this.rules.other.endingSpaceChar.test(i);return s&&n&&(i=i.substring(1,i.length-1)),{type:"codespan",raw:t[0],text:i}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e,t,i=""){let s=this.rules.inline.delLDelim.exec(e);if(s&&(!s[1]||!i||this.rules.inline.punctuation.exec(i))){let n=[...s[0]].length-1,o,a,l=n,d=this.rules.inline.delRDelim;for(d.lastIndex=0,t=t.slice(-1*e.length+n);(s=d.exec(t))!==null;){if(o=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!o||(a=[...o].length,a!==n))continue;if(s[3]||s[4]){l+=a;continue}if(l-=a,l>0)continue;a=Math.min(a,a+l);let u=[...s[0]][0].length,p=e.slice(0,n+s.index+u+a),m=p.slice(n,-n);return{type:"del",raw:p,text:m,tokens:this.lexer.inlineTokens(m)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let i,s;return t[2]==="@"?(i=t[1],s="mailto:"+i):(i=t[1],s=i),{type:"link",raw:t[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let i,s;if(t[2]==="@")i=t[0],s="mailto:"+i;else{let n;do n=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??"";while(n!==t[0]);i=t[0],t[1]==="www."?s="http://"+t[0]:s=t[0]}return{type:"link",raw:t[0],text:i,href:s,tokens:[{type:"text",raw:i,text:i}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let i=this.lexer.state.inRawBlock;return{type:"text",raw:t[0],text:t[0],escaped:i}}}},Ue=class Io{tokens;options;state;inlineQueue;tokenizer;constructor(t){this.tokens=[],this.tokens.links=Object.create(null),this.options=t||ci,this.options.tokenizer=this.options.tokenizer||new Zs,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let i={other:pe,block:ys.normal,inline:Ni.normal};this.options.pedantic?(i.block=ys.pedantic,i.inline=Ni.pedantic):this.options.gfm&&(i.block=ys.gfm,this.options.breaks?i.inline=Ni.breaks:i.inline=Ni.gfm),this.tokenizer.rules=i}static get rules(){return{block:ys,inline:Ni}}static lex(t,i){return new Io(i).lex(t)}static lexInline(t,i){return new Io(i).inlineTokens(t)}lex(t){t=t.replace(pe.carriageReturn,`
`),this.blockTokens(t,this.tokens);for(let i=0;i<this.inlineQueue.length;i++){let s=this.inlineQueue[i];this.inlineTokens(s.src,s.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(t,i=[],s=!1){this.tokenizer.lexer=this,this.options.pedantic&&(t=t.replace(pe.tabCharGlobal,"    ").replace(pe.spaceLine,""));let n=1/0;for(;t;){if(t.length<n)n=t.length;else{this.infiniteLoopError(t.charCodeAt(0));break}let o;if(this.options.extensions?.block?.some(l=>(o=l.call({lexer:this},t,i))?(t=t.substring(o.raw.length),i.push(o),!0):!1))continue;if(o=this.tokenizer.space(t)){t=t.substring(o.raw.length);let l=i.at(-1);o.raw.length===1&&l!==void 0?l.raw+=`
`:i.push(o);continue}if(o=this.tokenizer.code(t)){t=t.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(o=this.tokenizer.fences(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.heading(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.hr(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.blockquote(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.list(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.html(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.def(t)){t=t.substring(o.raw.length);let l=i.at(-1);l?.type==="paragraph"||l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.raw,this.inlineQueue.at(-1).src=l.text):this.tokens.links[o.tag]||(this.tokens.links[o.tag]={href:o.href,title:o.title},i.push(o));continue}if(o=this.tokenizer.table(t)){t=t.substring(o.raw.length),i.push(o);continue}if(o=this.tokenizer.lheading(t)){t=t.substring(o.raw.length),i.push(o);continue}let a=t;if(this.options.extensions?.startBlock){let l=1/0,d=t.slice(1),u;this.options.extensions.startBlock.forEach(p=>{u=p.call({lexer:this},d),typeof u=="number"&&u>=0&&(l=Math.min(l,u))}),l<1/0&&l>=0&&(a=t.substring(0,l+1))}if(this.state.top&&(o=this.tokenizer.paragraph(a))){let l=i.at(-1);s&&l?.type==="paragraph"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o),s=a.length!==t.length,t=t.substring(o.raw.length);continue}if(o=this.tokenizer.text(t)){t=t.substring(o.raw.length);let l=i.at(-1);l?.type==="text"?(l.raw+=(l.raw.endsWith(`
`)?"":`
`)+o.raw,l.text+=`
`+o.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=l.text):i.push(o);continue}if(t){this.infiniteLoopError(t.charCodeAt(0));break}}return this.state.top=!0,i}inline(t,i=[]){return this.inlineQueue.push({src:t,tokens:i}),i}inlineTokens(t,i=[]){this.tokenizer.lexer=this;let s=t,n=null;if(this.tokens.links){let u=Object.keys(this.tokens.links);if(u.length>0)for(;(n=this.tokenizer.rules.inline.reflinkSearch.exec(s))!==null;)u.includes(n[0].slice(n[0].lastIndexOf("[")+1,-1))&&(s=s.slice(0,n.index)+"["+"a".repeat(n[0].length-2)+"]"+s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(n=this.tokenizer.rules.inline.anyPunctuation.exec(s))!==null;)s=s.slice(0,n.index)+"++"+s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let o;for(;(n=this.tokenizer.rules.inline.blockSkip.exec(s))!==null;)o=n[2]?n[2].length:0,s=s.slice(0,n.index+o)+"["+"a".repeat(n[0].length-o-2)+"]"+s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);s=this.options.hooks?.emStrongMask?.call({lexer:this},s)??s;let a=!1,l="",d=1/0;for(;t;){if(t.length<d)d=t.length;else{this.infiniteLoopError(t.charCodeAt(0));break}a||(l=""),a=!1;let u;if(this.options.extensions?.inline?.some(m=>(u=m.call({lexer:this},t,i))?(t=t.substring(u.raw.length),i.push(u),!0):!1))continue;if(u=this.tokenizer.escape(t)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.tag(t)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.link(t)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.reflink(t,this.tokens.links)){t=t.substring(u.raw.length);let m=i.at(-1);u.type==="text"&&m?.type==="text"?(m.raw+=u.raw,m.text+=u.text):i.push(u);continue}if(u=this.tokenizer.emStrong(t,s,l)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.codespan(t)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.br(t)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.del(t,s,l)){t=t.substring(u.raw.length),i.push(u);continue}if(u=this.tokenizer.autolink(t)){t=t.substring(u.raw.length),i.push(u);continue}if(!this.state.inLink&&(u=this.tokenizer.url(t))){t=t.substring(u.raw.length),i.push(u);continue}let p=t;if(this.options.extensions?.startInline){let m=1/0,g=t.slice(1),v;this.options.extensions.startInline.forEach(w=>{v=w.call({lexer:this},g),typeof v=="number"&&v>=0&&(m=Math.min(m,v))}),m<1/0&&m>=0&&(p=t.substring(0,m+1))}if(u=this.tokenizer.inlineText(p)){t=t.substring(u.raw.length),u.raw.slice(-1)!=="_"&&(l=u.raw.slice(-1)),a=!0;let m=i.at(-1);m?.type==="text"?(m.raw+=u.raw,m.text+=u.text):i.push(u);continue}if(t){this.infiniteLoopError(t.charCodeAt(0));break}}return i}infiniteLoopError(t){let i="Infinite loop on byte: "+t;if(this.options.silent)console.error(i);else throw new Error(i)}},en=class{options;parser;constructor(e){this.options=e||ci}space(e){return""}code({text:e,lang:t,escaped:i}){let s=(t||"").match(pe.notSpaceStart)?.[0],n=e.replace(pe.endingNewline,"")+`
`;return s?'<pre><code class="language-'+it(s)+'">'+(i?n:it(n,!0))+`</code></pre>
`:"<pre><code>"+(i?n:it(n,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return""}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,i=e.start,s="";for(let a=0;a<e.items.length;a++){let l=e.items[a];s+=this.listitem(l)}let n=t?"ol":"ul",o=t&&i!==1?' start="'+i+'"':"";return"<"+n+o+`>
`+s+"</"+n+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t="",i="";for(let n=0;n<e.header.length;n++)i+=this.tablecell(e.header[n]);t+=this.tablerow({text:i});let s="";for(let n=0;n<e.rows.length;n++){let o=e.rows[n];i="";for(let a=0;a<o.length;a++)i+=this.tablecell(o[a]);s+=this.tablerow({text:i})}return s&&(s=`<tbody>${s}</tbody>`),`<table>
<thead>
`+t+`</thead>
`+s+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),i=e.header?"th":"td";return(e.align?`<${i} align="${e.align}">`:`<${i}>`)+t+`</${i}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${it(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:i}){let s=this.parser.parseInline(i),n=sa(e);if(n===null)return s;e=n;let o='<a href="'+e+'"';return t&&(o+=' title="'+it(t)+'"'),o+=">"+s+"</a>",o}image({href:e,title:t,text:i,tokens:s}){s&&(i=this.parser.parseInline(s,this.parser.textRenderer));let n=sa(e);if(n===null)return it(i);e=n;let o=`<img src="${e}" alt="${it(i)}"`;return t&&(o+=` title="${it(t)}"`),o+=">",o}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:it(e.text)}},xr=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}checkbox({raw:e}){return e}},He=class _o{options;renderer;textRenderer;constructor(t){this.options=t||ci,this.options.renderer=this.options.renderer||new en,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new xr}static parse(t,i){return new _o(i).parse(t)}static parseInline(t,i){return new _o(i).parseInline(t)}parse(t){this.renderer.parser=this;let i="";for(let s=0;s<t.length;s++){let n=t[s];if(this.options.extensions?.renderers?.[n.type]){let a=n,l=this.options.extensions.renderers[a.type].call({parser:this},a);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(a.type)){i+=l||"";continue}}let o=n;switch(o.type){case"space":{i+=this.renderer.space(o);break}case"hr":{i+=this.renderer.hr(o);break}case"heading":{i+=this.renderer.heading(o);break}case"code":{i+=this.renderer.code(o);break}case"table":{i+=this.renderer.table(o);break}case"blockquote":{i+=this.renderer.blockquote(o);break}case"list":{i+=this.renderer.list(o);break}case"checkbox":{i+=this.renderer.checkbox(o);break}case"html":{i+=this.renderer.html(o);break}case"def":{i+=this.renderer.def(o);break}case"paragraph":{i+=this.renderer.paragraph(o);break}case"text":{i+=this.renderer.text(o);break}default:{let a='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return i}parseInline(t,i=this.renderer){this.renderer.parser=this;let s="";for(let n=0;n<t.length;n++){let o=t[n];if(this.options.extensions?.renderers?.[o.type]){let l=this.options.extensions.renderers[o.type].call({parser:this},o);if(l!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(o.type)){s+=l||"";continue}}let a=o;switch(a.type){case"escape":{s+=i.text(a);break}case"html":{s+=i.html(a);break}case"link":{s+=i.link(a);break}case"image":{s+=i.image(a);break}case"checkbox":{s+=i.checkbox(a);break}case"strong":{s+=i.strong(a);break}case"em":{s+=i.em(a);break}case"codespan":{s+=i.codespan(a);break}case"br":{s+=i.br(a);break}case"del":{s+=i.del(a);break}case"text":{s+=i.text(a);break}default:{let l='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return s}},Ki=class{options;block;constructor(e){this.options=e||ci}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?Ue.lex:Ue.lexInline}provideParser(e=this.block){return e?He.parse:He.parseInline}},Sc=class{defaults=ur();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=He;Renderer=en;TextRenderer=xr;Lexer=Ue;Tokenizer=Zs;Hooks=Ki;constructor(...e){this.use(...e)}walkTokens(e,t){let i=[];for(let s of e)switch(i=i.concat(t.call(this,s)),s.type){case"table":{let n=s;for(let o of n.header)i=i.concat(this.walkTokens(o.tokens,t));for(let o of n.rows)for(let a of o)i=i.concat(this.walkTokens(a.tokens,t));break}case"list":{let n=s;i=i.concat(this.walkTokens(n.items,t));break}default:{let n=s;this.defaults.extensions?.childTokens?.[n.type]?this.defaults.extensions.childTokens[n.type].forEach(o=>{let a=n[o].flat(1/0);i=i.concat(this.walkTokens(a,t))}):n.tokens&&(i=i.concat(this.walkTokens(n.tokens,t)))}}return i}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(i=>{let s={...i};if(s.async=this.defaults.async||s.async||!1,i.extensions&&(i.extensions.forEach(n=>{if(!n.name)throw new Error("extension name required");if("renderer"in n){let o=t.renderers[n.name];o?t.renderers[n.name]=function(...a){let l=n.renderer.apply(this,a);return l===!1&&(l=o.apply(this,a)),l}:t.renderers[n.name]=n.renderer}if("tokenizer"in n){if(!n.level||n.level!=="block"&&n.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let o=t[n.level];o?o.unshift(n.tokenizer):t[n.level]=[n.tokenizer],n.start&&(n.level==="block"?t.startBlock?t.startBlock.push(n.start):t.startBlock=[n.start]:n.level==="inline"&&(t.startInline?t.startInline.push(n.start):t.startInline=[n.start]))}"childTokens"in n&&n.childTokens&&(t.childTokens[n.name]=n.childTokens)}),s.extensions=t),i.renderer){let n=this.defaults.renderer||new en(this.defaults);for(let o in i.renderer){if(!(o in n))throw new Error(`renderer '${o}' does not exist`);if(["options","parser"].includes(o))continue;let a=o,l=i.renderer[a],d=n[a];n[a]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=d.apply(n,u)),p||""}}s.renderer=n}if(i.tokenizer){let n=this.defaults.tokenizer||new Zs(this.defaults);for(let o in i.tokenizer){if(!(o in n))throw new Error(`tokenizer '${o}' does not exist`);if(["options","rules","lexer"].includes(o))continue;let a=o,l=i.tokenizer[a],d=n[a];n[a]=(...u)=>{let p=l.apply(n,u);return p===!1&&(p=d.apply(n,u)),p}}s.tokenizer=n}if(i.hooks){let n=this.defaults.hooks||new Ki;for(let o in i.hooks){if(!(o in n))throw new Error(`hook '${o}' does not exist`);if(["options","block"].includes(o))continue;let a=o,l=i.hooks[a],d=n[a];Ki.passThroughHooks.has(o)?n[a]=u=>{if(this.defaults.async&&Ki.passThroughHooksRespectAsync.has(o))return(async()=>{let m=await l.call(n,u);return d.call(n,m)})();let p=l.call(n,u);return d.call(n,p)}:n[a]=(...u)=>{if(this.defaults.async)return(async()=>{let m=await l.apply(n,u);return m===!1&&(m=await d.apply(n,u)),m})();let p=l.apply(n,u);return p===!1&&(p=d.apply(n,u)),p}}s.hooks=n}if(i.walkTokens){let n=this.defaults.walkTokens,o=i.walkTokens;s.walkTokens=function(a){let l=[];return l.push(o.call(this,a)),n&&(l=l.concat(n.call(this,a))),l}}this.defaults={...this.defaults,...s}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return Ue.lex(e,t??this.defaults)}parser(e,t){return He.parse(e,t??this.defaults)}parseMarkdown(e){return(t,i)=>{let s={...i},n={...this.defaults,...s},o=this.onError(!!n.silent,!!n.async);if(this.defaults.async===!0&&s.async===!1)return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return o(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return o(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));if(n.hooks&&(n.hooks.options=n,n.hooks.block=e),n.async)return(async()=>{let a=n.hooks?await n.hooks.preprocess(t):t,l=await(n.hooks?await n.hooks.provideLexer(e):e?Ue.lex:Ue.lexInline)(a,n),d=n.hooks?await n.hooks.processAllTokens(l):l;n.walkTokens&&await Promise.all(this.walkTokens(d,n.walkTokens));let u=await(n.hooks?await n.hooks.provideParser(e):e?He.parse:He.parseInline)(d,n);return n.hooks?await n.hooks.postprocess(u):u})().catch(o);try{n.hooks&&(t=n.hooks.preprocess(t));let a=(n.hooks?n.hooks.provideLexer(e):e?Ue.lex:Ue.lexInline)(t,n);n.hooks&&(a=n.hooks.processAllTokens(a)),n.walkTokens&&this.walkTokens(a,n.walkTokens);let l=(n.hooks?n.hooks.provideParser(e):e?He.parse:He.parseInline)(a,n);return n.hooks&&(l=n.hooks.postprocess(l)),l}catch(a){return o(a)}}}onError(e,t){return i=>{if(i.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let s="<p>An error occurred:</p><pre>"+it(i.message+"",!0)+"</pre>";return t?Promise.resolve(s):s}if(t)return Promise.reject(i);throw i}}},Jt=new Sc;function H(e,t){return Jt.parse(e,t)}H.options=H.setOptions=function(e){return Jt.setOptions(e),H.defaults=Jt.defaults,mc(H.defaults),H};H.getDefaults=ur;H.defaults=ci;H.use=function(...e){return Jt.use(...e),H.defaults=Jt.defaults,mc(H.defaults),H};H.walkTokens=function(e,t){return Jt.walkTokens(e,t)};H.parseInline=Jt.parseInline;H.Parser=He;H.parser=He.parse;H.Renderer=en;H.TextRenderer=xr;H.Lexer=Ue;H.lexer=Ue.lex;H.Tokenizer=Zs;H.Hooks=Ki;H.parse=H;H.options;H.setOptions;H.use;H.walkTokens;H.parseInline;He.parse;Ue.lex;const Lu=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ru=new Sc({gfm:!0,renderer:{html(e){return Lu(e.text)}}}),Nu=new Set(["p","br","hr","strong","b","em","i","del","s","code","pre","kbd","sup","sub","h1","h2","h3","h4","h5","h6","ul","ol","li","blockquote","a","img","table","thead","tbody","tr","th","td","input","span"]),Fu=new Set(["script","style","iframe","object","embed","template","noscript","svg","math","form","textarea","select","button"]),ju=/^(https?:|mailto:|\/|#|\.{0,2}\/)/i,Bu=/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);)/i;function Uu(e){const t=e.tagName.toLowerCase();for(const i of Array.from(e.attributes)){const s=i.name.toLowerCase(),n=i.value.trim();let o=!1;t==="a"&&s==="href"?o=ju.test(n):t==="a"&&s==="title"?o=!0:t==="img"&&s==="src"?o=Bu.test(n):t==="img"&&(s==="alt"||s==="title")?o=!0:t==="ol"&&s==="start"?o=/^\d+$/.test(n):(t==="th"||t==="td")&&s==="align"?o=/^(left|right|center)$/.test(n):t==="code"&&s==="class"?o=/^language-[\w+-]+$/.test(n):t==="input"&&(s==="type"||s==="checked"||s==="disabled")&&(o=s!=="type"||n==="checkbox"),o||e.removeAttribute(i.name)}t==="a"&&(e.setAttribute("target","_blank"),e.setAttribute("rel","noopener noreferrer")),t==="input"&&e.setAttribute("disabled","")}function Hu(e){const t=document.createElement("template");t.innerHTML=e;const i=s=>{for(const n of Array.from(s.children)){const o=n.tagName.toLowerCase();if(Fu.has(o)){n.remove();continue}if(i(n),!Nu.has(o)||o==="input"&&n.getAttribute("type")!=="checkbox"){n.replaceWith(...Array.from(n.childNodes));continue}Uu(n)}};return i(t.content),t.innerHTML}function wr(e){return Hu(Ru.parse(e,{async:!1}))}const aa=e=>Array.from(e.matchAll(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu),t=>({value:t[0].toLowerCase(),start:t.index,end:t.index+t[0].length})),qu=(e,t)=>{const i=e.toLowerCase().indexOf(t.toLowerCase());return i<0?null:{start:i,end:i+t.length}};function Tc(e,t){if(!e.trim())return null;const i=t.trim().replace(/^\s*["“]|["”]\s*$/g,"");if(i.length<4)return null;const s=i.split(/(?:\.{3}|…)/).map(n=>n.trim()).filter(n=>n.length>=4).sort((n,o)=>o.length-n.length);for(const n of s.length?s:[i]){const o=qu(e,n);if(o)return o;const a=aa(n);if(a.length<2)continue;const l=aa(e);for(let d=0;d<=l.length-a.length;d++){let u=!0;for(let g=0;g<a.length;g++)if(l[d+g]?.value!==a[g]?.value){u=!1;break}const p=l[d],m=l[d+a.length-1];if(u&&p&&m)return{start:p.start,end:m.end}}}return null}var zu=Object.defineProperty,Ku=Object.getOwnPropertyDescriptor,Ii=(e,t,i,s)=>{for(var n=s>1?void 0:s?Ku(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&zu(t,i,n),n};function Wu(e){if(!e)return;const t=document.createElement("div");t.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.82);cursor:zoom-out;padding:2rem;opacity:0;transition:opacity .12s ease;";const i=document.createElement("img");i.src=e,i.style.cssText="max-width:95vw;max-height:95vh;object-fit:contain;border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.5);",t.appendChild(i);const s=()=>{t.remove(),document.removeEventListener("keydown",n)},n=o=>{o.key==="Escape"&&s()};t.addEventListener("click",s),document.addEventListener("keydown",n),document.body.appendChild(t),requestAnimationFrame(()=>{t.style.opacity="1"})}let Xt=class extends S{constructor(){super(...arguments),this.chatRole="user",this.content="",this.attachments=[],this.pending=!1,this.publisherReferences=!1,this.referenceFrame=null}disconnectedCallback(){super.disconnectedCallback(),this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame)}updated(){this.referenceFrame!=null&&cancelAnimationFrame(this.referenceFrame),this.referenceFrame=requestAnimationFrame(()=>{this.referenceFrame=null,this.markPublisherReferences()})}markPublisherReferences(){const e=this.querySelector(".chat-md");if(!e)return;for(const n of Array.from(e.querySelectorAll(".chat-draft-ref")))n.replaceWith(document.createTextNode(n.textContent??""));if(e.normalize(),!this.publisherReferences||this.chatRole!=="mentor")return;const t=document.querySelector("publisher-editor textarea[data-draft-body]")?.value??"";if(!t)return;const i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest("a, code, pre, .chat-draft-ref")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),s=[];for(;i.nextNode();)s.push(i.currentNode);for(const n of s){const o=n.data,a=Array.from(o.matchAll(/["“]([^"“”\n]{4,320})["”]/g)).filter(u=>u[1]&&Tc(t,u[1]));if(!a.length)continue;const l=document.createDocumentFragment();let d=0;for(const u of a){const p=u.index??0;l.append(o.slice(d,p));const m=document.createElement("span");m.className="chat-draft-ref";const g=u[1];g&&(m.dataset.publisherReference=g,m.tabIndex=0,m.setAttribute("role","link"),m.setAttribute("aria-label",`Show “${g}” in the Publisher draft`),m.title="Show this in the draft",m.textContent=u[0],l.append(m),d=p+u[0].length)}l.append(o.slice(d)),n.replaceWith(l)}}sendSuggestion(e){const i=(e instanceof Element?e.closest('a[href="#ask"]'):null)?.textContent?.trim();return i?(document.dispatchEvent(new CustomEvent("mana-chat-ask",{detail:{text:i}})),!0):!1}openPublisherReference(e){const i=(e instanceof Element?e.closest(".chat-draft-ref"):null)?.dataset.publisherReference;return i?(document.dispatchEvent(new CustomEvent("publisher-reference",{detail:{text:i}})),!0):!1}renderBody(){return this.content?this.chatRole==="mentor"?r`<div class="chat-md">${V(wr(this.content))}</div>`:r`<span class="whitespace-pre-wrap break-words">${this.content}</span>`:this.chatRole==="mentor"&&this.pending?r`<span
          class="thinking inline-flex items-center gap-1 text-muted"
          aria-label="Mana is thinking"
          role="status"
        >
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
          <span class="thinking-dot"></span>
        </span>`:""}renderAttachments(){return this.attachments?.length?r`
      <div class="mt-2 flex flex-wrap gap-2">
        ${this.attachments.map(e=>r`
            <img
              src="${e.url}"
              loading="lazy"
              class="max-h-48 rounded-lg border border-line cursor-zoom-in"
              alt=""
              @click=${()=>Wu(e.url)}
            />
          `)}
      </div>
    `:null}render(){return this.chatRole==="mentor"?r`
        <div class="text-ink text-base leading-[1.65] max-w-full min-w-0 break-words"
          @click=${e=>{(this.sendSuggestion(e.target)||this.openPublisherReference(e.target))&&e.preventDefault()}}
          @keydown=${e=>{(e.key==="Enter"||e.key===" ")&&this.openPublisherReference(e.target)&&e.preventDefault()}}>
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      `:this.chatRole==="error"?r`
        <div class="text-red-500 text-base leading-[1.6] italic">
          ${this.renderBody()}
        </div>
      `:r`
      <div class="flex flex-col items-end">
        <div class="chat-user-bubble px-4 py-2.5 rounded-2xl max-w-[85%] text-base leading-[1.6]">
          ${this.renderBody()}
          ${this.renderAttachments()}
        </div>
      </div>
    `}};Ii([b()],Xt.prototype,"chatRole",2);Ii([b()],Xt.prototype,"content",2);Ii([b({type:Array})],Xt.prototype,"attachments",2);Ii([b({type:Boolean})],Xt.prototype,"pending",2);Ii([b({type:Boolean})],Xt.prototype,"publisherReferences",2);Xt=Ii([k("chat-message")],Xt);var Gu=Object.defineProperty,Vu=Object.getOwnPropertyDescriptor,kn=(e,t,i,s)=>{for(var n=s>1?void 0:s?Vu(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Gu(t,i,n),n};function Yu(e){return new Date(e*1e3).toLocaleString("en-US",{timeZone:"Asia/Kuala_Lumpur",weekday:"short",month:"short",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).replace(/(\d), (\d{4}),/,"$1 $2")}let Qi=class extends S{constructor(){super(...arguments),this.live=[],this.pending=[],this.prevThreadId=null,this.liveMentorId=null,this.frozenMessages=null,this.onUserSend=e=>{const t=e.detail;if(!t)return;const i=`live_user_${Date.now()}`,s=`live_mentor_${Date.now()}`;this.liveMentorId=s,this.frozenMessages||(this.frozenMessages=f.getState().messages),this.live=[...this.live,{id:i,role:"user",content:t.text,attachments:t.attachments.map(n=>({url:n.url}))},{id:s,role:"mentor",content:"",attachments:[]}],t.liveDetail.append=n=>this.appendToMentor(s,n),t.liveDetail.finalize=()=>{this.liveMentorId=null},this.updateComplete.then(()=>this.scrollToBottom())},this.onQueueAdd=e=>{const t=e.detail;t&&(this.pending=[...this.pending,{id:t.id,text:t.text,attachments:t.attachments??[]}],this.updateComplete.then(()=>this.scrollToBottom()))},this.onQueueRemove=e=>{const t=e.detail?.id;t&&(this.pending=this.pending.filter(i=>i.id!==t))},this.onQueueClear=()=>{this.pending=[]},this.onSlashMessage=e=>{const t=e.detail;if(!t)return;const i=`slash_user_${Date.now()}`,s=`slash_mentor_${Date.now()}`;this.frozenMessages||(this.frozenMessages=f.getState().messages),this.live=[...this.live,{id:i,role:"user",content:t.user,attachments:[]},{id:s,role:"mentor",content:t.mentor,attachments:[]}],this.updateComplete.then(()=>this.scrollToBottom())}}appendToMentor(e,t){this.live=this.live.map(s=>s.id===e?{...s,content:s.content+t}:s);const i=this.renderRoot.querySelector(`chat-message[data-live-id="${e}"]`);i&&(i.content=(i.content||"")+t),requestAnimationFrame(()=>this.scrollToBottom())}scrollToBottom(){const e=this.scroller;e&&(e.scrollTop=e.scrollHeight)}createRenderRoot(){const e=super.createRenderRoot();return this.style.display="block",e}connectedCallback(){super.connectedCallback(),this.unsubMessages=N(this,f,e=>e.messages),this.unsubCurrent=N(this,f,e=>e.currentThreadId),this.unsubThreads=N(this,f,e=>e.threads),this.unsubMode=N(this,f,e=>e.rightPaneMode),this.prevThreadId=f.getState().currentThreadId,f.subscribe((e,t)=>{e.messages!==t.messages&&(this.liveMentorId||(this.live=[],this.frozenMessages=null)),e.currentThreadId!==this.prevThreadId&&(this.prevThreadId=e.currentThreadId,this.live=[],this.pending=[],this.liveMentorId=null,this.frozenMessages=null)}),document.addEventListener("user-send",this.onUserSend),document.addEventListener("slash-message",this.onSlashMessage),document.addEventListener("queue-add",this.onQueueAdd),document.addEventListener("queue-remove",this.onQueueRemove),document.addEventListener("queue-clear",this.onQueueClear)}disconnectedCallback(){super.disconnectedCallback(),this.unsubMessages?.(),this.unsubCurrent?.(),this.unsubThreads?.(),this.unsubMode?.(),document.removeEventListener("user-send",this.onUserSend),document.removeEventListener("slash-message",this.onSlashMessage),document.removeEventListener("queue-add",this.onQueueAdd),document.removeEventListener("queue-remove",this.onQueueRemove),document.removeEventListener("queue-clear",this.onQueueClear)}updated(){requestAnimationFrame(()=>this.scrollToBottom())}extractAttachments(e){const t=e.tool_calls;return t&&Array.isArray(t.attachments)?t.attachments:[]}mapRole(e){return e.role==="user"?"user":(e.role==="mentor","mentor")}render(){const e=f.getState(),{threads:t,currentThreadId:i}=e,s=this.frozenMessages??e.messages;Kl[sr(e)];const n=i?t.find(o=>o.id===i)??null:null;return r`
      <div class="h-full flex flex-col min-h-0">
        <div
          data-scroll
          class="flex-1 overflow-y-auto px-1 sm:px-4 py-3 min-h-0"
          style="scrollbar-gutter: stable;"
        >
          <!-- Inner column is at least the height of the scroller and uses
               justify-end. Short threads (1-2 messages) get anchored to the
               bottom against the composer (no big white gap on mobile).
               When messages overflow, this column just grows past min-h-full
               and scrolls normally — same pattern ChatGPT/Claude.ai use. -->
          <!-- Reading column: centered, capped at ~736px so a wide window
               doesn't stretch lines edge to edge. Same cap as the composer. -->
          <div class="chat-column min-h-full flex flex-col justify-end gap-7">
            ${n&&s.length?r`<div class="text-center text-xs text-muted -mb-3"><span class="mana-chat-day">${Yu(n.started_at)}</span></div>`:null}
            ${s.length?null:r`<chat-message class="block" .chatRole=${"mentor"} .content=${Vh}></chat-message>`}
            ${s.map(o=>r`
              <chat-message
                class="block"
                data-row-key=${`chat:${o.id}`}
                data-mana-thread=${i}
                .chatRole=${this.mapRole(o)}
                .content=${o.content}
                .attachments=${this.extractAttachments(o)}
                .publisherReferences=${e.rightPaneMode==="publisher"}
              ></chat-message>
            `)}
            ${this.live.map(o=>r`
                <chat-message
                  data-live-id=${o.id}
                  .chatRole=${o.role}
                  .content=${o.content}
                  .attachments=${o.attachments}
                  .pending=${o.role==="mentor"}
                  .publisherReferences=${e.rightPaneMode==="publisher"}
                ></chat-message>
              `)}
            ${this.pending.map(o=>r`
                <div class="opacity-50">
                  <chat-message
                    .chatRole=${"user"}
                    .content=${o.text}
                    .attachments=${o.attachments}
                    .publisherReferences=${e.rightPaneMode==="publisher"}
                  ></chat-message>
                </div>
              `)}
          </div>
        </div>
      </div>
    `}};kn([h()],Qi.prototype,"live",2);kn([h()],Qi.prototype,"pending",2);kn([W("[data-scroll]")],Qi.prototype,"scroller",2);Qi=kn([k("chat-pane")],Qi);async function*Cc(e){{yield*Qu(e);return}}async function*Qu(e){const{t}=await me(async()=>{const{t:g}=await import("./tables-D2emgc0r.js");return{t:g}},__vite__mapDeps([0,1])),{now:i}=await me(async()=>{const{now:g}=await import("./db-DHWx8Fue.js");return{now:g}},[]),{demoChatReply:s,DEMO_GREETING:n}=await me(async()=>{const{demoChatReply:g,DEMO_GREETING:v}=await import("./mana-chat-BDh_LTND.js");return{demoChatReply:g,DEMO_GREETING:v}},__vite__mapDeps([2,3,4,0,1,5,6,7,8,9]));let o=e.threadId??null;if(o==null){const g=i();o=t.threads.insert({title:e.message.replace(/\s+/g," ").slice(0,60)||null,kind:"chat",persona:e.persona??"goals-advisor",tool:e.view?.tool??null,pinned_at:null,focus_goal_id:null,started_at:g,last_msg_at:g,closed_at:null,summary:null,metadata:{claudeSessionId:`demo-${g}`}}).id,t.messages.insert({thread_id:o,role:"mentor",content:n,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:g-1,private:0}),yield{type:"thread",threadId:o}}t.messages.insert({thread_id:o,role:"user",content:e.message,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:i(),private:0});const{text:a,ops:l}=s(e.message),d=g=>new Promise(v=>setTimeout(v,g));await d(250);const u=a.match(/\S+\s*/g)??[a],p=3;for(let g=0;g<u.length&&!e.signal?.aborted;g+=p)yield{type:"text",text:u.slice(g,g+p).join("")},await d(45);l&&(yield{type:"ops",action:l}),t.messages.insert({thread_id:o,role:"mentor",content:a,tool_calls:null,visuals_rendered:null,tokens_in:null,tokens_out:null,created_at:i(),private:0});const m=t.threads.get(o);m&&t.threads.update(o,{last_msg_at:i(),title:m.title||e.message.replace(/\s+/g," ").slice(0,60)||null}),yield{type:"done",tokensIn:null,tokensOut:null}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const tn=rs(class extends vn{constructor(e){if(super(e),e.type!==tr.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in t)t[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(t)}const i=e.element.classList;for(const s of this.st)s in t||(i.remove(s),this.st.delete(s));for(const s in t){const n=!!t[s];n===this.st.has(s)||this.nt?.has(s)||(n?(i.add(s),this.st.add(s)):(i.remove(s),this.st.delete(s)))}return ir}});var Ju=Object.defineProperty,Xu=Object.getOwnPropertyDescriptor,Ce=(e,t,i,s)=>{for(var n=s>1?void 0:s?Xu(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Ju(t,i,n),n};let ge=class extends Pe{constructor(){super(...arguments),this.variant="default",this.size="medium",this.caret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.circle=!1,this.type="button",this.name="",this.value="",this.href="",this.rel="noreferrer noopener"}render(){const e=!!this.href,t=tn({button:!0,[`button--${this.variant}`]:!0,[`button--${this.size}`]:!0,"button--caret":this.caret,"button--disabled":this.disabled,"button--loading":this.loading,"button--pill":this.pill,"button--circle":this.circle}),i=r`
      <span class="button__prefix"><slot name="prefix"></slot></span>
      <slot></slot>
      <span class="button__suffix"><slot name="suffix"></slot></span>
    `;return e?r`<a
        class=${t}
        href=${this.disabled?"javascript:void(0)":this.href}
        target=${this.target??"_self"}
        rel=${this.target?this.rel:""}
        role="button"
        aria-disabled=${this.disabled?"true":"false"}
        >${i}</a
      >`:r`<button
      class=${t}
      type=${this.type}
      name=${this.name}
      value=${this.value}
      ?disabled=${this.disabled}
    >
      ${i}
    </button>`}};ge.styles=Ne`
    :host {
      display: inline-block;
      box-sizing: border-box;
    }
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5em;
      border: 1px solid var(--sc-button-border, #d1d5db);
      border-radius: var(--sc-button-radius, 6px);
      background: var(--sc-button-bg, #ffffff);
      color: var(--sc-button-color, #111827);
      font: inherit;
      font-weight: 500;
      line-height: 1;
      cursor: pointer;
      user-select: none;
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        color 120ms ease,
        box-shadow 120ms ease;
      padding: 0.5em 0.9em;
    }
    .button:hover:not(.button--disabled) {
      background: var(--sc-button-bg-hover, #f3f4f6);
    }
    .button:focus-visible {
      outline: 2px solid var(--sc-button-focus, #2563eb);
      outline-offset: 2px;
    }
    .button--small {
      font-size: 12px;
      padding: 0.35em 0.7em;
    }
    .button--medium {
      font-size: 14px;
    }
    .button--large {
      font-size: 16px;
      padding: 0.6em 1.1em;
    }
    .button--primary {
      background: var(--sc-primary, #2563eb);
      border-color: var(--sc-primary, #2563eb);
      color: #ffffff;
    }
    .button--primary:hover:not(.button--disabled) {
      background: var(--sc-primary-hover, #1d4ed8);
    }
    .button--success {
      background: #16a34a;
      border-color: #16a34a;
      color: #ffffff;
    }
    .button--warning {
      background: #d97706;
      border-color: #d97706;
      color: #ffffff;
    }
    .button--danger {
      background: #dc2626;
      border-color: #dc2626;
      color: #ffffff;
    }
    .button--neutral {
      background: #374151;
      border-color: #374151;
      color: #ffffff;
    }
    .button--text {
      background: transparent;
      border-color: transparent;
      color: var(--sc-primary, #2563eb);
    }
    .button--text:hover:not(.button--disabled) {
      background: rgba(37, 99, 235, 0.08);
    }
    .button--pill {
      border-radius: 9999px;
    }
    .button--circle {
      border-radius: 9999px;
      padding: 0.5em;
      aspect-ratio: 1 / 1;
    }
    .button--caret::after {
      content: "";
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      margin-left: 0.25em;
    }
    .button--loading {
      cursor: wait;
    }
    .button--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .button__prefix,
    .button__suffix {
      display: inline-flex;
      align-items: center;
    }
  `;Ce([b({reflect:!0})],ge.prototype,"variant",2);Ce([b({reflect:!0})],ge.prototype,"size",2);Ce([b({type:Boolean,reflect:!0})],ge.prototype,"caret",2);Ce([b({type:Boolean,reflect:!0})],ge.prototype,"disabled",2);Ce([b({type:Boolean,reflect:!0})],ge.prototype,"loading",2);Ce([b({type:Boolean,reflect:!0})],ge.prototype,"pill",2);Ce([b({type:Boolean,reflect:!0})],ge.prototype,"circle",2);Ce([b()],ge.prototype,"type",2);Ce([b()],ge.prototype,"name",2);Ce([b()],ge.prototype,"value",2);Ce([b()],ge.prototype,"href",2);Ce([b()],ge.prototype,"target",2);Ce([b()],ge.prototype,"rel",2);ge=Ce([k("sc-button")],ge);var Zu=Object.defineProperty,ep=Object.getOwnPropertyDescriptor,cs=(e,t,i,s)=>{for(var n=s>1?void 0:s?ep(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Zu(t,i,n),n};let Zt=class extends Pe{constructor(){super(...arguments),this.open=!1,this.label="",this.noHeader=!1,this.onClose=()=>{this.open=!1},this.onBackdropClick=e=>{e.target===this.dialogEl&&this.hide()}}updated(e){e.has("open")&&(this.open?this.show():this.hide())}show(){this.dialogEl&&(this.dialogEl.open||(this.dialogEl.showModal(),this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0}))))}hide(){this.dialogEl&&this.dialogEl.open&&(this.dialogEl.close(),this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return r`
      <dialog
        @close=${this.onClose}
        @click=${this.onBackdropClick}
        aria-label=${this.label}
      >
        <div class="panel">
          ${this.noHeader?null:r`
                <header class="header">
                  <slot name="label">
                    <span class="title">${this.label}</span>
                  </slot>
                  <button
                    class="close"
                    type="button"
                    aria-label="Close"
                    @click=${()=>this.hide()}
                  >
                    &times;
                  </button>
                </header>
              `}
          <div class="body"><slot></slot></div>
          <footer class="footer"><slot name="footer"></slot></footer>
        </div>
      </dialog>
    `}};Zt.styles=Ne`
    :host {
      display: contents;
    }
    dialog {
      border: none;
      padding: 0;
      border-radius: var(--sc-dialog-radius, 12px);
      /* Honor app theme tokens (set on <html data-theme>). */
      background: var(--surface, #ffffff);
      color: var(--ink, #111827);
      border: 1px solid var(--line, #e5e7eb);
      max-width: min(calc(100vw - 32px), var(--sc-dialog-width, 480px));
      width: 100%;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    }
    dialog::backdrop {
      background: rgba(0, 0, 0, 0.4);
    }
    .panel {
      display: flex;
      flex-direction: column;
      max-height: calc(100vh - 64px);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 14px 16px;
      border-bottom: 1px solid var(--line, #e5e7eb);
    }
    .title {
      font-weight: 600;
      font-size: 15px;
      color: var(--ink, #111827);
    }
    .close {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: var(--muted, inherit);
      padding: 4px 8px;
      border-radius: 4px;
    }
    .close:hover {
      background: var(--hover, rgba(0, 0, 0, 0.06));
      color: var(--ink, inherit);
    }
    .body {
      padding: 16px;
      overflow: auto;
      color: var(--ink, inherit);
    }
    .footer {
      padding: 12px 16px;
      border-top: 1px solid var(--line, #e5e7eb);
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }
    .footer:empty {
      display: none;
    }
  `;cs([b({type:Boolean,reflect:!0})],Zt.prototype,"open",2);cs([b()],Zt.prototype,"label",2);cs([b({attribute:"no-header",type:Boolean})],Zt.prototype,"noHeader",2);cs([W("dialog")],Zt.prototype,"dialogEl",2);Zt=cs([k("sc-dialog")],Zt);var tp=Object.defineProperty,ip=Object.getOwnPropertyDescriptor,$n=(e,t,i,s)=>{for(var n=s>1?void 0:s?ip(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&tp(t,i,n),n};let Ci=class extends Pe{constructor(){super(...arguments),this.active=!1,this.placement="bottom-start",this.distance=4}render(){return r`
      <div class="popup-wrapper">
        <slot name="anchor"></slot>
        <div
          class="popup"
          data-placement=${this.placement}
          style=${`margin: ${this.distance}px;`}
        >
          <slot></slot>
        </div>
      </div>
    `}};Ci.styles=Ne`
    :host {
      display: contents;
    }
    .popup-wrapper {
      position: relative;
      display: inline-block;
    }
    .popup {
      position: absolute;
      z-index: 1000;
      visibility: hidden;
    }
    :host([active]) .popup {
      visibility: visible;
    }
    .popup[data-placement="bottom-start"] {
      top: 100%;
      left: 0;
    }
    .popup[data-placement="bottom-end"] {
      top: 100%;
      right: 0;
    }
    .popup[data-placement="bottom"] {
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
    }
    .popup[data-placement="top-start"] {
      bottom: 100%;
      left: 0;
    }
    .popup[data-placement="top-end"] {
      bottom: 100%;
      right: 0;
    }
    .popup[data-placement="top"] {
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
    }
    .popup[data-placement="left"] {
      right: 100%;
      top: 50%;
      transform: translateY(-50%);
    }
    .popup[data-placement="right"] {
      left: 100%;
      top: 50%;
      transform: translateY(-50%);
    }
    .popup[data-placement="left-start"] {
      right: 100%;
      top: 0;
    }
    .popup[data-placement="left-end"] {
      right: 100%;
      bottom: 0;
    }
    .popup[data-placement="right-start"] {
      left: 100%;
      top: 0;
    }
    .popup[data-placement="right-end"] {
      left: 100%;
      bottom: 0;
    }
  `;$n([b({type:Boolean,reflect:!0})],Ci.prototype,"active",2);$n([b()],Ci.prototype,"placement",2);$n([b({type:Number})],Ci.prototype,"distance",2);Ci=$n([k("sc-popup")],Ci);var sp=Object.defineProperty,np=Object.getOwnPropertyDescriptor,di=(e,t,i,s)=>{for(var n=s>1?void 0:s?np(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&sp(t,i,n),n};let yt=class extends Pe{constructor(){super(...arguments),this.open=!1,this.placement="bottom-start",this.distance=4,this.stayOpenOnSelect=!1,this.disabled=!1,this.onTriggerClick=e=>{e.stopPropagation(),this.toggle()},this.onDocMouseDown=e=>{this.open&&(this.contains(e.target)||this.hide())},this.onDocKeydown=e=>{this.open&&e.key==="Escape"&&this.hide()},this.onSelect=()=>{this.stayOpenOnSelect||this.hide()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-show",{bubbles:!0,composed:!0}))))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})),queueMicrotask(()=>this.dispatchEvent(new CustomEvent("sc-after-hide",{bubbles:!0,composed:!0}))))}toggle(){this.open?this.hide():this.show()}render(){return r`
      <sc-popup
        ?active=${this.open}
        placement=${this.placement}
        distance=${this.distance}
      >
        <span
          slot="anchor"
          @click=${this.onTriggerClick}
          style="display:inline-flex"
        >
          <slot name="trigger"></slot>
        </span>
        <div class="panel" @sc-select=${this.onSelect}>
          <slot></slot>
        </div>
      </sc-popup>
    `}};yt.styles=Ne`
    :host {
      display: inline-block;
    }
  `;di([b({type:Boolean,reflect:!0})],yt.prototype,"open",2);di([b()],yt.prototype,"placement",2);di([b({type:Number})],yt.prototype,"distance",2);di([b({type:Boolean,attribute:"stay-open-on-select"})],yt.prototype,"stayOpenOnSelect",2);di([b({type:Boolean})],yt.prototype,"disabled",2);di([W("sc-popup")],yt.prototype,"popup",2);yt=di([k("sc-dropdown")],yt);var op=Object.getOwnPropertyDescriptor,rp=(e,t,i,s)=>{for(var n=s>1?void 0:s?op(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=a(n)||n);return n};let Oo=class extends Pe{constructor(){super(...arguments),this.onClick=e=>{const t=e.composedPath().find(i=>i.tagName?.toLowerCase()==="sc-menu-item");!t||t.disabled||this.dispatchEvent(new CustomEvent("sc-select",{bubbles:!0,composed:!0,detail:{item:t}}))},this.onKeydown=e=>{const t=this.items().filter(n=>!n.disabled);if(!t.length)return;const i=document.activeElement,s=i?t.indexOf(i):-1;e.key==="ArrowDown"?(e.preventDefault(),t[(s+1)%t.length]?.focus()):e.key==="ArrowUp"?(e.preventDefault(),t[(s-1+t.length)%t.length]?.focus()):(e.key==="Enter"||e.key===" ")&&i&&i.tagName.toLowerCase()==="sc-menu-item"&&(e.preventDefault(),i.click())}}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menu"),this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.onClick),this.removeEventListener("keydown",this.onKeydown)}items(){return Array.from(this.querySelectorAll("sc-menu-item"))}render(){return r`<slot></slot>`}};Oo.styles=Ne`
    :host {
      display: block;
      background: var(--sc-menu-bg, #ffffff);
      border: 1px solid var(--sc-menu-border, #e5e7eb);
      border-radius: var(--sc-menu-radius, 6px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      padding: 4px;
      min-width: 160px;
    }
  `;Oo=rp([k("sc-menu")],Oo);var ap=Object.defineProperty,lp=Object.getOwnPropertyDescriptor,ds=(e,t,i,s)=>{for(var n=s>1?void 0:s?lp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ap(t,i,n),n};let ei=class extends Pe{constructor(){super(...arguments),this.type="normal",this.value="",this.checked=!1,this.disabled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","menuitem"),this.hasAttribute("tabindex")||this.setAttribute("tabindex","0")}render(){return r`
      <span class="check" aria-hidden="true"></span>
      <slot name="prefix"></slot>
      <span class="label"><slot></slot></span>
      <slot name="suffix"></slot>
    `}};ei.styles=Ne`
    :host {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1.3;
      color: var(--sc-menu-color, #111827);
      outline: none;
    }
    :host(:hover:not([disabled])),
    :host(:focus-visible:not([disabled])) {
      background: var(--sc-menu-hover, #f3f4f6);
    }
    :host([disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .label {
      flex: 1;
    }
    .check {
      width: 12px;
      display: inline-block;
      text-align: center;
    }
    :host([type="checkbox"]) .check::before {
      content: "";
    }
    :host([type="checkbox"][checked]) .check::before {
      content: "✓";
    }
  `;ds([b({reflect:!0})],ei.prototype,"type",2);ds([b({reflect:!0})],ei.prototype,"value",2);ds([b({type:Boolean,reflect:!0})],ei.prototype,"checked",2);ds([b({type:Boolean,reflect:!0})],ei.prototype,"disabled",2);ei=ds([k("sc-menu-item")],ei);var cp=Object.defineProperty,dp=Object.getOwnPropertyDescriptor,ne=(e,t,i,s)=>{for(var n=s>1?void 0:s?dp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&cp(t,i,n),n};let Q=class extends Pe{constructor(){super(...arguments),this.value="",this.type="text",this.size="medium",this.placeholder="",this.label="",this.helpText="",this.name="",this.disabled=!1,this.readonly=!1,this.required=!1,this.clearable=!1,this.passwordToggle=!1,this.autocomplete="",this.pattern="",this.passwordVisible=!1,this.onInput=e=>{this.value=e.target.value,this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0}))},this.onChange=()=>{this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onFocus=()=>this.dispatchEvent(new CustomEvent("sc-focus",{bubbles:!0,composed:!0})),this.onBlur=()=>this.dispatchEvent(new CustomEvent("sc-blur",{bubbles:!0,composed:!0})),this.onClear=()=>{this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-input",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))}}focus(e){this.input?.focus(e)}blur(){this.input?.blur()}select(){this.input?.select()}render(){const e=this.type==="password"&&this.passwordVisible?"text":this.type;return r`
      <div class="form-control">
        ${this.label?r`<label class="label" @click=${()=>this.focus()}
              >${this.label}</label
            >`:null}
        <div
          class=${tn({input:!0,[`input--${this.size}`]:!0,"input--disabled":this.disabled})}
        >
          <slot name="prefix"></slot>
          <input
            .value=${this.value}
            type=${e}
            placeholder=${this.placeholder}
            name=${this.name}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            autocomplete=${this.autocomplete}
            minlength=${this.minlength??""}
            maxlength=${this.maxlength??""}
            pattern=${this.pattern}
            @input=${this.onInput}
            @change=${this.onChange}
            @focus=${this.onFocus}
            @blur=${this.onBlur}
          />
          ${this.clearable&&this.value&&!this.disabled?r`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          ${this.type==="password"&&this.passwordToggle?r`<button
                type="button"
                class="icon-btn"
                aria-label="Toggle visibility"
                @click=${()=>this.passwordVisible=!this.passwordVisible}
              >
                ${this.passwordVisible?"🙈":"👁"}
              </button>`:null}
          <slot name="suffix"></slot>
        </div>
        ${this.helpText?r`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};Q.styles=Ne`
    :host {
      display: block;
    }
    .form-control {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      font-size: 13px;
      color: var(--sc-input-label, #374151);
    }
    .help-text {
      font-size: 12px;
      color: var(--sc-input-help, #6b7280);
    }
    .input {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--sc-input-border, #d1d5db);
      border-radius: 6px;
      background: var(--sc-input-bg, #ffffff);
      padding: 0 8px;
      transition: border-color 120ms ease, box-shadow 120ms ease;
    }
    .input--small {
      min-height: 28px;
      font-size: 12px;
    }
    .input--medium {
      min-height: 34px;
      font-size: 14px;
    }
    .input--large {
      min-height: 40px;
      font-size: 16px;
    }
    .input:focus-within {
      border-color: var(--sc-primary, #2563eb);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }
    .input--disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      color: inherit;
      font: inherit;
      padding: 4px 0;
      min-width: 0;
    }
    .icon-btn {
      border: none;
      background: none;
      cursor: pointer;
      padding: 2px 4px;
      color: inherit;
      opacity: 0.6;
    }
    .icon-btn:hover {
      opacity: 1;
    }
  `;ne([b()],Q.prototype,"value",2);ne([b()],Q.prototype,"type",2);ne([b()],Q.prototype,"size",2);ne([b()],Q.prototype,"placeholder",2);ne([b()],Q.prototype,"label",2);ne([b({attribute:"help-text"})],Q.prototype,"helpText",2);ne([b()],Q.prototype,"name",2);ne([b({type:Boolean,reflect:!0})],Q.prototype,"disabled",2);ne([b({type:Boolean,reflect:!0})],Q.prototype,"readonly",2);ne([b({type:Boolean,reflect:!0})],Q.prototype,"required",2);ne([b({type:Boolean})],Q.prototype,"clearable",2);ne([b({type:Boolean,attribute:"password-toggle"})],Q.prototype,"passwordToggle",2);ne([b()],Q.prototype,"autocomplete",2);ne([b({type:Number})],Q.prototype,"minlength",2);ne([b({type:Number})],Q.prototype,"maxlength",2);ne([b()],Q.prototype,"pattern",2);ne([h()],Q.prototype,"passwordVisible",2);ne([W("input")],Q.prototype,"input",2);Q=ne([k("sc-input")],Q);var hp=Object.defineProperty,up=Object.getOwnPropertyDescriptor,Fe=(e,t,i,s)=>{for(var n=s>1?void 0:s?up(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&hp(t,i,n),n};let Te=class extends Pe{constructor(){super(...arguments),this.value="",this.placeholder="",this.size="medium",this.label="",this.helpText="",this.name="",this.disabled=!1,this.clearable=!1,this.open=!1,this.displayLabel="",this.onDocMouseDown=e=>{this.open&&(this.contains(e.target)||this.close())},this.onDocKeydown=e=>{this.open&&e.key==="Escape"&&(this.close(),this.combobox?.focus())},this.onListboxClick=e=>{const i=e.composedPath().find(s=>s.tagName?.toLowerCase()==="sc-option");!i||i.disabled||(this.value=i.value,this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0})),this.close(),this.combobox?.focus())},this.onClear=e=>{e.stopPropagation(),this.value="",this.dispatchEvent(new CustomEvent("sc-clear",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sc-change",{bubbles:!0,composed:!0}))},this.onComboKeydown=e=>{(e.key==="Enter"||e.key===" "||e.key==="ArrowDown")&&(e.preventDefault(),this.open=!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocMouseDown),document.addEventListener("keydown",this.onDocKeydown),queueMicrotask(()=>this.syncSelection())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocMouseDown),document.removeEventListener("keydown",this.onDocKeydown)}updated(e){e.has("value")&&this.syncSelection()}options(){return Array.from(this.querySelectorAll("sc-option"))}syncSelection(){let e="";for(const t of this.options()){const i=t.value===this.value;t.selected=i,i&&(e=t.getTextLabel())}this.displayLabel=e}toggle(){this.disabled||(this.open=!this.open)}close(){this.open=!1}render(){const e=!!this.value;return r`
      <div class="form-control">
        ${this.label?r`<label class="label">${this.label}</label>`:null}
        <div
          class=${tn({combobox:!0,[`combobox--${this.size}`]:!0})}
          tabindex=${this.disabled?"-1":"0"}
          role="combobox"
          aria-expanded=${this.open?"true":"false"}
          aria-haspopup="listbox"
          @click=${this.toggle}
          @keydown=${this.onComboKeydown}
        >
          <span
            class=${tn({display:!0,placeholder:!e})}
          >
            ${e?this.displayLabel:this.placeholder}
          </span>
          ${this.clearable&&e?r`<button
                type="button"
                class="icon-btn"
                aria-label="Clear"
                @click=${this.onClear}
              >
                &times;
              </button>`:null}
          <span class="caret"></span>
        </div>
        ${this.open?r`<div
              class="listbox"
              role="listbox"
              @click=${this.onListboxClick}
            >
              <slot></slot>
            </div>`:r`<div hidden><slot></slot></div>`}
        ${this.helpText?r`<small class="help-text">${this.helpText}</small>`:null}
      </div>
    `}};Te.styles=Ne`
    :host {
      display: block;
      position: relative;
    }
    .form-control {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .label {
      font-size: 13px;
      color: var(--sc-input-label, #374151);
    }
    .help-text {
      font-size: 12px;
      color: var(--sc-input-help, #6b7280);
    }
    .combobox {
      display: flex;
      align-items: center;
      gap: 6px;
      border: 1px solid var(--sc-input-border, #d1d5db);
      border-radius: 6px;
      background: var(--sc-input-bg, #ffffff);
      padding: 0 8px;
      cursor: pointer;
      user-select: none;
      min-height: 34px;
      font-size: 14px;
    }
    .combobox--small {
      min-height: 28px;
      font-size: 12px;
    }
    .combobox--large {
      min-height: 40px;
      font-size: 16px;
    }
    .combobox:focus-visible {
      outline: none;
      border-color: var(--sc-primary, #2563eb);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
    }
    .display {
      flex: 1;
      padding: 4px 0;
      color: inherit;
    }
    .placeholder {
      color: #9ca3af;
    }
    .caret {
      width: 0;
      height: 0;
      border-left: 4px solid transparent;
      border-right: 4px solid transparent;
      border-top: 4px solid currentColor;
      opacity: 0.6;
    }
    .listbox {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      margin-top: 4px;
      background: var(--sc-menu-bg, #ffffff);
      border: 1px solid var(--sc-menu-border, #e5e7eb);
      border-radius: 6px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
      padding: 4px;
      z-index: 1000;
      max-height: 240px;
      overflow: auto;
    }
    .icon-btn {
      border: none;
      background: none;
      cursor: pointer;
      padding: 2px 4px;
      color: inherit;
      opacity: 0.6;
    }
    .icon-btn:hover {
      opacity: 1;
    }
  `;Fe([b()],Te.prototype,"value",2);Fe([b()],Te.prototype,"placeholder",2);Fe([b()],Te.prototype,"size",2);Fe([b()],Te.prototype,"label",2);Fe([b({attribute:"help-text"})],Te.prototype,"helpText",2);Fe([b()],Te.prototype,"name",2);Fe([b({type:Boolean,reflect:!0})],Te.prototype,"disabled",2);Fe([b({type:Boolean})],Te.prototype,"clearable",2);Fe([b({type:Boolean,reflect:!0})],Te.prototype,"open",2);Fe([h()],Te.prototype,"displayLabel",2);Fe([W(".combobox")],Te.prototype,"combobox",2);Te=Fe([k("sc-select")],Te);var pp=Object.defineProperty,mp=Object.getOwnPropertyDescriptor,hs=(e,t,i,s)=>{for(var n=s>1?void 0:s?mp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&pp(t,i,n),n};let ti=class extends Pe{constructor(){super(...arguments),this.value="",this.disabled=!1,this.selected=!1,this.current=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option")}getTextLabel(){return(this.textContent??"").trim()}render(){return r`
      <slot name="prefix"></slot>
      <slot></slot>
      <slot name="suffix"></slot>
    `}};ti.styles=Ne`
    :host {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      cursor: pointer;
      font-size: 14px;
      border-radius: 4px;
      color: var(--sc-option-color, #111827);
    }
    :host(:hover:not([disabled])),
    :host([current]) {
      background: var(--sc-option-hover, #f3f4f6);
    }
    :host([selected]) {
      background: var(--sc-option-selected, #e0e7ff);
      font-weight: 500;
    }
    :host([disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;hs([b()],ti.prototype,"value",2);hs([b({type:Boolean,reflect:!0})],ti.prototype,"disabled",2);hs([b({type:Boolean,reflect:!0})],ti.prototype,"selected",2);hs([b({type:Boolean,reflect:!0})],ti.prototype,"current",2);ti=hs([k("sc-option")],ti);var fp=Object.defineProperty,gp=Object.getOwnPropertyDescriptor,hi=(e,t,i,s)=>{for(var n=s>1?void 0:s?gp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&fp(t,i,n),n};let xt=class extends Pe{constructor(){super(...arguments),this.content="",this.placement="top",this.disabled=!1,this.trigger="hover focus",this.distance=6,this.open=!1,this.onEnter=e=>{const t=this.triggers();e.type.startsWith("mouse")&&t.has("hover")?this.show():e.type.startsWith("focus")&&t.has("focus")&&this.show()},this.onLeave=e=>{const t=this.triggers();e.type.startsWith("mouse")&&t.has("hover")?this.hide():e.type.startsWith("focus")&&t.has("focus")&&this.hide()},this.onClick=()=>{this.triggers().has("click")&&(this.open?this.hide():this.show())}}triggers(){return new Set(this.trigger.split(" ").filter(Boolean))}connectedCallback(){super.connectedCallback(),this.addEventListener("mouseenter",this.onEnter),this.addEventListener("mouseleave",this.onLeave),this.addEventListener("focusin",this.onEnter),this.addEventListener("focusout",this.onLeave),this.addEventListener("click",this.onClick)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.onEnter),this.removeEventListener("mouseleave",this.onLeave),this.removeEventListener("focusin",this.onEnter),this.removeEventListener("focusout",this.onLeave),this.removeEventListener("click",this.onClick)}show(){this.disabled||this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("sc-show",{bubbles:!0,composed:!0})))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("sc-hide",{bubbles:!0,composed:!0})))}render(){return r`
      <sc-popup
        ?active=${this.open&&!this.disabled}
        placement=${this.placement}
        distance=${this.distance}
      >
        <span slot="anchor"><slot></slot></span>
        <div class="tooltip" role="tooltip">${this.content}</div>
      </sc-popup>
    `}};xt.styles=Ne`
    :host {
      display: contents;
    }
    .tooltip {
      background: var(--sc-tooltip-bg, #111827);
      color: var(--sc-tooltip-color, #ffffff);
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 4px;
      max-width: 240px;
      pointer-events: none;
      white-space: nowrap;
    }
  `;hi([b()],xt.prototype,"content",2);hi([b()],xt.prototype,"placement",2);hi([b({type:Boolean,reflect:!0})],xt.prototype,"disabled",2);hi([b()],xt.prototype,"trigger",2);hi([b({type:Number})],xt.prototype,"distance",2);hi([b({type:Boolean,reflect:!0})],xt.prototype,"open",2);xt=hi([k("sc-tooltip")],xt);function Ec(){return navigator.audioSession}let Wi=0,Lo="auto";function yy(){const e=Ec();e&&(Wi?Lo="playback":e.type="playback")}async function Dc(e){const t=Ec();t&&!Wi&&(Lo=t.type,t.type="play-and-record"),Wi++;const i=()=>{Wi--,t&&!Wi&&(t.type=Lo)};try{const s=await e();let n=!1;return{stream:s,close(){if(!n){n=!0;for(const o of s.getTracks())o.stop();i()}}}}catch(s){throw i(),s}}const Rn={echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},Ro="mana.mic_device_id";function Ac(){try{return localStorage.getItem(Ro)??""}catch{return""}}function bp(e){try{e?localStorage.setItem(Ro,e):localStorage.removeItem(Ro)}catch{}}function vp(){return Dc(yp)}async function yp(){const e=Ac();if(e){const n=await navigator.mediaDevices.getUserMedia({audio:{...Rn,deviceId:{exact:e}}}).catch(()=>null);if(n)return n}const t=await navigator.mediaDevices.getUserMedia({audio:Rn});if(!sc(t.getAudioTracks()[0]?.label??""))return t;const i=ch(await navigator.mediaDevices.enumerateDevices().catch(()=>[]));if(!i)return t;const s=await navigator.mediaDevices.getUserMedia({audio:{...Rn,deviceId:{exact:i}}}).catch(()=>null);return s?(t.getTracks().forEach(n=>n.stop()),s):t}class Mc{constructor(){this.ctx=null,this.mic=null,this.source=null,this.node=null,this.chunks=[],this.held=0,this.rate=48e3,this.opening=null,this.released=0}get active(){return!!this.ctx}start(t={}){return this.ctx?Promise.resolve():this.opening??=this.open(t).finally(()=>{this.opening=null})}async open(t){const i=this.released,s=await vp();let n;try{const a=window.AudioContext||window.webkitAudioContext;n=new a}catch(a){throw s.close(),a}if(await Promise.race([n.resume().catch(()=>{}),new Promise(a=>setTimeout(a,1e3))]),i!==this.released){s.close(),await n.close().catch(()=>{});return}this.chunks=[],this.held=0,this.rate=n.sampleRate;const o=t.keepSeconds?t.keepSeconds*n.sampleRate:1/0;this.ctx=n,this.mic=s;try{const a=this.source=n.createMediaStreamSource(s.stream),l=this.node=n.createScriptProcessor(4096,1,1),d=new rh;l.onaudioprocess=u=>{const p=new Float32Array(u.inputBuffer.getChannelData(0));for(this.chunks.push(p),this.held+=p.length;this.held-this.chunks[0].length>=o;)this.held-=this.chunks.shift().length;let m=0;for(const v of p)m+=v*v;const g=Math.sqrt(m/p.length);t.level?.(Math.min(1,g*12)),d.feed(g,p.length/n.sampleRate*1e3)&&t.pause?.()},a.connect(l),l.connect(n.destination)}catch(a){throw await this.release(),a}}async stop(t=Vr){const i=this.chunks,s=this.rate,n=this.mic?.stream.getAudioTracks()[0]?.label??"";return await this.release(),la(i,s,n,t)}snapshot(t,i=Vr){if(!this.ctx)return null;const s=t*this.rate,n=[];let o=0;for(let a=this.chunks.length-1;a>=0&&o<s;a--)n.unshift(this.chunks[a]),o+=this.chunks[a].length;return la(n,this.rate,this.mic?.stream.getAudioTracks()[0]?.label??"",i)}async cancel(){await this.release()}async release(){this.released++,this.node&&(this.node.onaudioprocess=null),this.node?.disconnect(),this.source?.disconnect(),this.mic?.close();const t=this.ctx;this.ctx=null,this.node=null,this.source=null,this.mic=null,this.chunks=[],this.held=0,await t?.close().catch(()=>{})}}function la(e,t,i,s){const n=e.reduce((l,d)=>l+d.length,0);if(n<t*.3)return null;const o=new Float32Array(n);let a=0;for(const l of e)o.set(l,a),a+=l.length;return lh(o)?{silent:!0,mic:i}:{wav:s(ah(o,t,Gr),Gr)}}var xp=Object.defineProperty,wp=Object.getOwnPropertyDescriptor,Pc=(e,t,i,s)=>{for(var n=s>1?void 0:s?wp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&xp(t,i,n),n};let No=class extends S{constructor(){super(...arguments),this.items=[]}onRemove(e){this.dispatchEvent(new CustomEvent("remove",{detail:{localId:e},bubbles:!0,composed:!0}))}isPdf(e){return e.file?.type==="application/pdf"||(e.dataUrl?.startsWith("data:application/pdf")??!1)||(e.url?.endsWith(".pdf")??!1)}isSheet(e){return/\.(xlsx|xls|csv)$/i.test(e.file?.name??"")||/\.(xlsx|xls|csv)$/i.test(e.url??"")}render(){return this.items.length?r`
      <div class="flex flex-wrap gap-2 px-3 py-2 border-t border-line bg-bg">
        ${this.items.map(e=>r`
            <div
              class="relative w-16 h-16 rounded border border-line overflow-hidden bg-surface ${e.uploaded?"":"opacity-60"}"
              title="${e.file?.name??(e.ephemeral?"ephemeral (pasted)":"persistent")}"
            >
              ${this.isPdf(e)?r`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-red-500/80">
                    <span class="text-lg leading-none">📄</span><span class="text-[9px] font-semibold">PDF</span>
                  </div>`:this.isSheet(e)?r`<div class="w-full h-full flex flex-col items-center justify-center gap-0.5 text-green-600/80">
                    <span class="text-lg leading-none">📊</span><span class="text-[9px] font-semibold">SHEET</span>
                  </div>`:r`<img src="${e.dataUrl||e.url||""}" alt="" class="w-full h-full object-cover" />`}
              ${e.uploaded?null:r`<div
                    class="absolute inset-0 flex items-center justify-center text-[10px] text-muted bg-bg/40"
                  >
                    …
                  </div>`}
              <button
                type="button"
                class="absolute top-0 right-0 w-5 h-5 flex items-center justify-center text-xs text-ink bg-bg/80 hover:bg-red-500/80 hover:text-white rounded-bl"
                aria-label="Remove"
                @click=${()=>this.onRemove(e.localId)}
              >
                ×
              </button>
            </div>
          `)}
      </div>
    `:r``}};Pc([b({type:Array})],No.prototype,"items",2);No=Pc([k("attachment-tray")],No);var kp=Object.defineProperty,$p=Object.getOwnPropertyDescriptor,ke=(e,t,i,s)=>{for(var n=s>1?void 0:s?$p(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&kp(t,i,n),n};const Ic="mana.chat-topics";function _c(){try{return JSON.parse(localStorage.getItem(Ic)||"{}")}catch{return{}}}function ca(e){return _c()[e]}function da(e,t){const i=_c();i[e]=t;const s=Object.keys(i);for(const n of s.slice(0,Math.max(0,s.length-300)))delete i[n];try{localStorage.setItem(Ic,JSON.stringify(i))}catch{}}const Sp=["**Slash commands**","","_Run locally — never sent through the chat:_","- `/help` — this list","- `/clear` or `/new` — start a fresh thread on the current persona","- `/stop` or `/cancel` — force-stop the current turn and drop anything queued","- `/mana [message]` — open a new Workshop thread (owner only). With a message, sends it as the first turn.","- `/goals [message]` — open a new Goals advisor thread. With a message, sends it as the first turn.","- `/grocery [message]` — open a new Grocery keeper thread. Household grocery + pantry helper, shared with your household.","- `/model sonnet|opus|haiku` — switch the chat model (persists in settings)","","_Pass-through — the agent recognizes these and changes mode:_","- `/review` — weekly close ritual (Friday)","- `/standup` — Monday goal-setting","","Tip: `/mana fix the goals filter` switches to Workshop AND sends in one shot — useful when you're inside an app and want Workshop to work on it without leaving the view.","","Just type one and hit Enter."].join(`
`);function ha(){return globalThis.crypto?.randomUUID?.()??`att_${Date.now()}_${Math.random().toString(36).slice(2)}`}const Tp=/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i;function ua(e){const t=e.type||"";return t.startsWith("image/")||t==="application/pdf"||t==="text/csv"||t==="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"||t==="application/vnd.ms-excel"?!0:Tp.test(e.name)}function Cp(e){return new Promise((t,i)=>{const s=new FileReader;s.onload=()=>t(String(s.result)),s.onerror=()=>i(s.error),s.readAsDataURL(e)})}function Ep(e){const t=Wl.map(i=>({id:i.id,label:i.label,short:i.short}));return t.some(i=>i.id===e)||t.push({id:e,label:e,short:e}),t}let be=class extends S{constructor(){super(...arguments),this.text="",this.attachments=[],this.sending=!1,this.showUsage=!1,this.usage=[],this.turnsCompleted=0,this.model=Us(f.getState().settings["cockpit.mentor_model"]),this.inputFocused=!1,this.dictation="off",this.dictationNote="",this.recorder=new Mc,this.takeTimer=null,this.quote=null,this.quotePrevThread=null,this.pendingTopic=null,this.prevThreadId=null,this.onAsk=e=>{const t=e.detail?.text?.trim();t&&(this.text=t,this.send())},this.onQuoteRequest=e=>{const t=e.detail,i=t?.text?.trim().slice(0,4e3);if(!i)return;const s=t.topic||void 0,n=f.getState().currentThreadId;this.quotePrevThread=null,s&&n!=null&&ca(n)!==s&&(this.quotePrevThread=n,f.getState().selectThread(null)),this.quote={text:i,from:t.from||"the open tool",range:null,topic:s},this.updateComplete.then(()=>this.textarea?.focus())},this.continuePrevious=()=>{const e=this.quotePrevThread;this.quotePrevThread=null,e!=null&&f.getState().selectThread(e),this.updateComplete.then(()=>this.textarea?.focus())},this.onSelection=()=>{const e=document.activeElement;if(e instanceof HTMLTextAreaElement&&e.closest("publisher-editor")){const d=e.selectionStart??0,u=e.selectionEnd??d,p=e.value.slice(d,u).trim().slice(0,4e3);if(!p){this.quote=null;return}const m=e.matches("[data-draft-body]")?"the Publisher draft":"the Publisher first comment";if(p===this.quote?.text&&m===this.quote.from)return;this.quote={text:p,from:m,range:null};return}const t=document.getSelection(),i=t?.anchorNode,s=i instanceof Element?i:i?.parentElement,n=s?.closest(".notes-prose"),o=n?null:s?.closest("chat-message");if(!t||!n&&!o)return;const a=t.toString().trim().slice(0,4e3);if(t.isCollapsed||!a||!t.rangeCount){this.quote=null;return}let l;if(n){const d=n.firstElementChild?.textContent?.trim().slice(0,120)??"";l=d?`the note "${d}"`:"the note"}else l=o.chatRole==="user"?"my earlier message":"your reply";this.quote={text:a,from:l,range:t.getRangeAt(0).cloneRange()}},this.onGlobalKeyDown=e=>{(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.key==="n"||e.key==="N")&&(e.preventDefault(),this.startNewChat())},this.startNewChat=()=>{f.getState().selectThread(null),this.updateComplete.then(()=>this.textarea?.focus())},this.onChatAttach=e=>{const i=e.detail?.files??[];(async()=>{for(const s of i)await this.uploadFile(s,!1)})()},this.onDictateKey=e=>{if(e.key==="Escape"&&(this.dictation==="listening"||this.dictation==="opening")){e.preventDefault(),e.stopImmediatePropagation(),this.cancelDictation();return}const t=Ot(f.getState().settings?.[Vs])??Ot(Gs);e.repeat||!ar(t,e)||(e.preventDefault(),e.stopImmediatePropagation(),this.dictation==="off"&&document.dispatchEvent(new CustomEvent("mana-reveal-chat")),this.toggleDictation())},this.queue=[]}connectedCallback(){super.connectedCallback(),this.unsubCurrent=N(this,f,e=>e.currentThreadId),this.prevThreadId=f.getState().currentThreadId,f.subscribe(e=>{e.currentThreadId!==this.prevThreadId&&(this.prevThreadId=e.currentThreadId,this.attachments=[],this.usage=[],this.turnsCompleted=0,this.showUsage=!1);const t=Us(e.settings["cockpit.mentor_model"]);t!==this.model&&(this.model=t)}),document.addEventListener("chat-attach",this.onChatAttach),document.addEventListener("keydown",this.onGlobalKeyDown),document.addEventListener("mana-new-chat",this.startNewChat),document.addEventListener("keydown",this.onDictateKey,!0),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("select",this.onSelection,!0),document.addEventListener("mana-chat-quote",this.onQuoteRequest),document.addEventListener("mana-chat-ask",this.onAsk)}disconnectedCallback(){super.disconnectedCallback(),this.unsubCurrent?.(),document.removeEventListener("chat-attach",this.onChatAttach),document.removeEventListener("keydown",this.onGlobalKeyDown),document.removeEventListener("mana-new-chat",this.startNewChat),document.removeEventListener("keydown",this.onDictateKey,!0),this.takeTimer&&clearTimeout(this.takeTimer),this.recorder.cancel(),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("select",this.onSelection,!0),document.removeEventListener("mana-chat-quote",this.onQuoteRequest),document.removeEventListener("mana-chat-ask",this.onAsk)}updated(e){super.updated?.(e),!(!e.has("quote")||typeof CSS>"u"||!("highlights"in CSS))&&(this.quote?.range?CSS.highlights.set("chat-quote",new Highlight(this.quote.range)):CSS.highlights.delete("chat-quote"))}async uploadFile(e,t){const i=await Cp(e),s={localId:ha(),file:e,dataUrl:i,uploaded:!1,ephemeral:t};this.attachments=[...this.attachments,s];try{const n=await qe.uploads.upload(i,t,e.name);this.attachments=this.attachments.map(o=>o.localId===s.localId?{...o,uploaded:!0,path:n.path,url:n.url}:o)}catch(n){console.warn("[composer] upload failed",n),this.attachments=this.attachments.filter(o=>o.localId!==s.localId)}}onAttachClick(){this.fileInput?.click()}async onFilesChosen(e){const t=e.target,i=Array.from(t.files??[]);for(const s of i)await this.uploadFile(s,!1);t.value=""}async onPaste(e){const t=e.clipboardData?.items??[],i=[];for(const s of Array.from(t))if(s.kind==="file"){const n=s.getAsFile();n&&ua(n)&&i.push(n)}if(i.length){e.preventDefault();for(const s of i)await this.uploadFile(s,!1)}}onDragOver(e){!e.dataTransfer||!Array.from(e.dataTransfer.items).some(i=>i.kind==="file")||(e.preventDefault(),e.dataTransfer.dropEffect="copy")}async onDrop(e){const t=Array.from(e.dataTransfer?.files??[]).filter(ua);if(t.length){e.preventDefault();for(const i of t)await this.uploadFile(i,!1)}}onTrayRemove(e){const t=e.detail.localId;this.attachments=this.attachments.filter(i=>i.localId!==t)}async toggleDictation(){if(this.dictation==="listening")return this.finishDictation();if(this.dictation==="off"){this.dictationNote="",this.dictation="opening";try{await this.recorder.start()}catch{this.dictation="off",this.dictationNote="The mic is blocked or unavailable.";return}this.dictation!=="opening"||!this.recorder.active||(this.dictation="listening",this.takeTimer=setTimeout(()=>void this.finishDictation(),ic))}}async finishDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing";try{const e=await this.recorder.stop();if(this.dictation!=="writing")return;if(e&&"silent"in e){this.dictationNote=nc(e.mic);return}const t=e?await oc(e.wav):"";if(this.dictation!=="writing")return;if(!t){this.dictationNote="Didn't catch that. Try again.";return}this.insertText(t)}catch{this.dictationNote="Couldn't write that down. Try again."}finally{this.dictation==="writing"&&(this.dictation="off")}}async cancelDictation(){this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="off",await this.recorder.cancel()}insertText(e){const t=this.textarea,i=this.text,s=t&&document.activeElement===t?t.selectionStart:i.length,n=t&&document.activeElement===t?t.selectionEnd:i.length,o=i.slice(0,s),a=i.slice(n),l=o&&!/\s$/.test(o)?" ":"",d=a&&!/^\s/.test(a)?" ":"";this.text=o+l+e+d+a;const u=(o+l+e).length;this.updateComplete.then(()=>{this.textarea&&(this.textarea.focus(),this.textarea.setSelectionRange(u,u),this.textarea.style.height="auto",this.textarea.style.height=`${Math.min(this.textarea.scrollHeight,240)}px`,this.textarea.style.overflowY=this.textarea.scrollHeight>240?"auto":"hidden")})}dictationPlaceholder(){const e=Vi(f.getState().settings?.[Vs]??Gs);return this.dictation==="opening"?"Opening the mic…":this.dictation==="listening"?`Listening… ${e} to finish, Esc to cancel`:this.dictation==="writing"?"Writing it down…":this.dictationNote||"Type / for commands"}onVoiceToggle(){this.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onInput(e){const t=e.target;this.text=t.value,this.dictationNote="",t.style.height="auto",t.style.height=`${Math.min(t.scrollHeight,240)}px`,t.style.overflowY=t.scrollHeight>240?"auto":"hidden"}onKeyDown(e){e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send())}async handleSlash(e){const[t,...i]=e.slice(1).trim().split(/\s+/),s=i.join(" ").trim(),n=o=>{this.dispatchEvent(new CustomEvent("slash-message",{detail:{user:e,mentor:o},bubbles:!0,composed:!0}))};switch(t){case"help":case"?":return n(Sp),!0;case"clear":case"new":return await f.getState().selectThread(null),n("New thread."),!0;case"stop":case"cancel":{const o=this.sending;return await this.stop(),o||n("Nothing was running."),!0}case"mana":case"goals":case"grocery":{const o=t==="mana"?"mana":t==="grocery"?"grocery-keeper":"goals-advisor";try{await f.getState().createThread({kind:"chat",persona:o})}catch(a){const l=a instanceof Error?a.message:String(a);return n(`Couldn't switch to ${t}: ${l}`),!0}return s?(this.text=s,!1):(n(`Switched to a new ${Kl[o]} thread. Type a message to begin.`),!0)}case"model":{const o=(s||"").toLowerCase(),l={opus:"claude-opus-5-5",fable:"claude-fable-5-1",sonnet:"claude-sonnet-5-5",haiku:"claude-haiku-4-5-20251001",gpt:"gpt-6.1-sol",sol:"gpt-6.1-sol",astra:"gpt-6-astra",luna:"gpt-6-luna",terra:"gpt-6-luna","gpt-mini":"gpt-6-luna"}[o],d={};l&&(d[o]={id:l,label:Br(l)?.label??l});const u=d[o];return u?(await f.getState().setSetting("cockpit.mentor_model",u.id),n(`Workshop model → **${u.label}** (\`${u.id}\`). Applies to your next message.`),!0):(n(`Usage: \`/model opus|fable|sonnet|haiku|sol|astra|luna\` (current: ${Us(f.getState().settings["cockpit.mentor_model"])}).`),!0)}default:return!1}}async stop(){this.queue=[],this.dispatchEvent(new CustomEvent("queue-clear",{bubbles:!0,composed:!0})),this.abortController?.abort();const e=f.getState().currentThreadId;if(e!=null)try{await fetch("/api/chat/stop",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({threadId:e})})}catch{}}async send(){let e=this.text.trim();const t=this.attachments.filter(n=>n.uploaded&&n.path&&n.url);if(!e&&t.length===0)return;if(e.startsWith("/")&&t.length===0){if(await this.handleSlash(e)){this.text="",this.textarea&&(this.textarea.style.height="auto"),this.updateComplete.then(()=>this.textarea?.focus());return}if(e=this.text.trim(),!e&&t.length===0)return}if(this.quotePrevThread=null,this.pendingTopic=null,this.quote?.topic&&e){const n=f.getState().currentThreadId;n==null?this.pendingTopic=this.quote.topic:ca(n)||da(n,this.quote.topic)}if(this.quote&&e){const n=this.quote;e=`Selected in ${n.from}:
${n.text.split(`
`).map(o=>`> ${o}`).join(`
`)}

${e}`}const i=t.map(n=>({path:n.path,url:n.url,ephemeral:!!n.ephemeral})),s=t.filter(n=>!n.ephemeral).map(n=>({url:n.url}));if(this.text="",this.textarea&&(this.textarea.style.height="auto"),this.attachments=[],this.quote=null,this.sending){const n=ha();this.queue.push({id:n,text:e,attachments:i,bubbleAttachments:s}),this.dispatchEvent(new CustomEvent("queue-add",{detail:{id:n,text:e,attachments:s},bubbles:!0,composed:!0}));return}this.sending=!0;try{for(await this.runTurn(e,i,s);this.queue.length>0;){const n=this.queue.shift();if(!n)break;this.dispatchEvent(new CustomEvent("queue-remove",{detail:{id:n.id},bubbles:!0,composed:!0})),await this.runTurn(n.text,n.attachments,n.bubbleAttachments)}}finally{this.sending=!1,this.updateComplete.then(()=>this.textarea?.focus())}}async runTurn(e,t,i){const s=f.getState(),n=s.currentThreadId,o={};this.dispatchEvent(new CustomEvent("user-send",{detail:{text:e,attachments:i,liveDetail:o},bubbles:!0,composed:!0}));let a=!1;try{let l=n;const d=n==null?sr(s):void 0;this.abortController=new AbortController;for await(const m of Cc({threadId:n,message:e,attachments:t,persona:d,view:s.viewContext??void 0,signal:this.abortController.signal}))switch(m.type){case"thread":l=m.threadId,n==null&&this.pendingTopic&&(da(m.threadId,this.pendingTopic),this.pendingTopic=null),n==null&&this.prevThreadId==null&&(this.prevThreadId=m.threadId);break;case"text":a=!0,o.append?.(m.text);break;case"ops":this.dispatchOps(m.action);break;case"error":a=!0,o.append?.(`

_error: ${m.error}_`);break;case"done":{const g=f.getState().currentThreadId;if(g!==n&&g!==l)break;this.turnsCompleted+=1,this.usage=[...this.usage,{turn:this.turnsCompleted,model:this.model,context:m.contextTokens??null,start:m.startTokens??null,window:m.contextWindow??null,out:m.tokensOut??null}];break}}a||o.append?.("_(done)_"),o.finalize?.(),await f.getState().loadThreads();const u=f.getState().currentThreadId,p=u===n||u===l;l!=null&&p&&await f.getState().selectThread(l,{keep:!0})}catch(l){l?.name==="AbortError"?o.append?.(`

_stopped_`):(console.warn("[composer] send failed",l),o.append?.(`

_error: ${l.message}_`)),o.finalize?.()}finally{this.abortController=void 0}}dispatchOps(e){document.dispatchEvent(new CustomEvent("ops-event",{detail:e,bubbles:!0,composed:!0}))}renderUsagePill(){const e=Br(this.model)?.short??this.model,t=this.contextNow(),s=t?(p=>p>=1e3?`${(p/1e3).toFixed(1)}k`:String(p))(t):"—",n=this.contextLimit(),o=t?Math.min(100,t/n*100):0,l=2*Math.PI*6,d=o/100*l,u=o>80?"#f87171":o>50?"#fbbf24":"var(--accent, #3b82f6)";return r`
      <button
        type="button"
        class="shrink-0 flex items-center gap-1.5 h-7 px-1 rounded-full text-xs text-muted hover:text-ink transition-colors"
        title="Model & context usage"
        @click=${()=>{this.showUsage=!this.showUsage}}
      >
        <span class="font-medium text-ink">${e}</span>
        <span class="text-line">·</span>
        <svg width="16" height="16" viewBox="0 0 16 16" class="shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2.5" class="text-line" />
          <circle
            cx="8" cy="8" r="6" fill="none" stroke=${u} stroke-width="2.5" stroke-linecap="round"
            stroke-dasharray="${d} ${l}"
            style="transition: stroke-dasharray .3s"
          />
        </svg>
        <span>${s}</span>
      </button>
    `}contextNow(){return this.usage[this.usage.length-1]?.context??0}contextLimit(){for(let e=this.usage.length-1;e>=0;e--){const t=this.usage[e];if(t&&t.model===this.model&&t.window)return t.window}return Ad(this.model)}async onModelChange(e){this.model=e,await f.getState().setSetting("cockpit.mentor_model",e)}renderUsageModal(){if(!this.showUsage)return null;const e=this.usage.some(a=>a.context!=null),t=this.contextNow(),i=this.usage[0]?.start??0,s=this.contextLimit(),n=t?Math.min(100,Math.round(t/s*100)):0,o=a=>a>=1e3?`${(a/1e3).toFixed(1)}k`:String(a);return r`
      <!-- click-away backdrop -->
      <div
        class="fixed inset-0 z-40"
        @click=${()=>{this.showUsage=!1}}
      ></div>
      <!-- panel anchored above the pill, like a dropdown -->
      <div class="absolute bottom-full right-0 mb-2 z-50 w-72 rounded-xl border border-line bg-surface shadow-xl p-4 text-sm">
          <div class="flex items-center justify-between mb-3">
            <span class="font-semibold text-ink">Context usage</span>
            <button
              class="text-muted hover:text-ink"
              @click=${()=>{this.showUsage=!1}}
            >✕</button>
          </div>

          <!-- model picker — lives here, not in a separate place -->
          <div class="mb-3">
            <label class="block text-xs text-muted mb-1">Model</label>
            <select
              class="w-full rounded-lg border border-line bg-subtle px-2.5 py-1.5 text-sm text-ink"
              .value=${this.model}
              @change=${a=>void this.onModelChange(a.target.value)}
            >
              ${Ep(this.model).map(a=>r`<option value=${a.id} ?selected=${a.id===this.model}>${a.label}</option>`)}
            </select>
          </div>

          ${e?r`
            <!-- context bar -->
            <div class="mb-3">
              <div class="flex justify-between text-xs text-muted mb-1">
                <span>Context window</span>
                <span>${o(t)} / ${o(s)} (${n}%)</span>
              </div>
              <div class="h-2 rounded-full bg-line overflow-hidden">
                <div
                  class="h-full rounded-full transition-all ${n>80?"bg-red-400":n>50?"bg-amber-400":"bg-accent"}"
                  style="width: ${n}%"
                ></div>
              </div>
            </div>

            <!-- baseline stat -->
            <div class="rounded-lg bg-subtle p-2.5 mb-3">
              <div class="text-xs text-muted mb-0.5">Loaded this chat</div>
              <div class="font-semibold text-ink">${i?o(i):"—"}</div>
              <div class="text-[10px] text-muted mt-0.5">system + history at start</div>
            </div>

            <!-- per-turn list -->
            ${this.usage.length>1?r`
              <div class="text-xs text-muted mb-1.5">Context growth per turn</div>
              <div class="flex flex-col gap-1 max-h-36 overflow-y-auto">
                ${this.usage.map(a=>{const l=a.context??0,d=this.usage.reduce((u,p)=>Math.max(u,p.context??0),1);return r`
                  <div class="flex items-center gap-2 text-xs">
                    <span class="text-muted w-10">T${a.turn}</span>
                    <div class="flex-1 h-1.5 rounded-full bg-line overflow-hidden">
                      <div class="h-full rounded-full bg-accent/60" style="width: ${Math.min(100,Math.round(l/d*100))}%"></div>
                    </div>
                    <span class="text-ink w-10 text-right">${l?o(l):"—"}</span>
                  </div>
                `})}
              </div>
            `:null}
          `:r`
            <p class="text-xs text-muted text-center py-3">
              Token data not available for this session.<br>
              <span class="text-[11px]">${this.turnsCompleted} turn${this.turnsCompleted!==1?"s":""} completed.</span>
            </p>
          `}
      </div>
    `}render(){return r`
      <!-- Same centered column as the messages (chat-column), so the input
           lines up with the text above it on a wide window. -->
      <div class="chat-column">
      <attachment-tray
        .items=${this.attachments}
        @remove=${e=>this.onTrayRemove(e)}
      ></attachment-tray>

      <form
        class="relative flex flex-col gap-1.5"
        @submit=${e=>{e.preventDefault(),this.send()}}
        @dragover=${this.onDragOver}
        @drop=${e=>void this.onDrop(e)}
      >
        <!-- The quote floats over the bottom of the chat instead of pushing
             the box up, so selecting text never shifts the page. -->
        ${this.quote?r`
          <div class="absolute bottom-full left-0 right-0 mb-2 z-10 flex items-start gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted shadow-[0_4px_14px_rgba(0,0,0,0.08)]">
            <div class="flex-1 min-w-0">
              <div class="mb-0.5 text-[10px] font-semibold not-italic uppercase tracking-wide text-accent">${this.quote.from}</div>
              <p class="line-clamp-2 italic" title=${this.quote.text}>“${this.quote.text}”</p>
              ${this.quotePrevThread!=null&&f.getState().currentThreadId==null?r`
                <button type="button" class="mt-1 text-xs not-italic text-muted hover:text-ink hover:underline underline-offset-2"
                  @click=${this.continuePrevious}>New chat · continue the previous one instead</button>`:c}
            </div>
            <button type="button" class="shrink-0 w-6 h-6 -mr-1 flex items-center justify-center rounded-md hover:bg-hover hover:text-ink"
              aria-label="Don't include the highlighted text" @click=${()=>{this.quote=null,this.quotePrevThread=null}}>×</button>
          </div>
`:c}
        <!-- input box: textarea + send/voice button, both inside the border
             (the button is part of prompting, so it stays in the field) -->
        <div class="chat-composer-box flex items-end gap-2 rounded-2xl border ${this.dictation==="listening"?"border-accent":"border-line"} bg-surface pl-4 pr-2.5 py-2.5 transition-colors focus-within:border-muted/60">
          <textarea
            data-composer-input
            rows="1"
            placeholder=${this.dictationPlaceholder()}
            class="flex-1 resize-none bg-transparent text-ink text-base leading-[1.5] px-1 py-1 border-0 focus:outline-none max-h-60 overflow-hidden"
            .value=${this.text}
            @input=${this.onInput}
            @keydown=${this.onKeyDown}
            @paste=${e=>void this.onPaste(e)}
            @focus=${()=>{this.inputFocused=!0}}
            @blur=${()=>{this.inputFocused=!1}}
          ></textarea>

          ${this.text.trim()||this.sending?r`
                <button
                  type="submit"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink/60 hover:text-ink hover:bg-hover"
                  title=${this.sending?"Queue (in-flight reply still streaming)":"Send"}
                >
                  ${this.sending?r`<span class="block w-3 h-3 rounded-sm bg-muted"></span>`:r`
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="9 10 4 15 9 20"/>
                        <path d="M20 4v7a4 4 0 0 1-4 4H4"/>
                      </svg>
                    `}
                </button>
              `:r`
                <button
                  type="button"
                  class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-ink/60 hover:text-ink hover:bg-hover"
                  title="Voice"
                  @click=${this.onVoiceToggle}
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                    <line x1="6" y1="9" x2="6" y2="15" />
                    <line x1="10" y1="6" x2="10" y2="18" />
                    <line x1="14" y1="3" x2="14" y2="21" />
                    <line x1="18" y1="7" x2="18" y2="17" />
                  </svg>
                </button>
              `}
        </div>

        <!-- model+context pill, outside the input border, bottom-right.
             relative so the usage panel anchors directly above it. Hidden on
             mobile while typing — the keyboard already eats the screen and
             this line just adds noise. Always visible on desktop (lg+). -->
        <div
          class="relative ${this.inputFocused?"hidden lg:flex":"flex"} items-center justify-end px-1"
        >
          ${this.renderUsageModal()}
          ${this.renderUsagePill()}
        </div>
      </form>
      </div>
    `}};ke([h()],be.prototype,"text",2);ke([h()],be.prototype,"attachments",2);ke([h()],be.prototype,"sending",2);ke([h()],be.prototype,"showUsage",2);ke([h()],be.prototype,"usage",2);ke([h()],be.prototype,"turnsCompleted",2);ke([h()],be.prototype,"model",2);ke([h()],be.prototype,"inputFocused",2);ke([h()],be.prototype,"dictation",2);ke([h()],be.prototype,"dictationNote",2);ke([h()],be.prototype,"quote",2);ke([h()],be.prototype,"quotePrevThread",2);ke([W("input[data-attach-input]")],be.prototype,"fileInput",2);ke([W("textarea[data-composer-input]")],be.prototype,"textarea",2);be=ke([k("chat-composer")],be);const Fo='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',us='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',ps='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';function Dp(e){return e?`var(--nsc-${e}, currentColor)`:"currentColor"}class sn{constructor(t,i){this.host=t,this.kind=i,this.ids=new Set,this.ghosts=[],this.onPress=s=>{if(!this.ids.size&&!this.ghosts.length)return;const n=`${this.kind}:`;for(const o of s.composedPath()){const a=o instanceof HTMLElement?o.dataset.flash:void 0;if(a?.startsWith(n)){this.seen(Number(a.slice(n.length)));return}if(o===this.host)return}},t.addController(this)}take(t){if(!t||t.action!=="refresh")return;const i=(t.changed??[]).filter(n=>n.kind===this.kind).map(n=>n.id),s=(t.removed??[]).filter(n=>n.kind===this.kind);if(!(!i.length&&!s.length)){if(i.length&&(this.ids=new Set([...this.ids,...i])),s.length){const n=new Set(s.map(o=>o.id));this.ghosts=[...this.ghosts.filter(o=>!n.has(o.id)),...s.map(({id:o,title:a})=>({id:o,title:a}))],this.ids=new Set([...this.ids].filter(o=>!n.has(o)))}this.host.requestUpdate()}}has(t){return this.ids.has(t)}cls(t){return this.ids.has(t)?"agent-flash":""}key(t){return`${this.kind}:${t}`}seen(t){if(this.ids.has(t)){const i=new Set(this.ids);i.delete(t),this.ids=i,this.host.requestUpdate()}this.ghosts.some(i=>i.id===t)&&(this.ghosts=this.ghosts.filter(i=>i.id!==t),this.host.requestUpdate())}hostConnected(){this.host.addEventListener("pointerdown",this.onPress)}hostDisconnected(){this.host.removeEventListener("pointerdown",this.onPress),this.ids=new Set,this.ghosts=[]}}var Ap=Object.defineProperty,Mp=Object.getOwnPropertyDescriptor,je=(e,t,i,s)=>{for(var n=s>1?void 0:s?Mp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Ap(t,i,n),n};const pa=864e5,Pp=6,ma=272,Ip=228,nn="en-GB";function xs(e){return Date.parse(`${e}T00:00:00Z`)}function _p(e){return new Date(e).toISOString().slice(0,10)}function fa(){const e=new Date,t=i=>String(i).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}`}function Op(e){const t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),1)}function ga(e,t){const i=new Date(e);return Date.UTC(i.getUTCFullYear(),i.getUTCMonth()+t,1)}const Lp=new Intl.DateTimeFormat(nn,{weekday:"short",timeZone:"UTC"}),Rp=Array.from({length:7},(e,t)=>Lp.format(Date.UTC(2024,0,1+t))),Np=new Intl.DateTimeFormat(nn,{month:"short",timeZone:"UTC"}),Fp=Array.from({length:12},(e,t)=>Np.format(Date.UTC(2024,t,1))),jp={left:"m15 18-6-6 6-6",right:"m9 18 6-6-6-6",down:"m6 9 6 6 6-6"};let Me=class extends S{constructor(){super(...arguments),this.value="",this.name="",this.placeholder="Pick a date",this.label="Date",this.clearable=!1,this.headless=!1,this.fieldClass="px-2 py-1 text-sm bg-surface border border-line rounded",this.open=!1,this.view="days",this.month=0,this.yearsFrom=0,this.anchor=null,this.anchorPressedAt=0,this.onToggle=e=>{e.newState==="closed"&&(this.open=!1,this.detach())},this.onPress=e=>{e.target instanceof Node&&this.anchor?.contains(e.target)&&(this.anchorPressedAt=Date.now())},this.onScroll=e=>{e.target instanceof Node&&this.panel?.contains(e.target)||this.place()},this.place=()=>{const e=this.panel;if(!e||!this.anchor)return;const t=this.anchor.getBoundingClientRect(),i=e.offsetHeight,s=6;let n=t.bottom+s;n+i>window.innerHeight-8&&t.top-s-i>8&&(n=t.top-s-i);const o=Math.min(Math.max(8,t.left),window.innerWidth-ma-8);e.style.top=`${Math.max(8,n)}px`,e.style.left=`${Math.max(8,o)}px`}}async show(e){const t=Date.now()-this.anchorPressedAt<500;if(this.anchorPressedAt=0,this.open||t)return;this.anchor=e??this.querySelector(".dp-field")??this;const i=xs(this.value);this.month=Op(Number.isNaN(i)?xs(fa()):i),this.view="days",this.open=!0,await this.updateComplete;const s=this.panel;s&&(s.showPopover(),this.place(),window.addEventListener("resize",this.place),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("pointerdown",this.onPress,!0))}hide(){this.panel?.matches(":popover-open")&&this.panel.hidePopover()}disconnectedCallback(){super.disconnectedCallback(),this.detach()}get panel(){return this.querySelector(".dp-panel")}detach(){window.removeEventListener("resize",this.place),window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("pointerdown",this.onPress,!0)}pick(e){this.value=e,this.dispatchEvent(new Event("change",{bubbles:!0})),this.hide()}step(e){this.view==="days"?this.month=ga(this.month,e):this.view==="months"?this.month=ga(this.month,e*12):this.yearsFrom+=e*12}words(e){const t=xs(e);if(Number.isNaN(t))return this.placeholder;const i=new Date(t).getUTCFullYear()!==new Date().getFullYear();return new Intl.DateTimeFormat(nn,{...i?{year:"numeric"}:{weekday:"short"},day:"numeric",month:"short",timeZone:"UTC"}).format(t)}render(){return r`
      ${this.name?r`<input type="hidden" name=${this.name} .value=${this.value} />`:c}
      ${this.headless?c:this.renderField()}
      ${this.open?this.renderPanel():c}
    `}renderField(){const e=Number.isNaN(xs(this.value));return r`<button
      type="button"
      class="dp-field inline-flex min-w-0 items-center gap-2 whitespace-nowrap text-left ${this.fieldClass} ${this.open?"!border-accent":""}"
      aria-haspopup="dialog"
      aria-expanded=${this.open}
      aria-label=${`${this.label}: ${this.words(this.value)}`}
      @click=${t=>{t.stopPropagation(),this.show()}}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0 text-muted">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
      <span class="truncate ${e?"text-muted":"text-ink"}">${this.words(this.value)}</span>
    </button>`}renderPanel(){const e=new Date(this.month).getUTCFullYear(),t=this.view==="days"?new Intl.DateTimeFormat(nn,{month:"long",year:"numeric",timeZone:"UTC"}).format(this.month):this.view==="months"?String(e):`${this.yearsFrom}–${this.yearsFrom+11}`,i=fa();return r`<div
      class="dp-panel m-0 rounded-xl border border-line bg-surface p-3 text-ink shadow-lg"
      style="position:fixed;inset:auto;width:${ma}px;max-width:calc(100vw - 16px);"
      popover="auto"
      role="dialog"
      aria-label=${this.label}
      @toggle=${this.onToggle}
      @click=${s=>s.stopPropagation()}
      @pointerdown=${s=>s.stopPropagation()}
    >
      <div class="mb-2 flex items-center justify-between">
        <button
          type="button"
          class="flex items-center gap-1 rounded-md px-1.5 py-1 text-sm font-medium transition-colors hover:bg-hover disabled:hover:bg-transparent"
          ?disabled=${this.view==="years"}
          @click=${()=>{this.view==="months"&&(this.yearsFrom=e-1),this.view=this.view==="days"?"months":"years"}}
        >
          ${t} ${this.view!=="years"?this.chevron("down"):c}
        </button>
        <span class="flex items-center gap-0.5">
          ${this.navButton("Previous","left",-1)} ${this.navButton("Next","right",1)}
        </span>
      </div>
      <div style="height:${Ip}px">
        ${this.view==="days"?this.renderDays(i):this.view==="months"?this.renderGrid(Fp.map((s,n)=>({key:n,label:s,selected:this.value.startsWith(`${e}-${String(n+1).padStart(2,"0")}`),current:i.startsWith(`${e}-${String(n+1).padStart(2,"0")}`)})),s=>{this.month=Date.UTC(e,s,1),this.view="days"}):this.renderGrid(Array.from({length:12},(s,n)=>this.yearsFrom+n).map(s=>({key:s,label:String(s),selected:s===e,current:i.startsWith(String(s))})),s=>{this.month=Date.UTC(s,new Date(this.month).getUTCMonth(),1),this.view="months"})}
      </div>
      <div class="mt-2 flex items-center justify-between px-1 text-xs">
        <button type="button" class="text-accent hover:underline" @click=${()=>this.pick(i)}>Today</button>
        ${this.clearable&&this.value?r`<button type="button" class="text-muted hover:text-ink" @click=${()=>this.pick("")}>Clear</button>`:c}
      </div>
    </div>`}renderDays(e){const t=new Date(this.month),i=this.month-(t.getUTCDay()+6)%7*pa,s=t.getUTCMonth();return r`<div class="grid grid-cols-7 text-center">
      ${Rp.map(n=>r`<span class="pb-1 text-[11px] font-medium text-muted">${n}</span>`)}
      ${Array.from({length:Pp*7},(n,o)=>i+o*pa).map(n=>{const o=_p(n),a=o===this.value,l=a?"bg-accent font-medium text-white":o===e?"font-semibold text-accent hover:bg-hover":new Date(n).getUTCMonth()===s?"text-ink hover:bg-hover":"text-muted/60 hover:bg-hover";return r`<div class="py-px">
          <button
            type="button"
            aria-pressed=${a}
            class="mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm tabular-nums transition-colors ${l}"
            @click=${()=>this.pick(o)}
          >
            ${new Date(n).getUTCDate()}
          </button>
        </div>`})}
    </div>`}renderGrid(e,t){return r`<div class="grid h-full grid-cols-3 grid-rows-4 gap-1">
      ${e.map(i=>r`<button
          type="button"
          class="rounded-lg text-sm transition-colors ${i.selected?"bg-accent font-medium text-white":i.current?"font-semibold text-accent hover:bg-hover":"text-ink hover:bg-hover"}"
          @click=${()=>t(i.key)}
        >
          ${i.label}
        </button>`)}
    </div>`}navButton(e,t,i){return r`<button
      type="button"
      aria-label=${e}
      class="grid h-7 w-7 place-items-center rounded-md transition-colors hover:bg-hover"
      @click=${()=>this.step(i)}
    >
      ${this.chevron(t)}
    </button>`}chevron(e){const t=e==="down"?14:16;return r`<svg width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-muted">
      <path d=${jp[e]} />
    </svg>`}};je([b()],Me.prototype,"value",2);je([b()],Me.prototype,"name",2);je([b()],Me.prototype,"placeholder",2);je([b()],Me.prototype,"label",2);je([b({type:Boolean})],Me.prototype,"clearable",2);je([b({type:Boolean})],Me.prototype,"headless",2);je([b({attribute:"field-class"})],Me.prototype,"fieldClass",2);je([h()],Me.prototype,"open",2);je([h()],Me.prototype,"view",2);je([h()],Me.prototype,"month",2);je([h()],Me.prototype,"yearsFrom",2);Me=je([k("mana-date-picker")],Me);const Bp="(max-width: 639px)";function nt(){return typeof matchMedia=="function"&&matchMedia(Bp).matches}const qs=new Set,ii="mana-pending-delete";function kr(e){return qs.has(e)}function Nn(){window.dispatchEvent(new Event(ii))}function $i(e,t,i){qs.add(e),Nn(),ms(t,{onUndo:()=>{qs.delete(e),Nn()},onExpire:async()=>{try{await i()}catch(s){console.warn("[goals] delete failed",s)}finally{qs.delete(e),Nn()}}})}const Up=4e3;let qt=null;function ms(e,t){qt&&(clearTimeout(qt.timer),qt.expire());const i=document.createElement("div");i.className="mana-undo-toast",i.setAttribute("role","status");const s=document.createElement("span");s.textContent=e;const n=document.createElement("button");n.type="button",n.textContent="Undo",i.append(s,n),document.body.append(i);let o=!1;const a=()=>{i.classList.add("is-leaving"),setTimeout(()=>i.remove(),180),qt?.el===i&&(qt=null)},l=()=>{o||(o=!0,a(),t.onExpire?.())};n.addEventListener("click",()=>{o||(o=!0,clearTimeout(qt?.timer),a(),t.onUndo())}),qt={el:i,timer:window.setTimeout(l,Up),expire:l}}const Fn=84;function $r(e,t){let i=null,s=0,n=0,o=0,a=!1;const l=()=>{e.style.transition="transform .18s ease, background-color .18s ease",e.style.transform="",e.style.backgroundColor="",e.classList.remove("is-swiping","swipe-right","swipe-left","swipe-armed"),setTimeout(()=>e.style.transition="",200)},d=g=>{g.pointerType!=="touch"||!nt()||g.target.closest("input, textarea, [contenteditable]")||(i=g.pointerId,s=g.clientX,n=g.clientY,o=0,a=!1)},u=g=>{if(g.pointerId!==i)return;const v=g.clientX-s,w=g.clientY-n;if(!a){if(Math.abs(w)>10&&Math.abs(w)>Math.abs(v)){i=null;return}if(Math.abs(v)<12)return;if(v>0&&!t.onRight||v<0&&!t.onLeft){i=null;return}a=!0,e.setPointerCapture(g.pointerId),e.classList.add("is-swiping")}o=v>0?t.onRight?v:0:t.onLeft?v:0,e.style.transform=`translateX(${o}px)`,e.classList.toggle("swipe-right",o>0),e.classList.toggle("swipe-left",o<0),e.classList.toggle("swipe-armed",Math.abs(o)>=Fn)},p=g=>{if(g.pointerId!==i||(i=null,!a))return;const v=o>=Fn?t.onRight:o<=-Fn?t.onLeft:void 0,w=x=>{x.stopPropagation(),x.preventDefault()};e.addEventListener("click",w,{capture:!0,once:!0}),setTimeout(()=>e.removeEventListener("click",w,{capture:!0}),350),l(),v?.()},m=g=>{g.pointerId===i&&(i=null,a&&l())};return e.addEventListener("pointerdown",d),e.addEventListener("pointermove",u),e.addEventListener("pointerup",p),e.addEventListener("pointercancel",m),()=>{e.removeEventListener("pointerdown",d),e.removeEventListener("pointermove",u),e.removeEventListener("pointerup",p),e.removeEventListener("pointercancel",m)}}const Ji="mana-fresh-rows",Sr={commitment:new Set,idea:new Set},Oc=()=>document.dispatchEvent(new CustomEvent(Ji));function Sn(e,t){Sr[e].add(t),Oc()}function Lc(e,t){Sr[e].delete(t)&&Oc()}function on(e){return new Set(Sr[e])}function Oe(e,t){const i={text:e,kind:t};document.dispatchEvent(new CustomEvent("mana-planner-note",{detail:i}))}async function Rc(e,t){const i=crypto.randomUUID();try{const s=await Gt("/api/ideas",{text:t},i);if(!s?.id)throw new Error("no parked item id");Sn("idea",s.id)}catch{return Oe(`Couldn't park: ${t}`,"error"),!1}try{await yn(`/api/commitments/${e}`,i)}catch{Oe(`Parked, but the task wasn't removed: ${t}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),f.getState().loadCommitments().catch(()=>{}),!0}async function Tn(e,t){const i=crypto.randomUUID();try{const s=f.getState().currentWeek??void 0,n=await Gt("/api/commitments",{title:t,week:s},i);if(!n?.id)throw new Error("no task id");Sn("commitment",n.id)}catch{return Oe(`Couldn't add to the week: ${t}`,"error"),!1}try{await yn(`/api/ideas/${e}`,i)}catch{Oe(`Added, but it's still parked: ${t}`,"error")}return document.dispatchEvent(new CustomEvent("mana-ideas-changed")),f.getState().loadCommitments().catch(()=>{}),!0}function Nc(e){return e?`this week's tasks, under ${e}`:"this week's tasks"}function Tr(e,t,i){document.dispatchEvent(new CustomEvent("mana-reveal-chat"));const s={text:e,from:t,topic:i};requestAnimationFrame(()=>document.dispatchEvent(new CustomEvent("mana-chat-quote",{detail:s})))}async function Fc(e){try{return(await Gt("/api/tidy-text",{text:e}))?.text?.trim()||null}catch(t){return Oe(t instanceof Error?t.message:"Couldn't fix the wording. Try again.","error"),null}}async function Hp(e){try{return(await Gt("/api/tidy-text",{text:e}))?.text?.trim()||null}catch{return null}}let jn;function qp(){return jn??=fetch("/api/me").then(e=>e.ok?e.json():null).then(e=>e?.login??null).catch(()=>(jn=void 0,null)),jn}async function zp(){const e=await qp();return e?`user:${e}:tasks.auto_fix_wording`:null}async function jc(e,t){if(e==null)return;const i=await zp();!i||f.getState().settings[i]!=="1"||await Cr(e,t,void 0,!0)}async function Cr(e,t,i,s=!1){const n=s?await Hp(t):await Fc(t);return n?n===t?(s||Oe("The wording already reads fine.","agent"),t):s&&f.getState().commitments.find(a=>a.id===e)?.title!==t?null:(await f.getState().updateCommitment(e,{title:n}),ms("Wording fixed",{onUndo:()=>{i?.(t),f.getState().updateCommitment(e,{title:t})}}),n):null}async function Bc(e,t,i){const s=await Fc(t);if(!s)return null;if(s===t)return Oe("The wording already reads fine.","agent"),t;const n=async o=>{await Yi(`/api/ideas/${e}`,{text:o}),document.dispatchEvent(new CustomEvent("mana-ideas-changed"))};try{await n(s)}catch{return Oe("Couldn't save the fixed wording.","error"),null}return ms("Wording fixed",{onUndo:()=>{i?.(t),n(t).catch(()=>{})}}),s}let ws;function Uc(e){ws?.();const{anchor:t}=e,i=document.createElement("div");i.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-1.5 shadow-lg",i.style.fontFamily=getComputedStyle(t).fontFamily,i.style.width="200px",i.setAttribute("role","menu"),i.setAttribute("aria-label",`Actions for ${e.label}`),document.body.appendChild(i);let s=!1,n=!1;const o=()=>{n||(n=!0,document.removeEventListener("pointerdown",l,!0),document.removeEventListener("keydown",p,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",a),fe(c,i),i.remove(),ws===a&&(ws=void 0))},a=()=>o();ws=a;const l=x=>{x.composedPath().includes(i)||o()},d=x=>{(!(x.target instanceof Node)||!i.contains(x.target))&&o()},u=()=>[...i.querySelectorAll("button:not(:disabled)")],p=x=>{if(x.key==="Escape"){x.preventDefault(),x.stopPropagation(),o();return}if(x.key==="Tab"){o();return}if(x.key!=="ArrowDown"&&x.key!=="ArrowUp")return;x.preventDefault();const y=u(),C=y.indexOf(document.activeElement);y[(C+(x.key==="ArrowUp"?-1:1)+y.length)%y.length]?.focus()},m=async()=>{if(!s){s=!0,v();try{await e.onFix()}finally{o()}}},g=(x,y)=>r`<button type="button" role="menuitem"
    class="flex w-full items-center rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none disabled:text-muted"
    ?disabled=${s} @click=${y}>${x}</button>`,v=()=>{i.setAttribute("aria-busy",String(s)),fe(r`
      ${g("Ask Mana about this",()=>{o(),e.onQuote()})}
      ${g(s?"Fixing wording…":"Fix wording",()=>void m())}
      ${(e.extra??[]).map(x=>g(x.label,()=>{o(),x.run()}))}
    `,i)};v();const w=i.getBoundingClientRect();i.style.left=`${Math.max(8,Math.min(e.point.x,window.innerWidth-w.width-8))}px`,i.style.top=`${Math.max(8,Math.min(e.point.y,window.innerHeight-w.height-8))}px`,document.addEventListener("pointerdown",l,!0),document.addEventListener("keydown",p,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",a),u()[0]?.focus({preventScroll:!0})}function Hc(e,t){return e.goal_id!=null?t.find(i=>i.id===e.goal_id)??null:e.key_result_id!=null?t.find(i=>(i.keyResults??[]).some(s=>s.id===e.key_result_id))??null:null}var Kp=Object.defineProperty,Wp=Object.getOwnPropertyDescriptor,Xe=(e,t,i,s)=>{for(var n=s>1?void 0:s?Wp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Kp(t,i,n),n};function si(e){document.querySelector("goals-sheet")?.remove();const t=document.createElement("goals-sheet");t.target=e,document.body.append(t)}function ks(){return f.getState().goals.filter(e=>e.status==="active"&&!e.archived)}function Gp(e,t){return t!=null?`k:${t}`:e!=null?`g:${e}`:""}function ba(e){return e.startsWith("k:")?{goalId:null,keyResultId:Number(e.slice(2))}:e.startsWith("g:")?{goalId:Number(e.slice(2)),keyResultId:null}:{goalId:null,keyResultId:null}}const Vp=r`<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`,Yp=r`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`;let Le=class extends S{constructor(){super(...arguments),this.target={kind:"new-commit"},this.draft="",this.newLink="",this.newGoalId=null,this.newDate="",this.busy=!1,this.added=0,this.fixing=!1,this.ideaHidden=!1,this.closing=!1,this.onKey=e=>{e.key==="Escape"&&(e.preventDefault(),this.close())},this.onTitleKey=e=>{e.key!=="Enter"||e.shiftKey||e.isComposing||(e.preventDefault(),this.target.kind==="new-commit"||this.target.kind==="new-kr"?this.add():this.close())}}connectedCallback(){super.connectedCallback(),this.unsub=f.subscribe(()=>this.requestUpdate()),document.addEventListener("keydown",this.onKey);const e=this.target;e.kind==="commit"&&(this.draft=this.commit?.title??""),e.kind==="kr"&&(this.draft=this.kr?.kr.title??""),e.kind==="idea"&&(this.draft=e.text,this.ideaHidden=e.hidden),e.kind==="new-kr"&&(this.newGoalId=e.goalId??ks()[0]?.id??null),document.documentElement.classList.add("goals-sheet-open")}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("keydown",this.onKey),document.documentElement.classList.remove("goals-sheet-open")}firstUpdated(){const e=this.titleEl;e&&(this.grow(e),(this.target.kind==="new-commit"||this.target.kind==="new-kr")&&e.focus())}get commit(){const e=this.target;return e.kind==="commit"?f.getState().commitments.find(t=>t.id===e.id):void 0}get kr(){const e=this.target;if(e.kind==="kr")for(const t of f.getState().goals){const i=t.keyResults.find(s=>s.id===e.id);if(i)return{kr:i,goal:t}}}grow(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}async close(){this.closing||(this.closing=!0,await this.saveTitle(),this.slideAway())}slideAway(){this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180)}async saveTitle(){const e=this.draft.trim(),t=f.getState();this.target.kind==="commit"&&this.commit&&e&&e!==this.commit.title&&await t.updateCommitment(this.commit.id,{title:e}).catch(n=>console.warn("[goals] save failed",n));const i=this.kr;this.target.kind==="kr"&&i&&e&&e!==i.kr.title&&await t.updateKeyResult(i.kr.id,{title:e}).catch(n=>console.warn("[goals] save failed",n));const s=this.target;if(s.kind==="idea"&&e&&e!==s.text)try{await Yi(`/api/ideas/${s.id}`,{text:e}),this.target={...s,text:e},document.dispatchEvent(new CustomEvent("mana-ideas-changed"))}catch(n){console.warn("[goals] save failed",n)}}async ask(){const e=this.draft.trim();if(!e)return;const t=this.target.kind==="idea"?"the parked list":Nc(this.commit?Hc(this.commit,f.getState().goals)?.title:null),i=this.target,s=i.kind==="commit"?`task:${i.id}`:i.kind==="idea"?`idea:${i.id}`:i.kind==="kr"?`kr:${i.id}`:void 0;await this.close(),Tr(e,t,s)}async fix(){if(!(this.fixing||!this.draft.trim())){this.fixing=!0;try{await this.saveTitle();const e=this.target,t=this.commit,i=n=>{this.closing||(this.draft=n,this.target.kind==="idea"&&(this.target={...this.target,text:n}),this.updateComplete.then(()=>{this.titleEl&&this.grow(this.titleEl)}))},s=e.kind==="idea"?await Bc(e.id,e.text,i):t?await Cr(t.id,t.title,i):null;s&&!this.closing&&(this.draft=s,e.kind==="idea"&&(this.target={...e,text:s}),await this.updateComplete,this.titleEl&&this.grow(this.titleEl))}finally{this.fixing=!1}}}moveIdeaToWeek(){const e=this.target;e.kind==="idea"&&(this.slideAway(),Tn(e.id,this.draft.trim()||e.text))}setIdeaHidden(e){const t=this.target;t.kind==="idea"&&(this.ideaHidden=e,Yi(`/api/ideas/${t.id}`,{hidden:e}).then(()=>document.dispatchEvent(new CustomEvent("mana-ideas-changed"))).catch(()=>{this.ideaHidden=!e}))}async add(){const e=this.draft.trim();if(!e||this.busy)return;const t=f.getState();this.busy=!0;try{if(this.target.kind==="new-commit"){const i=await t.createCommitment({title:e,...ba(this.newLink)});jc(i,e)}else this.newGoalId!=null&&await t.addKeyResult(this.newGoalId,e,this.newDate||null);this.draft="",this.added+=1,this.titleEl&&(this.titleEl.value="",this.grow(this.titleEl),this.titleEl.focus())}catch(i){console.warn("[goals] add failed",i)}finally{this.busy=!1}}toggleDone(){if(this.target.kind==="idea"){this.moveIdeaToWeek();return}const e=f.getState();this.commit&&e.updateCommitment(this.commit.id,{done:!this.commit.done});const t=this.kr;t&&e.updateKeyResult(t.kr.id,{done:!t.kr.done})}remove_(){const e=f.getState(),t=this.commit,i=this.kr;this.closing=!0,this.classList.add("is-leaving"),setTimeout(()=>this.remove(),180),t&&$i(`commit:${t.id}`,"Task deleted",()=>e.deleteCommitment(t.id)),i&&$i(`kr:${i.kr.id}`,"Key result deleted",()=>e.deleteKeyResult(i.kr.id));const s=this.target;s.kind==="idea"&&$i(`idea:${s.id}`,"Idea deleted",async()=>{await yn(`/api/ideas/${s.id}`),document.dispatchEvent(new CustomEvent("mana-ideas-changed"))})}renderTextActions(){return r`<button type="button" class="gs-field gs-action" @click=${()=>void this.ask()}>
        <span class="gs-label">Ask Mana about this</span><span class="gs-chev" aria-hidden="true">›</span>
      </button>
      <button type="button" class="gs-field gs-action" ?disabled=${this.fixing} aria-busy=${this.fixing} @click=${()=>void this.fix()}>
        <span class="gs-label">${this.fixing?"Fixing wording…":"Fix wording"}</span>
      </button>`}renderLinkSelect(e,t){return r`<label class="gs-field">
      <span class="gs-label">Goal</span>
      <select class="gs-select" .value=${e} @change=${i=>t(i.target.value)}>
        <option value="" ?selected=${e===""}>No goal</option>
        ${ks().map(i=>r`
          <option value=${`g:${i.id}`} ?selected=${e===`g:${i.id}`}>${i.title}</option>
          ${i.keyResults.filter(s=>!s.done||e===`k:${s.id}`).map(s=>r`<option value=${`k:${s.id}`} ?selected=${e===`k:${s.id}`}> ${s.title}</option>`)}
        `)}
      </select>
    </label>`}renderTitle(e,t){return r`<div class="gs-title-row">
      ${t?r`<button type="button" class="gs-check ${t.done?"is-done":""}" aria-label=${t.label??(t.done?"Mark incomplete":"Mark complete")} title=${t.label??c} @click=${this.toggleDone}>${t.done?Vp:c}</button>`:c}
      <textarea
        class="gs-title ${t?.done?"is-done":""}"
        rows="1"
        enterkeyhint=${t?"done":"send"}
        placeholder=${e}
        .value=${this.draft}
        @input=${i=>{const s=i.target;this.draft=s.value,this.grow(s)}}
        @keydown=${this.onTitleKey}
      ></textarea>
      ${t?c:r`<button type="button" class="gs-send" aria-label="Add" ?disabled=${!this.draft.trim()||this.busy} @click=${()=>this.add()}>${Yp}</button>`}
    </div>`}renderBody(){const e=this.target,t=f.getState();if(e.kind==="commit"){const i=this.commit;return i?r`
        ${this.renderTitle("Task name",{done:i.done===1})}
        <div class="gs-fields">
          ${this.renderLinkSelect(Gp(i.goal_id,i.key_result_id),s=>void t.updateCommitment(i.id,ba(s)))}
          <label class="gs-field">
            <span class="gs-label">Repeat every week</span>
            <input type="checkbox" class="gs-switch" .checked=${i.recurring===1} @change=${s=>void t.updateCommitment(i.id,{recurring:s.target.checked})} />
          </label>
          ${this.renderTextActions()}
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>Delete task</button>`:r`<p class="gs-empty">This task is gone.</p>`}if(e.kind==="idea")return r`
        ${this.renderTitle("Parked idea",{done:!1,label:"Move to this week"})}
        <div class="gs-fields">
          <button type="button" class="gs-field gs-action" @click=${()=>this.moveIdeaToWeek()}>
            <span class="gs-label">Move to this week</span><span class="gs-chev" aria-hidden="true">›</span>
          </button>
          <label class="gs-field">
            <span class="gs-label">Hide from the list</span>
            <input type="checkbox" class="gs-switch" .checked=${this.ideaHidden} @change=${i=>this.setIdeaHidden(i.target.checked)} />
          </label>
          ${this.renderTextActions()}
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>Delete idea</button>`;if(e.kind==="kr"){const i=this.kr;if(!i)return r`<p class="gs-empty">This key result is gone.</p>`;const{kr:s,goal:n}=i;return r`
        <p class="gs-context">${n.title}</p>
        ${this.renderTitle("Key result",{done:s.done===1})}
        <div class="gs-fields">
          <label class="gs-field">
            <span class="gs-label">Due</span>
            <input type="date" class="gs-date" .value=${s.target_date??""} @change=${o=>void t.updateKeyResult(s.id,{targetDate:o.target.value||null})} />
          </label>
        </div>
        <button type="button" class="gs-delete" @click=${this.remove_}>Delete key result</button>`}if(e.kind==="new-kr"){const i=ks();return i.length===0?r`<p class="gs-empty">Add a goal first, then its key results.</p>`:r`
        ${this.renderTitle("New key result",null)}
        <div class="gs-chips">
          <select class="gs-chip" aria-label="Goal" @change=${s=>this.newGoalId=Number(s.target.value)}>
            ${i.map(s=>r`<option value=${s.id} ?selected=${s.id===this.newGoalId}>${s.title}</option>`)}
          </select>
          <input type="date" class="gs-chip" aria-label="Due date" .value=${this.newDate} @change=${s=>this.newDate=s.target.value} />
        </div>
        ${this.added?r`<p class="gs-added">${this.added} added</p>`:c}`}return r`
      ${this.renderTitle("New task this week",null)}
      <div class="gs-chips">
        <select class="gs-chip" aria-label="Goal" @change=${i=>this.newLink=i.target.value}>
          <option value="" ?selected=${this.newLink===""}>Mana picks the goal</option>
          ${ks().map(i=>r`
            <option value=${`g:${i.id}`} ?selected=${this.newLink===`g:${i.id}`}>${i.title}</option>
            ${i.keyResults.filter(s=>!s.done).map(s=>r`<option value=${`k:${s.id}`} ?selected=${this.newLink===`k:${s.id}`}> ${s.title}</option>`)}
          `)}
        </select>
      </div>
      ${this.added?r`<p class="gs-added">${this.added} added</p>`:c}`}render(){return r`
      <div class="gs-backdrop" @click=${()=>this.close()}></div>
      <div class="gs-panel" role="dialog" aria-modal="true" aria-label="Edit">
        <div class="gs-grip" aria-hidden="true"></div>
        ${this.renderBody()}
      </div>
    `}};Xe([b({attribute:!1})],Le.prototype,"target",2);Xe([h()],Le.prototype,"draft",2);Xe([h()],Le.prototype,"newLink",2);Xe([h()],Le.prototype,"newGoalId",2);Xe([h()],Le.prototype,"newDate",2);Xe([h()],Le.prototype,"busy",2);Xe([h()],Le.prototype,"added",2);Xe([h()],Le.prototype,"fixing",2);Xe([h()],Le.prototype,"ideaHidden",2);Xe([W("textarea")],Le.prototype,"titleEl",2);Le=Xe([k("goals-sheet")],Le);var Qp=Object.defineProperty,Jp=Object.getOwnPropertyDescriptor,ui=(e,t,i,s)=>{for(var n=s>1?void 0:s?Jp(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Qp(t,i,n),n};const Xp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Zp(e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)return e;const i=Number(t[3]),s=Xp[Number(t[2])-1],n=t[1].slice(2);return`${i} ${s} ${n}`}function em(e){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(e))return null;const i=new Date(`${e}T00:00:00`).getTime();return Math.round((i-Date.now())/864e5)}let Lt=class extends S{constructor(){super(...arguments),this.index=0,this.highlight=!1,this.editing=!1,this.dragEnabled=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=e=>{!nt()||this.editing||e.target.closest("button, input, textarea, mana-date-picker")||(this.clearHighlight(),si({kind:"kr",id:this.kr.id}))},this.onHandleDown=()=>{this.dragEnabled=!0},this.onDragStart=e=>{if(!this.dragEnabled){e.preventDefault();return}e.dataTransfer&&(e.dataTransfer.setData("text/x-kr-id",String(this.kr.id)),e.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragEnabled=!1,this.dragOverPos=null},this.onDragOver=e=>{if(!e.dataTransfer?.types.includes("text/x-kr-id"))return;e.preventDefault(),e.dataTransfer.dropEffect="move";const t=e.currentTarget.getBoundingClientRect();this.dragOverPos=e.clientY<t.top+t.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async e=>{const t=e.dataTransfer?.getData("text/x-kr-id"),i=t?Number(t):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.kr.id)return;e.preventDefault();const n=s==="after"?this.index+1:this.index;await f.getState().reorderKeyResult(i,n)},this.onEditKeydown=e=>{e.key==="Enter"?(e.preventDefault(),this.commitEdit(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editing=!1)}}connectedCallback(){super.connectedCallback(),this.unsubFocused=N(this,f,e=>e.focusedRowKey),window.addEventListener(ii,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(ii,this.onPendingDelete)}updated(){if(this.style.display=kr(`kr:${this.kr.id}`)?"none":"",this.detachSwipe)return;const e=this.querySelector("li.kr");e&&(this.detachSwipe=$r(e,{onRight:()=>{const t=this.kr.done===1;this.toggleDone(),ms(t?"Marked not done":"Completed",{onUndo:()=>void f.getState().updateKeyResult(this.kr.id,{done:t})})},onLeft:()=>{const t=this.kr.id;$i(`kr:${t}`,"Key result deleted",()=>f.getState().deleteKeyResult(t))}}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("kr-touched",{detail:{id:this.kr.id},bubbles:!0,composed:!0}))}async toggleDone(){this.clearHighlight(),await f.getState().updateKeyResult(this.kr.id,{done:!this.kr.done})}async delete(){await f.getState().deleteKeyResult(this.kr.id)}startEdit(){if(!this.editing){if(this.clearHighlight(),nt()){si({kind:"kr",id:this.kr.id});return}this.editing=!0}}async focusTitle(){this.editing||(this.clearHighlight(),this.editing=!0),await this.updateComplete;const e=this.querySelector("input.kr-title");e?.focus(),e?.select()}async commitEdit(e){const t=e.trim();this.editing=!1,!(!t||t===this.kr.title)&&await f.getState().updateKeyResult(this.kr.id,{title:t})}async pickDate(e){e.stopPropagation(),await this.querySelector("mana-date-picker.kr-date-picker")?.show(e.currentTarget)}async onDateChange(e){const t=e.target.value;await f.getState().updateKeyResult(this.kr.id,{targetDate:t||null})}renderDateChip(){if(this.kr.done===1)return r`<span
        class="kr-chip shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
        style="color:var(--nsc-green);background:color-mix(in srgb, var(--nsc-green) 13%, transparent);"
        >Done</span
      >`;if(this.kr.target_date){const e=em(this.kr.target_date);if(e!=null&&e<0)return r`<button
          type="button"
          class="kr-date-btn shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full"
          style="color:var(--nsc-red);background:color-mix(in srgb, var(--nsc-red) 13%, transparent);"
          title="Change target date"
          @click=${this.pickDate}
        >
          Overdue
        </button>`;const t=e!=null&&e<=7;return r`<button
        type="button"
        class="kr-date-btn shrink-0 text-xs hover:opacity-80"
        style="color:${t?"var(--nsc-amber)":"var(--color-muted)"};"
        title="Change target date"
        @click=${this.pickDate}
      >
        ${Zp(this.kr.target_date)}
      </button>`}return r`<button
      type="button"
      class="kr-date-btn empty shrink-0 text-xs text-muted opacity-0 group-hover/kr:opacity-60 hover:!opacity-100"
      title="Set target date"
      @click=${this.pickDate}
    >
      + date
    </button>`}render(){const e=this.kr.done===1,t=this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent",i=`kr:${this.kr.id}`,n=f.getState().focusedRowKey===i?"bg-hover":"";return r`
      <li
        class="kr group/kr relative flex items-center gap-2 py-0.5 px-2 -mx-2 rounded hover:bg-hover ${t} ${e?"done opacity-60":""} ${n}"
        data-row-key=${i}
        draggable=${this.dragEnabled?"true":"false"}
        @dragstart=${this.onDragStart}
        @dragend=${this.onDragEnd}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @click=${this.onRowTap}
      >
        <span
          class="kr-handle hidden lg:inline-flex shrink-0 cursor-grab text-muted opacity-0 group-hover/kr:opacity-60 hover:!opacity-100 select-none leading-none"
          title="Drag to reorder"
          style="font-size:14px;letter-spacing:-1px;"
          @mousedown=${this.onHandleDown}
          @mouseup=${()=>this.dragEnabled=!1}
        >⠿</span>
        <button
          type="button"
          class="kr-check row-check shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${e?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
          style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
          aria-label=${e?"Mark incomplete":"Mark complete"}
          @click=${this.toggleDone}
        >
          ${e?r`<svg
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#fff"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="transition: transform .14s cubic-bezier(.34,1.56,.64,1);"
              >
                <path d="M3 8.5 L6.5 12 L13 4.5" />
              </svg>`:c}
        </button>
        ${this.editing?r`<input
              class="kr-title inline-edit flex-1 bg-transparent border-b border-line text-sm outline-none"
              .value=${this.kr.title}
              placeholder="Unnamed key result"
              aria-label="Key result title"
              autofocus
              @keydown=${this.onEditKeydown}
              @blur=${o=>this.commitEdit(o.target.value)}
            />`:r`<span
              class="kr-title flex-1 text-sm cursor-text ${e?"line-through":this.highlight?"font-medium":""} ${this.kr.title?"":"text-muted"}"
              style=${this.highlight&&!e?"color:var(--nsc-green);":""}
              @click=${this.startEdit}
              >${this.kr.title||"Unnamed key result"}</span
            >`}
        ${this.renderDateChip()}
        <mana-date-picker
          headless
          clearable
          class="kr-date-picker"
          label="Target date"
          .value=${this.kr.target_date??""}
          @change=${this.onDateChange}
        ></mana-date-picker>
        <button
          type="button"
          class="kr-del shrink-0 opacity-0 group-hover/kr:opacity-60 hover:!opacity-100 text-muted text-base leading-none px-1"
          aria-label="Delete key result"
          @click=${this.delete}
        >
          ×
        </button>
      </li>
    `}};ui([b({attribute:!1})],Lt.prototype,"kr",2);ui([b({attribute:!1})],Lt.prototype,"index",2);ui([b({type:Boolean})],Lt.prototype,"highlight",2);ui([h()],Lt.prototype,"editing",2);ui([h()],Lt.prototype,"dragEnabled",2);ui([h()],Lt.prototype,"dragOverPos",2);Lt=ui([k("key-result-row")],Lt);const qc=["slate","red","orange","amber","green","teal","blue","indigo","violet","pink"],zc=["target","rocket","compass","flag","flame","lightbulb","heart","dumbbell","brain","book","briefcase","code","pen","megaphone","camera","mountain","globe","zap","star","sparkles"];let $s;function tm(e){$s?.();const{goal:t,anchor:i}=e,s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(i).fontFamily,s.style.width=`${Math.min(256,window.innerWidth-16)}px`,s.style.maxHeight=`${window.innerHeight-16}px`,s.dataset.goalMenu=String(t.id),document.body.appendChild(s);let n=e.page??"main",o=!1,a="",l=!1;const d=(E=!1)=>{l||(l=!0,document.removeEventListener("pointerdown",p,!0),document.removeEventListener("keydown",x,!0),window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",g),fe(c,s),s.remove(),$s===u&&($s=void 0),E&&i.isConnected&&i.focus({preventScroll:!0}))},u=()=>d();$s=u;const p=E=>{E.composedPath().includes(s)||d()},m=E=>{(!(E.target instanceof Node)||!s.contains(E.target))&&d()},g=()=>d(),v=()=>[...s.querySelectorAll("button:not(:disabled)")],w=()=>v()[0]?.focus({preventScroll:!0}),x=E=>{if(E.key==="Escape"){E.preventDefault(),E.stopPropagation(),n!=="main"?C("main"):d(!0);return}if(E.key==="Tab"){d();return}if(!s.contains(document.activeElement)||!["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes(E.key))return;E.preventDefault(),E.stopPropagation();const q=v(),Ie=q.indexOf(document.activeElement),Oi=E.key==="Home"?0:E.key==="End"?q.length-1:(Ie+(["ArrowUp","ArrowLeft"].includes(E.key)?-1:1)+q.length)%q.length;q[Oi]?.focus()},y=()=>{const E=i.getBoundingClientRect(),q=s.getBoundingClientRect(),Ie=e.point?.x??E.left,Oi=e.point?.y??(E.bottom+6+q.height>window.innerHeight-8?E.top-q.height-6:E.bottom+6);s.style.left=`${Math.max(8,Math.min(Ie,window.innerWidth-q.width-8))}px`,s.style.top=`${Math.max(8,Math.min(Oi,window.innerHeight-q.height-8))}px`},C=E=>{n=E,a="",le(),w()},K=E=>{d(),e.onAction(E)},z=async E=>{if(!o){o=!0,a="",le();try{await E(),d(!0)}catch(q){o=!1,a=q instanceof Error?q.message:"Could not update goal. Try again.",l||(le(),w())}}},M=(E,q,Ie=!1)=>r`<button
    type="button" role=${n==="status"?"menuitemradio":"menuitem"}
    aria-checked=${n==="status"?String(Ie):c}
    class="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    ?disabled=${o} @click=${q}><span class="flex-1">${E}</span>${Ie?r`<span aria-hidden="true">✓</span>`:c}</button>`,le=()=>{s.setAttribute("role",n==="main"||n==="status"?"menu":"dialog"),s.setAttribute("aria-label",n==="main"?`Actions for ${t.title}`:`Goal ${n}`),s.setAttribute("aria-busy",String(o)),fe(r`
      ${n!=="main"?r`<button type="button" role=${n==="status"?"menuitem":c} class="w-full rounded px-3 py-2 text-left text-sm font-medium hover:bg-hover" ?disabled=${o} @click=${()=>C("main")}>‹ Back</button>`:c}
      ${n==="main"?r`
        ${M("Rename",()=>K("rename"))}
        ${M("Add key result",()=>K("add-kr"))}
        ${M("Change target date",()=>K("target-date"))}
        ${M("Change color",()=>C("color"))}
        ${M("Change icon",()=>C("icon"))}
        ${M("Change status",()=>C("status"))}
        ${M(e.expanded?"Collapse key results":"Expand key results",()=>K("toggle"))}
        ${M("Edit details and history",()=>K("details"))}
        ${t.archived?M("Restore goal",()=>void z(()=>f.getState().updateGoal(t.id,{status:"active"}))):M("Archive goal",()=>void z(()=>f.getState().deleteGoal(t.id,!1)))}
      `:c}
      ${n==="color"?r`<div class="grid grid-cols-5 gap-2 p-2" role="group" aria-label="Color">
        ${[null,...qc].map(E=>r`<button type="button"
          class="grid h-8 w-8 place-items-center rounded-full text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style="background:${E?`var(--nsc-${E})`:"var(--color-hover)"};${(t.color??null)===E?"box-shadow:0 0 0 2px var(--color-ink);":""}"
          aria-label=${E??"No color"} aria-pressed=${(t.color??null)===E} title=${E??"No color"}
          ?disabled=${o} @click=${()=>void z(()=>f.getState().updateGoal(t.id,{color:E}))}
        >${E?c:"∅"}</button>`)}
      </div>`:c}
      ${n==="icon"?r`<div class="grid grid-cols-5 gap-1 p-2" role="group" aria-label="Icon">
        ${[null,...zc].map(E=>r`<button type="button"
          class="grid h-8 w-8 place-items-center rounded hover:bg-hover focus-visible:bg-hover outline-none"
          style=${(t.symbol??null)===E?"background:var(--color-hover);box-shadow:inset 0 0 0 1.5px var(--color-ink);":""}
          aria-label=${E??"No icon"} aria-pressed=${(t.symbol??null)===E} title=${E??"No icon"}
          ?disabled=${o} @click=${()=>void z(()=>f.getState().updateGoal(t.id,{symbol:E}))}
        ><span class="inline-flex h-4 w-4 items-center justify-center">${E?V(ri(ai[E])):"∅"}</span></button>`)}
      </div>`:c}
      ${n==="status"?["active","paused","shipped"].map(E=>M({active:"Active",paused:"Paused",shipped:"Shipped"}[E],()=>void z(()=>f.getState().updateGoal(t.id,{status:E})),t.status===E)):c}
      ${a?r`<p role="alert" class="px-3 py-2 text-xs text-red-500">${a}</p>`:c}
    `,s),y()};return document.addEventListener("pointerdown",p,!0),document.addEventListener("keydown",x,!0),window.addEventListener("scroll",m,!0),window.addEventListener("resize",g),le(),w(),u}var im=Object.defineProperty,sm=Object.getOwnPropertyDescriptor,at=(e,t,i,s)=>{for(var n=s>1?void 0:s?sm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&im(t,i,n),n};const Er="slmai.cockpit.collapsedGoals",nm=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],om='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';function rm(e){if(!/^(\d{4})-(\d{2})-(\d{2})$/.exec(e))return"";const i=new Date(`${e}T00:00:00`),s=new Date,n=Math.round((i.getTime()-s.getTime())/864e5);if(n<0)return"overdue";if(n===0)return"due today";if(n<31)return`${n} day${n===1?"":"s"} left`;const o=Math.round(n/30.44);if(o<12)return`${o} month${o===1?"":"s"} left`;const a=n/365.25,l=a<2?a.toFixed(1):String(Math.round(a));return`${l} year${l==="1"||l==="1.0"?"":"s"} left`}function am(e){const t=/^(\d{4})-(\d{2})-\d{2}$/.exec(e);return t?`${nm[Number(t[2])-1]} ${t[1]}`:e}function va(){try{const e=localStorage.getItem(Er);if(!e)return new Set;const t=JSON.parse(e);return Array.isArray(t)?new Set(t.filter(i=>typeof i=="number")):new Set}catch{return new Set}}function ya(e){try{localStorage.setItem(Er,JSON.stringify(Array.from(e)))}catch{}}let ze=class extends S{constructor(){super(...arguments),this.northStars=[],this.highlight=!1,this.highlightKrIds=new Set,this.flashKrIds=new Set,this.editingTitle=!1,this.markerOpen=!1,this.creatingKR=!1,this.collapsed=va(),this.onStorage=e=>{(e.key===Er||e.key==null)&&(this.collapsed=va())},this.onDocClick=e=>{this.markerOpen&&!this.contains(e.target)&&(this.markerOpen=!1)},this.onTitleKeydown=e=>{e.key==="Enter"?(e.preventDefault(),this.commitTitle(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editingTitle=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.onDocClick),window.addEventListener("storage",this.onStorage),this.unsubFocused=N(this,f,e=>e.focusedRowKey)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.onDocClick),window.removeEventListener("storage",this.onStorage),this.unsubFocused?.(),this.closeMenu?.()}get expanded(){return!this.collapsed.has(this.goal.id)}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("goal-touched",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}toggleExpand(e){if(e.target?.closest("[data-no-toggle]"))return;this.clearHighlight();const i=new Set(this.collapsed);this.expanded?i.add(this.goal.id):i.delete(this.goal.id),this.collapsed=i,ya(i)}onCardClick(e){const t=e.target;(!this.expanded||t.closest(".goal-head"))&&this.toggleExpand(e)}starFor(e){return e?this.northStars.find(t=>t.slug===e)??null:null}openModal(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("open-modal",{detail:{id:this.goal.id},bubbles:!0,composed:!0}))}async commitTitle(e){const t=e.trim();this.editingTitle=!1,!(!t||t===this.goal.title)&&await f.getState().updateGoal(this.goal.id,{title:t})}async pickDate(e){e.stopPropagation(),await this.querySelector("mana-date-picker.goal-date-picker")?.show(e.currentTarget)}async onDateChange(e){const t=e.target.value;await f.getState().updateGoal(this.goal.id,{targetDate:t||null})}async recategorize(e){this.markerOpen=!1,(this.goal.north_star??null)!==e&&await f.getState().updateGoal(this.goal.id,{northStar:e})}async beginAddKR(e){if(e?.stopPropagation(),this.creatingKR)return;if(this.clearHighlight(),nt()){si({kind:"new-kr",goalId:this.goal.id});return}const t=new Set(this.collapsed);t.delete(this.goal.id),this.collapsed=t,ya(t),this.creatingKR=!0;try{const i=await f.getState().addKeyResult(this.goal.id,"");await this.updateComplete,await[...this.querySelectorAll("key-result-row")].find(n=>n.kr.id===i)?.focusTitle()}catch(i){Oe(i instanceof Error?i.message:"Couldn't add key result","error")}finally{this.creatingKR=!1}}get krProgress(){const e=this.goal.keyResults??[],t=e.length,i=e.filter(n=>n.done===1).length,s=t?Math.round(i/t*100):0;return{done:i,total:t,pct:s}}renderMarker(){const e=this.goal.symbol??null,t=this.goal.color??null,i=e?ai[e]:void 0,s=Dp(t),{done:n,total:o,pct:a}=this.krProgress,l=i?r`<span
          style="display:inline-block;width:15px;height:15px;color:${s};position:relative;"
          >${V(ri(i))}</span
        >`:c;if(o===0)return i?r`
        <span
          class="goal-marker-slot inline-flex items-center justify-center shrink-0"
          title=${this.goal.title}
          style="width:18px;height:18px;"
        >
          ${l}
        </span>
      `:c;const d=97.39,u=d*(1-a/100);return r`
      <span
        class="goal-marker-slot relative inline-flex items-center justify-center shrink-0"
        title=${`${n}/${o} key results · ${a}%`}
        style="width:34px;height:34px;"
      >
        <svg
          viewBox="0 0 36 36"
          width="34"
          height="34"
          style="position:absolute;inset:0;transform:rotate(-90deg);"
        >
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke="var(--color-line)" stroke-width="3.5"
          />
          <circle
            cx="18" cy="18" r="15.5" fill="none"
            stroke=${s} stroke-width="3.5" stroke-linecap="round"
            stroke-dasharray=${d} stroke-dashoffset=${u}
            style="transition:stroke-dashoffset .35s ease;"
          />
        </svg>
        ${l}
      </span>
    `}renderTargetLine(){if(this.goal.target_date){const e=rm(this.goal.target_date),t=e==="overdue";return r`<div
        class="goal-target-line flex items-center gap-1.5 text-sm text-muted"
      >
        <span style="width:13px;height:13px;display:inline-flex;opacity:.7;"
          >${V(om)}</span
        >
        <button
          type="button"
          class="goal-date-btn hover:text-ink"
          title="Change target date"
          data-no-toggle
          @click=${this.pickDate}
        >
          ${am(this.goal.target_date)}
        </button>
        ${e?r`<span class="opacity-50">·</span>
              <span style=${t?"color:var(--nsc-red)":""}>${e}</span>`:c}
      </div>`}return r`<button
      type="button"
      class="goal-date-btn empty text-sm text-muted opacity-0 group-hover:opacity-60 hover:!opacity-100"
      title="Set target date"
      data-no-toggle
      @click=${this.pickDate}
    >
      + set target date
    </button>`}renderStatusBadge(){if(!this.goal.archived)return c;const e=this.goal.status==="killed"?"archived":this.goal.status;return r`<span
      class="goal-status-badge ml-2 text-[10px] px-1.5 py-0.5 rounded border border-line text-muted"
      >${e}</span
    >`}openMenu(e,t="main"){if(e.target.closest("input, textarea, [contenteditable]"))return;e.preventDefault(),e.stopPropagation(),this.clearHighlight();const s=this.querySelector(".goal-kebab");if(!s)return;const n=e.type==="contextmenu"&&"clientX"in e&&(e.clientX||e.clientY)?{x:e.clientX,y:e.clientY}:void 0;this.closeMenu=tm({goal:this.goal,anchor:s,point:n,page:t,expanded:this.expanded,onAction:o=>{o==="details"?this.openModal(new Event("click")):o==="target-date"?this.pickDate(new Event("click")):o==="toggle"?this.toggleExpand(new Event("click")):o==="rename"?(this.editingTitle=!0,this.updateComplete.then(()=>{const a=this.querySelector("input.goal-title");a?.focus(),a?.select()})):o==="add-kr"&&this.beginAddKR()}})}onMenuKey(e){(e.key==="ContextMenu"||e.shiftKey&&e.key==="F10")&&this.openMenu(e)}statusChipMeta(e){switch(e){case"shipped":return{label:"Shipped",color:"var(--nsc-green)",always:!0};case"paused":return{label:"Paused",color:"var(--nsc-amber)",always:!0};case"killed":return{label:"Archived",color:"var(--color-muted)",always:!0};default:return{label:"Active",color:"var(--color-muted)",always:!1}}}renderStatusChip(){const e=this.goal.status??"active";if(e==="active")return c;const t=this.statusChipMeta(e);return r`<span class="goal-status-wrap relative" data-no-toggle>
      <button
        type="button"
        class="goal-status-chip ${"opacity-90 hover:opacity-100"} text-[10px] font-medium tracking-wide px-2 py-0.5 rounded-full transition-opacity"
        style="color:${t.color};background:color-mix(in srgb, ${t.color} 13%, transparent);"
        title="Change status"
        data-no-toggle
        @click=${s=>this.openMenu(s,"status")}
      >
        ${t.label}
      </button>
    </span>`}render(){const e=this.goal.keyResults??[],t=this.expanded,i=this.goal.archived?"opacity-60":"",s=`goal:${this.goal.id}`,o=f.getState().focusedRowKey===s?"bg-hover":"";return r`
      <li
        class="goal group relative flex flex-col px-2 -mx-2 py-3 rounded-lg ${t?"":"cursor-pointer hover:bg-hover"} ${i} ${o}"
        data-id=${this.goal.id}
        data-row-key=${s}
        tabindex="0"
        @click=${this.onCardClick}
        @contextmenu=${a=>this.openMenu(a)}
        @keydown=${this.onMenuKey}
      >
        <div
          class="goal-head flex items-start gap-2.5 cursor-pointer select-none"
        >
          <button
            type="button"
            aria-label=${`${t?"Collapse":"Expand"} ${this.goal.title}`}
            aria-expanded=${t}
            aria-controls=${`goal-krs-${this.goal.id}`}
            class="text-muted opacity-40 hover:opacity-100 shrink-0 mt-1"
            style="width:11px;height:11px;display:inline-flex;"
            >${V(t?us:ps)}</button
          >
          <span class="goal-marker-col mt-px">${this.renderMarker()}</span>
          <div class="flex-1 min-w-0 flex flex-col gap-0.5">
            <div class="flex items-center gap-2 flex-wrap">
              ${this.editingTitle?r`<input
                    class="goal-title inline-edit flex-1 bg-transparent border-b border-line outline-none text-base font-semibold"
                    .value=${this.goal.title}
                    autofocus
                    data-no-toggle
                    @keydown=${this.onTitleKeydown}
                    @blur=${a=>this.commitTitle(a.target.value)}
                  />`:r`<span
                    class="goal-title text-base font-semibold"
                    style=${this.highlight?"color:var(--nsc-green);":""}
                    >${this.goal.title}</span
                  >`}
              ${this.renderStatusChip()}
            </div>
            ${this.renderTargetLine()}
          </div>
          <mana-date-picker
            headless
            clearable
            class="goal-date-picker"
            label="Target date"
            .value=${this.goal.target_date??""}
            data-no-toggle
            @change=${this.onDateChange}
          ></mana-date-picker>
          <button
            type="button"
            class="goal-add-kr inline-flex items-center gap-1 shrink-0 rounded px-1 py-1 text-xs text-muted hover:text-ink hover:bg-hover transition-opacity [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 ${this.creatingKR?"!opacity-100":""}"
            aria-label=${`Add key result to ${this.goal.title}`}
            title="Add key result"
            ?disabled=${this.creatingKR}
            aria-busy=${this.creatingKR}
            data-no-toggle
            @click=${this.beginAddKR}
          >
            <span class="inline-flex h-3.5 w-3.5" aria-hidden="true">${V(Fo)}</span>
            New KR
          </button>
          <button
            type="button"
            class="goal-kebab text-muted hover:text-ink px-1 text-lg leading-none shrink-0"
            aria-label=${`Actions for ${this.goal.title}`}
            aria-haspopup="menu"
            data-no-toggle
            @click=${a=>this.openMenu(a)}
          >
            ⋮
          </button>
        </div>
        ${t&&e.length>0?r`<ul id=${`goal-krs-${this.goal.id}`} class="kr-list relative pl-[65px] lg:pl-[49px] mt-2 flex flex-col">
              ${t?e.map((a,l)=>r`<key-result-row class=${this.flashKrIds.has(a.id)?"agent-flash":""} data-flash=${`kr:${a.id}`} .kr=${a} .index=${l} .highlight=${this.highlightKrIds.has(a.id)}></key-result-row>`):c}
            </ul>`:c}
      </li>
    `}};at([b({attribute:!1})],ze.prototype,"goal",2);at([b({attribute:!1})],ze.prototype,"northStars",2);at([b({type:Boolean})],ze.prototype,"highlight",2);at([b({attribute:!1})],ze.prototype,"highlightKrIds",2);at([b({attribute:!1})],ze.prototype,"flashKrIds",2);at([h()],ze.prototype,"editingTitle",2);at([h()],ze.prototype,"markerOpen",2);at([h()],ze.prototype,"creatingKR",2);at([h()],ze.prototype,"collapsed",2);ze=at([k("goal-row")],ze);var lm=Object.defineProperty,cm=Object.getOwnPropertyDescriptor,Kc=(e,t,i,s)=>{for(var n=s>1?void 0:s?cm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&lm(t,i,n),n};let jo=class extends S{constructor(){super(...arguments),this.events=[]}fmt(e){return new Date(e*1e3).toLocaleDateString("en-CA")}render(){return this.events.length?r`
      <ul class="gm-history flex flex-col gap-1 text-xs">
        ${this.events.map(e=>r`
            <li class="grid grid-cols-[auto_auto_1fr] gap-2 items-baseline">
              <time class="text-muted">${this.fmt(e.changed_at)}</time>
              <span class="ev font-medium">${e.event}</span>
              <span class="text-muted">
                ${e.from_value||e.to_value?r`${e.from_value||""} → ${e.to_value||""}`:c}
              </span>
            </li>
          `)}
      </ul>
    `:r`<div class="text-xs text-muted italic">
        (no events yet)
      </div>`}};Kc([b({attribute:!1})],jo.prototype,"events",2);jo=Kc([k("goal-history-popover")],jo);var dm=Object.defineProperty,hm=Object.getOwnPropertyDescriptor,de=(e,t,i,s)=>{for(var n=s>1?void 0:s?hm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&dm(t,i,n),n};const um=[{value:"active",label:"active"},{value:"paused",label:"paused"},{value:"shipped",label:"shipped"},{value:"killed",label:"archived"}];let re=class extends S{constructor(){super(...arguments),this.goalId=null,this.creating=!1,this.northStars=[],this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null,this.loading=!1,this.completedOpen=!1,this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null}updated(e){e.has("goalId")&&(this.goalId==null?this.reset():this.fetch(this.goalId)),e.has("creating")&&this.creating&&(this.reset(),this.editTitle="",this.editNorthStar="",this.editTargetDate="",this.editStatus="active",this.editColor=null,this.editSymbol=null)}reset(){this.goal=null,this.keyResults=[],this.commitments=[],this.events=[],this.stats=null}async fetch(e){this.loading=!0;try{const t=await qe.goals.summary(e);this.goal=t.goal,this.keyResults=t.keyResults,this.commitments=t.commitments,this.events=t.events,this.stats=t.stats,this.editNorthStar=t.goal.north_star??"",this.editTargetDate=t.goal.target_date??"",this.editStatus=t.goal.status,this.editColor=t.goal.color??null,this.editSymbol=t.goal.symbol??null}finally{this.loading=!1}}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}async save(){this.goal&&(await f.getState().updateGoal(this.goal.id,{northStar:this.editNorthStar||null,targetDate:this.editTargetDate||null,status:this.editStatus,color:this.editColor,symbol:this.editSymbol}),this.close())}async archive(){this.goal&&confirm(`archive "${this.goal.title}"? it stays in history, hidden from the board.`)&&(await f.getState().deleteGoal(this.goal.id,!1),this.close())}async destroy(){this.goal&&confirm(`permanently delete "${this.goal.title}"? this cannot be undone — key results, commits' goal link, and event history all go.`)&&(await f.getState().deleteGoal(this.goal.id,!0),this.close())}async unarchive(){this.goal&&(await f.getState().updateGoal(this.goal.id,{status:"active"}),this.close())}renderStats(){return this.stats?r`
      <div class="gm-stats flex gap-4 text-sm mb-3">
        <div class="flex flex-col">
          <strong>${this.stats.doneKRs}</strong>
          <span class="text-xs text-muted"
            >done / ${this.stats.totalKRs} KRs</span
          >
        </div>
        <div class="flex flex-col">
          <strong>${this.stats.doneCommits}</strong>
          <span class="text-xs text-muted"
            >done / ${this.stats.totalCommits} commits</span
          >
        </div>
        <div class="flex flex-col">
          <strong>${this.goal?.status}</strong>
          <span class="text-xs text-muted">status</span>
        </div>
      </div>
    `:c}renderCompleted(){const e=this.keyResults.filter(s=>s.done),t=this.commitments.filter(s=>s.done),i=e.length+t.length;return i===0?c:r`
      <div class="gm-field mb-3">
        <button
          type="button"
          class="flex items-center gap-1.5 text-xs text-muted hover:text-ink"
          @click=${()=>this.completedOpen=!this.completedOpen}
        >
          <span style="width:11px;height:11px;display:inline-flex;"
            >${V(this.completedOpen?us:ps)}</span
          >
          Completed (${i})
        </button>
        ${this.completedOpen?r`<div class="mt-2">
              ${e.length?r`<div class="mb-3">
                    <label class="block text-xs text-muted mb-1">achieved KRs</label>
                    <ul class="text-sm">
                      ${e.map(s=>r`<li>✓ ${s.title}</li>`)}
                    </ul>
                  </div>`:c}
              ${t.length?r`<div>
                    <label class="block text-xs text-muted mb-1"
                      >shipped commitments</label
                    >
                    <ul class="text-sm">
                      ${t.map(s=>r`
                          <li class="flex justify-between gap-2">
                            <span>✓ ${s.title}</span>
                            <span class="text-xs text-muted">${s.week}</span>
                          </li>
                        `)}
                    </ul>
                  </div>`:c}
            </div>`:c}
      </div>
    `}async createNew(){const e=this.editTitle.trim();e&&(await f.getState().createGoal({title:e,targetDate:this.editTargetDate||null,color:this.editColor,symbol:this.editSymbol}),this.close())}renderColorField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">color</label>
        <div class="flex flex-wrap gap-2 items-center">
          <button
            type="button"
            class="w-6 h-6 rounded-full border-2 grid place-items-center transition-all ${this.editColor==null?"border-ink":"border-line"}"
            title="none"
            @click=${()=>this.editColor=null}
          >
            <span class="text-muted text-xs">—</span>
          </button>
          ${qc.map(e=>r`
              <button
                type="button"
                class="w-6 h-6 rounded-full border-2 transition-all ${this.editColor===e?"border-ink scale-110":"border-transparent"}"
                style="background:var(--nsc-${e})"
                title=${e}
                @click=${()=>this.editColor=this.editColor===e?null:e}
              ></button>
            `)}
        </div>
      </div>
    `}renderSymbolField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">icon</label>
        <div class="flex flex-wrap gap-1">
          <button
            type="button"
            class="w-7 h-7 grid place-items-center rounded border transition-colors ${this.editSymbol==null?"border-ink bg-hover":"border-line hover:bg-hover"}"
            title="none"
            @click=${()=>this.editSymbol=null}
          >
            <span class="text-muted">—</span>
          </button>
          ${zc.map(e=>r`
              <button
                type="button"
                class="w-7 h-7 grid place-items-center rounded border transition-colors ${this.editSymbol===e?"border-ink bg-hover":"border-line hover:bg-hover"}"
                title=${e}
                @click=${()=>this.editSymbol=this.editSymbol===e?null:e}
              >
                <sc-icon name="lucide-${e}"></sc-icon>
              </button>
            `)}
        </div>
      </div>
    `}renderTargetDateField(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">target date</label>
        <mana-date-picker
          clearable
          class="block"
          label="Target date"
          placeholder="No target date"
          field-class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
          .value=${this.editTargetDate}
          @change=${e=>this.editTargetDate=e.target.value}
        ></mana-date-picker>
      </div>
    `}renderCreateForm(){return r`
      <div class="gm-field mb-3">
        <label class="block text-xs text-muted mb-1">title</label>
        <input
          type="text"
          class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
          placeholder="What do you want to achieve?"
          .value=${this.editTitle}
          autofocus
          @input=${e=>this.editTitle=e.target.value}
          @keydown=${e=>{e.key==="Enter"&&(e.preventDefault(),this.createNew())}}
        />
      </div>
      ${this.renderColorField()} ${this.renderSymbolField()}
      ${this.renderTargetDateField()}
      <div class="gm-actions flex gap-2 justify-end pt-3 border-t border-line">
        <button
          type="button"
          class="text-sm px-3 py-1 border border-line rounded"
          @click=${()=>this.close()}
        >
          cancel
        </button>
        <button type="button" class="btn-primary" @click=${this.createNew}>
          create goal
        </button>
      </div>
    `}render(){const e=this.goalId!=null||this.creating,t=this.goal?.status==="killed";return r`
      <sc-dialog
        ?open=${e}
        style="--sc-dialog-width: 624px;"
        .label=${this.creating?"New goal":this.goal?.title??""}
        @sc-hide=${()=>this.close()}
      >
        ${this.creating?this.renderCreateForm():this.loading||!this.goal?r`<div class="text-sm text-muted">loading…</div>`:r`
              ${this.renderStats()}

              ${this.renderColorField()} ${this.renderSymbolField()}
              ${this.renderTargetDateField()}

              <div class="gm-field mb-3">
                <label class="block text-xs text-muted mb-1">status</label>
                <select
                  class="w-full border border-line rounded px-2 py-1 text-sm bg-transparent"
                  .value=${this.editStatus}
                  @change=${i=>this.editStatus=i.target.value}
                >
                  ${um.map(i=>r`
                      <option
                        value=${i.value}
                        ?selected=${this.editStatus===i.value}
                      >
                        ${i.label}
                      </option>
                    `)}
                </select>
              </div>

              <div class="gm-field mb-3">
                <label class="block text-xs text-muted mb-1">history</label>
                <goal-history-popover
                  .events=${this.events}
                ></goal-history-popover>
              </div>

              ${this.renderCompleted()}

              <div
                class="gm-actions flex gap-2 justify-end pt-3 border-t border-line"
              >
                ${t?r`<button
                        type="button"
                        class="text-sm text-red-500 hover:underline px-2"
                        @click=${this.destroy}
                      >
                        delete permanently
                      </button>
                      <button
                        type="button"
                        class="text-sm px-3 py-1 border border-line rounded"
                        @click=${this.unarchive}
                      >
                        unarchive
                      </button>`:r`<button
                      type="button"
                      class="text-sm text-red-500 hover:underline px-2"
                      @click=${this.archive}
                    >
                      archive goal
                    </button>`}
                <button
                  type="button"
                  class="btn-primary"
                  @click=${this.save}
                >
                  save
                </button>
              </div>
            `}
      </sc-dialog>
    `}};de([b({type:Number})],re.prototype,"goalId",2);de([b({type:Boolean})],re.prototype,"creating",2);de([b({attribute:!1})],re.prototype,"northStars",2);de([h()],re.prototype,"goal",2);de([h()],re.prototype,"keyResults",2);de([h()],re.prototype,"commitments",2);de([h()],re.prototype,"events",2);de([h()],re.prototype,"stats",2);de([h()],re.prototype,"loading",2);de([h()],re.prototype,"completedOpen",2);de([h()],re.prototype,"editTitle",2);de([h()],re.prototype,"editNorthStar",2);de([h()],re.prototype,"editTargetDate",2);de([h()],re.prototype,"editStatus",2);de([h()],re.prototype,"editColor",2);de([h()],re.prototype,"editSymbol",2);re=de([k("goal-modal")],re);function Dr({open:e,label:t,onToggle:i,controls:s,align:n="row"}){return r`<button
    type="button"
    class="fold-toggle mt-3 flex items-center gap-2 py-1 ${n==="row"?"pl-4":"pl-2"} pr-2 -mx-2 rounded text-xs text-muted hover:text-ink"
    aria-expanded=${e}
    aria-controls=${s??""}
    @click=${i}
  >${n==="row"?r`<span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;" aria-hidden="true">⠿</span>`:""}<sc-icon name=${e?"lucide-chevron-down":"lucide-chevron-right"} class="w-4 h-4"></sc-icon
    ><span>${t}</span></button>`}var pm=Object.defineProperty,mm=Object.getOwnPropertyDescriptor,Tt=(e,t,i,s)=>{for(var n=s>1?void 0:s?mm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&pm(t,i,n),n};const xa="slmai.cockpit.goalsSectionCollapsed",Bn="slmai.cockpit.goalsSection.title",Un="Goals";let ot=class extends S{constructor(){super(...arguments),this.tabbed=!1,this.sectionCollapsed=!1,this.editingTitle=!1,this.titleValue=Un,this.creatingGoal=!1,this.activeModalId=null,this.highlightGoalIds=new Set,this.highlightKrIds=new Set,this.flashGoals=new sn(this,"goal"),this.flashKrs=new sn(this,"kr"),this.onOpsEvent=e=>{const t=e.detail;t&&(t.action==="refresh"||t.action==="load-week")&&(this.flashGoals.take(t),this.flashKrs.take(t),t.action==="refresh"&&t.added?.kind==="goal"?this.highlightGoalIds=new Set(this.highlightGoalIds).add(t.added.id):t.action==="refresh"&&t.added?.kind==="kr"&&(this.highlightKrIds=new Set(this.highlightKrIds).add(t.added.id)),f.getState().loadGoals().catch(()=>{}))},this.onGoalTouched=e=>{const t=e.detail?.id;if(t==null||!this.highlightGoalIds.has(t))return;const i=new Set(this.highlightGoalIds);i.delete(t),this.highlightGoalIds=i},this.onKrTouched=e=>{const t=e.detail?.id;if(t==null||!this.highlightKrIds.has(t))return;const i=new Set(this.highlightKrIds);i.delete(t),this.highlightKrIds=i},this.toggleSection=()=>{const e=this.sectionCollapsed;if(this.sectionCollapsed=!this.sectionCollapsed,localStorage.setItem(xa,this.sectionCollapsed?"1":"0"),e&&!this.sectionCollapsed)try{localStorage.setItem("slmai.cockpit.collapsedGoals","[]"),window.dispatchEvent(new StorageEvent("storage",{key:"slmai.cockpit.collapsedGoals"}))}catch{}}}connectedCallback(){super.connectedCallback(),this.sectionCollapsed=localStorage.getItem(xa)==="1",this.titleValue=localStorage.getItem(Bn)??Un,fetch("/api/settings").then(e=>e.json()).then(e=>{const t=e["ui.section.goals.title"];t&&(this.titleValue=t,localStorage.setItem(Bn,t))}).catch(()=>{}),this.unsubGoals=N(this,f,e=>e.goals),this.unsubArchived=N(this,f,e=>`${e.goalsArchivedCount}:${e.includeArchivedGoals}`),this.unsubStars=N(this,f,e=>e.northStars),f.getState().loadGoals().catch(()=>{}),f.getState().loadNorthStars().catch(()=>{}),document.addEventListener("ops-event",this.onOpsEvent)}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubArchived?.(),this.unsubStars?.(),document.removeEventListener("ops-event",this.onOpsEvent)}async toggleArchived(){const e=f.getState();await e.toggleArchivedGoals(!e.includeArchivedGoals)}openCreate(){this.creatingGoal=!0}startEditTitle(e){e.stopPropagation(),this.editingTitle=!0}commitTitleEdit(e){const t=e.trim()||Un;this.editingTitle=!1,this.titleValue=t,localStorage.setItem(Bn,t),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.goals.title":t})})}onTitleKey(e){e.key==="Enter"?(e.preventDefault(),this.commitTitleEdit(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editingTitle=!1)}renderGoalList(e,t){const i=f.getState().northStars;return r`
      <ul
        id=${t} class="goal-list flex flex-col"
        @goal-touched=${this.onGoalTouched}
        @kr-touched=${this.onKrTouched}
      >
        ${e.map(s=>r`
            <goal-row
              .goal=${s}
              .northStars=${i}
              .highlight=${this.highlightGoalIds.has(s.id)}
              .highlightKrIds=${this.highlightKrIds}
              .flashKrIds=${this.flashKrs.ids}
              class=${this.flashGoals.cls(s.id)}
              data-flash=${this.flashGoals.key(s.id)}
              @open-modal=${n=>this.activeModalId=n.detail.id}
            ></goal-row>
          `)}
      </ul>
    `}render(){const e=f.getState(),t=e.goals,i=e.northStars,s=e.goalsArchivedCount,n=e.includeArchivedGoals,o=this.tabbed||!this.sectionCollapsed;return r`
      <section class="goals-section flex flex-col gap-1 ${this.tabbed?"":"pb-16"}">
        ${this.tabbed?c:r`<header
              class="goals-header flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleSection}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${V(this.sectionCollapsed?ps:us)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${a=>a.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${a=>this.commitTitleEdit(a.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
            </header>`}

        ${o?r`
              ${this.renderGoalList(t.filter(a=>!a.archived),"active-goals")}
              ${s>0?Dr({open:n,label:`${s} archived`,controls:"archived-goals",align:"goal",onToggle:()=>void this.toggleArchived()}):c}
              ${n?this.renderGoalList(t.filter(a=>a.archived),"archived-goals"):c}
            `:c}

        <goal-modal
          .goalId=${this.activeModalId}
          .creating=${this.creatingGoal}
          .northStars=${i}
          @close=${()=>{this.activeModalId=null,this.creatingGoal=!1}}
        ></goal-modal>
      </section>
    `}};Tt([b({type:Boolean})],ot.prototype,"tabbed",2);Tt([h()],ot.prototype,"sectionCollapsed",2);Tt([h()],ot.prototype,"editingTitle",2);Tt([h()],ot.prototype,"titleValue",2);Tt([h()],ot.prototype,"creatingGoal",2);Tt([h()],ot.prototype,"activeModalId",2);Tt([h()],ot.prototype,"highlightGoalIds",2);Tt([h()],ot.prototype,"highlightKrIds",2);ot=Tt([k("goals-section")],ot);var fm=Object.defineProperty,gm=Object.getOwnPropertyDescriptor,Wc=(e,t,i,s)=>{for(var n=s>1?void 0:s?gm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&fm(t,i,n),n};const wa=[{text:"Indeed, with hardship comes ease.",source:"Quran 94:6"},{text:"So verily, with every hardship there is ease.",source:"Quran 94:5"},{text:"Did We not expand for you your breast?",source:"Quran 94:1"},{text:"So when you have finished, then stand up for worship.",source:"Quran 94:7"},{text:"And to your Lord direct your longing.",source:"Quran 94:8"},{text:"And that there is nothing for man except what he strives for.",source:"Quran 53:39"},{text:"And that his effort is going to be seen.",source:"Quran 53:40"},{text:"Indeed, Allah will not change the condition of a people until they change what is in themselves.",source:"Quran 13:11"},{text:"Verily, in the remembrance of Allah do hearts find rest.",source:"Quran 13:28"},{text:"So remember Me; I will remember you, and be grateful to Me.",source:"Quran 2:152"},{text:"Seek help through patience and prayer. Indeed, Allah is with the patient.",source:"Quran 2:153"},{text:"And seek help through patience and prayer.",source:"Quran 2:45"},{text:"And when My servants ask you concerning Me — indeed I am near.",source:"Quran 2:186"},{text:"Our Lord, give us good in this world and good in the Hereafter.",source:"Quran 2:201"},{text:"Perhaps you hate a thing and it is good for you.",source:"Quran 2:216"},{text:"Our Lord, pour upon us patience and plant firmly our feet.",source:"Quran 2:250"},{text:"Allah does not burden a soul beyond what it can bear.",source:"Quran 2:286"},{text:"So race to all that is good.",source:"Quran 2:148"},{text:"And speak to people good words.",source:"Quran 2:83"},{text:"And give good tidings to the patient.",source:"Quran 2:155"},{text:"Whatever good you put forward for yourselves, you will find it with Allah.",source:"Quran 2:110"},{text:"A kind word and forgiveness are better than charity followed by injury.",source:"Quran 2:263"},{text:"Indeed, Allah loves those who are constantly repentant and those who purify themselves.",source:"Quran 2:222"},{text:"And do good; indeed, Allah loves the doers of good.",source:"Quran 2:195"},{text:"And whoever relies upon Allah — then He is sufficient for him.",source:"Quran 65:3"},{text:"And whoever fears Allah — He will make for him a way out.",source:"Quran 65:2"},{text:"My Lord, increase me in knowledge.",source:"Quran 20:114"},{text:"My Lord, expand for me my breast and ease for me my task.",source:"Quran 20:25"},{text:"Establish prayer for My remembrance.",source:"Quran 20:14"},{text:"Call upon Me; I will respond to you.",source:"Quran 40:60"},{text:"Do not despair of the mercy of Allah; indeed, Allah forgives all sins.",source:"Quran 39:53"},{text:"Are those who know equal to those who do not know?",source:"Quran 39:9"},{text:"The patient will be given their reward without measure.",source:"Quran 39:10"},{text:"Whoever does righteousness, We will surely cause them to live a good life.",source:"Quran 16:97"},{text:"Indeed, Allah orders justice and good conduct.",source:"Quran 16:90"},{text:"Indeed, Allah is with those who fear Him and those who do good.",source:"Quran 16:128"},{text:"And He found you lost and guided you.",source:"Quran 93:7"},{text:"And your Lord is going to give you, and you will be satisfied.",source:"Quran 93:5"},{text:"Indeed, my Lord is near and responsive.",source:"Quran 11:61"},{text:"And be patient, for Allah does not let the reward of those who do good be lost.",source:"Quran 11:115"},{text:"My success is not but through Allah; upon Him I rely.",source:"Quran 11:88"},{text:"Indeed, my Lord is Guardian over all things.",source:"Quran 11:57"},{text:"Perhaps you dislike a thing and Allah places much good in it.",source:"Quran 4:19"},{text:"When you are greeted with a greeting, greet in return with one better.",source:"Quran 4:86"},{text:"Worship Allah and be good to parents.",source:"Quran 4:36"},{text:"And put your trust in Allah; sufficient is Allah as a Disposer of affairs.",source:"Quran 33:3"},{text:"O you who believe, remember Allah with much remembrance.",source:"Quran 33:41"},{text:"The men and women who remember Allah often — Allah has prepared for them forgiveness and a great reward.",source:"Quran 33:35"},{text:"Fear Allah and speak words of appropriate justice.",source:"Quran 33:70"},{text:"So which of the favors of your Lord would you deny?",source:"Quran 55:13"},{text:"Is the reward for good anything but good?",source:"Quran 55:60"},{text:"If you are grateful, I will surely increase you.",source:"Quran 14:7"},{text:"And upon Allah let the believers rely.",source:"Quran 14:11"},{text:"My mercy encompasses all things.",source:"Quran 7:156"},{text:"Indeed, the mercy of Allah is near to the doers of good.",source:"Quran 7:56"},{text:"Allah will raise those who believe and those given knowledge by degrees.",source:"Quran 58:11"},{text:"Read in the name of your Lord who created.",source:"Quran 96:1"},{text:"Who taught by the pen — taught man that which he knew not.",source:"Quran 96:4"},{text:"By time, indeed mankind is in loss.",source:"Quran 103:1"},{text:"Except those who believe, do righteous deeds, and advise each other to truth and patience.",source:"Quran 103:3"},{text:"So whoever does an atom's weight of good will see it.",source:"Quran 99:7"},{text:"Repel evil by that which is better, and your enemy will become a devoted friend.",source:"Quran 41:34"},{text:"And none is granted it except one of great fortune.",source:"Quran 41:35"},{text:"Indeed, good deeds do away with misdeeds.",source:"Quran 11:114"},{text:"And do good, as Allah has done good to you.",source:"Quran 28:77"},{text:"Sufficient for us is Allah, and He is the best Disposer of affairs.",source:"Quran 3:173"},{text:"And when you have decided, then rely upon Allah.",source:"Quran 3:159"},{text:"Do not weaken and do not grieve, for you will be superior if you are believers.",source:"Quran 3:139"},{text:"And hold firmly to the rope of Allah all together, and do not become divided.",source:"Quran 3:103"},{text:"Those who restrain anger and pardon people — Allah loves the doers of good.",source:"Quran 3:134"},{text:"Be patient, endure, remain stationed, and fear Allah.",source:"Quran 3:200"},{text:"Every soul will taste death.",source:"Quran 3:185"},{text:"Indeed, Allah does not allow the reward of the believers to be lost.",source:"Quran 3:171"},{text:"And those who strive for Us — We will surely guide them to Our ways.",source:"Quran 29:69"},{text:"And whoever strives only strives for himself.",source:"Quran 29:6"},{text:"Indeed, prayer restrains from immorality and wrongdoing.",source:"Quran 29:45"},{text:"Whoever is grateful is grateful for the benefit of himself.",source:"Quran 31:12"},{text:"And be patient over what befalls you.",source:"Quran 31:17"},{text:"And be moderate in your pace and lower your voice.",source:"Quran 31:19"},{text:"Be grateful to Me and to your parents.",source:"Quran 31:14"},{text:"Indeed, my prayer, my rites, my living and my dying are for Allah, Lord of the worlds.",source:"Quran 6:162"},{text:"Whoever brings a good deed will have ten times the like of it.",source:"Quran 6:160"},{text:"They were commanded only to worship Allah, sincere to Him in faith.",source:"Quran 98:5"},{text:"Indeed, the most noble of you before Allah is the most righteous.",source:"Quran 49:13"},{text:"Avoid much suspicion; indeed, some suspicion is sin.",source:"Quran 49:12"},{text:"Do not ridicule others; perhaps they are better than you.",source:"Quran 49:11"},{text:"And cooperate in righteousness and piety.",source:"Quran 5:2"},{text:"And be patient; indeed, Allah is with the patient.",source:"Quran 8:46"},{text:"So be patient with beautiful patience.",source:"Quran 70:5"},{text:"And remember the name of your Lord and devote yourself to Him wholly.",source:"Quran 73:8"},{text:"And He is with you wherever you are.",source:"Quran 57:4"},{text:"So flee to Allah.",source:"Quran 51:50"},{text:"And in the heaven is your provision, and whatever you are promised.",source:"Quran 51:22"},{text:"Whoever purifies himself does so for the benefit of his own soul.",source:"Quran 35:18"},{text:"Indeed, this Qur'an guides to that which is most upright.",source:"Quran 17:9"},{text:"And do not walk upon the earth arrogantly.",source:"Quran 17:37"},{text:"Your Lord has decreed that you worship none but Him, and be good to parents.",source:"Quran 17:23"},{text:"And lower to them the wing of humility out of mercy.",source:"Quran 17:24"},{text:"The servants of the Most Merciful are those who walk upon the earth humbly.",source:"Quran 25:63"},{text:"And when they pass by idle talk, they pass by with dignity.",source:"Quran 25:72"},{text:"My Lord, forgive and have mercy, for You are the best of the merciful.",source:"Quran 23:118"},{text:"And worship your Lord until there comes to you certainty.",source:"Quran 15:99"},{text:"And lower your wing to the believers.",source:"Quran 15:88"},{text:"And say: Work, for Allah will see your work.",source:"Quran 9:105"},{text:"So fear Allah as much as you are able.",source:"Quran 64:16"},{text:"Whoever is patient and forgives — that is of the matters requiring determination.",source:"Quran 42:43"},{text:"And do not despair of relief from Allah.",source:"Quran 12:87"},{text:"Let them pardon and overlook. Would you not love that Allah should forgive you?",source:"Quran 24:22"},{text:"If you support Allah, He will support you and plant your feet firmly.",source:"Quran 47:7"},{text:"Why do you say that which you do not do?",source:"Quran 61:2"},{text:"Great is hatred in the sight of Allah that you say what you do not do.",source:"Quran 61:3"},{text:"Actions are but by intentions, and each person will have only what he intended.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The most beloved deeds to Allah are the most consistent, even if small.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Take benefit of five before five: your health before sickness, your free time before busyness, your youth before old age, your wealth before poverty, and your life before death.",source:"Muhammad ﷺ (Al-Hakim)"},{text:"Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise.",source:"Muhammad ﷺ (Muslim)"},{text:"The strong believer is better and more beloved to Allah than the weak believer, though in both there is good.",source:"Muhammad ﷺ (Muslim)"},{text:"Strive for what benefits you, seek help from Allah, and do not feel helpless.",source:"Muhammad ﷺ (Muslim)"},{text:"None of you truly believes until he loves for his brother what he loves for himself.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of people are those most beneficial to people.",source:"Muhammad ﷺ (Al-Tabarani)"},{text:"Allah loves that when one of you does a task, he does it with excellence.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Whoever believes in Allah and the Last Day, let him speak good or remain silent.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his neighbor.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever believes in Allah and the Last Day, let him honor his guest.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The Muslim is the one from whose tongue and hand people are safe.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Richness is not in many possessions; richness is the richness of the soul.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Be in this world as though you were a stranger or a traveler.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever does not thank people has not thanked Allah.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The believer is not stung from the same hole twice.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Make things easy and do not make them difficult; give glad tidings and do not repel.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those with the best character.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A good word is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not belittle any good deed, even meeting your brother with a cheerful face.",source:"Muhammad ﷺ (Muslim)"},{text:"Fear Allah wherever you are, follow a bad deed with a good one to erase it, and treat people with good character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever relieves a believer's hardship in this world, Allah will relieve his hardship on the Day of Resurrection.",source:"Muhammad ﷺ (Muslim)"},{text:"Allah does not look at your appearance or wealth, but at your hearts and your deeds.",source:"Muhammad ﷺ (Muslim)"},{text:"The best of you is the one who is best to his family.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Truthfulness leads to righteousness, and righteousness leads to Paradise.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever guides another to good will have a reward like the one who does it.",source:"Muhammad ﷺ (Muslim)"},{text:"The upper hand is better than the lower hand.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"No one eats better food than that which he eats from the work of his own hands.",source:"Muhammad ﷺ (Bukhari)"},{text:"Seeking knowledge is an obligation upon every Muslim.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever does not show mercy to people, Allah will not show mercy to him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"How wonderful is the affair of the believer — all of his affairs are good for him.",source:"Muhammad ﷺ (Muslim)"},{text:"Tie your camel, then put your trust in Allah.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The most complete of believers in faith are those best in character.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Give the worker his wages before his sweat dries.",source:"Muhammad ﷺ (Ibn Majah)"},{text:"Whoever wakes secure in his home, healthy in body, with food for the day, has been given the whole world.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best charity is that given when you are healthy and hopeful of wealth.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Cleanliness is half of faith.",source:"Muhammad ﷺ (Muslim)"},{text:"Purity is half of faith, and praise of Allah fills the scale.",source:"Muhammad ﷺ (Muslim)"},{text:"Modesty brings nothing but good.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Modesty is part of faith.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Verily Allah is beautiful and loves beauty.",source:"Muhammad ﷺ (Muslim)"},{text:"Patience is at the first strike.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"There are two blessings which many people lose: health and free time.",source:"Muhammad ﷺ (Bukhari)"},{text:"The strong man is not the good wrestler; the strong man is the one who controls himself when angry.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Kindness is not found in anything except that it beautifies it.",source:"Muhammad ﷺ (Muslim)"},{text:"He is not one of us who does not show mercy to our young and respect to our elders.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever is deprived of gentleness is deprived of all good.",source:"Muhammad ﷺ (Muslim)"},{text:"Part of the excellence of a person's Islam is his leaving what does not concern him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"A believer to another believer is like a building whose parts support one another.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"The best of you are those who learn the Qur'an and teach it.",source:"Muhammad ﷺ (Bukhari)"},{text:"There is no envy except in two: a man given wealth who spends it rightly, and a man given wisdom who acts by it and teaches it.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Beware of suspicion, for suspicion is the falsest of speech.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"A person is upon the religion of his close friend, so let each of you consider whom he befriends.",source:"Muhammad ﷺ (Abu Dawud & Tirmidhi)"},{text:"The example of a good companion and a bad one is like the seller of musk and the blacksmith's bellows.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Charity does not decrease wealth.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever conceals the faults of another, Allah will conceal his faults in this world and the next.",source:"Muhammad ﷺ (Muslim)"},{text:"The supplication of a Muslim for his brother in his absence is answered.",source:"Muhammad ﷺ (Muslim)"},{text:"The two feet of a servant will not move on the Day of Judgment until he is asked about his life and how he spent it, and his knowledge and what he did with it.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"Whoever seeks the pleasure of Allah though it displeases the people, Allah will suffice him.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"This world is enjoyment, and the best enjoyment of this world is a righteous spouse.",source:"Muhammad ﷺ (Muslim)"},{text:"Deeds are judged by their endings.",source:"Muhammad ﷺ (Bukhari)"},{text:"Whoever calls others to guidance will have a reward like the rewards of those who follow him.",source:"Muhammad ﷺ (Muslim)"},{text:"Whoever among you sees an evil, let him change it with his hand; if he cannot, then with his tongue; if he cannot, then with his heart.",source:"Muhammad ﷺ (Muslim)"},{text:"A man's spending on his family is a charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever suppresses his anger while able to enact it, Allah will fill his heart with security and faith.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"The believer who mixes with people and bears their harm has greater reward than one who does not.",source:"Muhammad ﷺ (Tirmidhi & Ibn Majah)"},{text:"The best of people are those who live long and do good deeds.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The best of you are the best in paying off debts.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Whoever loves to meet Allah, Allah loves to meet him.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Every act of kindness is charity.",source:"Muhammad ﷺ (Bukhari & Muslim)"},{text:"Do not be people without minds of your own; if others do good, do good — and if they do wrong, do not be unjust.",source:"Muhammad ﷺ (Tirmidhi)"},{text:"The believer is a mirror to his brother.",source:"Muhammad ﷺ (Abu Dawud)"},{text:"Righteousness is good character.",source:"Muhammad ﷺ (Muslim)"},{text:"The believer is not one who eats his fill while his neighbor goes hungry.",source:"Muhammad ﷺ (Al-Bayhaqi)"},{text:"Take account of yourselves before you are taken to account, and weigh your deeds before they are weighed.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"May Allah have mercy on the one who shows me my faults.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Acquire knowledge before you become leaders.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I have never regretted my silence; as for my speech, I have often regretted it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Whoever does not know evil is more likely to fall into it.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"Sit with those who repent often, for they have the tenderest hearts.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"I hate to see a man idle — working neither for this world nor the next.",source:"Umar ibn al-Khattab رضي الله عنه"},{text:"The worth of a person is measured by what he does well.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Knowledge guards you, while you guard wealth.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"People are of two kinds: your brothers in faith, or your equals in humanity.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Do not be a slave to another when Allah has created you free.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"The tongue of the wise is behind his heart, and the heart of the fool is behind his tongue.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Today is action without reckoning, and tomorrow is reckoning without action.",source:"Ali ibn Abi Talib رضي الله عنه"},{text:"Anxiety over guaranteed provision, and neglect of required duty, are signs of a weak heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Concern for this world is darkness in the heart; concern for the Hereafter is light in the heart.",source:"Uthman ibn Affan رضي الله عنه"},{text:"Knowledge without action is a tree without fruit.",source:"Abu Bakr as-Siddiq رضي الله عنه"}];let Bo=class extends S{constructor(){super(...arguments),this.loaded=!1}connectedCallback(){super.connectedCallback(),this.unsubGoals=N(this,f,e=>e.goals),this.unsubCommits=N(this,f,e=>e.commitments),Promise.allSettled([f.getState().loadGoals(),f.getState().loadCommitments()]).then(()=>{this.loaded=!0})}disconnectedCallback(){super.disconnectedCallback(),this.unsubGoals?.(),this.unsubCommits?.()}todaysReminder(){const e=Math.floor(Date.now()/864e5);return wa[e%wa.length]}renderSource(e){const t=e.split("ﷺ");return t.length===1?e:t.flatMap((i,s)=>s===0?[i]:[r`<span class="inline-block text-[1.35em] leading-none align-[-0.15em]">\ufdfa</span>`,i])}render(){const e=f.getState(),t=e.goals.filter(n=>!n.archived),i=e.commitments;if(this.loaded&&t.length===0&&i.length===0)return c;const s=this.todaysReminder();return r`<section class="goals-metrics">
      <h1 class="sr-only">Goals</h1>
      <p class="goals-quote">
        <span class="goals-quote-text">${s.text}</span>
        <span class="goals-quote-source">${this.renderSource(s.source)}</span>
      </p>
    </section>`}};Wc([h()],Bo.prototype,"loaded",2);Bo=Wc([k("goals-metrics")],Bo);const ka=/\[([^\]]+)\]\((https?:\/\/[^)]+)\)|https?:\/\/[^\s]+|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*\n]+)\*|_([^_\n]+)_|`([^`]+)`/g;function Gc(e){const t=[];let i=0,s;for(ka.lastIndex=0;(s=ka.exec(e))!==null;){s.index>i&&t.push(e.slice(i,s.index));const[,n,o,a,l,d,u,p]=s;if(n||s[0].startsWith("http")){const m=n?o:s[0];t.push(r`<a
          href=${m}
          target="_blank"
          rel="noopener noreferrer"
          class="underline opacity-70 hover:opacity-100"
          @click=${g=>g.stopPropagation()}
          >${n??m}</a
        >`)}else a?t.push(r`<strong class="font-semibold">${a}</strong>`):l?t.push(r`<s class="opacity-70">${l}</s>`):d||u?t.push(r`<em class="italic">${d??u}</em>`):p&&t.push(r`<code
          class="font-mono text-[0.85em] px-1 py-0.5 rounded"
          style="background:color-mix(in srgb, var(--color-muted) 15%, transparent);"
          >${p}</code
        >`);i=s.index+s[0].length}return i<e.length&&t.push(e.slice(i)),t}function rn(e){const t=e.target,i=t.selectionStart??0,s=t.selectionEnd??0;if(i===s)return;const n=(e.clipboardData?.getData("text/plain")??"").trim();if(!/^https?:\/\/\S+$/.test(n))return;const o=t.value.slice(i,s).replace(/[[\]]/g,"");if(!o.trim())return;e.preventDefault();const a=n.replace(/\(/g,"%28").replace(/\)/g,"%29");t.setRangeText(`[${o}](${a})`,i,s,"end"),t.dispatchEvent(new Event("input",{bubbles:!0}))}var bm=Object.defineProperty,vm=Object.getOwnPropertyDescriptor,fs=(e,t,i,s)=>{for(var n=s>1?void 0:s?vm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&bm(t,i,n),n};const Vc=["January","February","March","April","May","June","July","August","September","October","November","December"],Yc=["M","T","W","T","F","S","S"];function ym(e){const t=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())),i=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-i);const s=new Date(Date.UTC(t.getUTCFullYear(),0,1)),n=Math.ceil(((t.getTime()-s.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function xm(e){const t=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())),i=t.getUTCDay()||7;return t.setUTCDate(t.getUTCDate()-(i-1)),t}function Uo(e){const t=/^(\d{4})-W(\d{2})$/.exec(e);if(!t||!t[1]||!t[2])return null;const i=Number(t[1]),s=Number(t[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,a=new Date(n.getTime()-(o-1)*864e5);return new Date(a.getTime()+(s-1)*7*864e5)}function Qc(e,t){const i=new Date(Date.UTC(e,t,1)),s=xm(i),n=[];for(let o=0;o<6;o++){const a=[];for(let d=0;d<7;d++)a.push(new Date(s.getTime()+(o*7+d)*864e5));const l=a[0];n.push({week:ym(l),days:a})}return n}let Ei=class extends S{constructor(){super(...arguments),this.selected=Ae(),this.open=!1,this.viewYear=new Date().getUTCFullYear(),this.viewMonth=new Date().getUTCMonth(),this.outsideHandler=e=>{this.open&&(this.contains(e.target)||this.close())},this.keyHandler=e=>{e.key==="Escape"&&this.open&&this.close()}}connectedCallback(){super.connectedCallback(),document.addEventListener("mousedown",this.outsideHandler),document.addEventListener("keydown",this.keyHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("mousedown",this.outsideHandler),document.removeEventListener("keydown",this.keyHandler)}willUpdate(e){if(e.has("open")&&this.open||e.has("selected")&&this.open){const t=Uo(this.selected);if(t){const i=new Date(t.getTime()+2592e5);this.viewYear=i.getUTCFullYear(),this.viewMonth=i.getUTCMonth()}}}close(){this.open=!1,this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}select(e){this.selected=e,this.dispatchEvent(new CustomEvent("select",{detail:{week:e},bubbles:!0,composed:!0})),this.close()}shiftMonth(e){const t=new Date(Date.UTC(this.viewYear,this.viewMonth+e,1));this.viewYear=t.getUTCFullYear(),this.viewMonth=t.getUTCMonth()}goToday(){this.select(Ae())}render(){if(!this.open)return c;const e=Qc(this.viewYear,this.viewMonth),t=new Date,i=`${t.getUTCFullYear()}-${t.getUTCMonth()}-${t.getUTCDate()}`;return r`
      <div
        class="absolute z-50 mt-1 right-0 top-full w-[280px] max-w-[calc(100vw-2rem)] rounded-md border border-line bg-surface shadow-lg p-2 font-ui text-[12px] text-ink"
        @mousedown=${s=>s.stopPropagation()}
      >
        <div class="flex items-center justify-between px-1 pb-2">
          <div class="flex items-center gap-1">
            <button
              class="w-6 h-6 grid place-items-center rounded hover:bg-[var(--hover)] text-muted hover:text-ink"
              aria-label="Previous month"
              @click=${()=>this.shiftMonth(-1)}
            >‹</button>
            <div class="px-1 font-medium">${Vc[this.viewMonth]} ${this.viewYear}</div>
            <button
              class="w-6 h-6 grid place-items-center rounded hover:bg-[var(--hover)] text-muted hover:text-ink"
              aria-label="Next month"
              @click=${()=>this.shiftMonth(1)}
            >›</button>
          </div>
          <button
            class="text-[10px] px-1.5 py-0.5 rounded text-muted hover:text-ink hover:bg-[var(--hover)]"
            @click=${this.goToday}
          >This week</button>
        </div>

        <div class="grid grid-cols-[28px_repeat(7,1fr)] gap-y-0.5 text-[10px] text-muted px-0.5">
          <div class="text-center">Wk</div>
          ${Yc.map(s=>r`<div class="text-center">${s}</div>`)}
        </div>

        <div class="mt-1">
          ${e.map(s=>{const n=s.week===this.selected;return r`
              <button
                class="grid grid-cols-[28px_repeat(7,1fr)] w-full items-center rounded text-[12px] py-0.5 ${n?"bg-[var(--accent-soft)] text-ink":"hover:bg-[var(--hover)] text-muted"}"
                @click=${()=>this.select(s.week)}
                aria-label=${`Select week ${s.week}`}
              >
                <div class="text-center text-[10px] ${n?"text-[var(--accent)] font-medium":"text-muted"}">
                  ${Number(s.week.slice(-2))}
                </div>
                ${s.days.map(o=>{const a=o.getUTCMonth()===this.viewMonth,d=`${o.getUTCFullYear()}-${o.getUTCMonth()}-${o.getUTCDate()}`===i;return r`
                    <div
                      class="h-7 grid place-items-center rounded-sm ${d?"font-semibold text-[var(--accent)]":""} ${a?n?"text-ink":"":"opacity-40"}"
                    >${o.getUTCDate()}</div>
                  `})}
              </button>
            `})}
        </div>
      </div>
    `}};fs([b()],Ei.prototype,"selected",2);fs([b({type:Boolean})],Ei.prototype,"open",2);fs([h()],Ei.prototype,"viewYear",2);fs([h()],Ei.prototype,"viewMonth",2);Ei=fs([k("week-picker")],Ei);var wm=Object.defineProperty,km=Object.getOwnPropertyDescriptor,Ar=(e,t,i,s)=>{for(var n=s>1?void 0:s?km(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&wm(t,i,n),n};function Ae(){const e=new Date,t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())),i=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-i);const s=new Date(Date.UTC(t.getUTCFullYear(),0,1)),n=Math.ceil(((t.getTime()-s.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function Xi(e,t){const i=/^(\d{4})-W(\d{2})$/.exec(e);if(!i||!i[1]||!i[2])return e;const s=Number(i[1]),n=Number(i[2]),o=new Date(Date.UTC(s,0,4)),a=o.getUTCDay()||7,l=new Date(o.getTime()-(a-4)*864e5),d=new Date(l.getTime()+(n-1+t)*7*864e5);return $m(d)}function $m(e){const t=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate())),i=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-i);const s=new Date(Date.UTC(t.getUTCFullYear(),0,1)),n=Math.ceil(((t.getTime()-s.getTime())/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(n).padStart(2,"0")}`}function Sm(e){const t=/^(\d{4})-W(\d{2})$/.exec(e);if(!t||!t[1]||!t[2])return null;const i=Number(t[1]),s=Number(t[2]),n=new Date(Date.UTC(i,0,4)),o=n.getUTCDay()||7,a=new Date(n.getTime()-(o-1)*864e5),l=new Date(a.getTime()+(s-1)*7*864e5),d=new Date(l.getTime()+6*864e5);return{start:l,end:d}}const $a=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Mt(e){const t=Sm(e);if(!t)return e;const i=$a[t.start.getUTCMonth()],s=$a[t.end.getUTCMonth()],n=t.start.getUTCDate(),o=t.end.getUTCDate();return i===s?`${i} ${n}–${o}`:`${i} ${n} – ${s} ${o}`}let an=class extends S{constructor(){super(...arguments),this.jump=!1,this.pickerOpen=!1}connectedCallback(){super.connectedCallback(),this.unsub=N(this,f,e=>e.currentWeek)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.()}async goto(e){await f.getState().setWeek(e)}togglePicker(e){e.stopPropagation(),this.pickerOpen=!this.pickerOpen}onPickerSelect(e){this.pickerOpen=!1,e.detail?.week&&this.goto(e.detail.week)}onPickerClose(){this.pickerOpen=!1}render(){const e=f.getState().currentWeek??Ae(),t=Ae(),i=e!==t,s=`week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium hover:bg-hover ${i?"text-muted hover:text-ink":"text-ink"}`,n="week-nav-arrow w-6 h-6 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover";return r`
      <div class="week-nav-controls flex items-center gap-2 text-sm" role="group" aria-label="Week navigation">
        ${i&&!this.jump?r`<button type="button" class="week-nav-reset rounded px-2 text-xs font-medium text-accent hover:bg-hover whitespace-nowrap" @click=${()=>void this.goto(t)}>This week</button>`:c}
        <div class="week-nav-range relative flex items-center gap-0.5">
          <button type="button" class=${n} aria-label="Previous week" title="Previous week" @click=${()=>void this.goto(Xi(e,-1))}>
            <sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?r`<button
                type="button"
                class="week-nav-date rounded px-2 whitespace-nowrap tabular-nums font-medium ${i?"text-muted hover:text-ink hover:bg-hover":"text-ink cursor-default"}"
                aria-label=${i?`${Mt(e)}, back to this week`:`${Mt(e)}, this week`}
                title=${i?"Back to this week":c}
                aria-disabled=${i?"false":"true"}
                @click=${()=>{i&&this.goto(t)}}
              >${Mt(e)}</button>`:r`<button
                type="button"
                class=${s}
                aria-label=${`Pick a week, ${Mt(e)} selected`}
                aria-haspopup="dialog"
                aria-expanded=${this.pickerOpen}
                @click=${this.togglePicker}
              >${Mt(e)}</button>`}
          <button type="button" class=${n} aria-label="Next week" title="Next week" @click=${()=>void this.goto(Xi(e,1))}>
            <sc-icon name="lucide-chevron-right" class="w-4 h-4"></sc-icon>
          </button>
          ${this.jump?c:r`<week-picker
                .selected=${e}
                .open=${this.pickerOpen}
                @select=${this.onPickerSelect}
                @close=${this.onPickerClose}
              ></week-picker>`}
        </div>
      </div>
    `}};Ar([b({type:Boolean})],an.prototype,"jump",2);Ar([h()],an.prototype,"pickerOpen",2);an=Ar([k("week-nav")],an);var Tm=Object.defineProperty,Cm=Object.getOwnPropertyDescriptor,Ze=(e,t,i,s)=>{for(var n=s>1?void 0:s?Cm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Tm(t,i,n),n};let wt=class extends S{constructor(){super(...arguments),this.index=0,this.highlight=!1,this.editing=!1,this.dragEnabled=!1,this.dragOverPos=null,this.onPendingDelete=()=>this.requestUpdate(),this.onRowTap=e=>{!nt()||this.editing||e.target.closest("button, textarea, a")||(this.clearHighlight(),si({kind:"commit",id:this.commit.id}))},this.onContextMenu=e=>{if(nt()||this.editing||e.target.closest("a, textarea"))return;e.preventDefault(),this.clearHighlight();const t=this.commit;Uc({anchor:e.currentTarget,point:{x:e.clientX,y:e.clientY},label:t.title,onQuote:()=>Tr(t.title,Nc(this.linkedGoal?.title),`task:${t.id}`),onFix:()=>Cr(t.id,t.title),extra:[{label:t.recurring?"Stop repeating":"Repeat weekly",run:()=>void f.getState().updateCommitment(t.id,{recurring:!t.recurring})}]})},this.onHandleDown=()=>{this.dragEnabled=!0},this.onDragStart=e=>{if(!this.dragEnabled){e.preventDefault();return}e.dataTransfer&&(e.dataTransfer.setData("text/x-commit-id",String(this.commit.id)),e.dataTransfer.setData("text/plain",this.commit.title),e.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.dragEnabled=!1,this.dragOverPos=null},this.onDragOver=e=>{if(!e.dataTransfer?.types.includes("text/x-commit-id"))return;e.preventDefault(),e.dataTransfer.dropEffect="move";const t=e.currentTarget.getBoundingClientRect();this.dragOverPos=e.clientY<t.top+t.height/2?"before":"after"},this.onDragLeave=()=>{this.dragOverPos=null},this.onDrop=async e=>{const t=e.dataTransfer?.getData("text/x-commit-id"),i=t?Number(t):NaN,s=this.dragOverPos;if(this.dragOverPos=null,!Number.isFinite(i)||i===this.commit.id)return;e.preventDefault();const n=f.getState(),o=n.commitments.findIndex(l=>l.id===i);let a=s==="after"?this.index+1:this.index;o>=0&&o<a&&(a-=1),await n.reorderCommitment(i,a)}}connectedCallback(){super.connectedCallback(),this.unsub=N(this,f,e=>e.goals),this.unsub2=N(this,f,e=>e.northStars),this.unsubFocused=N(this,f,e=>e.focusedRowKey),window.addEventListener(ii,this.onPendingDelete)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.unsub2?.(),this.unsubFocused?.(),this.detachSwipe?.(),this.detachSwipe=void 0,window.removeEventListener(ii,this.onPendingDelete)}updated(e){if(e.has("editing")&&this.editing&&this.editInput&&(this.editInput.focus(),this.editInput.select(),this.autoGrow(this.editInput)),this.style.display=kr(`commit:${this.commit.id}`)?"none":"",!this.detachSwipe){const t=this.querySelector("li.commit-li");t&&(this.detachSwipe=$r(t,{onRight:()=>{const i=this.commit,s=i.done===1;this.clearHighlight(),f.getState().updateCommitment(i.id,{done:!s}),ms(s?"Marked not done":"Completed",{onUndo:()=>void f.getState().updateCommitment(i.id,{done:s})})},onLeft:()=>{const i=this.commit.id;$i(`commit:${i}`,"Task deleted",()=>f.getState().deleteCommitment(i))}}))}}autoGrow(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}get linkedGoal(){return Hc(this.commit,f.getState().goals)}async toggleDone(e){e.stopPropagation(),this.clearHighlight(),await f.getState().updateCommitment(this.commit.id,{done:!this.commit.done})}async toggleRecurring(e){e.stopPropagation(),this.clearHighlight(),await f.getState().updateCommitment(this.commit.id,{recurring:!this.commit.recurring})}async onDelete(e){e.stopPropagation();const t=document.createElement("commit-delete-dialog");t.commit=this.commit,document.body.append(t)}onMarkerClick(e){e.stopPropagation();const t=e.currentTarget;this.dispatchEvent(new CustomEvent("open-picker",{detail:{commitId:this.commit.id,anchor:t},bubbles:!0,composed:!0}))}clearHighlight(){this.highlight&&this.dispatchEvent(new CustomEvent("commit-touched",{detail:{id:this.commit.id},bubbles:!0,composed:!0}))}startEdit(e){if(e.stopPropagation(),this.clearHighlight(),nt()){if(e.target.closest("a"))return;si({kind:"commit",id:this.commit.id});return}this.editing=!0}async commitEdit(e){if(!this.editing)return;const i=(this.editInput?.value??"").trim(),s=this.commit.title;this.editing=!1,e&&i&&i!==s&&await f.getState().updateCommitment(this.commit.id,{title:i})}onEditKey(e){e.key==="Enter"?(e.preventDefault(),this.commitEdit(!0)):e.key==="Escape"&&(e.preventDefault(),this.commitEdit(!1))}renderMarker(){const e=this.linkedGoal;if(e){const t=e.symbol??null,i=e.color??null,s=t?ai[t]:void 0;if(t&&s){const o=i?`color:var(--nsc-${i})`:"";return r`<span
          class="ns-marker inline-flex items-center justify-center w-3.5 h-3.5"
          style=${o}
          >${V(ri(s))}</span
        >`}const n=i?`background:var(--nsc-${i})`:"background:var(--muted)";return r`<span
        class="inline-block w-2.5 h-2.5 rounded-full"
        style=${n}
      ></span>`}return r`
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
           stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"></circle>
        <path class="plus-h" d="M8 12h8"></path>
        <path class="plus-v" d="M12 8v8"></path>
      </svg>
    `}render(){const e=this.commit,t=this.linkedGoal,i=t?t.title:"Assign to a goal or KR",s=e.done===1,n=s?"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-accent border-accent":"shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-transparent border-line hover:border-ink",o=`commit:${e.id}`,l=f.getState().focusedRowKey===o?"bg-hover":"";return r`
      <li
        class="wk-row commit-li group/row flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded hover:bg-hover ${l} ${this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent"}"
        data-id=${e.id}
        data-row-key=${o}
        draggable=${this.dragEnabled?"true":"false"}
        @dragstart=${this.onDragStart}
        @dragend=${this.onDragEnd}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @click=${this.onRowTap}
        @contextmenu=${this.onContextMenu}
      >
        <span
          class="commit-handle shrink-0 cursor-grab text-muted opacity-0 group-hover/row:opacity-60 hover:!opacity-100 select-none leading-none"
          title="Drag to reorder"
          style="font-size:14px;letter-spacing:-1px;"
          @mousedown=${this.onHandleDown}
          @mouseup=${()=>this.dragEnabled=!1}
        >⠿</span>
        <button
          type="button"
          class="commit-check row-check ${n}"
          style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
          aria-label=${s?"Mark incomplete":"Mark complete"}
          @click=${this.toggleDone}
        >
          ${s?r`<svg
                width="10"
                height="10"
                viewBox="0 0 16 16"
                fill="none"
                stroke="#fff"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="transition: transform .14s cubic-bezier(.34,1.56,.64,1);"
              ><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`:c}
        </button>
        <div class="commit-body flex-1 min-w-0 flex items-center gap-2">
        ${this.editing?r`
              <textarea
                class="inline-edit flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none p-0 resize-none overflow-hidden leading-snug"
                rows="1"
                .value=${e.title}
                @input=${d=>this.autoGrow(d.target)}
                @keydown=${this.onEditKey}
                @paste=${rn}
                @blur=${()=>this.commitEdit(!0)}
              ></textarea>
            `:r`
              <span
                class="commit-title min-w-0 text-sm cursor-text ${s?"line-through text-muted":this.highlight?"font-medium":"text-ink"}"
                style=${this.highlight&&!s?"color:var(--nsc-green);":""}
                @click=${this.startEdit}
              >${Gc(e.title)}${t?r`<button type="button" class="commit-goal-inline" aria-label=${`Change category (${t.title})`} title=${i}
                    @click=${this.onMarkerClick}>${this.renderMarker()}</button>`:c}</span>
            `}
        ${""}
        ${!s&&!e.recurring&&(e.carried??0)>=2?r`<span class="commit-pulled ${(e.carried??0)>=3?"is-stuck":""}"
              title=${`Pulled forward ${e.carried} weeks without being done. Do it, park it in Backlog, or delete it.`}
              >Pulled ${e.carried}×</span>`:c}
        ${e.owner==="agent"?r`<span
              class="shrink-0 self-center text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none"
              style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
              title="An agent owns this task and may pick it up"
              >agent</span
            >`:c}
        ${""}
        ${e.recurring?r`<button
          class="commit-repeat-btn text-accent w-6 h-6 grid place-items-center rounded hover:bg-hover"
          aria-label="Stop repeating weekly"
          aria-pressed="true"
          title="Repeats every week. Click to stop."
          @click=${this.toggleRecurring}
        ><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m17 2 4 4-4 4"></path><path d="M3 11v-1a4 4 0 0 1 4-4h14"></path>
          <path d="m7 22-4-4 4-4"></path><path d="M21 13v1a4 4 0 0 1-4 4H3"></path>
        </svg></button>`:c}
        ${""}
        ${t?c:r`<button
          class="commit-marker-btn opacity-0 group-hover/row:opacity-60 hover:!opacity-100 w-6 h-6 grid place-items-center rounded hover:bg-hover"
          aria-label="Assign category"
          title=${i}
          @click=${this.onMarkerClick}
        >${this.renderMarker()}</button>`}
        <button
          class="commit-del ml-auto w-5 h-5 grid place-items-center text-muted hover:text-ink opacity-0 group-hover/row:opacity-100 transition-opacity"
          aria-label="Delete"
          @click=${this.onDelete}
        >×</button>
        </div>
      </li>
    `}};Ze([b({attribute:!1})],wt.prototype,"commit",2);Ze([b({attribute:!1})],wt.prototype,"index",2);Ze([b({type:Boolean})],wt.prototype,"highlight",2);Ze([h()],wt.prototype,"editing",2);Ze([h()],wt.prototype,"dragEnabled",2);Ze([h()],wt.prototype,"dragOverPos",2);Ze([W("textarea.inline-edit")],wt.prototype,"editInput",2);wt=Ze([k("commit-row")],wt);let ln=class extends S{constructor(){super(...arguments),this.commit=null,this.deleting=!1}close(){this.deleting||this.remove()}async confirmDelete(){if(!(!this.commit||this.deleting)){this.deleting=!0;try{await f.getState().deleteCommitment(this.commit.id),this.remove()}catch(e){console.warn("[goals] commitment delete failed",e),this.deleting=!1}}}render(){const e=this.commit,t=e?.series_id!=null,i=e?Mt(e.week):"the selected week";return r`<sc-dialog label=${t?"Delete repeating task?":"Delete this task?"} open @sc-hide=${this.close}>
      <p class="text-sm text-ink leading-relaxed">
        ${t?r`Delete “${e?.title??""}” from <strong>${i}</strong> and every week after it? Earlier weeks and their completion status will stay unchanged.`:r`Delete “${e?.title??""}” from <strong>${i}</strong>?`}
      </p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class="px-3 py-1.5 rounded-md text-sm ring-1 ring-inset ring-line bg-surface hover:bg-hover" @click=${this.close}>Cancel</button>
        <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.deleting} @click=${()=>void this.confirmDelete()}>
          ${this.deleting?"Deleting…":t?"Delete this and future":"Delete"}
        </button>
      </div>
    </sc-dialog>`}};Ze([b({attribute:!1})],ln.prototype,"commit",2);Ze([h()],ln.prototype,"deleting",2);ln=Ze([k("commit-delete-dialog")],ln);var Em=Object.defineProperty,Dm=Object.getOwnPropertyDescriptor,pi=(e,t,i,s)=>{for(var n=s>1?void 0:s?Dm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Em(t,i,n),n};const Am=448,bi=8;function Ss(e,t,i=""){const s=ai[e];return s?r`<span
    class="inline-flex items-center justify-center shrink-0 ${i}"
    style="width:${t}px;height:${t}px"
    >${V(ri(s))}</span
  >`:c}let Rt=class extends S{constructor(){super(...arguments),this.anchor=null,this.currentGoalId=null,this.currentKeyResultId=null,this.query="",this.expanded=null,this.outsideClickHandler=e=>{const t=e.target;t&&(this.contains(t)||this.anchor&&this.anchor.contains(t)||this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})))}}connectedCallback(){super.connectedCallback(),this.unsub=N(this,f,e=>e.goals),requestAnimationFrame(()=>{document.addEventListener("click",this.outsideClickHandler),this.searchEl?.focus()})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),document.removeEventListener("click",this.outsideClickHandler)}updated(){this.positionToAnchor()}positionToAnchor(){if(!this.anchor)return;const e=this.anchor.getBoundingClientRect(),t=window.innerWidth,i=this.firstElementChild?.getBoundingClientRect().width||Am;this.style.position="fixed",this.style.zIndex="1000";const s=t-e.right,n=Math.max(bi,t-i-bi);this.style.right=`${Math.min(Math.max(s,bi),n)}px`;const o=this.getBoundingClientRect().height||320,a=window.innerHeight-e.bottom,l=e.top;a>=o+bi||a>=l?(this.style.top=`${e.bottom+6}px`,this.style.bottom="",this.style.maxHeight=`${Math.max(160,a-bi)}px`):(this.style.top="",this.style.bottom=`${window.innerHeight-e.top+6}px`,this.style.maxHeight=`${Math.max(160,l-bi)}px`),this.style.display="flex",this.style.flexDirection="column"}activeGoals(){return f.getState().goals.filter(e=>e.status==="active")}expandedSet(e){if(this.expanded)return this.expanded;const t=new Set,i=this.currentKeyResultId!=null?e.find(s=>(s.keyResults??[]).some(n=>n.id===this.currentKeyResultId)):e.find(s=>s.id===this.currentGoalId);return i&&t.add(i.id),this.expanded=t,t}toggleGoal(e,t){t.stopPropagation();const i=new Set(this.expandedSet(this.activeGoals()));i.has(e)?i.delete(e):i.add(e),this.expanded=i}buildItems(){const e=this.query.trim().toLowerCase(),t=this.activeGoals(),i=this.expandedSet(t),s=[];e||s.push({kind:"none",label:"None",current:this.currentGoalId==null&&this.currentKeyResultId==null});for(const n of t){const o=n.keyResults??[],a=n.title.toLowerCase();if(!(!e||a.includes(e)||o.some(u=>u.title.toLowerCase().includes(e))))continue;const d=e?!0:i.has(n.id);if(s.push({kind:"goal",id:n.id,label:n.title,northStar:n.north_star,current:this.currentGoalId===n.id&&this.currentKeyResultId==null,krCount:o.length,expanded:d}),!!d)for(const u of o)e&&!a.includes(e)&&!u.title.toLowerCase().includes(e)||s.push({kind:"kr",id:u.id,parent:n.id,label:u.title,northStar:n.north_star,current:this.currentKeyResultId===u.id})}return s}pick(e){let t;e.kind==="none"?t={goalId:null,keyResultId:null}:e.kind==="goal"?t={goalId:e.id,keyResultId:null}:t={goalId:null,keyResultId:e.id},this.dispatchEvent(new CustomEvent("pick",{detail:t,bubbles:!0,composed:!0}))}onSearchKey(e){if(e.key==="Escape"){if(e.preventDefault(),this.query){this.query="";return}this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}));return}if(e.key==="Enter"&&this.query.trim()){const t=this.buildItems(),i=t.find(s=>s.kind==="kr")??t.find(s=>s.kind==="goal");i&&(e.preventDefault(),this.pick(i))}}renderNsMarker(e,t){if(!e)return c;const i=f.getState().northStars.find(u=>u.slug===e),s=i?.symbol??null,n=i?.color??null,o=t==="goal"?15:13,a=t==="goal"?1:.8,l=s?ai[s]:void 0,d=n?`color:var(--nsc-${n});opacity:${a}`:`opacity:${a}`;return s&&l?r`<span
        class="inline-flex items-center justify-center shrink-0"
        style="width:${o}px;height:${o}px;${d}"
        >${V(ri(l))}</span
      >`:r`<span
      class="inline-block rounded-full shrink-0"
      style="width:8px;height:8px;background:${n?`var(--nsc-${n})`:"var(--muted)"};opacity:${a}"
    ></span>`}renderCheck(e){return e?Ss("check",14,"text-accent ml-auto"):c}renderRow(e){const t="flex items-center gap-2 min-h-8 px-2 py-1.5 rounded-md cursor-pointer text-sm select-none transition-colors",i=e.current?"bg-accent-soft":"hover:bg-hover";if(e.kind==="none")return r`
        <li
          class="${t} ${i} text-muted"
          role="option"
          aria-selected=${e.current?"true":"false"}
          @click=${()=>this.pick(e)}
        >
          <span class="w-5 shrink-0"></span>
          <span
            class="inline-block w-3 h-3 rounded-full border border-dashed border-muted/70 shrink-0"
          ></span>
          <span class="truncate flex-1">${e.label}</span>
          ${this.renderCheck(e.current)}
        </li>
      `;if(e.kind==="goal"){const s=e.krCount>0;return r`
        <li
          class="${t} ${i} mt-1 font-semibold text-ink"
          role="option"
          aria-selected=${e.current?"true":"false"}
          @click=${()=>this.pick(e)}
        >
          ${s?r`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded text-muted hover:text-ink hover:bg-hover shrink-0 transition-transform ${e.expanded?"rotate-90":""}"
                aria-label=${e.expanded?"Collapse key results":"Expand key results"}
                aria-expanded=${e.expanded?"true":"false"}
                @click=${n=>this.toggleGoal(e.id,n)}
              >
                ${Ss("chevron-right",14)}
              </button>`:r`<span class="w-5 shrink-0"></span>`}
          ${this.renderNsMarker(e.northStar,"goal")}
          <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${e.label}</span>
          ${s&&!e.expanded?r`<span class="text-[11px] font-normal text-muted tabular-nums shrink-0"
                >${e.krCount} KR${e.krCount===1?"":"s"}</span
              >`:c}
          ${this.renderCheck(e.current)}
        </li>
      `}return r`
      <li
        class="${t} ${i} pl-9 text-ink/85"
        role="option"
        aria-selected=${e.current?"true":"false"}
        @click=${()=>this.pick(e)}
      >
        ${this.renderNsMarker(e.northStar,"kr")}
        <span class="flex-1 min-w-0 line-clamp-2 leading-snug">${e.label}</span>
        ${this.renderCheck(e.current)}
      </li>
    `}render(){const e=this.buildItems(),t=e.some(i=>i.kind!=="none");return r`
      <div
        class="w-[28rem] max-w-[calc(100vw-1rem)] min-h-0 flex flex-col bg-popover rounded-xl overflow-hidden"
        style="box-shadow: var(--popover-shadow)"
        role="dialog"
        aria-label="Assign to goal or key result"
        @click=${i=>i.stopPropagation()}
      >
        <div class="flex items-center gap-2 h-9 px-3 border-b border-line text-muted shrink-0">
          ${Ss("search",14)}
          <input
            class="cp-search flex-1 min-w-0 h-full bg-transparent text-sm text-ink placeholder:text-muted border-0 outline-none focus:outline-none focus:ring-0"
            type="text"
            placeholder="Search goals or KRs…"
            autocomplete="off"
            spellcheck="false"
            .value=${this.query}
            @input=${i=>{this.query=i.target.value}}
            @keydown=${this.onSearchKey}
          />
          ${this.query?r`<button
                type="button"
                class="w-5 h-5 grid place-items-center rounded hover:bg-hover hover:text-ink shrink-0"
                aria-label="Clear search"
                @click=${()=>{this.query="",this.searchEl?.focus()}}
              >
                ${Ss("x",12)}
              </button>`:c}
        </div>
        <ul class="flex-1 min-h-0 overflow-y-auto p-1" role="listbox">
          ${e.map(i=>this.renderRow(i))}
          ${t?c:r`<li class="px-3 py-6 text-sm text-muted text-center">
                No goals or KRs match “${this.query.trim()}”
              </li>`}
        </ul>
      </div>
    `}};pi([b({attribute:!1})],Rt.prototype,"anchor",2);pi([b({type:Number})],Rt.prototype,"currentGoalId",2);pi([b({type:Number})],Rt.prototype,"currentKeyResultId",2);pi([h()],Rt.prototype,"query",2);pi([h()],Rt.prototype,"expanded",2);pi([W(".cp-search")],Rt.prototype,"searchEl",2);Rt=pi([k("category-picker")],Rt);var Mm=Object.defineProperty,Pm=Object.getOwnPropertyDescriptor,mi=(e,t,i,s)=>{for(var n=s>1?void 0:s?Pm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Mm(t,i,n),n};let Nt=class extends S{constructor(){super(...arguments),this.mode="open",this.matchingIds=null,this.pickerCommitId=null,this.pickerAnchor=null,this.dragOverIdea=!1,this.highlightIds=on("commitment"),this.onFresh=()=>{this.highlightIds=on("commitment")},this.flash=new sn(this,"commitment"),this.onOpsEvent=e=>{const t=e.detail;this.flash.take(t),this.mode==="open"&&t?.action==="refresh"&&t.added?.kind==="commitment"&&Sn("commitment",t.added.id)},this.onCommitTouched=e=>{const t=e.detail?.id;t!=null&&Lc("commitment",t)},this.onIdeaDragOver=e=>{this.mode==="open"&&e.dataTransfer?.types.includes("text/x-idea-id")&&(e.preventDefault(),e.dataTransfer.dropEffect="move",this.dragOverIdea=!0)},this.onIdeaDragLeave=()=>{this.dragOverIdea=!1},this.onIdeaDrop=async e=>{if(this.mode!=="open")return;const t=e.dataTransfer?.getData("text/x-idea-id");if(!t)return;e.preventDefault(),this.dragOverIdea=!1;const i=(e.dataTransfer?.getData("text/plain")||"").trim();i&&await Tn(Number(t),i)}}connectedCallback(){super.connectedCallback(),this.unsubCommits=N(this,f,e=>e.commitments),this.unsubGoals=N(this,f,e=>e.goals),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener(Ji,this.onFresh),this.onFresh()}disconnectedCallback(){document.removeEventListener(Ji,this.onFresh),super.disconnectedCallback(),this.unsubCommits?.(),this.unsubGoals?.(),document.removeEventListener("ops-event",this.onOpsEvent)}onOpenPicker(e){if(this.pickerCommitId===e.detail.commitId){this.closePicker();return}this.pickerCommitId=e.detail.commitId,this.pickerAnchor=e.detail.anchor}closePicker(){this.pickerCommitId=null,this.pickerAnchor=null}async onPick(e){const t=this.pickerCommitId;t!=null&&(this.closePicker(),await f.getState().updateCommitment(t,{goalId:e.detail.goalId,keyResultId:e.detail.keyResultId}))}row(e,t){return r`<commit-row class=${this.flash.cls(e.id)} data-flash=${this.flash.key(e.id)} .commit=${e} .index=${t.indexOf(e)} .highlight=${this.highlightIds.has(e.id)}></commit-row>`}render(){const e=f.getState().commitments,t=e.filter(s=>(this.mode==="done"?s.done:!s.done)&&(!this.matchingIds||this.matchingIds.has(s.id))),i=t.find(s=>s.id===this.pickerCommitId)??null;return r`
      <ul
        class="commits"
        style=${this.mode==="open"?this.dragOverIdea?"min-height:32px;box-shadow:inset 0 0 0 1.5px var(--accent);border-radius:12px;":"min-height:8px;":""}
        @open-picker=${this.onOpenPicker}
        @commit-touched=${this.onCommitTouched}
        @dragover=${this.onIdeaDragOver}
        @dragleave=${this.onIdeaDragLeave}
        @drop=${this.onIdeaDrop}
      >
        ${rr(t,s=>s.id,s=>this.row(s,e))}
        ${this.mode==="open"&&!this.matchingIds?this.flash.ghosts.map(s=>r`<li class="wk-row agent-flash agent-flash-removed flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 border-t-2 border-b-2 border-transparent"
              data-flash=${this.flash.key(s.id)} title="Removed by the agent. Click to dismiss.">${s.title}</li>`):c}
      </ul>
      ${i&&this.pickerAnchor?r`
            <category-picker
              .anchor=${this.pickerAnchor}
              .currentGoalId=${i.goal_id}
              .currentKeyResultId=${i.key_result_id}
              @pick=${this.onPick}
              @close=${this.closePicker}
            ></category-picker>
          `:c}
    `}};mi([b()],Nt.prototype,"mode",2);mi([b({attribute:!1})],Nt.prototype,"matchingIds",2);mi([h()],Nt.prototype,"pickerCommitId",2);mi([h()],Nt.prototype,"pickerAnchor",2);mi([h()],Nt.prototype,"dragOverIdea",2);mi([h()],Nt.prototype,"highlightIds",2);Nt=mi([k("weekly-commits")],Nt);function Mr(e){const t=e.trim().toLocaleLowerCase();if(!t)return null;const i=t.split(/\s+/);return s=>{const n=s.toLocaleLowerCase();return i.every(o=>n.includes(o))}}var Im=Object.defineProperty,_m=Object.getOwnPropertyDescriptor,gs=(e,t,i,s)=>{for(var n=s>1?void 0:s?_m(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Im(t,i,n),n};let Di=class extends S{constructor(){super(...arguments),this.selected=Ae(),this.year=new Date().getFullYear(),this.month=new Date().getMonth(),this.open=!1}willUpdate(e){if(e.has("selected")||e.has("open")&&!this.open){const t=Uo(this.selected);if(t){const i=new Date(t.getTime()+2592e5);this.year=i.getUTCFullYear(),this.month=i.getUTCMonth()}}}shift(e){const t=new Date(Date.UTC(this.year,this.month+e,1));this.year=t.getUTCFullYear(),this.month=t.getUTCMonth()}toggle(){this.dispatchEvent(new CustomEvent("toggle",{detail:{open:!this.open},bubbles:!0,composed:!0}))}pick(e){this.dispatchEvent(new CustomEvent("select",{detail:{week:e},bubbles:!0,composed:!0}))}render(){const e=new Date,t=a=>a.getUTCFullYear()===e.getFullYear()&&a.getUTCMonth()===e.getMonth()&&a.getUTCDate()===e.getDate(),i=Uo(this.selected),s=this.open||!i?Qc(this.year,this.month):[{week:this.selected,days:Array.from({length:7},(a,l)=>new Date(i.getTime()+l*864e5))}],n=a=>this.open?this.shift(a):this.pick(Xi(this.selected,a)),o=this.open?"month":"week";return r`<div class="week-month ${this.open?"is-open":"is-folded"}">
      <div class="week-month-head">
        <span class="week-month-name">${Vc[this.month]} ${this.year}</span>
        <button type="button" class="week-month-arrow" aria-label=${`Previous ${o}`} @click=${()=>n(-1)}>
          <sc-icon name="lucide-chevron-left" aria-hidden="true"></sc-icon>
        </button>
        <button type="button" class="week-month-arrow" aria-label=${`Next ${o}`} @click=${()=>n(1)}>
          <sc-icon name="lucide-chevron-right" aria-hidden="true"></sc-icon>
        </button>
        <button type="button" class="week-month-arrow week-month-toggle" aria-expanded=${this.open?"true":"false"}
          aria-label=${this.open?"Show this week only":"Show the whole month"} title=${this.open?"Show this week only":"Show the whole month"}
          @click=${()=>this.toggle()}>
          <sc-icon name=${this.open?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon>
        </button>
      </div>
      <div class="week-month-days" aria-hidden="true">${Yc.map(a=>r`<span>${a}</span>`)}</div>
      ${s.map(a=>r`<button type="button"
          class="week-month-row ${a.week===this.selected?"is-open":""}"
          aria-label=${`Open the week of ${Mt(a.week)}`}
          aria-current=${a.week===this.selected?"true":"false"}
          @click=${()=>this.pick(a.week)}>
          ${a.days.map(l=>r`<span class="week-month-day ${!this.open||l.getUTCMonth()===this.month?"":"is-out"} ${t(l)?"is-today":""}">${l.getUTCDate()}</span>`)}
        </button>`)}
    </div>`}};gs([b()],Di.prototype,"selected",2);gs([h()],Di.prototype,"year",2);gs([h()],Di.prototype,"month",2);gs([b({type:Boolean})],Di.prototype,"open",2);Di=gs([k("week-month")],Di);var Om=Object.defineProperty,Lm=Object.getOwnPropertyDescriptor,Bt=(e,t,i,s)=>{for(var n=s>1?void 0:s?Lm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Om(t,i,n),n};const Rm=600,Nm=new Intl.DateTimeFormat("en-GB",{weekday:"short"}),Fm=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit"}),Hn=e=>Fm.format(e).replace(":00",""),Sa=e=>new Date(e).setHours(0,0,0,0);function jm(e){const t=e.attendees.filter(i=>!i.self).map(i=>(i.name||i.email.split("@")[0]||"").split(/[ .]/)[0]).filter(Boolean);return t.length?t.length<=2?t.join(", "):`${t.slice(0,2).join(", ")}, +${t.length-2}`:""}const Ho="mana.meetings.",Ta="mana.weekCard.open";function Bm(e){try{return JSON.parse(localStorage.getItem(Ho+e)||"null")}catch{return null}}function Um(e){try{localStorage.setItem(Ho+e.week,JSON.stringify(e));const t=Object.keys(localStorage).filter(i=>i.startsWith(Ho)).sort();for(const i of t.slice(0,-4))localStorage.removeItem(i)}catch{}}let kt=class extends S{constructor(){super(...arguments),this.events=!0,this.taskQuery="",this.data=null,this.narrow=!1,this.unfolded=!1,this.showEarlier=!1,this.showAll=localStorage.getItem(Ta)==="1",this.sizer=new ResizeObserver(([e])=>{e&&(this.narrow=e.contentRect.width<=Rm)}),this.loadedFor=null,this.onOps=e=>{e.detail?.action==="refresh"&&this.load(!0)},this.scrolledFor="",this.markOverflow=()=>{const e=this.querySelector(".week-card-scroll");e&&e.classList.toggle("has-more",e.scrollTop+e.clientHeight<e.scrollHeight-2)}}setShowAll(e){this.showAll=e,e||(this.showEarlier=!1);try{localStorage.setItem(Ta,e?"1":"0")}catch{}}connectedCallback(){super.connectedCallback(),this.unsub=N(this,f,e=>e.currentWeek),this.sizer.observe(this.closest(".planner-panel")??this),document.addEventListener("ops-event",this.onOps),this.timer=window.setInterval(()=>{document.visibilityState==="visible"&&this.load(!0)},10*6e4)}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.sizer.disconnect(),document.removeEventListener("ops-event",this.onOps),window.clearInterval(this.timer),this.request?.abort(),this.loadedFor=null}updated(){const e=f.getState().currentWeek??Ae();this.events&&e!==this.loadedFor&&this.load(!1),this.scrollToNext(),this.markOverflow()}scrollToNext(){const e=this.querySelector(".week-card-scroll"),t=this.data?`${this.data.week}:${this.data.fetchedAt}`:"";if(!e||!t||t===this.scrolledFor)return;this.scrolledFor=t;const i=s=>{if(e.clientHeight===0&&s>0){setTimeout(()=>i(s-1),30);return}const n=e.querySelector(".meeting-row:not(.is-over)");e.scrollTop=n?Math.max(0,n.offsetTop-4):0,this.markOverflow()};setTimeout(()=>i(20),0)}async load(e){if(!this.events)return;const t=f.getState().currentWeek??Ae();t!==this.loadedFor&&(this.loadedFor=t,this.data=Bm(t),this.unfolded=!1,this.showEarlier=!1),this.request?.abort();const i=new AbortController;this.request=i;const s=()=>!i.signal.aborted&&t===(f.getState().currentWeek??Ae());try{const n=await fetch(`/api/calendar?week=${encodeURIComponent(t)}`,{cache:"no-store",signal:i.signal});if(n.status===401||n.status===403){s()&&(this.data=null);return}if(!n.ok)throw new Error(String(n.status));const o=await n.json();s()&&o.week===t&&(this.data=o,o.error||Um(o))}catch{s()&&(!e||!this.data)&&(this.data={week:t,source:"live",events:[],error:"Couldn't reach the calendar",fetchedAt:Date.now()})}}renderRow(e,t){const i=Date.parse(e.start),s=Date.parse(e.end),n=s<=t,o=!e.allDay&&!n&&i<=t,a=jm(e),l=Math.round((s-i)/6e4),d=e.allDay?"":l>=120?`${Math.round(l/60)} h`:`${l} min`,u=e.meetUrl&&!n?e.meetUrl:"",p=u||e.htmlLink||"",m=u?`Join ${e.title}`:`Open ${e.title} in Calendar`,g=`${Nm.format(i)} ${new Date(i).getDate()}`;return r`<li class="meeting-row ${o?"meeting-row-live":""} ${n?"is-over":""}">
      <span class="meeting-time">${e.allDay?`${g} · All day`:r`<time datetime=${e.start} aria-label=${`${g}, ${Hn(i)} to ${Hn(s)}`}>${g} · ${Hn(i)}</time>`}</span>
      <span class="meeting-details">
        ${p?r`<a class="meeting-title" href=${p} title=${m} aria-label=${m} target="_blank" rel="noopener">${e.title}</a>`:r`<span class="meeting-title">${e.title}</span>`}
        ${o||d||a||!n&&e.myResponse==="needsAction"?r`<span class="meeting-meta">
              ${o?r`<span class="meeting-now">Now</span>`:c}
              ${d||a?r`<span class="meeting-who">${[d,a].filter(Boolean).join(", ")}</span>`:c}
              ${!n&&e.myResponse==="needsAction"?r`<span class="meeting-rsvp">RSVP pending</span>`:c}
            </span>`:c}
      </span>
    </li>`}render(){const e=f.getState().currentWeek??Ae(),t=this.events&&this.data?.week===e?this.data:null,i=Date.now(),s=Sa(i),n=e===Ae(),o=t&&t.source!=="off"?Mr(this.taskQuery):null,a=t&&t.source!=="off"?t.events.filter(C=>{if(C.myResponse==="declined")return!1;if(!o)return!n||Sa(Date.parse(C.start))>=s;const K=C.attendees.filter(z=>!z.self).map(z=>z.name||z.email);return o([C.title,...K].join(" "))}):[],l=C=>Date.parse(C.end)<=i,d=a.filter(C=>!l(C)),u=a.filter(l),p=2,m=!o&&!this.narrow&&!this.showAll&&d.length>p,g=m?d.slice(0,p):d,v=o||this.showEarlier&&!m?[...g,...u]:g,w=!o&&this.narrow&&!this.unfolded,x=t?.error&&(!this.narrow||o||a.length);let y="";return o?!a.length&&!x&&(y="No matching meetings this week."):a.length&&!d.length?y="No more meetings this week.":!a.length&&!this.narrow&&t&&t.source!=="off"&&!x&&(y="No meetings this week."),r`<section class="week-card ${a.length?"":"is-empty"}" aria-label=${`Week of ${Mt(e)}`}>
      ${this.narrow?r`<div class="week-card-head"><week-nav></week-nav>
        ${!o&&a.length>0?r`<button type="button" class="week-card-more ${this.unfolded?"is-open":""}" aria-expanded=${this.unfolded?"true":"false"}
              aria-label=${this.unfolded?"Hide meetings":`Show ${a.length} meetings`} title=${this.unfolded?"Hide meetings":`${a.length} meetings`}
              @click=${()=>{this.unfolded=!this.unfolded}}><sc-icon name="lucide-chevron-down" aria-hidden="true"></sc-icon></button>`:c}</div>`:c}
      ${w?c:r`<div class="week-card-agenda"><div class="week-card-scroll" @scroll=${this.markOverflow}>
        ${x?r`<p class="meeting-error" role="status">Couldn’t refresh the calendar.</p>`:c}
        ${y?r`<p class="meeting-empty" role="status">${y}</p>`:c}
        ${v.length?r`<ul class="meeting-list" aria-label="Meetings">${v.map(C=>this.renderRow(C,i))}</ul>`:c}
        ${!o&&!this.narrow&&d.length>p?r`<button type="button" class="meeting-earlier" aria-expanded=${this.showAll?"true":"false"}
              @click=${()=>this.setShowAll(!this.showAll)}>${this.showAll?"Show less":`${d.length-p} more`}
              <sc-icon name=${this.showAll?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:c}
        ${!o&&u.length&&!m?r`<button type="button" class="meeting-earlier" aria-expanded=${this.showEarlier?"true":"false"}
              @click=${()=>{this.showEarlier=!this.showEarlier}}>${this.showEarlier?"Hide earlier":`${u.length} earlier`}
              <sc-icon name=${this.showEarlier?"lucide-chevron-up":"lucide-chevron-down"} aria-hidden="true"></sc-icon></button>`:c}
      </div></div>`}
      <week-month class="week-card-cal" .selected=${e} .open=${this.showAll}
        @toggle=${C=>this.setShowAll(C.detail.open)}
        @select=${C=>{C.detail?.week&&f.getState().setWeek(C.detail.week)}}></week-month>
    </section>`}};Bt([b({type:Boolean})],kt.prototype,"events",2);Bt([b({attribute:!1})],kt.prototype,"taskQuery",2);Bt([h()],kt.prototype,"data",2);Bt([h()],kt.prototype,"narrow",2);Bt([h()],kt.prototype,"unfolded",2);Bt([h()],kt.prototype,"showEarlier",2);Bt([h()],kt.prototype,"showAll",2);kt=Bt([k("week-meetings")],kt);var Hm=Object.getOwnPropertyDescriptor,qm=(e,t,i,s)=>{for(var n=s>1?void 0:s?Hm(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=a(n)||n);return n};let Ca=class extends S{connectedCallback(){super.connectedCallback(),this.unsubCommits=N(this,f,e=>e.commitments),this.unsubWeek=N(this,f,e=>e.currentWeek)}disconnectedCallback(){super.disconnectedCallback(),this.unsubCommits?.(),this.unsubWeek?.()}render(){const e=f.getState().commitments,t=e.length;if(t===0)return c;const i=e.filter(n=>n.done).length,s=Math.round(i/t*100);return r`<div class="bg-surface px-4 py-3 flex items-center gap-3 text-sm">
      <span class="tabular-nums whitespace-nowrap"
        ><span class="font-medium text-ink">${i}</span><span class="text-muted"> of ${t} done</span
        ></span
      >
      <div
        class="w-40 max-w-[40%] overflow-hidden rounded-full"
        style="height:4px;background:var(--color-line);"
        role="progressbar"
        aria-label="Weekly task progress"
        aria-valuemin="0"
        aria-valuemax=${t}
        aria-valuenow=${i}
      >
        <div style="height:100%;width:${s}%;background:var(--accent);border-radius:9999px;transition:width .35s ease;"></div>
      </div>
    </div>`}};Ca=qm([k("week-progress")],Ca);var zm=Object.defineProperty,Km=Object.getOwnPropertyDescriptor,$e=(e,t,i,s)=>{for(var n=s>1?void 0:s?Km(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&zm(t,i,n),n};const Wm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4H6"/><polyline points="8 5 4 9 8 13"/></svg>',Ea="slmai.cockpit.weekSectionCollapsed",qn="slmai.cockpit.weekSection.title",Da="slmai.cockpit.weekSection.hideDone",zn="Shipping this week",Jc="mana.week.stuckDismissed",Ts=e=>`${e.id}:${e.carried??0}`;function Kn(){try{const e=JSON.parse(localStorage.getItem(Jc)??"[]");return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function Aa(e){try{localStorage.setItem(Jc,JSON.stringify([...new Set(e)].slice(-100)))}catch{}}let ve=class extends S{constructor(){super(...arguments),this.tabbed=!1,this.showMeetings=!1,this.taskQuery="",this.collapsed=!1,this.hideDone=!0,this.adding=!1,this.editingTitle=!1,this.titleValue=zn,this.leftoverCount=0,this.newGoalId=null,this.newKeyResultId=null,this.addPickerOpen=!1,this.addPickerAnchor=null,this.leftoverForWeek=null,this.opsHandler=e=>{const i=e.detail;i&&(i.action==="load-week"?f.getState().setWeek(i.week):i.action==="refresh"&&f.getState().loadCommitments(i.week))},this.closeAddPicker=()=>{this.addPickerOpen=!1,this.addPickerAnchor=null}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(Ea)==="1",this.hideDone=localStorage.getItem(Da)!=="0",this.titleValue=localStorage.getItem(qn)??zn,fetch("/api/settings").then(t=>t.json()).then(t=>{const i=t["ui.section.week.title"];i&&(this.titleValue=i,localStorage.setItem(qn,i))}).catch(()=>{}),this.unsub=N(this,f,t=>t.currentWeek),this.unsubCommits=N(this,f,t=>t.commitments),document.addEventListener("ops-event",this.opsHandler);const e=f.getState();e.goals.length||e.loadGoals().catch(()=>{}),e.currentWeek==null&&e.loadCommitments().catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),this.unsub?.(),this.unsubCommits?.(),document.removeEventListener("ops-event",this.opsHandler)}updated(e){e.has("adding")&&this.adding&&this.newTitleEl?.focus();const t=Ae();f.getState().currentWeek===t&&this.leftoverForWeek!==t&&(this.leftoverForWeek=t,this.refreshLeftover(t))}async refreshLeftover(e){try{this.leftoverCount=(await qe.commitments.carryable(Xi(e,-1),e)).count}catch{this.leftoverCount=0}}async doCarry(e){e.stopPropagation();const t=Ae();try{await qe.commitments.carryOver(Xi(t,-1),t)}catch{}this.leftoverCount=0,await f.getState().loadCommitments(t)}startEditTitle(e){e.stopPropagation(),this.editingTitle=!0}commitTitleEdit(e){const t=e.trim()||zn;this.editingTitle=!1,this.titleValue=t,localStorage.setItem(qn,t),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.week.title":t})})}onTitleKey(e){e.key==="Enter"?(e.preventDefault(),this.commitTitleEdit(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed;try{localStorage.setItem(Ea,this.collapsed?"1":"0")}catch{}}toggleHideDone(e){e.stopPropagation(),this.hideDone=!this.hideDone;try{localStorage.setItem(Da,this.hideDone?"1":"0")}catch{}}async commitAdd(e){const t=this.newTitleEl,i=(t?.value??"").trim();if(i){const s=await f.getState().createCommitment({title:i,goalId:this.newGoalId,keyResultId:this.newKeyResultId});jc(s,i)}this.newGoalId=null,this.newKeyResultId=null,e||!i?this.adding=!1:t&&(t.value="")}onAddKey(e){e.key==="Enter"?(e.preventDefault(),this.commitAdd(!1)):e.key==="Escape"&&(e.preventDefault(),this.adding=!1,this.newGoalId=null,this.newKeyResultId=null)}startAdd(){this.newGoalId=null,this.newKeyResultId=null,this.adding=!0}get newLinkedGoal(){const e=f.getState().goals;if(this.newGoalId!=null)return e.find(t=>t.id===this.newGoalId)??null;if(this.newKeyResultId!=null){for(const t of e)if((t.keyResults??[]).some(i=>i.id===this.newKeyResultId))return t}return null}openAddPicker(e){e.stopPropagation(),this.addPickerAnchor=e.currentTarget,this.addPickerOpen=!0}onAddPick(e){this.newGoalId=e.detail.goalId,this.newKeyResultId=e.detail.keyResultId,this.closeAddPicker(),this.updateComplete.then(()=>this.newTitleEl?.focus())}renderAddMarker(){const e=this.newLinkedGoal;if(e){const t=e.symbol??null,i=e.color??null,s=t?ai[t]:void 0;return t&&s?r`<span
          class="inline-flex items-center justify-center w-3.5 h-3.5"
          style=${i?`color:var(--nsc-${i})`:""}
          >${V(ri(s))}</span
        >`:r`<span
        class="inline-block w-2.5 h-2.5 rounded-full"
        style=${i?`background:var(--nsc-${i})`:"background:var(--muted)"}
      ></span>`}return r`<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"></circle>
      <path d="M8 12h8"></path>
      <path d="M12 8v8"></path>
    </svg>`}renderStuck(){const e=Kn(),t=f.getState().commitments.filter(o=>!o.done&&!o.recurring&&(o.carried??0)>=3&&!e.includes(Ts(o)));if(!t.length)return c;const i=t[0],s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title,n=()=>{Aa([...e,...t.map(Ts)]),this.requestUpdate()};return r`<div class="week-stuck" role="status">
      <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
      <span>${t.length===1?r`“${s}” has been pulled ${i.carried} weeks running. Do it, park it, or drop it.`:r`${t.length} tasks have been pulled 3+ weeks running. Do them, park them, or drop them.`}</span>
      <button type="button" class="week-stuck-close" aria-label="Close this alert" title="Close" @click=${n}>
        <sc-icon name="lucide-x" aria-hidden="true"></sc-icon>
      </button>
    </div>`}closedStuck(){const e=Kn();return f.getState().commitments.filter(t=>!t.done&&!t.recurring&&(t.carried??0)>=3&&e.includes(Ts(t)))}renderClosedStuck(e){if(!e.length)return c;const t=i=>{Aa(Kn().filter(s=>s!==Ts(i))),this.requestUpdate()};return r`<ul class="week-stuck-closed">
      ${e.map(i=>{const s=i.title.length>60?`${i.title.slice(0,57)}…`:i.title;return r`<li class="week-stuck-note">
          <sc-icon name="lucide-info" aria-hidden="true"></sc-icon>
          <span>Alert closed: “${s}”, pulled ${i.carried} weeks running.</span>
          <button type="button" @click=${()=>t(i)}>Show again</button>
        </li>`})}
    </ul>`}render(){const{currentWeek:e,commitments:t}=f.getState(),i=e===Ae(),s=Mr(this.taskQuery),n=s?t.filter(p=>s(p.title)):t,o=s?new Set(n.map(p=>p.id)):null,a=n.filter(p=>p.done).length,l=n.length,d=s?[]:this.closedStuck(),u=this.tabbed||!this.collapsed;return r`
      <section class="group/section-header flex flex-col gap-1">
        ${this.tabbed?c:r`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${V(this.collapsed?ps:us)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${p=>p.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${p=>this.commitTitleEdit(p.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              <span class="flex-1"></span>
            </header>`}

        ${u?r`
              ${!this.tabbed&&this.showMeetings?r`<week-meetings></week-meetings>`:c}
              ${!s&&i&&this.leftoverCount>0?r`<div class="flex justify-end pb-1">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink"
                      @click=${this.doCarry}
                    ><span style="width:14px;height:14px;display:inline-flex;">${V(Wm)}</span
                    >Pull ${this.leftoverCount} open task${this.leftoverCount===1?"":"s"} from last week</button>
                  </div>`:c}
              ${s?c:this.renderStuck()}
              <weekly-commits .mode=${"open"} .matchingIds=${o}></weekly-commits>
              ${s?c:this.adding?r`
                    <div class="wk-row flex items-center gap-2 py-1 pl-4 pr-2 -mx-2">
                      <span class="wk-gutter shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full" style="width:16px;height:16px;border-width:1.5px;border-style:solid;border-color:var(--color-line);"></span>
                      <input
                        class="new-commit-title flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none"
                        type="text"
                        placeholder="Add a task"
                        @keydown=${this.onAddKey}
                        @paste=${rn}
                        @blur=${()=>{this.addPickerOpen||this.commitAdd(!0)}}
                      />
                      <button
                        class="add-marker w-6 h-6 grid place-items-center rounded hover:bg-hover ${this.newLinkedGoal?"":"text-muted opacity-60"}"
                        aria-label="Assign to a goal"
                        title=${this.newLinkedGoal?this.newLinkedGoal.title:"Assign to a goal or KR"}
                        @mousedown=${p=>p.preventDefault()}
                        @click=${this.openAddPicker}
                      >${this.renderAddMarker()}</button>
                    </div>
                    ${this.addPickerOpen&&this.addPickerAnchor?r`<category-picker
                          .anchor=${this.addPickerAnchor}
                          .currentGoalId=${this.newGoalId}
                          .currentKeyResultId=${this.newKeyResultId}
                          @pick=${this.onAddPick}
                          @close=${this.closeAddPicker}
                        ></category-picker>`:c}
                  `:r`
                    <div
                      class="wk-add-row wk-row flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 rounded hover:bg-hover cursor-text"
                      @click=${()=>this.startAdd()}
                    >
                      <span class="wk-gutter shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full opacity-30" style="width:16px;height:16px;border-width:1.5px;border-style:dashed;border-color:currentColor;"></span>
                      <span class="text-sm text-muted opacity-50">Add a task</span>
                    </div>
                  `}
              ${s?r`
                    <p class=${l?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${l?`${l} matching task${l===1?"":"s"}`:"No matching tasks this week"}</p>
                    ${a>0?r`
                      <div class="mt-3 px-4 text-xs text-muted">Done</div>
                      <weekly-commits .mode=${"done"} .matchingIds=${o}></weekly-commits>
                    `:c}
                  `:l>0||d.length>0?r`
                    ${""}
                    <div class="week-done-row">
                      ${a>0||d.length>0?Dr({open:!this.hideDone,label:a>0?"Done":`${d.length} closed alert${d.length===1?"":"s"}`,onToggle:p=>this.toggleHideDone(p)}):r`<span></span>`}
                      <week-progress></week-progress>
                    </div>
                    ${this.hideDone?c:r`${this.renderClosedStuck(d)}${a>0?r`<weekly-commits .mode=${"done"}></weekly-commits>`:c}`}
                  `:c}
            `:c}
      </section>
    `}};$e([b({type:Boolean})],ve.prototype,"tabbed",2);$e([b({type:Boolean})],ve.prototype,"showMeetings",2);$e([b({attribute:!1})],ve.prototype,"taskQuery",2);$e([h()],ve.prototype,"collapsed",2);$e([h()],ve.prototype,"hideDone",2);$e([h()],ve.prototype,"adding",2);$e([h()],ve.prototype,"editingTitle",2);$e([h()],ve.prototype,"titleValue",2);$e([h()],ve.prototype,"leftoverCount",2);$e([h()],ve.prototype,"newGoalId",2);$e([h()],ve.prototype,"newKeyResultId",2);$e([h()],ve.prototype,"addPickerOpen",2);$e([h()],ve.prototype,"addPickerAnchor",2);$e([W("input.new-commit-title")],ve.prototype,"newTitleEl",2);ve=$e([k("week-section")],ve);let Xc=!1,Ma=!1;function Pa(e){Xc=e.composedPath().some(t=>t instanceof Element&&t.classList.contains("mana-chat-card"))}function Gm(){return!Ma&&typeof document<"u"&&(Ma=!0,document.addEventListener("pointerdown",Pa,!0),document.addEventListener("focusin",Pa,!0)),Xc}const vi="mana.note:";class Vm{constructor(){this.mem=new Map,this.store=null,this.opened=!1,this.ready=(typeof indexedDB>"u"?Promise.resolve(null):Ud(vi)).then(t=>{this.store=t}).catch(()=>{}).finally(()=>{this.opened=!0})}get isReady(){return this.opened}get(t){const i=this.mem.get(t);if(i)return i;const s=this.store?.getItem(vi+t);if(s)try{const n=JSON.parse(s);return typeof n.content!="string"?void 0:(this.mem.set(t,n),n)}catch{return}}set(t,i,s,n=!1){const o={content:i,...s?{version:s}:{},...n?{unsaved:n}:{}},a=this.get(t);this.mem.set(t,o),!(a&&a.content===i&&a.version===s&&!!a.unsaved===n)&&this.store?.setItem(vi+t,JSON.stringify(o))}delete(t){this.mem.delete(t),this.store?.removeItem(vi+t)}move(t,i){const s=this.get(t);this.delete(t),s&&this.set(i,s.content,s.version,s.unsaved)}keepOnly(t){const i=this.store,s=new Set(this.mem.keys());if(i)for(let n=0;n<i.length;n++){const o=i.key(n);o?.startsWith(vi)&&s.add(o.slice(vi.length))}for(const n of s)!t.has(n)&&!this.get(n)?.unsaved&&this.delete(n)}}const J=new Vm,Ym="mana.demo.notes.published.v1";function Qm(e){if(!e)return!1;if(e.blog?.published)return!0;try{return e.name in JSON.parse(localStorage.getItem(Ym)||"{}")}catch{return!1}}function Jm(e){const t=e.split(/\s+/).filter(Boolean).length;return Math.max(1,Math.ceil(t/230))}function Xm(e){return e?new Date(e*1e3).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):""}var Zm=Object.defineProperty,ef=Object.getOwnPropertyDescriptor,O=(e,t,i,s)=>{for(var n=s>1?void 0:s?ef(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Zm(t,i,n),n};const zs=[.85,.92,1,1.08,1.16,1.25,1.35,1.5],qo=3,Zc="mana.notes.textStep";function tf(){try{const e=localStorage.getItem(Zc),t=Number(e);return e!==null&&Number.isInteger(t)&&t>=0&&t<zs.length?t:qo}catch{return qo}}let ni=null;const Wn=(...e)=>ni.getMarkdown(...e),Fi=(...e)=>ni.setMarkdown(...e),sf=(...e)=>ni.alignSelectedImage(...e),nf=(...e)=>ni.startTitledNote(...e),Gn=(...e)=>ni.isBlankNote(...e);let Vn=null;function Ia(e,t){return e.replace(/^([ \t]*#{1,6}\s+)?([^\r\n]*)/,(i,s,n)=>`${s||""}${n||"Untitled"} ${t}`)}const of=640,_a="mana.notes.sidebarHidden",Oa="mana.notes.sidebarWidth",Yn=864e5,Ee=/Mac|iPhone|iPad/.test(navigator.platform)?"⌘":"Ctrl+",Qn=`New note (${Ee}N)`,rf=[{name:"Default",v:null},{name:"Gray",v:"#6b7280"},{name:"Red",v:"#e5484d"},{name:"Orange",v:"#e8590c"},{name:"Amber",v:"#bd8400"},{name:"Green",v:"#2f9e44"},{name:"Blue",v:"#1971c2"},{name:"Violet",v:"#7048e8"},{name:"Pink",v:"#c2255c"}],af=[{name:"Yellow",v:"#fff3a3"},{name:"Green",v:"#c3f0ca"},{name:"Blue",v:"#c5e2ff"},{name:"Pink",v:"#ffd6e7"},{name:"Orange",v:"#ffe0b8"},{name:"Purple",v:"#ecd5ff"}],se=(e,t="w-4 h-4")=>r`<sc-icon name="lucide-${e}" class=${t}></sc-icon>`,ji=(e,t,i,s="text-muted hover:text-ink")=>r`
  <button type="button" title=${t} aria-label=${t}
    class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg hover:bg-hover ${s}"
    @click=${n=>{n.stopPropagation(),i()}}>${se(e)}</button>`,ie=e=>e instanceof Error?e.message:String(e),lf=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");let P=class extends S{constructor(){super(...arguments),this.files=[],this.trashCount=0,this.activeName=null,this.isDraft=!1,this.error=null,this.initialized=!1,this.wide=!0,this.view="list",this.sidebarHidden=!1,this.sidebarWidth=256,this.sidebarDrag=null,this.onSidebarDown=e=>{if(e.button!==0)return;e.preventDefault();const t=e.currentTarget;t.focus(),t.setPointerCapture(e.pointerId),this.sidebarDrag={pointerId:e.pointerId,x:e.clientX,width:Math.min(this.sidebarWidth,this.sidebarMaxWidth),hidden:this.sidebarHidden,moved:!1}},this.onSidebarMove=e=>{const t=this.sidebarDrag;if(!t||t.pointerId!==e.pointerId||!t.moved&&Math.abs(e.clientX-t.x)<4)return;t.moved=!0;const i=(t.hidden?0:t.width)+e.clientX-t.x;this.sidebarHidden=i<120,this.sidebarHidden||(this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,i)))},this.onSidebarUp=e=>{const t=this.sidebarDrag;!t||t.pointerId!==e.pointerId||(this.sidebarDrag=null,!t.moved&&this.sidebarHidden&&(this.sidebarHidden=!1),this.saveSidebar())},this.onSidebarCancel=()=>{this.sidebarDrag&&(this.sidebarWidth=this.sidebarDrag.width,this.sidebarHidden=this.sidebarDrag.hidden,this.sidebarDrag=null)},this.resetSidebar=()=>{this.sidebarHidden=!1,this.sidebarWidth=256,this.saveSidebar()},this.onSidebarKey=e=>{if(e.key==="Escape"&&this.sidebarDrag){this.onSidebarCancel();return}if(["ArrowLeft","ArrowRight","Home","End","Enter"," "].includes(e.key)){if(e.preventDefault(),e.key==="Enter"||e.key===" "){this.toggleSidebar();return}e.key==="Home"?this.sidebarHidden=!0:e.key==="End"||e.key==="ArrowRight"&&this.sidebarHidden?this.sidebarHidden=!1:e.key==="ArrowLeft"&&this.sidebarWidth<=192?this.sidebarHidden=!0:this.sidebarWidth=Math.max(192,Math.min(this.sidebarMaxWidth,this.sidebarWidth+(e.key==="ArrowLeft"?-16:16))),this.saveSidebar()}},this.searchQ="",this.hits=null,this.trashOpen=!1,this.trashItems=[],this.toast=null,this.tbMenu=null,this.tbTrigger=null,this.toolbarPortal=null,this.blogEnabled=!1,this.blogConnected=!1,this.blogBusy=!1,this.tagSaving=!1,this.syncingBlog=!1,this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all",this.allBlogTags=[],this.blogDeleteName=null,this.publishConfirm=null,this.rowMenuName=null,this.rowMenuPoint=null,this.duplicating=!1,this.pinnedCollapsed=!1,this.closeToolbar=()=>{this.tbMenu=null},this.onToolbarScroll=e=>{e.target instanceof Node&&this.toolbarPortal?.contains(e.target)||this.closeToolbar()},this.onToolbarMenuKey=e=>{if(e.key==="Escape"){e.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}if(e.target instanceof HTMLInputElement||!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;const t=[...this.toolbarPortal.querySelectorAll("button:not(:disabled)")];if(!t.length)return;const i=t.indexOf(document.activeElement),s=e.key==="Home"?0:e.key==="End"?t.length-1:(i+(e.key==="ArrowUp"?-1:1)+t.length)%t.length;e.preventDefault(),t[s]?.focus()},this.editorTick=0,this.liveTitle="",this.dragName=null,this.dropAt=null,this.mediaOpen=!1,this.mediaPurpose="body",this.mediaNote=null,this.mediaReplacement=null,this.uploading=0,this.uploadPct=0,this.suppressClick=!1,this.hostReady=!1,this.cur=null,this.dirty=!1,this.pending=0,this.queue=Promise.resolve(),this.mutGen=0,this.selfNames=new Set,this.renamed=new Map,this.pollFailed=!1,this.selectionText="",this.onDocDown=e=>{if(!this.tbMenu)return;!e.composedPath().some(i=>i instanceof HTMLElement&&i.hasAttribute("data-tb-root"))&&!e.composedPath().includes(this.toolbarPortal)&&this.closeToolbar()},this.onKey=e=>{if(e.defaultPrevented||e.isComposing||!this.getClientRects().length||this.mediaOpen)return;const t=e.target instanceof HTMLElement?e.target:null;if(t&&!this.contains(t)&&!this.toolbarPortal?.contains(t)&&(t.isContentEditable||t.closest("input, textarea, select, [role=dialog], [role=menu]")))return;if(e.key==="Escape"&&this.tbMenu){e.preventDefault(),this.closeToolbar(),this.tbTrigger?.focus();return}const i=(e.metaKey||e.ctrlKey)&&!e.altKey,s=i&&!e.shiftKey&&e.code==="KeyN"&&!Gm()||e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.code==="KeyN",n=i&&e.shiftKey&&e.code==="KeyF",o=i&&!e.shiftKey&&e.code==="Backslash",a=i&&!e.shiftKey&&e.code==="KeyS",l=i?e.code==="Equal"||e.code==="NumpadAdd"?1:e.code==="Minus"||e.code==="NumpadSubtract"?-1:e.code==="Digit0"||e.code==="Numpad0"?2:0:0;if(l){e.preventDefault(),e.stopPropagation(),this.setTextStep(l===2?qo:this.textStep+l);return}!s&&!n&&!o&&!a||(e.preventDefault(),e.stopPropagation(),!e.repeat&&(s?(this.closeToolbar(),this.newNote()):n?this.focusNotesSearch():o?(this.closeToolbar(),this.wide?this.toggleSidebar():this.view=this.view==="note"?"list":this.cur?"note":"list",(this.wide?!this.sidebarHidden:this.view==="list")?this.focusNotesSearch():this.updateComplete.then(()=>this.editor?.commands.focus())):a&&this.flush()))},this.textStep=tf(),this.onVisibility=()=>{if(document.visibilityState!=="hidden")return;this.flush();const e=this.cur;e?.touched&&(e.touched=!1,this.queueRetitle(e))},this.onNoteHash=()=>{const e=ko(location.hash);!e||e===this.cur?.name||!this.files.some(t=>t.name===e)||(this.clearSearch(),this.matchesNoteFilter(e)||(this.noteFilter="all"),this.open(e))},this.onSettle=e=>{this.flush(),e.detail?.wait?.(this.enqueue(async()=>{}))},this.onNoteChanged=e=>{const t=e.detail,i=t?.change;i?.from&&this.cur?.name===i.from&&!this.dirty?(J.delete(i.from),this.files=this.files.filter(s=>s.name!==i.from),this.mutGen++,i.to?(this.cur.name=i.to,this.cur.mtime=0,this.cur.touched=!1,this.selfNames.add(i.to),this.syncActive(),this.loadContent(this.cur)):this.closeCurrent()):this.cur?.name&&this.cur.name===t?.file&&!this.dirty&&this.loadContent(this.cur),this.loadFiles()},this.onOpenNote=e=>{const t=e.detail;!t?.file||!/^(?!\.)[^/\\\0]+\.md$/.test(t.file)||(t.ack?.(),this.clearSearch(),this.matchesNoteFilter(t.file)||(this.noteFilter="all"),this.open(t.file))}}get sidebarMaxWidth(){return Math.max(192,Math.min(480,this.clientWidth-328))}saveSidebar(){try{localStorage.setItem(_a,this.sidebarHidden?"1":"0"),localStorage.setItem(Oa,String(this.sidebarWidth))}catch{}}async loadBlogStatus(){try{const e=await this.api("GET","/api/notes/blog/status");this.blogEnabled=e.enabled,this.blogConnected=e.connected,e.connected&&Date.now()-e.lastSync>6e4&&this.syncBlogLibrary(!0)}catch{}}async syncBlogLibrary(e=!1){if(!this.syncingBlog){this.syncingBlog=!0;try{this.flush(),await this.queue;const t=await this.api("POST","/api/notes/blog/sync",{activeName:this.cur?.name});await this.loadFiles(),(!e||t.conflicts)&&this.showToast(t.conflicts?`${t.conflicts} article(s) have changes on both sides`:`Blog synced: ${t.imported} imported, ${t.updated} updated`)}catch(t){this.showToast(ie(t))}finally{this.syncingBlog=!1}}}async savedNote(){const e=this.cur;if(this.flush(),await this.queue,!e?.name||e===this.cur&&this.dirty)throw new Error("Save a note with a title and content first.");return e}async blogAction(e){if(!(this.blogBusy||this.tagSaving||this.uploading)){this.blogBusy=!0;try{const t=await this.savedNote(),i=await this.api("POST",`/api/notes/blog/${e==="save-draft"?"publish":e}`,{name:t.name,published:e!=="save-draft"});t===this.cur&&(this.activeBlog=i.blog,this.blogLocalDirty=this.dirty||i.blog.dirty),e==="pull"&&t===this.cur&&(J.delete(t.name),await this.loadContent(t)),await this.loadFiles(),this.showToast(e==="publish"?"Published to blog":e==="save-draft"?"Draft saved to blog":e==="unpublish"?"Unpublished from blog":"Latest blog version pulled. Any local edits were kept as a separate note.")}catch(t){this.showToast(ie(t))}finally{this.blogBusy=!1}}}async saveTags(e){if(!this.tagSaving){this.tagSaving=!0;try{await this.enqueue(async()=>{});const t=await this.savedNote(),i=await this.enqueue(()=>this.api("PATCH","/api/notes/blog/tags",{name:t.name,categories:e}));t===this.cur&&(this.activeBlog=i.blog),this.loadFiles()}catch(t){this.showToast(ie(t))}finally{this.tagSaving=!1}}}async openTags(e=!1){try{this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags}catch{this.allBlogTags=[]}this.isConnected&&(this.tbMenu=e?"manage-tags":"tags")}async renameTag(e,t){if(t=t.trim(),!(!t||t===e)&&!this.blogBusy){this.blogBusy=!0;try{const i=await this.api("POST","/api/notes/blog/rename-tag",{from:e,to:t});await this.loadFiles(),this.allBlogTags=(await this.api("GET","/api/notes/blog/tags")).tags,this.showToast(i.failed?`${i.updated} articles updated; ${i.failed} could not be updated`:"Tag renamed across the blog")}catch(i){this.showToast(ie(i))}finally{this.blogBusy=!1}}}async confirmBlogDelete(){const e=this.blogDeleteName;if(!(!e||this.blogBusy)){this.blogBusy=!0;try{await this.api("POST","/api/notes/blog/delete",{name:e,confirm:!0}),this.blogDeleteName=null,this.trashNote(e),this.cur?.name===e&&(this.activeBlog=null),this.showToast("Article deleted from the blog")}catch(t){this.showToast(ie(t))}finally{this.blogBusy=!1}}}matchesNoteFilter(e){return this.noteFilter==="all"||!!this.files.find(t=>t.name===e)?.blog?.published}openRowMenu(e,t){e.preventDefault(),e.stopPropagation(),this.closeToolbar();const s=e.currentTarget.closest("[data-drop-row]")?.querySelector("button");if(!s)return;const n=s.getBoundingClientRect();this.rowMenuName=t,this.rowMenuPoint="clientX"in e&&(e.clientX||e.clientY)?{x:e.clientX,y:e.clientY}:{x:n.left+16,y:n.top+24},this.tbTrigger=s,this.tbMenu="row",this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}openDraftMenu(e){const t=this.querySelector('[data-notes-header] [aria-label="Note actions"]');t&&(e.preventDefault(),this.rowMenuPoint={x:e.clientX,y:e.clientY},this.tbTrigger=t,this.tbMenu="more")}async noteMarkdown(e){return await this.queue,e=this.renamed.get(e)??e,this.cur?.name===e&&this.cur.loaded&&this.editor?Wn(this.editor):(await this.api("GET",`/api/notes/files/${encodeURIComponent(e)}`)).content}async duplicateNote(e){if(!this.duplicating){this.duplicating=!0;try{const t=await this.noteMarkdown(e),i=Ia(t,"(copy)"),s=await this.enqueue(()=>this.api("POST","/api/notes/files",{content:i}));this.selfNames.add(s.name),J.set(s.name,i,s.version),this.mutGen++,await this.loadFiles(),this.open(s.name),this.showToast("Note duplicated")}catch(t){this.error=ie(t)}finally{this.duplicating=!1}}}async copyNote(e){try{await navigator.clipboard.writeText(await this.noteMarkdown(e)),this.showToast("Note copied")}catch{this.showToast("Could not copy note")}}paintToolbarPortal(){if(!this.tbMenu||!this.tbTrigger?.isConnected||!this.editor){this.toolbarPortal&&(fe(c,this.toolbarPortal),this.toolbarPortal.remove(),this.toolbarPortal=null);return}this.toolbarPortal||(this.toolbarPortal=document.createElement("div"),this.toolbarPortal.className="fixed z-[100] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",this.toolbarPortal.id="notes-toolbar-menu",this.toolbarPortal.setAttribute("role","dialog"),document.body.appendChild(this.toolbarPortal)),this.toolbarPortal.setAttribute("role",this.tbMenu==="row"?"menu":"dialog"),this.toolbarPortal.setAttribute("aria-label",{format:"Text formatting",list:"Lists",more:"Note actions",shortcuts:"Keyboard shortcuts",row:"Note actions",tags:"Article tags","manage-tags":"Manage blog tags","featured-image":"Featured image"}[this.tbMenu]),this.toolbarPortal.style.fontFamily=getComputedStyle(this).fontFamily,this.toolbarPortal.style.width=`${Math.min(272,window.innerWidth-16)}px`,this.toolbarPortal.style.maxHeight=`${window.innerHeight-16}px`,fe(this.renderToolbarMenu(),this.toolbarPortal);const e=this.tbTrigger.getBoundingClientRect(),t=this.toolbarPortal.getBoundingClientRect(),i=this.rowMenuPoint&&(this.tbMenu==="row"||this.tbMenu==="more"),s=i?this.rowMenuPoint.x:e.left;this.toolbarPortal.style.left=`${Math.max(8,Math.min(s,window.innerWidth-t.width-8))}px`;const n=i?this.rowMenuPoint.y:e.bottom+6+t.height>window.innerHeight-8?e.top-t.height-6:e.bottom+6;this.toolbarPortal.style.top=`${Math.max(8,Math.min(n,window.innerHeight-t.height-8))}px`}focusNotesSearch(){this.closeToolbar(),this.wide?(this.sidebarHidden=!1,this.saveSidebar()):this.view="list",this.updateComplete.then(()=>{const e=this.querySelector("[data-notes-search]");e?.focus(),e?.select()})}setTextStep(e){this.textStep=Math.max(0,Math.min(zs.length-1,e)),this.style.setProperty("--notes-scale",String(zs[this.textStep]));try{localStorage.setItem(Zc,String(this.textStep))}catch{}}connectedCallback(){super.connectedCallback(),this.style.setProperty("--notes-scale",String(zs[this.textStep]));try{this.sidebarHidden=localStorage.getItem(_a)==="1";const e=Number(localStorage.getItem(Oa));Number.isFinite(e)&&e>=192&&(this.sidebarWidth=Math.min(480,e))}catch{}this.resizeObs=new ResizeObserver(()=>{this.onSidebarCancel();const e=this.clientWidth>=of;e!==this.wide?this.wide=e:this.requestUpdate()}),this.resizeObs.observe(this),this.loadFiles(),this.loadBlogStatus(),this.pollTimer=setInterval(()=>{document.hidden||this.loadFiles()},4e3),window.addEventListener("pointerdown",this.onDocDown,!0),window.addEventListener("keydown",this.onKey,!0),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("scroll",this.onToolbarScroll,!0),window.addEventListener("resize",this.closeToolbar),window.addEventListener("mana:notes-settle",this.onSettle),window.addEventListener("mana:note-changed",this.onNoteChanged),window.addEventListener("mana:open-note",this.onOpenNote),window.addEventListener("hashchange",this.onNoteHash)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mana:notes-settle",this.onSettle),window.removeEventListener("mana:note-changed",this.onNoteChanged),window.removeEventListener("mana:open-note",this.onOpenNote),window.removeEventListener("hashchange",this.onNoteHash),window.removeEventListener("pointerdown",this.onDocDown,!0),window.removeEventListener("keydown",this.onKey,!0),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("scroll",this.onToolbarScroll,!0),window.removeEventListener("resize",this.closeToolbar),this.tbMenu=null,this.paintToolbarPortal(),this.resizeObs?.disconnect(),this.onSidebarCancel(),this.pollTimer&&clearInterval(this.pollTimer),this.searchTimer&&clearTimeout(this.searchTimer),this.toastTimer&&clearTimeout(this.toastTimer),this.closeMedia(),this.leave(),this.editor?.destroy(),this.editor=void 0}get holdReload(){return this.dirty||this.pending>0||(this.editor?.isFocused??!1)}async api(e,t,i){const s=await fetch(t,{method:e,credentials:"include",headers:i===void 0?void 0:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)});if(!s.ok){const n=await s.json().catch(()=>({}));throw new Error(n.error||`Request failed (${s.status})`)}return await s.json()}enqueue(e){const t=this.queue.then(e);return this.queue=t.catch(()=>{}),t}async loadFiles(){if(this.dragName)return;const e=this.mutGen;try{const t=await this.api("GET","/api/notes/files");if(e!==this.mutGen)return;this.pollFailed&&(this.pollFailed=!1,this.error=null);const i=new Set(this.files.map(a=>a.name));if(this.files=t.files,J.keepOnly(new Set(t.files.map(a=>a.name))),this.trashCount=t.trashCount??0,this.cur?.name&&(this.activeBlog=this.files.find(a=>a.name===this.cur.name)?.blog??null,!this.dirty&&!this.pending&&(this.blogLocalDirty=!!this.activeBlog?.dirty)),!this.initialized){this.initialized=!0;const a=ko(location.hash);!this.cur&&a&&t.files.some(l=>l.name===a)?this.open(a):this.wide&&!this.cur&&t.files[0]&&this.open(t.files[0].name);return}const s=t.files.filter(a=>!i.has(a.name)&&!this.selfNames.has(a.name));if(s.length&&!this.holdReload&&!this.syncingBlog){const a=s.reduce((l,d)=>d.modifiedAt>l.modifiedAt?d:l);this.open(a.name);return}const n=this.cur;if(!n?.name||this.holdReload)return;const o=t.files.find(a=>a.name===n.name);o?o.modifiedAt>n.mtime&&this.loadContent(n):this.closeCurrent()}catch(t){this.error=ie(t),this.pollFailed=!0}}async loadContent(e){if(e.name)try{const t=await this.api("GET",`/api/notes/files/${encodeURIComponent(e.name)}`),i=J.get(e.name);if(i?.unsaved&&t.version&&i.content!==t.content){if(e!==this.cur||!this.editor||this.dirty)return;this.error=null,e.mtime=t.modifiedAt??0,i.version===t.version?(e.version=t.version,e.loaded&&e.shown===i.content&&this.onEdit()):(await this.enqueue(()=>this.onSaveRefused(e,i.content,{content:t.content,version:t.version,modifiedAt:t.modifiedAt??0})),e===this.cur&&this.editor&&!this.dirty&&(e.shown!==t.content&&(Fi(this.editor,t.content),e.shown=t.content),e.loaded=!0,this.setEditable(!0)));return}if(J.set(e.name,t.content,t.version),e!==this.cur||!this.editor||this.dirty)return;e.mtime=t.modifiedAt??0,e.version=t.version,this.error=null,e.loaded&&e.shown===t.content||(Fi(this.editor,t.content),e.shown=t.content),e.loaded=!0,this.setEditable(!0)}catch(t){this.error=ie(t)}}open(e){if(this.trashOpen=!1,this.activeBlog=this.files.find(i=>i.name===e)?.blog??null,this.blogLocalDirty=!!this.activeBlog?.dirty,this.cur?.name===e){this.view="note";return}this.leave(),e.replace(/\.md$/,""),window.dispatchEvent(new CustomEvent("mana:note-opened",{detail:{name:e}}));const t={name:e,mtime:0,touched:!1,loaded:!1};this.cur=t,this.syncActive(),this.view="note",this.dirty=!1,this.showCached(t),this.loadContent(t)}showCached(e){const t=this.editor;if(!t||!e.name)return;const i=J.get(e.name);!i&&!J.isReady&&J.ready.then(()=>{e===this.cur&&!e.loaded&&J.get(e.name)&&this.showCached(e)}),Fi(t,i?.content??""),e.shown=i?.content,e.version=i?.version,e.loaded=i!=null&&!!i.version,this.setEditable(e.loaded)}newNote(){this.activeBlog=null,this.blogLocalDirty=!1,this.noteFilter="all";const e=this.editor;e&&(this.trashOpen=!1,this.clearSearch(),this.cur&&!this.cur.name&&Gn(e)||(this.leave(),this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive(),nf(e),this.setEditable(!0),this.dirty=!1),this.view="note",this.updateComplete.then(()=>this.editor?.commands.focus("start")))}setEditable(e){this.editor?.setEditable(e,!1)}closeCurrent(){this.saveTimer&&clearTimeout(this.saveTimer),this.dirty=!1,this.cur=null,this.syncActive(),this.editor&&Fi(this.editor,""),this.wide&&this.files[0]?this.open(this.files[0].name):this.view="list"}back(){this.leave(),this.view="list"}syncActive(){this.activeName=this.cur?.name??null,this.isDraft=!!this.cur&&!this.cur.name,this.updateViewContext()}onEdit(){this.activeBlog?.url&&(this.blogLocalDirty=!0),this.cur||(this.cur={name:null,mtime:0,touched:!1,loaded:!0},this.syncActive()),this.cur.touched=!0,this.dirty=!0,this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>this.flush(),900)}flush(){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0);const e=this.cur,t=this.editor;if(!e||!t||!this.dirty)return;this.dirty=!1;const i=Wn(t).replace(/\n*$/,`
`),s=Gn(t);e.name&&J.set(e.name,i,e.version,!0);const n=e.epoch??0;this.pending++,this.enqueue(async()=>{try{if((e.epoch??0)!==n)return;if(e.name){const o=await this.putNote(e.name,i,e.version);if(!o.ok){await this.onSaveRefused(e,i,o);return}e.mtime=o.modifiedAt,e.version=o.version,e.shown=i;const a=J.get(e.name);a?.unsaved&&a.content!==i?J.set(e.name,a.content,o.version,!0):J.set(e.name,i,o.version)}else{if(s)return;const o=await this.api("POST","/api/notes/files",{content:i});e.name=o.name,e.mtime=o.modifiedAt,e.version=o.version,this.selfNames.add(o.name),J.set(o.name,i,o.version),e===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}this.error=null}catch(o){e===this.cur&&(this.dirty=!0),this.error=ie(o)}finally{this.pending--}})}async putNote(e,t,i){const s=await fetch(`/api/notes/files/${encodeURIComponent(e)}`,{method:"PUT",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify(i?{content:t,baseVersion:i}:{content:t})}),n=await s.json().catch(()=>({}));if(s.status===409&&typeof n.content=="string"&&n.version)return{ok:!1,content:n.content,version:n.version,modifiedAt:n.modifiedAt??0};if(!s.ok)throw new Error(n.error||`Request failed (${s.status})`);return{ok:!0,version:n.version,modifiedAt:n.modifiedAt??0}}async onSaveRefused(e,t,i){const s=e.name,n=this.editor,o=!!n&&e===this.cur&&e.loaded;o&&n.setEditable(!1,!1);try{const a=o?Wn(n).replace(/\n*$/,`
`):t;if(a!==i.content){const l=Ia(a,"(conflict copy)"),d=await this.api("POST","/api/notes/files",{content:l});this.selfNames.add(d.name),J.set(d.name,l,d.version),this.mutGen++,this.loadFiles(),this.showToast("This note changed elsewhere. Your version is saved as a conflict copy.")}e.epoch=(e.epoch??0)+1,e.version=i.version,e.mtime=i.modifiedAt,J.set(s,i.content,i.version),o&&e===this.cur&&(this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=void 0),this.dirty=!1,Fi(n,i.content),e.shown=i.content)}finally{o&&e===this.cur&&this.setEditable(!0)}}leave(){const e=this.cur,t=this.editor;if(e&&t){this.flush();const i=e.loaded&&Gn(t),s=e.touched;e.touched=!1,i?this.enqueue(async()=>{if(e.name){try{await this.api("DELETE",`/api/notes/files/${encodeURIComponent(e.name)}?ifEmpty=1`),J.delete(e.name)}catch(n){this.error=ie(n)}this.mutGen++,this.loadFiles()}}):s&&this.queueRetitle(e)}this.cur=null,this.syncActive()}queueRetitle(e){this.enqueue(async()=>{if(!e.name)return;const t=e.name;try{const i=await this.api("POST","/api/notes/retitle",{name:t});if(i.name===t)return;e.name=i.name,this.selfNames.add(i.name),this.renamed.set(t,i.name),J.move(t,i.name),e===this.cur&&this.syncActive(),this.mutGen++,this.loadFiles()}catch(i){this.error=ie(i)}})}get pinnedNames(){return this.files.filter(e=>e.pinned).map(e=>e.name)}togglePin(e){const t=this.files.find(s=>s.name===e);if(!t)return;t.pinned||(this.pinnedCollapsed=!1);const i=this.pinnedNames.filter(s=>s!==e);this.setPins(t.pinned?i:[e,...i])}setPins(e){const t=new Map(this.files.map(n=>[n.name,n])),i=e.map(n=>t.get(n)).filter(n=>!!n).map(n=>({...n,pinned:!0})),s=this.files.filter(n=>!e.includes(n.name)).map(n=>({...n,pinned:!1})).sort((n,o)=>o.modifiedAt-n.modifiedAt);this.files=[...i,...s],this.mutGen++,this.enqueue(async()=>{try{await this.api("PUT","/api/notes/pins",{order:e.map(n=>this.renamed.get(n)??n)})}catch(n){this.error=ie(n)}this.mutGen++,this.loadFiles()})}onRowPointerDown(e,t){if(e.button!==0)return;const i=e.clientX,s=e.clientY,n=e.pointerType==="touch";let o=!1;const a=()=>{o=!0,this.dragName=t,this.pinnedCollapsed=!1,this.suppressClick=!0,n&&navigator.vibrate?.(10)},l=n?setTimeout(a,350):void 0,d=v=>{o&&v.preventDefault()},u=v=>{if(!o){if(Math.hypot(v.clientX-i,v.clientY-s)<6)return;if(n){g();return}a()}this.trackDrop(v.clientY)},p=()=>{const v=o;g(),v&&this.drop()},m=()=>{g(),this.dragName=null,this.dropAt=null,this.suppressClick=!1},g=()=>{l&&clearTimeout(l),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",m),window.removeEventListener("touchmove",d)};window.addEventListener("pointermove",u),window.addEventListener("pointerup",p),window.addEventListener("pointercancel",m),window.addEventListener("touchmove",d,{passive:!1})}trackDrop(e){let t=null;for(const i of this.querySelectorAll("[data-drop-row]")){const s=i.getBoundingClientRect();if(!(e<s.top||e>s.bottom)){t={name:i.dataset.dropRow||null,pos:e<s.top+s.height/2?"before":"after"};break}}(t?.name!==this.dropAt?.name||t?.pos!==this.dropAt?.pos)&&(this.dropAt=t)}drop(){const e=this.dragName,t=this.dropAt;if(this.dragName=null,this.dropAt=null,setTimeout(()=>{this.suppressClick=!1},0),!e)return;const i=this.pinnedNames;if(t&&(t.name===null||i.includes(t.name))){if(t.name===e)return;const s=i.filter(o=>o!==e);let n=t.name===null?s.length:s.indexOf(t.name)+(t.pos==="after"?1:0);n<0&&(n=s.length),s.splice(n,0,e),this.setPins(s)}else i.includes(e)&&this.setPins(i.filter(s=>s!==e))}trashNote(e){if(this.cur?.name===e){this.trashCurrent();return}this.files=this.files.filter(t=>t.name!==e),this.mutGen++,this.enqueue(()=>this.doTrash(this.renamed.get(e)??e))}trashCurrent(){const e=this.cur;e&&(this.flush(),e.name&&(this.files=this.files.filter(t=>t.name!==e.name)),this.mutGen++,this.closeCurrent(),this.enqueue(async()=>{e.name&&await this.doTrash(e.name)}))}async doTrash(e){try{const t=await this.api("DELETE",`/api/notes/files/${encodeURIComponent(e)}`);J.delete(e);const i=t.trashed;i&&this.showToast("Moved to Recently deleted",()=>void this.restore(i))}catch(t){this.error=ie(t)}this.mutGen++,this.loadFiles()}async restore(e){this.toast=null;try{const t=await this.enqueue(()=>this.api("POST","/api/notes/restore",{name:e}));this.selfNames.add(t.name),this.mutGen++,await this.loadFiles(),this.open(t.name)}catch(t){this.error=ie(t)}}async openTrash(){this.clearSearch(),this.trashOpen=!0;try{this.trashItems=(await this.api("GET","/api/notes/trash")).items}catch(e){this.error=ie(e)}}showToast(e,t){this.toast={text:e,undo:t},this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toast=null},6e3)}onSearchInput(e){if(this.searchQ=e,this.trashOpen=!1,e.trim()&&this.wide&&this.sidebarHidden&&(this.sidebarHidden=!1,this.saveSidebar()),this.searchTimer&&clearTimeout(this.searchTimer),!e.trim()){this.hits=null;return}this.searchTimer=setTimeout(()=>{this.runSearch(e)},180)}async runSearch(e){try{const t=await this.api("GET",`/api/notes/search?q=${encodeURIComponent(e)}`);e===this.searchQ&&(this.hits=t.results)}catch(t){this.error=ie(t)}}clearSearch(){this.searchTimer&&clearTimeout(this.searchTimer),this.searchQ="",this.hits=null}updateViewContext(){const e=this.cur?.name,t=e?`Note "${e}" is open in the notes pane (vault path: Notes/${e}). It's a Markdown file. Edit it with Read/Edit/Write and the cockpit re-renders live.`:this.cur?"A new note is open in the notes pane. It gets a file under Notes/ once the user has typed something.":"The notes list is open in the notes pane; no note is selected.",i=this.selectionText?` The user has selected this text: "${this.selectionText.slice(0,600)}". When they say "this" or ask to rewrite/expand/fix something, they mean the selected passage. Edit that part of the file.`:"";f.getState().setViewContext({tool:"notes",summary:t+i,note:e??null})}updated(){if(this.paintToolbarPortal(),this.hostReady||this.editor)return;const e=this.querySelector("#note-host");e&&(this.hostReady=!0,this.mountEditor(e))}async mountEditor(e){if(ni??=await me(()=>import("./notes-editor-D8RTW0Qj.js"),[]),!this.isConnected||this.editor)return;this.editor=ni.createNotesEditor({host:e,uploadImage:i=>this.uploadImage(i),onReplaceImage:i=>{this.openMedia("body",i)},onUpdate:()=>this.onEdit(),onTransaction:()=>{this.editorTick++;let i="";this.editor?.state.doc.forEach(s=>{i||(i=s.textContent.trim())}),this.liveTitle=i},onSelection:i=>{i!==this.selectionText&&(this.selectionText=i,this.updateViewContext())}});const t=this.cur;t?.name&&(this.showCached(t),this.loadContent(t))}async uploadImage(e){Vn??=await me(()=>import("./notes-media-TYGNySFe.js"),__vite__mapDeps([10,6,7,8,9])),this.uploading++,this.uploadPct=0;try{const t=await Vn.uploadMedia(e,i=>{this.uploadPct=i});return{url:t.url,alt:t.name}}catch(t){throw this.error=ie(t),t}finally{this.uploading--}}async openMedia(e="body",t=null){this.mediaReplacement?.release(),this.mediaReplacement=t,this.editor?.commands.blur(),this.mediaPurpose=e,this.mediaNote=this.cur,this.tbMenu=null;try{Vn??=await me(()=>import("./notes-media-TYGNySFe.js"),__vite__mapDeps([10,6,7,8,9]))}catch(i){this.closeMedia(),this.error=ie(i);return}this.mediaOpen=!0}closeMedia(){this.mediaOpen=!1,this.mediaReplacement?.release(),this.mediaReplacement=null}onMediaInsert(e){const t=this.mediaReplacement;if(this.mediaReplacement=null,this.mediaOpen=!1,this.mediaNote!==this.cur||!this.cur?.loaded){t?.release();return}if(this.mediaPurpose==="featured"){this.saveFeaturedImage(e.url);return}if(!this.editor){t?.release();return}const i=e.credit?{type:"paragraph",content:[{type:"text",text:"Photo: ",marks:[{type:"italic"}]},{type:"text",text:e.credit.name,marks:[{type:"italic"},{type:"link",attrs:{href:e.credit.url}}]},{type:"text",text:" on ",marks:[{type:"italic"}]},{type:"text",text:"Pexels",marks:[{type:"italic"},{type:"link",attrs:{href:e.credit.page}}]}]}:void 0;if(t){t.replace({src:e.url,alt:e.name},i)||(this.error="The original image is no longer available. Select an image and try again.");return}const s=this.editor.chain().focus().setImage({src:e.url,alt:e.name});i&&s.insertContent(i),s.run()}async saveFeaturedImage(e){if(!(this.blogBusy||this.tagSaving)){this.tagSaving=!0;try{const t=await this.savedNote(),i=await this.api("PATCH","/api/notes/blog/featured-image",{name:t.name,source:e});t===this.cur&&(this.activeBlog=i.blog),await this.loadFiles(),this.showToast(e?"Featured image selected. Publish or update the blog post to apply it.":"Featured image removed. The first image in the note will be used.")}catch(t){this.showToast(ie(t))}finally{this.tagSaving=!1}}}toggleSidebar(){this.sidebarHidden=!this.sidebarHidden,this.saveSidebar()}bucket(e){const t=e*1e3,i=new Date,s=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime();if(t>=s)return"Today";if(t>=s-Yn)return"Yesterday";if(t>=s-7*Yn)return"Previous 7 days";if(t>=s-30*Yn)return"Previous 30 days";const n=new Date(t);return n.getFullYear()===i.getFullYear()?n.toLocaleDateString("en-GB",{month:"long"}):String(n.getFullYear())}dateLabel(e){const t=new Date(e*1e3),i=this.bucket(e);if(i==="Today")return t.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});if(i==="Yesterday")return i;if(i==="Previous 7 days")return t.toLocaleDateString("en-GB",{weekday:"long"});const s=t.getFullYear()!==new Date().getFullYear();return t.toLocaleDateString("en-GB",{day:"numeric",month:"short",...s?{year:"numeric"}:{}})}mark(e){const t=this.searchQ.trim().split(/\s+/).filter(Boolean).map(lf);return t.length?e.split(new RegExp(`(${t.join("|")})`,"gi")).map((i,s)=>s%2?r`<mark class="bg-accent-soft text-ink rounded-sm">${i}</mark>`:i):e}renderSearch(){const e=this.searchQ.trim();return r`
      <label class="flex items-center gap-1.5 ${this.wide?"w-44 min-w-[7.5rem] shrink":"flex-1 min-w-0"} h-8 px-3 rounded-full border border-line bg-hover text-muted transition-colors focus-within:bg-surface focus-within:border-accent">
        ${se("search","w-3.5 h-3.5 shrink-0")}
        <input data-notes-search type="text" placeholder=${this.noteFilter==="published"?"Search published":"Search"} aria-label="Search notes" title=${`Search notes (${Ee}Shift+F)`} .value=${this.searchQ}
          class="flex-1 min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          @input=${t=>this.onSearchInput(t.target.value)}
          @keydown=${t=>{t.key==="Escape"&&this.clearSearch(),t.key==="Enter"&&this.hits?.[0]&&this.open(this.hits[0].name)}} />
        ${e?r`<button type="button" title="Clear search" aria-label="Clear search" class="shrink-0 text-muted hover:text-ink"
          @click=${()=>this.clearSearch()}>${se("x","w-3.5 h-3.5")}</button>`:c}
      </label>`}renderSidebar(){const e=this.searchQ.trim(),t=this.files.filter(s=>this.matchesNoteFilter(s.name)).length,i=this.hits?.filter(s=>this.matchesNoteFilter(s.name)).length;return r`
      ${this.wide?c:r`<div class="flex items-center px-3 pt-3 shrink-0">${this.renderSearch()}</div>`}
      <div class="flex items-center gap-1.5 pl-4 pr-3 pt-3 pb-2 shrink-0">
        ${""}
        <div class="flex-1 min-w-0 flex items-center gap-1.5">
          <div class="text-sm font-semibold text-ink truncate">${e?"Search":this.noteFilter==="published"?"Published":"Notes"}</div>
          ${e&&i===void 0?r`<span class="shrink-0 text-xs text-muted" role="status">Searching…</span>`:r`<span class="shrink-0 text-[11px] text-muted px-1.5 py-0.5 rounded-full leading-none tabular-nums" style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                role=${e?"status":c} aria-label=${e?`Found ${i} ${i===1?"note":"notes"}`:`${t} ${t===1?"note":"notes"}`}>${e?i:t}</span>`}
        </div>
        ${""}
        ${this.blogEnabled?r`<button type="button" aria-pressed=${this.noteFilter==="published"}
            title=${this.noteFilter==="published"?"Show all notes":"Show only published articles"} aria-label="Only published articles"
            class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg ${this.noteFilter==="published"?"bg-accent-soft text-accent":"text-muted hover:text-ink hover:bg-hover"}"
            @click=${()=>{this.noteFilter=this.noteFilter==="published"?"all":"published",this.clearSearch()}}>${se("globe")}</button>`:c}
        ${""}
        ${this.wide?c:ji("square-pen",Qn,()=>this.newNote(),"text-accent")}
        ${""}
        ${this.wide?ji("layout-sidebar","Hide notes list",()=>this.toggleSidebar()):c}
      </div>
      <div class="notes-list-scroll flex-1 min-h-0 overflow-y-auto px-2 pb-2" style="scrollbar-gutter:stable;">
        ${this.trashOpen?this.renderTrash():e?this.renderHits():this.renderList()}
      </div>
      ${!this.trashOpen&&this.trashCount?r`
        <button type="button" class="flex items-center gap-2 mx-2 mb-2 px-3 py-2 rounded-lg text-xs text-muted hover:text-ink hover:bg-hover shrink-0"
          @click=${()=>void this.openTrash()}>
          ${se("trash-2","w-3.5 h-3.5")} Recently deleted <span class="ml-auto">${this.trashCount}</span>
        </button>`:c}`}groupLabel(e,t=!1){return t?r`<button type="button" class="notes-group-heading flex items-center justify-between w-full text-left" aria-expanded=${!this.pinnedCollapsed}
          @click=${()=>{this.pinnedCollapsed=!this.pinnedCollapsed}}><span>${e}</span>${se(this.pinnedCollapsed?"chevron-right":"chevron-down","w-3.5 h-3.5 text-muted")}</button>`:r`<h3 class="notes-group-heading">${e}</h3>`}renderList(){if(!this.files.length&&!this.isDraft)return this.initialized?r`<div class="px-3 py-8 text-center text-sm text-muted">No notes yet</div>`:c;const e=[];for(const i of this.files.filter(s=>this.matchesNoteFilter(s.name))){const s=i.pinned?"Pinned":this.bucket(i.modifiedAt),n=e[e.length-1];n?.label===s?n.items.push(i):e.push({label:s,items:[i]})}const t=this.files.find(i=>i.name===this.dragName);return r`
      ${t&&!t.pinned&&!e.some(i=>i.label==="Pinned")?r`
        <div data-drop-row=""
          class="mx-1 mt-2 px-3 py-3 rounded-lg border-2 border-dashed text-xs text-center ${this.dropAt?.name===null?"border-accent text-accent":"border-line text-muted"}">
          Drop here to pin</div>`:c}
      ${this.isDraft?r`
        <div class="px-3 py-2 mt-1 rounded-lg bg-accent-soft" @contextmenu=${i=>this.openDraftMenu(i)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.liveTitle||"New note"}</div>
          <div class="mt-0.5 text-xs text-muted">Now</div>
        </div>`:c}
      ${e.map(i=>r`<section class="notes-list-group">${this.groupLabel(i.label,i.label==="Pinned")}${i.label==="Pinned"&&this.pinnedCollapsed?c:i.items.map(s=>this.renderRow(s))}</section>`)}`}onRowArrow(e){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp"||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;const t=[...this.querySelectorAll("#notes-list .notes-list-row")],i=t[t.indexOf(e.currentTarget)+(e.key==="ArrowDown"?1:-1)];e.preventDefault(),i&&(i.focus(),i.scrollIntoView({block:"nearest"}),i.click())}renderRow(e){const t=e.name===this.activeName,i=(t?this.liveTitle:"")||e.title||"Untitled",s=this.dragName&&e.pinned&&this.dropAt?.name===e.name&&this.dragName!==e.name?`box-shadow: inset 0 ${this.dropAt.pos==="before"?"2px":"-2px"} 0 var(--accent);`:"";return r`
      <div class="group relative select-none rounded-lg ${this.dragName===e.name?"opacity-40":""}"
        style="-webkit-touch-callout:none;${s}"
        data-drop-row=${e.name}
        @contextmenu=${n=>this.openRowMenu(n,e.name)}
        @pointerdown=${n=>this.onRowPointerDown(n,e.name)}>
        <button type="button" class="notes-list-row w-full text-left rounded-lg ${t?"bg-accent-soft":"hover:bg-hover"}"
          aria-current=${t?"true":c}
          @keydown=${n=>{n.key==="ContextMenu"||n.shiftKey&&n.key==="F10"?this.openRowMenu(n,e.name):this.onRowArrow(n)}}
          @click=${n=>{this.suppressClick||(n.currentTarget.focus({preventScroll:!0}),this.open(e.name))}}>
          <div class="notes-list-title flex items-center gap-1.5 min-w-0"><span class="truncate">${i}</span>${e.blog?.url?r`<span class="shrink-0 ${e.blog.published?"text-nsc-green":"text-muted"}" title=${e.blog.published?"Published on blog":"Blog draft"}>${se("globe","w-3 h-3")}</span>`:c}</div>
          <div class="notes-list-preview flex gap-2 min-w-0">
            <span class="shrink-0">${this.dateLabel(e.modifiedAt)}</span>
            <span class="truncate">${e.preview||"No additional text"}</span>
          </div>
        </button>
        <button type="button" aria-label=${`Actions for ${i}`} title="Note actions"
          class="notes-row-menu absolute right-1 top-2 flex items-center justify-center w-7 h-7 rounded-md bg-surface text-muted hover:text-ink hover:bg-hover opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
          @pointerdown=${n=>n.stopPropagation()}
          @click=${n=>this.openRowMenu(n,e.name)}>${se("ellipsis","w-4 h-4")}</button>
      </div>`}renderHits(){return this.hits===null?r`<div class="px-3 py-6 text-center text-xs text-muted">Searching…</div>`:this.hits.length?r`
      ${this.hits.filter(e=>this.matchesNoteFilter(e.name)).map(e=>r`
        <button type="button" class="w-full text-left px-3 py-2 rounded-lg ${e.name===this.activeName?"bg-accent-soft":"hover:bg-hover"}"
          @click=${()=>this.open(e.name)}>
          <div class="text-sm font-semibold text-ink leading-snug line-clamp-2 break-words">${this.mark(e.title||"Untitled")}</div>
          ${e.snippet?r`<div class="mt-0.5 text-xs text-muted line-clamp-2 break-words">${this.mark(e.snippet)}</div>`:c}
        </button>`)}`:r`<div class="px-3 py-6 text-center text-sm text-muted">No matches</div>`}renderTrash(){return r`
      <button type="button" class="flex items-center gap-0.5 mt-1 px-2 py-1 rounded-md text-xs text-muted hover:text-ink hover:bg-hover"
        @click=${()=>{this.trashOpen=!1}}>${se("chevron-left","w-3.5 h-3.5")} Notes</button>
      ${this.groupLabel("Recently deleted")}
      <div class="px-3 pb-2 text-xs text-muted">Deleted notes stay here for 30 days.</div>
      ${this.trashItems.length?c:r`<div class="px-3 py-6 text-center text-sm text-muted">Nothing here</div>`}
      ${this.trashItems.map(e=>r`
        <div class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-hover">
          <div class="flex-1 min-w-0">
            <div class="text-sm text-ink truncate">${e.title||"Untitled"}</div>
            <div class="text-xs text-muted">${this.dateLabel(e.deletedAt)}</div>
          </div>
          <button type="button" class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
            @click=${()=>void this.restore(e.name)}>Restore</button>
        </div>`)}`}renderNoteHeader(){return r`
      <div data-notes-header class="grid grid-cols-[minmax(0,1fr)_auto_minmax(max-content,1fr)] items-center px-2 sm:px-3 py-2 shrink-0 min-w-0">
        <div class="flex items-center justify-start min-w-0">${this.wide?this.sidebarHidden?ji("layout-sidebar","Show notes list",()=>this.toggleSidebar()):c:r`<button type="button" aria-label="Back to notes" class="flex items-center justify-center w-8 h-8 rounded-lg text-accent hover:bg-hover shrink-0"
              @click=${()=>this.back()}>${se("chevron-left")}</button>`}
          ${this.activeBlog?.url?r`<a class="notes-blog-status ${this.activeBlog.published?"text-nsc-green":"text-muted"}" href=${this.activeBlog.published?this.activeBlog.url:c} target="_blank" rel="noopener noreferrer"
            aria-label=${this.activeBlog.published?"Published. Open blog article":"Blog draft"}
            title=${this.activeBlog.conflict?"Changed on both sides. Open blog article":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes. Open blog article":this.activeBlog.published?"Published. Open blog article":"Unpublished. Open blog article"}>
            ${se("globe","w-4 h-4")}<span class="notes-blog-status-label">${this.activeBlog.missing?"Removed":this.activeBlog.conflict?"Blog changed":this.blogLocalDirty||this.activeBlog.dirty?"Unpublished changes":this.activeBlog.published?"Published":"Blog draft"}</span></a>`:c}
          ${""}
          ${c}
        </div>
        ${this.renderToolbar()}
        <div data-tb-root class="flex items-center justify-end gap-1 min-w-0">
          ${this.wide?c:ji("square-pen",Qn,()=>this.newNote(),"text-accent")}
          ${this.editor&&(this.activeName||this.isDraft)?this.renderToolbarTrigger("more","Note actions",se("ellipsis")):c}
          ${this.wide?r`${ji("square-pen",Qn,()=>this.newNote(),"text-accent")}${this.renderSearch()}`:c}
        </div>
      </div>`}renderToolbarTrigger(e,t,i){return r`
      <button type="button" title=${t} aria-label=${t} aria-haspopup="dialog"
        aria-expanded=${this.tbMenu===e} aria-controls=${this.tbMenu===e?"notes-toolbar-menu":c}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${this.tbMenu===e?"bg-hover":""}"
        @pointerdown=${s=>s.preventDefault()}
        @click=${s=>{if(this.tbMenu===e){this.closeToolbar();return}this.tbTrigger=s.currentTarget,this.rowMenuPoint=null,this.tbMenu=e,s.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${i}</button>`}renderToolbar(){if(this.editorTick,!this.editor||!this.activeName&&!this.isDraft)return r`<div></div>`;const e=this.editor,t=(i,s,n,o=!1)=>r`
      <button type="button" title=${i} aria-label=${i} aria-pressed=${o}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-ink hover:bg-hover ${o?"bg-accent-soft text-accent":""}"
        @pointerdown=${a=>a.preventDefault()}
        @click=${()=>{this.closeToolbar(),n()}}>${se(s)}</button>`;return r`<div data-tb-root role="toolbar" aria-label="Note tools" class="flex items-center justify-center gap-1">
      <div class="flex items-center gap-0.5 rounded-full bg-hover px-1">
        ${this.renderToolbarTrigger("format","Text formatting",r`<span class="text-lg leading-none">Aa</span>`)}
        <div class="flex items-center">
          ${t("Checklist","list-todo",()=>{e.chain().focus().toggleTaskList().run()},e.isActive("taskList"))}
          <button type="button" title="List styles" aria-label="List styles" aria-haspopup="dialog"
            aria-expanded=${this.tbMenu==="list"} aria-controls=${this.tbMenu==="list"?"notes-toolbar-menu":c}
            class="flex items-center justify-center w-4 h-8 shrink-0 rounded-md text-ink hover:bg-hover"
            @pointerdown=${i=>i.preventDefault()}
            @click=${i=>{if(this.tbMenu==="list"){this.closeToolbar();return}this.tbTrigger=i.currentTarget,this.tbMenu="list",i.detail===0&&this.updateComplete.then(()=>this.toolbarPortal?.querySelector("button:not(:disabled)")?.focus())}}>${se("chevron-down","w-3 h-3")}</button>
        </div>
        ${t("Insert table","table",()=>{e.chain().focus().insertTable({rows:3,cols:3,withHeaderRow:!0}).run()})}
        ${t("Images","image",()=>void this.openMedia())}
      </div>
    </div>`}renderToolbarMenu(){const e=this.editor,t=l=>{this.closeToolbar(),l()},i=(l,d,u,p,m=!1)=>r`
      <button type="button" title=${l} aria-label=${l} aria-pressed=${u} ?disabled=${m}
        class="flex items-center justify-center w-8 h-8 shrink-0 rounded-md text-sm ${u?"bg-accent-soft text-accent":"text-ink hover:bg-hover"} ${m?"opacity-30":""}"
        @pointerdown=${g=>g.preventDefault()} @click=${()=>t(p)}>${d}</button>`,s=(l,d,u,p=!1)=>r`
      <button type="button" role=${this.tbMenu==="row"?"menuitem":c} ?disabled=${p} class="flex items-center gap-3 w-full px-2 py-2 text-sm rounded-lg text-left hover:bg-hover ${p?"opacity-30":""}"
        @pointerdown=${m=>m.preventDefault()} @click=${()=>t(u)}>${se(d)}<span>${l}</span></button>`,n=(l,d)=>r`<div class="mb-2 last:mb-0"><div class="px-1 mb-1 text-xs font-medium text-muted">${l}</div><div class="flex flex-wrap gap-1">${d}</div></div>`,o=l=>{l!=="justify"&&sf(e,l)||e.chain().focus().setTextAlign(l).run()};let a=c;if(this.tbMenu==="format"){const l=e.isActive("heading",{level:1})?1:e.isActive("heading",{level:2})?2:e.isActive("heading",{level:3})?3:0,d=e.isActive("image"),u=d?String(e.getAttributes("image").align||"center"):e.isActive({textAlign:"center"})?"center":e.isActive({textAlign:"right"})?"right":e.isActive({textAlign:"justify"})?"justify":"left",p=e.getAttributes("textStyle").color||null,m=e.getAttributes("highlight").color||null;a=r`
        ${n("Style",[0,1,2,3].map(g=>{const v=["Body","Title","Heading","Subheading"][g];return r`<button type="button" aria-label=${v} aria-pressed=${l===g}
            class="w-full text-left px-2 py-1 rounded-lg hover:bg-hover ${l===g?"bg-accent-soft text-accent":"text-ink"}"
            style=${`font-size:${[13,22,17,15][g]}px;font-weight:${g?600:400};`}
            @pointerdown=${w=>w.preventDefault()}
            @click=${()=>t(()=>{(g?e.chain().focus().setHeading({level:g}):e.chain().focus().setParagraph()).run()})}>${v}</button>`}))}
        ${n("Text",r`
          ${i("Bold (⌘B)",r`<b>B</b>`,e.isActive("bold"),()=>{e.chain().focus().toggleBold().run()})}
          ${i("Italic (⌘I)",r`<i>I</i>`,e.isActive("italic"),()=>{e.chain().focus().toggleItalic().run()})}
          ${i("Underline (⌘U)",r`<u>U</u>`,e.isActive("underline"),()=>{e.chain().focus().toggleUnderline().run()})}
          ${i("Strikethrough",r`<s>S</s>`,e.isActive("strike"),()=>{e.chain().focus().toggleStrike().run()})}`)}
        ${n("Blocks",r`
          ${i("Quote",se("quote"),e.isActive("blockquote"),()=>{e.chain().focus().toggleBlockquote().run()})}
          ${i("Code block",se("code"),e.isActive("codeBlock"),()=>{e.chain().focus().toggleCodeBlock().run()})}`)}
        ${n("Alignment",["left","center","right","justify"].map(g=>i(`Align ${g}`,se(`align-${g}`),u===g,()=>o(g),d&&g==="justify")))}
        ${n("Text color",rf.map(g=>i(g.name,r`<span class="flex items-center justify-center w-5 h-5 rounded-full text-xs font-semibold ${g.v?"text-white":"text-ink"}" style=${g.v?`background:${g.v}`:""}>A</span>`,p===g.v,()=>{(g.v?e.chain().focus().setColor(g.v):e.chain().focus().unsetColor()).run()})))}
        ${n("Highlight",[null,...af].map(g=>i(g?`${g.name} highlight`:"No highlight",r`<span class="w-5 h-5 rounded-md ${g?"":"border border-line"}" style=${g?`background:${g.v}`:""}></span>`,m===(g?.v??null),()=>{(g?e.chain().focus().setHighlight({color:g.v}):e.chain().focus().unsetHighlight()).run()})))}`}else if(this.tbMenu==="list")a=r`
        ${s("Bullet list","list",()=>{e.chain().focus().toggleBulletList().run()})}
        ${s("Numbered list","list-ordered",()=>{e.chain().focus().toggleOrderedList().run()})}
        ${s("Checklist","list-todo",()=>{e.chain().focus().toggleTaskList().run()})}`;else if(this.tbMenu==="more"){const l=this.files.some(d=>d.name===this.activeName&&d.pinned);a=r`
        ${s("Undo","undo-2",()=>{e.chain().focus().undo().run()},!e.can().undo())}
        ${s("Redo","redo-2",()=>{e.chain().focus().redo().run()},!e.can().redo())}
        ${this.activeName?s(l?"Unpin":"Pin",l?"pin-off":"pin",()=>this.togglePin(this.activeName)):c}
        ${this.blogEnabled?r`
          ${s(this.blogBusy?"Publishing…":this.activeBlog?.published?"Update blog post":"Publish to blog","globe",()=>{this.activeBlog?.published?this.blogAction("publish"):this.publishConfirm=this.liveTitle||this.files.find(d=>d.name===this.activeName)?.title||"this note"},this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${this.activeBlog?.published?c:s("Save draft to blog","file-text",()=>void this.blogAction("save-draft"),this.blogBusy||this.tagSaving||!!this.uploading||!this.blogConnected)}
          ${s("Featured image","image",()=>{this.tbMenu="featured-image"},this.blogBusy||this.tagSaving)}
          ${this.activeBlog?.url?r`
            ${this.activeBlog.published?s("Unpublish from blog","eye-off",()=>void this.blogAction("unpublish"),this.blogBusy):c}
            ${s("Pull latest from blog","redo-2",()=>void this.blogAction("pull"),this.blogBusy)}
            ${s("Delete article from blog","trash-2",()=>{this.blogDeleteName=this.activeName})}`:c}`:c}
        ${this.activeBlog?.url?c:s("Delete note","trash-2",()=>this.trashCurrent())}
        ${s("Keyboard shortcuts","type",()=>{this.tbMenu="shortcuts"})}`}if(this.tbMenu==="row"&&this.rowMenuName){const l=this.renamed.get(this.rowMenuName)??this.rowMenuName,d=this.files.find(u=>u.name===l);a=r`
        ${s("Open note","file-text",()=>this.open(l))}
        ${s(d?.pinned?"Unpin note":"Pin note",d?.pinned?"pin-off":"pin",()=>this.togglePin(l))}
        ${s("Duplicate note","file-text",()=>void this.duplicateNote(l),this.duplicating)}
        ${s("Copy note","file-text",()=>void this.copyNote(l))}
        ${s("New note","square-pen",()=>this.newNote())}
        ${this.files.find(u=>u.name===l)?.blog?.url?s("Delete article from blog","trash-2",()=>{this.blogDeleteName=l}):s("Delete note","trash-2",()=>this.trashNote(l))}`}if(this.tbMenu==="featured-image"){const l=this.activeBlog?.featuredImage;a=r`<div class="px-1 text-sm font-semibold mb-2">Featured image</div>
        ${l?r`<img src=${l} alt="Featured image" class="w-full rounded-lg mb-2" style="max-height:160px;object-fit:cover" />`:c}
        ${s(l?"Change image":"Choose image","image",()=>void this.openMedia("featured"),this.tagSaving||this.blogBusy)}
        ${l?s("Remove image","trash-2",()=>void this.saveFeaturedImage(""),this.tagSaving||this.blogBusy):c}
        <p class="px-1 mt-2 text-xs text-muted">Used for the blog preview and sharing. Without one, the first image in the note is used.</p>`}if(this.tbMenu==="tags"){const l=this.activeBlog?.categories??[],d=u=>{const p=u.trim();p&&!l.some(m=>m.toLocaleLowerCase()===p.toLocaleLowerCase())&&this.saveTags([...l,p])};a=r`<div class="text-sm font-semibold mb-2">Tags</div>
        <div class="flex flex-wrap gap-1 mb-2">${l.map(u=>r`<button type="button" class="px-2 py-1 rounded-full bg-accent-soft text-sm" aria-label=${`Remove tag ${u}`} ?disabled=${this.tagSaving} @click=${()=>void this.saveTags(l.filter(p=>p!==u))}>${u} ×</button>`)}</div>
        <input type="text" aria-label="Add tag" ?disabled=${this.tagSaving} placeholder="Add tag" class="w-full rounded-lg border border-line px-2 py-1.5 text-base"
          @blur=${u=>{const p=u.target;p.value.trim()&&(d(p.value),p.value="")}} @keydown=${u=>{u.key==="Enter"&&(u.preventDefault(),u.stopPropagation(),d(u.target.value),u.target.value="")}} />
        <div class="mt-2 flex flex-wrap gap-1">${this.allBlogTags.filter(u=>!l.includes(u.name)).map(u=>r`<button type="button" class="px-2 py-1 rounded-full text-sm hover:bg-hover" ?disabled=${this.tagSaving} @click=${()=>d(u.name)}>${u.name}</button>`)}</div>
        ${this.allBlogTags.length?r`<button type="button" class="mt-2 px-1 text-xs text-muted hover:text-ink" @click=${()=>{this.tbMenu="manage-tags"}}>Rename tags across articles</button>`:c}`}if(this.tbMenu==="manage-tags"&&(a=r`<div class="text-sm font-semibold mb-2">Blog tags</div>
        ${this.allBlogTags.length?this.allBlogTags.map(l=>r`<div class="flex items-center gap-2 mb-2"><input type="text" aria-label=${`Rename tag ${l.name}`} title="Rename this tag across all blog articles" class="w-full min-w-0 rounded-lg border border-line px-2 py-1 text-base" .value=${l.name} ?disabled=${this.blogBusy}
          @blur=${d=>void this.renameTag(l.name,d.target.value)} @keydown=${d=>{d.key==="Enter"&&d.target.blur(),d.key==="Escape"&&(d.target.value=l.name)}} /><span class="text-xs text-muted">${l.count}</span></div>`):r`<p class="text-sm text-muted">Add tags from an article’s actions menu.</p>`}`),this.tbMenu==="shortcuts"){const l=[["New note",`${Ee}N`],["Search notes",`${Ee}Shift+F`],["Show / hide list",`${Ee}\\`],["Save now",`${Ee}S`],["Bold / italic / underline",`${Ee}B / I / U`],["Undo",`${Ee}Z`],["Redo",`${Ee}Shift+Z`],["Checklist",`${Ee}Shift+9`],["Bullet list",`${Ee}Shift+8`],["Numbered list",`${Ee}Shift+7`],["Heading 1, 2, 3",`${Ee}Alt+1 / 2 / 3`]];a=r`<div class="px-1"><div class="text-sm font-semibold mb-2">Keyboard shortcuts</div>
        <dl class="space-y-2">${l.map(([d,u])=>r`<div class="flex items-center justify-between gap-3 text-xs"><dt>${d}</dt><dd class="shrink-0 font-mono text-muted">${u}</dd></div>`)}</dl>
      </div>`}return r`<div @keydown=${this.onToolbarMenuKey}>${a}</div>`}renderArticleMeta(){this.editorTick;const e=this.files.find(o=>o.name===this.cur?.name);if(!Qm(e))return c;const t=this.editor?.state.doc,i=Jm(t?t.textBetween(0,t.content.size," "," "):""),s=e?.modifiedAt||this.cur?.mtime||0,n=Xm(s);return r`<div class="notes-article-meta">
      ${n?r`<time datetime=${new Date(s*1e3).toISOString()}>${n}</time><span aria-hidden="true">·</span>`:c}
      <span>${i} min read</span>
    </div>`}renderEmpty(){return r`
      <div class="h-full flex flex-col items-center justify-center gap-3">
        <div class="text-sm text-muted">${this.files.length?"Pick a note, or start a new one.":"No notes yet."}</div>
        <button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          @click=${()=>this.newNote()}>${se("square-pen")} New note</button>
      </div>`}render(){const e=this.activeName!==null||this.isDraft,t=this.wide?!this.sidebarHidden:this.view==="list",i=this.wide||this.view==="note";return r`
      <div class="relative flex flex-1 min-h-0 h-full ${this.dragName?"cursor-grabbing":""}">
        <aside id="notes-list" aria-label="Notes list"
          class="${t?"flex":"hidden"} flex-col min-h-0 ${this.wide?"shrink-0":"flex-1 min-w-0"}"
          style=${this.wide?`width: ${Math.min(this.sidebarWidth,this.sidebarMaxWidth)}px;`:""}>
          ${this.renderSidebar()}
        </aside>
        ${this.wide?r`<div class="notes-sidebar-divider group relative flex shrink-0 items-center justify-center w-2 cursor-col-resize select-none touch-none focus-visible:outline-2 focus-visible:outline-accent"
          role="separator" tabindex="0" aria-label="Resize notes list" aria-orientation="vertical"
          aria-controls="notes-list" aria-valuemin="0" aria-valuemax=${this.sidebarMaxWidth}
          aria-valuenow=${this.sidebarHidden?0:Math.min(this.sidebarWidth,this.sidebarMaxWidth)}
          aria-valuetext=${this.sidebarHidden?"Notes list hidden":`${Math.round(Math.min(this.sidebarWidth,this.sidebarMaxWidth))} pixels`}
          @pointerdown=${this.onSidebarDown} @pointermove=${this.onSidebarMove}
          @pointerup=${this.onSidebarUp} @pointercancel=${this.onSidebarCancel}
          @lostpointercapture=${this.onSidebarCancel} @dblclick=${this.resetSidebar} @keydown=${this.onSidebarKey}>
          <div class="absolute inset-y-0 left-1/2 w-px bg-line"></div>
          <div class="relative w-[3px] h-12 rounded-full bg-line group-hover:bg-muted group-focus-visible:bg-muted"></div>
        </div>`:c}
        <section class="notes-editor-pane ${i?"flex":"hidden"} flex-col flex-1 min-w-0 min-h-0">
          ${this.renderNoteHeader()}
          ${this.error?r`<div class="px-4 pt-1 text-xs font-mono" style="color:#c87a3a;">notes error: ${this.error}</div>`:c}
          <div class="notes-content-scroll flex-1 min-h-0 overflow-y-auto flex flex-col">
            ${e?this.renderArticleMeta():c}
            <div id="note-host" class="flex-1 ${e?"":"hidden"}"></div>
            ${!e&&this.initialized?this.renderEmpty():c}
          </div>
        </section>
        <sc-dialog label="Publish to the blog?" .open=${this.publishConfirm!==null} @sc-hide=${()=>{this.publishConfirm=null}}>
          <p class="text-sm">“${this.publishConfirm}” will go live on the blog, its home page and RSS feed, and serdarsalim.com within a minute.</p>
          <div slot="footer" class="flex items-center gap-2">
            <button type="button" autofocus class="px-3 py-2 rounded-lg hover:bg-hover text-sm" @click=${()=>{this.publishConfirm=null}}>Cancel</button>
            <button type="button" class="px-3 py-2 rounded-lg bg-accent text-white text-sm" ?disabled=${this.blogBusy} @click=${()=>{this.publishConfirm=null,this.blogAction("publish")}}>Publish</button>
          </div>
        </sc-dialog>
        <sc-dialog label="Delete blog article" .open=${!!this.blogDeleteName} @sc-hide=${()=>{this.blogDeleteName=null}}>
          <p class="text-sm">Permanently delete this article from the blog? Its local note will move to Recently deleted.</p>
          <div slot="footer" class="flex items-center gap-2">
            <button type="button" class="px-3 py-2 rounded-lg hover:bg-hover text-sm" @click=${()=>{this.blogDeleteName=null}}>Cancel</button>
            <button type="button" class="px-3 py-2 rounded-lg bg-nsc-red text-white text-sm" ?disabled=${this.blogBusy} @click=${()=>void this.confirmBlogDelete()}>Delete article</button>
          </div>
        </sc-dialog>
        ${this.mediaOpen?r`
          <notes-media-library .heading=${this.mediaPurpose==="featured"?"Featured image":this.mediaReplacement?"Replace image":"Images"} .pickLabel=${this.mediaPurpose==="featured"?"Select":this.mediaReplacement?"Replace":"Insert"}
            @close=${()=>this.closeMedia()}
            @insert=${s=>this.onMediaInsert(s.detail)}></notes-media-library>`:c}
        ${this.uploading?r`
          <div class="absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface shadow-md text-xs text-ink">
            <span class="w-3 h-3 rounded-full border-2 border-accent border-t-transparent animate-spin"></span>
            Uploading ${this.uploading>1?`${this.uploading} images`:"image"}… ${this.uploadPct}%
          </div>`:c}
        ${this.toast?r`
          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-4 py-2 rounded-xl bg-ink text-surface text-sm shadow-lg text-center" style="max-width:calc(100% - 2rem)">
            <span>${this.toast.text}</span>
            ${this.toast.undo?r`<button type="button" class="font-semibold hover:underline" @click=${this.toast.undo}>Undo</button>`:c}
          </div>`:c}
      </div>
    `}};O([h()],P.prototype,"files",2);O([h()],P.prototype,"trashCount",2);O([h()],P.prototype,"activeName",2);O([h()],P.prototype,"isDraft",2);O([h()],P.prototype,"error",2);O([h()],P.prototype,"initialized",2);O([h()],P.prototype,"wide",2);O([h()],P.prototype,"view",2);O([h()],P.prototype,"sidebarHidden",2);O([h()],P.prototype,"sidebarWidth",2);O([h()],P.prototype,"searchQ",2);O([h()],P.prototype,"hits",2);O([h()],P.prototype,"trashOpen",2);O([h()],P.prototype,"trashItems",2);O([h()],P.prototype,"toast",2);O([h()],P.prototype,"tbMenu",2);O([h()],P.prototype,"blogEnabled",2);O([h()],P.prototype,"blogConnected",2);O([h()],P.prototype,"blogBusy",2);O([h()],P.prototype,"tagSaving",2);O([h()],P.prototype,"syncingBlog",2);O([h()],P.prototype,"activeBlog",2);O([h()],P.prototype,"blogLocalDirty",2);O([h()],P.prototype,"noteFilter",2);O([h()],P.prototype,"allBlogTags",2);O([h()],P.prototype,"blogDeleteName",2);O([h()],P.prototype,"publishConfirm",2);O([h()],P.prototype,"pinnedCollapsed",2);O([h()],P.prototype,"editorTick",2);O([h()],P.prototype,"liveTitle",2);O([h()],P.prototype,"dragName",2);O([h()],P.prototype,"dropAt",2);O([h()],P.prototype,"mediaOpen",2);O([h()],P.prototype,"uploading",2);O([h()],P.prototype,"uploadPct",2);P=O([k("companion-notes")],P);var cf=Object.getOwnPropertyDescriptor,df=(e,t,i,s)=>{for(var n=s>1?void 0:s?cf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=a(n)||n);return n};let La=class extends S{render(){return r`<companion-notes class="flex flex-col flex-1 min-h-0"></companion-notes>`}};La=df([k("companion-workspace")],La);const ed="mana.owl.hidden",zo="mana-owl-visibility";function hf(){try{const t=localStorage.getItem(ed);return t===null?!0:t==="1"}catch{return!0}}function Ra(e){try{localStorage.setItem(ed,e?"1":"0")}catch{}window.dispatchEvent(new CustomEvent(zo,{detail:{hidden:e}}))}var uf=Object.defineProperty,pf=Object.getOwnPropertyDescriptor,Cn=(e,t,i,s)=>{for(var n=s>1?void 0:s?pf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&uf(t,i,n),n};let Zi=class extends S{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.label=""}toggle(){this.disabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent("sc-change",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){return r`
      <button
        type="button"
        role="switch"
        aria-label=${this.label||c}
        aria-checked=${this.checked?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.toggle}
        class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${this.disabled?"opacity-50 cursor-not-allowed":"cursor-pointer"} ${this.checked?"bg-accent":"bg-line"}"
      >
        <span
          class="inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${this.checked?"translate-x-[22px]":"translate-x-[2px]"}"
        ></span>
      </button>
    `}};Cn([b({type:Boolean})],Zi.prototype,"checked",2);Cn([b({type:Boolean})],Zi.prototype,"disabled",2);Cn([b({type:String})],Zi.prototype,"label",2);Zi=Cn([k("sc-toggle")],Zi);var mf=Object.defineProperty,ff=Object.getOwnPropertyDescriptor,et=(e,t,i,s)=>{for(var n=s>1?void 0:s?ff(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&mf(t,i,n),n};const gf=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]];function bf(e){const t=Wl.map(i=>({id:i.id,label:i.note?`${i.label} (${i.note})`:i.label}));return t.some(i=>i.id===e)||t.push({id:e,label:e}),t}const vf={normal:"Normal (default)",low:"Low",medium:"Medium",high:"High"};function yf(e){return e.code.startsWith("Key")?e.code.slice(3):e.code.startsWith("Digit")?e.code.slice(5):/^F\d{1,2}$/.test(e.key)||e.key.length===1&&e.key!=="+"&&e.key.trim()?e.key:null}async function xf(e){const s=URL.createObjectURL(e);try{const n=await new Promise((m,g)=>{const v=new Image;v.onload=()=>m(v),v.onerror=()=>g(new Error("could not decode image")),v.src=s}),o=Math.min(1,256/Math.max(n.width,n.height)),a=Math.max(1,Math.round(n.width*o)),l=Math.max(1,Math.round(n.height*o)),d=document.createElement("canvas");d.width=a,d.height=l;const u=d.getContext("2d");if(!u)return await wf(e);u.drawImage(n,0,0,a,l);const p=d.toDataURL("image/webp",.85);return p.startsWith("data:image/webp")?p:d.toDataURL("image/jpeg",.85)}finally{URL.revokeObjectURL(s)}}function wf(e){return new Promise((t,i)=>{const s=new FileReader;s.onload=()=>t(String(s.result||"")),s.onerror=()=>i(s.error),s.readAsDataURL(e)})}let Re=class extends S{constructor(){super(...arguments),this.settingsCtl=new Ql(this,f,e=>e.settings),this.myLogin="",this.myRole="",this.myName="",this.recordingShortcut=null,this.shortcutPrompt="Press keys",this.mics=[],this.selectedMicId=Ac(),this.micNote="",this.micLoading=!1,this.micLoad=0}connectedCallback(){super.connectedCallback(),Object.keys(f.getState().settings).length===0&&f.getState().loadSettings(),this.loadMics(),fetch("/api/me").then(e=>e.ok?e.json():null).then(e=>{e?.login&&(this.myLogin=e.login,this.myRole=e.role,this.myName=e.displayName||"")}).catch(()=>{})}updated(){this.micSelect&&(this.micSelect.value=this.mics.some(e=>e.deviceId===this.selectedMicId)?this.selectedMicId:"")}profilePicKey(){return this.myLogin?`user:${this.myLogin}:profile_pic_url`:"cockpit.profile_pic_url"}displayNameKey(){return this.myLogin?`user:${this.myLogin}:display_name`:"cockpit.display_name"}get currentDisplayName(){return this.settings[this.displayNameKey()]||""}async setDisplayName(e){await f.getState().setSetting(this.displayNameKey(),e.trim())}get settings(){return this.settingsCtl.state.settings}get currentMentorModel(){return Us(this.settings["cockpit.mentor_model"])}async setMentorModel(e){await f.getState().setSetting("cockpit.mentor_model",e)}get currentMentorEffort(){return Md(this.settings["cockpit.mentor_effort"])}async setMentorEffort(e){await f.getState().setSetting("cockpit.mentor_effort",e)}async loadMics(e=!1){const t=navigator.mediaDevices;if(!t?.enumerateDevices||!t.getUserMedia){this.micNote="Microphone access is unavailable in this browser window.";return}if(this.micLoading)return;const i=++this.micLoad;this.micLoading=e;let s;try{e&&(this.micNote="",this.mics.length||(s=await Dc(()=>t.getUserMedia({audio:!0}))));const n=await t.enumerateDevices();i===this.micLoad&&(this.mics=n.filter(o=>o.kind==="audioinput"&&o.deviceId),s&&!this.mics.length&&(this.micNote="This browser only exposes its default microphone."))}catch(n){if(!e)return;switch(console.warn("[settings] Couldn't list microphones",n),n.name){case"NotAllowedError":case"SecurityError":this.micNote="Allow microphone access for Mana in your browser settings.";break;case"NotFoundError":this.micNote="No microphone found. Connect one and try again.";break;case"InvalidStateError":this.micNote="Open Mana in an active browser tab and try again.";break;default:this.micNote="Couldn't open the microphone. Try again."}}finally{s?.close(),e&&(this.micLoading=!1)}}setMic(e){this.selectedMicId=e,bp(e)}shortcutValue(e,t){const i=this.settings[e];return i&&Ot(i)?i:t}onShortcutKey(e,t){if(e.key==="Tab")return;e.preventDefault(),e.stopPropagation();const i=e.currentTarget;if(e.key==="Escape")return i.blur();const s=yf(e);if(!s)return;if(!e.metaKey&&!e.ctrlKey&&!e.altKey){this.shortcutPrompt="Add ⌘, ⌃ or ⌥";return}const n=[e.ctrlKey&&"Ctrl",e.altKey&&"Alt",e.shiftKey&&"Shift",e.metaKey&&"Meta"].filter(Boolean);f.getState().setSetting(t,[...n,s].join("+")),i.blur()}renderShortcut(e,t,i){const s=this.shortcutValue(t,i),n=Vi(s)===Vi(i);return r`
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="text-sm text-muted hover:text-ink ${n?"invisible":""}"
          ?disabled=${n}
          @click=${()=>void f.getState().setSetting(t,i)}
        >Reset</button>
        <input
          type="text"
          readonly
          aria-label=${e}
          class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink caret-transparent cursor-pointer focus:outline-none focus:border-accent min-w-[200px]"
          .value=${this.recordingShortcut===t?"":Vi(s)}
          placeholder=${this.shortcutPrompt}
          @focus=${()=>{this.recordingShortcut=t,this.shortcutPrompt="Press keys"}}
          @blur=${()=>{this.recordingShortcut=null}}
          @keydown=${o=>this.onShortcutKey(o,t)}
        />
      </div>
    `}get chatHidden(){return this.settings["cockpit.chat_hidden"]==="1"}async setChatHidden(e){await f.getState().setSetting("cockpit.chat_hidden",e?"1":"0")}resetDemo(){if(window.confirm("Reset the demo? This clears your changes and restores the sample data.")){for(let e=localStorage.length-1;e>=0;e--){const t=localStorage.key(e);t&&t.startsWith("mana.demo.")&&localStorage.removeItem(t)}location.reload()}}get currentProfilePic(){const e=this.settings[this.profilePicKey()],t=this.myRole==="owner"?this.settings["cockpit.profile_pic_url"]:"";return e||t||""}async onProfilePicFile(e){const t=e.target,i=t.files?.[0];if(!i||!i.type.startsWith("image/"))return;const s=await xf(i),{url:n}=await qe.uploads.upload(s,!1);await f.getState().setSetting(this.profilePicKey(),n),t.value=""}async clearProfilePic(){await f.getState().setSetting(this.profilePicKey(),""),this.settings["cockpit.profile_pic_url"]&&await f.getState().setSetting("cockpit.profile_pic_url","")}renderRow(e,t,i){return r`
      <div class="set-row flex items-start justify-between gap-6 py-5 border-b border-line">
        <div class="flex-1">
          <div class="font-semibold text-ink">${e}</div>
          <div class="text-sm text-muted mt-0.5">${t}</div>
        </div>
        <div class="shrink-0 flex items-center">${i}</div>
      </div>
    `}themeMode(){const e=this.settingsCtl.state.settings[gt]??localStorage.getItem(gt);return e==="light"||e==="dark"?e:"auto"}setThemeMode(e){try{localStorage.setItem(gt,e)}catch{}f.getState().setSetting(gt,e)}renderAppearance(){const e=this.themeMode();return r`<div class="mana-appearance is-inline" role="radiogroup" aria-label="Appearance">
      ${gf.map(([t,i,s])=>r`
        <button type="button" role="radio" aria-checked=${e===t} aria-label=${s} @click=${()=>this.setThemeMode(t)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}render(){return r`
      <div class="max-w-3xl">
        ${this.renderRow("Appearance","Auto switches between light and dark through the day.",this.renderAppearance())}
        ${this.renderRow("Name","What Mana calls you. Shows in the sidebar.",r`
            <input
              type="text"
              class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px]"
              .value=${this.currentDisplayName}
              placeholder=${this.myName||"Your name"}
              @change=${e=>void this.setDisplayName(e.target.value)}
            />
          `)}
        ${this.renderRow("Profile picture","Shows next to your name in the sidebar. Upload a photo to replace the default.",r`
            <div class="flex items-center gap-3">
              ${this.currentProfilePic?r`<img
                    src=${this.currentProfilePic}
                    alt="Profile"
                    class="w-10 h-10 rounded-full object-cover border border-line"
                  />`:r`<span class="w-10 h-10 rounded-full bg-hover grid place-items-center text-muted text-xs">none</span>`}
              <label
                class="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover"
              >
                Upload
                <input
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change=${e=>void this.onProfilePicFile(e)}
                />
              </label>
              ${this.currentProfilePic?r`<button
                    type="button"
                    class="text-sm text-muted hover:text-ink"
                    @click=${()=>void this.clearProfilePic()}
                  >Clear</button>`:c}
            </div>
          `)}
        ${this.renderRow("Chat","Model and reasoning effort for the bottom-right chat panel.",r`
            <div class="flex flex-wrap items-center justify-end gap-2">
              <select
                aria-label="Chat model"
                class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[180px]"
                .value=${this.currentMentorModel}
                @change=${e=>this.setMentorModel(e.target.value)}
              >
                ${bf(this.currentMentorModel).map(e=>r`<option value=${e.id} ?selected=${e.id===this.currentMentorModel}>${e.label}</option>`)}
              </select>
              <select
                aria-label="Reasoning effort"
                class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[140px]"
                .value=${this.currentMentorEffort}
                @change=${e=>this.setMentorEffort(e.target.value)}
              >
                ${Pd.map(e=>r`<option value=${e} ?selected=${e===this.currentMentorEffort}>${vf[e]}</option>`)}
              </select>
            </div>
          `)}
        ${this.renderRow("Microphone","Input device on this browser for dictation and Quran recite-to-find.",r`
            <div class="flex flex-col items-end gap-1.5">
              <div class="flex flex-wrap items-center justify-end gap-2">
                <select
                  aria-label="Microphone"
                  class="bg-surface border border-line rounded px-3 py-1.5 text-sm text-ink focus:outline-none focus:border-accent min-w-[200px] max-w-[260px]"
                  ?disabled=${!this.mics.length}
                  @change=${e=>this.setMic(e.target.value)}
                >
                  <option value="">Browser default</option>
                  ${this.mics.map((e,t)=>r`<option value=${e.deviceId}>${e.label||`Microphone ${t+1}`}</option>`)}
                </select>
                <button
                  type="button"
                  class="px-2.5 py-1.5 rounded border border-line text-xs text-muted hover:text-ink hover:bg-hover disabled:opacity-50"
                  ?disabled=${this.micLoading}
                  @click=${()=>void this.loadMics(!0)}
                >${this.mics.length?"Refresh":"Allow mic"}</button>
              </div>
              <div class="text-xs text-warn ${this.micNote?"":"sr-only"}" role="status">${this.micNote}</div>
            </div>
          `)}
        ${this.renderRow("Dictation shortcut","Talk to Mana instead of typing: press it once to start, again to stop.",this.renderShortcut("Dictation shortcut",Vs,Gs))}
        ${this.renderRow("Open Mana","Opens Mana from anywhere, ready to type. Press it again to close.",this.renderShortcut("Open Mana shortcut",Co,To))}
        ${this.myLogin?this.renderRow("Fix typos in new tasks","When you add a task, Mana fixes its spelling and capitals a moment later. Your words stay; Undo puts it back.",r`
            <sc-toggle
              .checked=${this.settings[`user:${this.myLogin}:tasks.auto_fix_wording`]==="1"}
              @sc-change=${e=>void f.getState().setSetting(`user:${this.myLogin}:tasks.auto_fix_wording`,e.detail.checked?"1":"0")}
            ></sc-toggle>
          `):c}
        ${c}
        ${r`
              ${this.renderRow("Chat panel","Turn this off to explore the tools on their own. This is a live demo with no model connected, so the chat is only a preview.",r`
                  <sc-toggle
                    .checked=${!this.chatHidden}
                    @sc-change=${e=>void this.setChatHidden(!e.detail.checked)}
                  ></sc-toggle>
                `)}
              ${this.renderRow("Reset demo","Wipe your changes and bring back the sample goals, letters, finances and lists.",r`
                  <button
                    type="button"
                    class="inline-flex items-center px-3 py-1.5 rounded border border-line text-sm text-ink cursor-pointer hover:bg-hover"
                    @click=${()=>this.resetDemo()}
                  >Reset</button>
                `)}
            `}
      </div>
    `}};et([h()],Re.prototype,"myLogin",2);et([h()],Re.prototype,"myRole",2);et([h()],Re.prototype,"myName",2);et([h()],Re.prototype,"recordingShortcut",2);et([h()],Re.prototype,"shortcutPrompt",2);et([h()],Re.prototype,"mics",2);et([h()],Re.prototype,"selectedMicId",2);et([h()],Re.prototype,"micNote",2);et([h()],Re.prototype,"micLoading",2);et([W('select[aria-label="Microphone"]')],Re.prototype,"micSelect",2);Re=et([k("settings-general")],Re);var kf=Object.defineProperty,$f=Object.getOwnPropertyDescriptor,td=(e,t,i,s)=>{for(var n=s>1?void 0:s?$f(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&kf(t,i,n),n};let Ko=class extends S{constructor(){super(...arguments),this.groups=[]}connectedCallback(){super.connectedCallback(),qe.notifications.kinds().then(e=>{this.groups=e.kinds}).catch(()=>{})}async toggle(e,t){this.groups=this.groups.map(i=>i.kind===e?{...i,enabled:t}:i),await qe.notifications.mute(e,t).catch(()=>{})}render(){return r`
      <div class="max-w-3xl">
        ${this.groups.map(e=>r`
            <div class="set-row flex items-start justify-between gap-6 py-5 border-b border-line">
              <div class="flex-1">
                <div class="font-semibold text-ink">${e.label}</div>
                <div class="text-sm text-muted mt-0.5">${e.description}</div>
              </div>
              <div class="shrink-0 flex items-center">
                <sc-toggle
                  .checked=${e.enabled}
                  @sc-change=${t=>void this.toggle(e.kind,t.detail.checked)}
                ></sc-toggle>
              </div>
            </div>
          `)}
        <p class="text-sm text-muted pt-5">Alerts that something in Mana broke always show.</p>
      </div>
    `}};td([h()],Ko.prototype,"groups",2);Ko=td([k("settings-notifications")],Ko);var Sf=Object.defineProperty,Tf=Object.getOwnPropertyDescriptor,lt=(e,t,i,s)=>{for(var n=s>1?void 0:s?Tf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Sf(t,i,n),n};const Cs=5,Cf=20,Ef=63,Df="The single facts Mana saved about you, newest first, from your agents and from the nightly reflection. Agents save without asking. Open the ⋯ on a row to correct a fact or to have Mana forget it. A corrected fact replaces the old one, and a forgotten one is no longer recalled; its history is kept.",Af={"claude-code":"Claude Code",codex:"Codex","codex-mcp-client":"Codex",antigravity:"Antigravity",distill:"Nightly reflection",release:"Nightly reflection",cockpit:"Mana chat",settings:"You","mem0-migration":"Imported"},Mf={slmai:"Mana"},Jn=e=>e.charAt(0).toUpperCase()+e.slice(1);let Ke=class extends S{constructor(){super(...arguments),this.facts=null,this.total=0,this.loadingMore=!1,this.menu=null,this.editing=null,this.busy=null,this.forgetting=null,this.failed="",this.aboutOpen=!1,this.closeMenu=()=>{this.menu&&(this.menu=null)},this.onOutside=e=>{this.menu&&!e.composedPath().some(t=>t instanceof HTMLElement&&t.classList.contains("mana-chat-menu"))&&(this.menu=null)},this.onKey=e=>{e.key==="Escape"&&this.menu&&(e.preventDefault(),this.menu=null)}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey,!0),window.addEventListener("scroll",this.closeMenu,!0),this.load(Cs)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("scroll",this.closeMenu,!0)}async load(e){try{const t=[];let i=0;for(;t.length<e;){const s=await fetch(`/api/memory/recent?limit=${Math.min(50,e-t.length)}&offset=${t.length}`);if(!s.ok)break;const n=await s.json();if(i=n.total,t.push(...n.facts),n.facts.length===0||t.length>=i)break}this.facts=t,this.total=i}catch{this.facts||(this.facts=[])}}async showMore(){if(!(this.loadingMore||!this.facts)){this.loadingMore=!0;try{await this.load(this.facts.length+Cf)}finally{this.loadingMore=!1}}}openMenu(e,t){if(this.menu?.fact.id===t.id){this.menu=null;return}const i=e.currentTarget.getBoundingClientRect(),s=168,n=84,o=i.bottom+4+n>window.innerHeight?i.top-n-4:i.bottom+4;this.menu={fact:t,top:o,left:Math.max(8,i.right-s)}}async startEdit(e){this.menu=null,this.failed="";let t=e.text;if(e.clipped)try{const s=await fetch(`/api/memory/entries/${e.id}`);if(s.ok)t=(await s.json()).memory.memory;else return void(this.failed="Couldn't open that fact. Try again.")}catch{return void(this.failed="Couldn't open that fact. Try again.")}this.editing={id:e.id,draft:t,original:t},await this.updateComplete;const i=this.querySelector("textarea[data-fact-edit]");i&&(this.fit(i),i.focus(),i.setSelectionRange(i.value.length,i.value.length))}fit(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}async commitEdit(e){const t=this.editing;if(!t||t.id!==e.id)return;this.editing=null;const i=t.draft.trim();if(!(!i||i===t.original.trim())){this.busy=e.id;try{(await fetch(`/api/memory/entries/${e.id}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({text:i,source:"Settings, Memory",authorization:"Serdar corrected it in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't save that correction. Try again."),await this.load(this.facts?.length??Cs)}catch{this.failed="Couldn't save that correction. Try again."}finally{this.busy=null}}}async forget(){const e=this.forgetting;if(!(!e||this.busy)){this.busy=e.id;try{(await fetch(`/api/memory/entries/${e.id}`,{method:"DELETE",headers:{"content-type":"application/json"},body:JSON.stringify({authorization:"Serdar chose Forget in Settings",writerAgent:"settings"})})).ok||(this.failed="Couldn't forget that. Try again."),this.forgetting=null,await this.load(this.facts?.length??Cs)}catch{this.failed="Couldn't forget that. Try again.",this.forgetting=null}finally{this.busy=null}}}meta(e){const t=Af[e.by]??(e.by&&e.by!=="unknown"?Jn(e.by.replace(/[-_]/g," ")):""),i=e.project?Mf[e.project]??Jn(e.project):e.domain&&e.domain!=="general"&&e.domain!=="work"?Jn(e.domain):"",s=new Date(e.at),n=Number.isNaN(s.getTime())?"":s.toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return[t,i,n].filter(Boolean).join(" · ")}render(){const e=this.facts;return e&&e.length===0?c:r`
      <section class="max-w-2xl space-y-2">
        <div class="flex items-center gap-2">
          <h3 class="text-sm font-semibold">Saved lately</h3>
          <button
            type="button"
            class="text-muted hover:text-ink text-sm leading-none"
            @click=${()=>this.aboutOpen=!0}
            aria-label="About saved lately"
            title="About saved lately"
          >ⓘ</button>
          ${this.failed?r`<span class="text-xs text-[#dc2626]" role="alert">${this.failed}</span>`:c}
        </div>
        ${e?r`
              <ul class="divide-y divide-line border border-line rounded">
                ${e.map(t=>this.renderRow(t))}
                ${e.length<this.total?r`<li>
                      <button
                        type="button"
                        class="w-full text-left px-3 py-2 text-xs text-muted hover:text-ink hover:bg-hover ${this.loadingMore?"opacity-50 pointer-events-none":""}"
                        @click=${()=>void this.showMore()}
                      >${this.loadingMore?"Loading…":"Show more"}</button>
                    </li>`:c}
              </ul>
            `:r`<div class="border border-line rounded" style="height:${Cs*Ef+37}px" aria-busy="true"></div>`}
        ${this.menu?r`<div class="mana-chat-menu" role="menu" style="top:${this.menu.top}px;left:${this.menu.left}px">
              <button type="button" role="menuitem" @click=${()=>void this.startEdit(this.menu.fact)}>
                <sc-icon name="lucide-pencil"></sc-icon>Correct
              </button>
              <button type="button" role="menuitem" class="is-danger" @click=${()=>{this.forgetting=this.menu.fact,this.menu=null}}>
                <sc-icon name="lucide-trash-2"></sc-icon>Forget
              </button>
            </div>`:c}
        ${this.forgetting?r`<sc-dialog label="Forget this?" open @sc-hide=${()=>{this.busy||(this.forgetting=null)}}>
              <p class="text-ink leading-relaxed">“${this.forgetting.text}”</p>
              <p class="text-muted leading-relaxed mt-2">Mana stops recalling it. Its history is kept.</p>
              <div slot="footer" class="flex justify-end gap-2">
                <button type="button" class="px-3 py-1.5 rounded-md text-sm border border-line hover:bg-hover" @click=${()=>{this.busy||(this.forgetting=null)}}>Cancel</button>
                <button type="button" class="px-3 py-1.5 rounded-md text-sm text-white bg-[#dc2626] hover:bg-[#b91c1c] disabled:opacity-60" ?disabled=${this.busy!=null} @click=${()=>void this.forget()}>
                  ${this.busy?"Forgetting…":"Forget"}
                </button>
              </div>
            </sc-dialog>`:c}
        <sc-dialog label="About saved lately" ?open=${this.aboutOpen} @sc-hide=${()=>this.aboutOpen=!1}>
          <p class="text-muted leading-relaxed">${Df}</p>
        </sc-dialog>
      </section>
    `}renderRow(e){const t=this.editing?.id===e.id;return r`
      <li class="flex items-start gap-2 px-3 py-2 ${this.busy===e.id?"opacity-50":""}">
        <div class="flex-1 min-w-0">
          ${t?r`<textarea
                data-fact-edit
                rows="1"
                class="block w-full resize-none bg-transparent text-ink leading-snug rounded-sm outline outline-1 outline-offset-2 outline-[var(--accent)]"
                .value=${this.editing.draft}
                @input=${i=>{const s=i.target;this.editing={...this.editing,draft:s.value},this.fit(s)}}
                @keydown=${i=>{i.key==="Enter"&&!i.shiftKey?(i.preventDefault(),i.target.blur()):i.key==="Escape"&&(i.preventDefault(),i.stopPropagation(),this.editing=null)}}
                @blur=${()=>void this.commitEdit(e)}
              ></textarea>`:r`<div class="text-ink leading-snug line-clamp-2" title=${e.text}>${e.text}</div>`}
          <div class="text-xs text-muted truncate mt-1">${this.meta(e)}</div>
        </div>
        <button
          type="button"
          class="mana-chat-title-btn -mr-1"
          aria-label="Fact options"
          aria-haspopup="menu"
          aria-expanded=${this.menu?.fact.id===e.id}
          @click=${i=>this.openMenu(i,e)}
        ><sc-icon name="lucide-ellipsis"></sc-icon></button>
      </li>
    `}};lt([h()],Ke.prototype,"facts",2);lt([h()],Ke.prototype,"total",2);lt([h()],Ke.prototype,"loadingMore",2);lt([h()],Ke.prototype,"menu",2);lt([h()],Ke.prototype,"editing",2);lt([h()],Ke.prototype,"busy",2);lt([h()],Ke.prototype,"forgetting",2);lt([h()],Ke.prototype,"failed",2);lt([h()],Ke.prototype,"aboutOpen",2);Ke=lt([k("settings-memory-recent")],Ke);var Pf=Object.defineProperty,If=Object.getOwnPropertyDescriptor,ct=(e,t,i,s)=>{for(var n=s>1?void 0:s?If(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Pf(t,i,n),n};const _f="This is everything Mana remembers about you. Each night it reads back through the day's conversations and adds what it learned, on its own, and your agents save what they learn while working with you. You don't have to approve anything: correct or forget a fact under Saved lately. Only you can see your own memory.",Of="Tap any note to read it. The nightly reflection and your agents add to these notes. Nothing is ever deleted.",Lf=[{key:"Profile",label:"Who you are",blurb:"The picture Mana keeps of how you think, what you care about, and what wears on you."},{key:"Patterns",label:"Patterns",blurb:"Behaviors Mana has seen often enough to name, so it can work with you better."},{key:"Decisions",label:"Decisions",blurb:"Things you actually committed to, with the date and what you said."},{key:"Observations",label:"Notable moments",blurb:"Small things worth remembering, kept one file per month."}];let We=class extends S{constructor(){super(...arguments),this.status=null,this.files=[],this.running=!1,this.viewing=null,this.editing=!1,this.draft="",this.saving=!1,this.aboutOpen=!1,this.aboutNotesOpen=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const[e,t]=await Promise.all([fetch("/api/memory/status").then(i=>i.ok?i.json():null),fetch("/api/memory/files").then(i=>i.ok?i.json():null)]);e&&(this.status=e),t&&(this.files=t.files)}catch{}}async toggle(e){const t=e.target.checked;try{await fetch("/api/memory/toggle",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({enabled:t})})}finally{this.refresh()}}async runNow(){if(!this.running){this.running=!0;try{await fetch("/api/memory/run-now",{method:"POST"});for(let e=0;e<12;e++)await new Promise(t=>setTimeout(t,5e3)),await this.refresh()}finally{this.running=!1}}}async openFile(e){try{const t=await fetch(`/api/memory/files/${encodeURIComponent(e.relPath)}`);if(t.ok){const i=await t.json();this.editing=!1,this.viewing={title:this.prettyName(e),relPath:e.relPath,content:i.content}}}catch{}}startEdit(){this.viewing&&(this.draft=this.viewing.content,this.editing=!0)}closeViewer(){this.viewing=null,this.editing=!1}async saveEdit(){if(!(!this.viewing||this.saving)){this.saving=!0;try{(await fetch(`/api/memory/files/${encodeURIComponent(this.viewing.relPath)}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({content:this.draft})})).ok&&(this.viewing={...this.viewing,content:this.draft},this.editing=!1,await this.refresh())}finally{this.saving=!1}}}formatTs(e){if(!e)return"never";const t=Number(e);return Number.isFinite(t)?new Date(t*1e3).toLocaleString():"never"}statusLine(e){if(!e)return null;if(e.startsWith("error"))return`Last run hit a problem: ${e.replace(/^error:\s*/,"")}`;if(/no work|no messages/.test(e))return"Last run found nothing new to add.";const t=/(\d+)B/.exec(e);return t&&t[1]?`Last run added ${(Number(t[1])/1024).toFixed(1)} KB to your memory.`:"Last run saved successfully."}render(){const e=this.status;if(!e)return r`<p class="text-muted text-xs">Loading…</p>`;const t=this.viewing!=null;return r`
      <div class="space-y-5 text-sm pb-24">
        <section class="max-w-2xl space-y-4">
          <div class="flex items-center gap-2">
            <h2 class="text-base font-semibold">Memory</h2>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutOpen=!0}
              aria-label="About memory"
              title="About memory"
            >ⓘ</button>
          </div>

          <div class="rounded border border-line p-4 space-y-3">
            <label class="flex items-center gap-3">
              <input
                type="checkbox"
                .checked=${e.enabled}
                @change=${this.toggle}
                class="w-4 h-4"
              />
              <span class="font-medium">Keep my memory up to date each night</span>
            </label>
            <div class="text-xs text-muted space-y-0.5 pl-7">
              <div>Last reflection: ${this.formatTs(e.lastRun)}</div>
              ${this.statusLine(e.lastStatus)?r`<div>${this.statusLine(e.lastStatus)}</div>`:c}
            </div>
            <div class="pl-7">
              <button
                type="button"
                class="px-3 py-1 rounded border border-line text-xs hover:bg-hover ${this.running?"opacity-50 pointer-events-none":""}"
                @click=${this.runNow}
              >
                ${this.running?"Reflecting…":"Reflect now"}
              </button>
              <span class="text-xs text-muted ml-2">Run it now instead of waiting for tonight.</span>
            </div>
          </div>
        </section>

        <settings-memory-recent class="block"></settings-memory-recent>

        <section class="space-y-2">
          <div class="flex items-center gap-2">
            <h3 class="text-sm font-semibold">What Mana remembers</h3>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutNotesOpen=!0}
              aria-label="About these notes"
              title="About these notes"
            >ⓘ</button>
          </div>
          ${this.files.length===0?r`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:r`
                <div class="lg:grid lg:grid-cols-[minmax(240px,340px)_1fr] lg:gap-4 lg:items-start">
                  <!-- File list (left). On mobile, hidden while a preview is open. -->
                  <div class="${t?"hidden lg:block":"block"} lg:pr-1">
                    ${this.renderGroups()}
                  </div>
                  <!-- Preview (right on desktop, full-height card on mobile). -->
                  <div class="${t?"block":"hidden lg:flex"} lg:flex flex-col border border-line rounded mt-4 lg:mt-0 lg:overflow-hidden h-[calc(100dvh-220px)] lg:sticky lg:top-4 lg:h-[calc(100dvh-160px)]">
                    ${this.renderPreview()}
                  </div>
                </div>
              `}
        </section>

        <sc-dialog
          label="About memory"
          ?open=${this.aboutOpen}
          @sc-hide=${()=>this.aboutOpen=!1}
        >
          <p class="text-muted leading-relaxed">${_f}</p>
        </sc-dialog>

        <sc-dialog
          label="About these notes"
          ?open=${this.aboutNotesOpen}
          @sc-hide=${()=>this.aboutNotesOpen=!1}
        >
          <p class="text-muted leading-relaxed">${Of}</p>
        </sc-dialog>
      </div>
    `}renderGroups(){return this.files.length===0?r`<p class="text-muted text-xs">No memory yet. Hit "Reflect now" to get started.</p>`:r`
      <div class="space-y-4">
        ${Lf.map(e=>{const t=this.files.filter(i=>i.group===e.key).sort((i,s)=>s.modifiedAt-i.modifiedAt);return t.length===0?c:r`
            <div>
              <div class="text-ink font-medium">${e.label}</div>
              <div class="text-xs text-muted mb-1.5">${e.blurb}</div>
              <ul class="divide-y divide-line border border-line rounded">
                ${t.map(i=>r`
                    <li>
                      <button
                        type="button"
                        class="w-full text-left flex items-center justify-between px-3 py-2 hover:bg-hover ${this.viewing?.relPath===i.relPath?"bg-hover":""}"
                        @click=${()=>this.openFile(i)}
                      >
                        <span class="text-ink">${this.prettyName(i)}</span>
                        <span class="text-xs text-muted shrink-0 ml-3">${this.formatTs(String(i.modifiedAt))}</span>
                      </button>
                    </li>
                  `)}
              </ul>
            </div>
          `})}
      </div>
    `}prettyName(e){const t=/^observations-(\d{4})-(\d{2})\.md$/.exec(e.name);if(t&&t[1]&&t[2])return`${["January","February","March","April","May","June","July","August","September","October","November","December"][Number(t[2])-1]??t[2]} ${t[1]}`;const i=e.name.replace(/\.md$/,"").replace(/[-_]/g," ");return i.charAt(0).toUpperCase()+i.slice(1)}renderPreview(){if(!this.viewing)return r`
        <div class="flex-1 grid place-items-center text-muted text-sm p-6 text-center">
          Select a note to read it.
        </div>
      `;const e=this.editing;return r`
      <header class="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-line shrink-0">
        <span class="text-sm font-semibold text-ink truncate">${this.viewing.title}</span>
        <div class="flex items-center gap-2 shrink-0">
          ${e?c:r`<button
                type="button"
                class="text-xs text-muted hover:text-ink"
                @click=${this.startEdit}
              >Edit</button>`}
          ${e?c:r`<button
                type="button"
                class="lg:hidden text-muted hover:text-ink text-lg leading-none px-1"
                @click=${this.closeViewer}
                aria-label="Close preview"
              >×</button>`}
        </div>
      </header>
      ${e?r`
            <textarea
              class="flex-1 overflow-y-auto px-5 py-4 bg-surface text-ink text-xs font-mono leading-relaxed resize-none outline-none"
              .value=${this.draft}
              @input=${t=>this.draft=t.target.value}
            ></textarea>
            <div class="flex items-center justify-end gap-2 px-4 py-3 border-t border-line shrink-0">
              <button
                type="button"
                class="px-3 py-1 rounded border border-line text-xs hover:bg-hover"
                @click=${()=>this.editing=!1}
              >Cancel</button>
              <button
                type="button"
                class="btn-primary ${this.saving?"opacity-50 pointer-events-none":""}"
                @click=${this.saveEdit}
              >${this.saving?"Saving…":"Save"}</button>
            </div>
          `:r`
            <div class="flex-1 overflow-y-auto px-5 py-4 bg-surface text-ink prose prose-sm max-w-none">
              ${V(H.parse(this.viewing.content,{async:!1}))}
            </div>
          `}
    `}};ct([h()],We.prototype,"status",2);ct([h()],We.prototype,"files",2);ct([h()],We.prototype,"running",2);ct([h()],We.prototype,"viewing",2);ct([h()],We.prototype,"editing",2);ct([h()],We.prototype,"draft",2);ct([h()],We.prototype,"saving",2);ct([h()],We.prototype,"aboutOpen",2);ct([h()],We.prototype,"aboutNotesOpen",2);We=ct([k("settings-memory")],We);var Rf=Object.defineProperty,Nf=Object.getOwnPropertyDescriptor,id=(e,t,i,s)=>{for(var n=s>1?void 0:s?Nf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Rf(t,i,n),n};const Na=[{id:"general",label:"General"},{id:"notifications",label:"Notifications"},{id:"memory",label:"Memory"}];let Fa="general",Wo=class extends S{constructor(){super(...arguments),this.active=Fa,this.handleKeydown=e=>{e.key!=="Escape"||e.defaultPrevented||document.querySelector("sc-dialog[open], dialog[open], .mana-account-menu, thread-search, [role=menu]")||e.composedPath().some(i=>i instanceof Element&&i.closest?.(".mana-chat-card, input, textarea, select, [contenteditable=true]"))||this.requestClose()}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.handleKeydown,!0),this.tellMana()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleKeydown,!0)}select(e){this.active=e,Fa=e,this.tellMana()}tellMana(){const e=Na.find(t=>t.id===this.active)?.label??"";f.getState().setViewContext({tool:"settings",summary:`Settings · ${e}`})}requestClose(){this.dispatchEvent(new CustomEvent("settings-close",{bubbles:!0,composed:!0}))}renderActive(){return this.active==="general"?r`<settings-general></settings-general>`:this.active==="notifications"?r`<settings-notifications></settings-notifications>`:this.active==="memory"?r`<settings-memory></settings-memory>`:c}render(){return r`
      <div class="set-shell">
        <header class="set-toolbar">
          <div class="set-toolbar-inner">
            <h1 class="set-title">Settings</h1>
            <nav class="set-tabs" aria-label="Settings sections">
              ${Na.map(e=>r`<button type="button" class="set-tab" aria-pressed=${this.active===e.id}
                @click=${()=>this.select(e.id)}>${e.label}</button>`)}
            </nav>
            <!-- A labelled button reads as the way out; a bare × in the corner was easy to miss. -->
            <button type="button" class="set-done" title="Back to where you were (Esc)" @click=${()=>this.requestClose()}>
              Done<kbd>Esc</kbd>
            </button>
          </div>
        </header>
        <div class="set-scroll">
          <div class="set-page">${this.renderActive()}</div>
        </div>
      </div>
    `}};id([h()],Wo.prototype,"active",2);Wo=id([k("settings-page")],Wo);var Ff=Object.defineProperty,jf=Object.getOwnPropertyDescriptor,En=(e,t,i,s)=>{for(var n=s>1?void 0:s?jf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Ff(t,i,n),n};const Bf=.018,Uf=.01,Hf=600,qf=250,zf=300,ja=16e3;let es=class extends S{constructor(){super(...arguments),this.status="idle",this.errorMessage=null,this.speaking=null,this.audioCtx=null,this.mic=null,this.source=null,this.processor=null,this.threadId=null,this.starting=!1,this.ttsSource=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.srcRate=48e3,this.muted=!1,this.processing=!1,this.onToggle=()=>{this.audioCtx?this.stopTalk():this.startTalk()},this.onBeforeUnload=()=>{this.audioCtx&&this.stopTalk()},this.speakQueue=[],this.pumpPromise=null}connectedCallback(){super.connectedCallback(),document.addEventListener("voice-toggle",this.onToggle),window.addEventListener("beforeunload",this.onBeforeUnload)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("voice-toggle",this.onToggle),window.removeEventListener("beforeunload",this.onBeforeUnload),this.audioCtx&&this.stopTalk()}async startTalk(){{this.errorMessage="Voice is off on the website, since there's no model behind this copy. Type to Mana in the chat instead.",this.status="error",this.dispatchTranscript({role:"mentor",text:this.errorMessage});return}}async stopTalk(){const e=this.audioCtx!==null;try{window.speechSynthesis.cancel()}catch{}this.speakQueue=[];try{this.ttsSource?.stop(),this.ttsSource=null}catch{}try{this.processor?.disconnect()}catch{}try{this.source?.disconnect()}catch{}try{await this.audioCtx?.close()}catch{}this.mic?.close(),this.processor=null,this.source=null,this.audioCtx=null,this.mic=null,this.inSpeech=!1,this.speechMs=0,this.silenceMs=0,this.utterance=[],this.preroll=[],this.prerollMs=0,this.muted=!1,this.processing=!1,this.speaking=null,this.status!=="error"&&(this.status="idle"),e&&this.dispatchEvent(new CustomEvent("voice-end",{bubbles:!0,composed:!0}))}onAudio(e){if(this.muted||this.processing)return;const t=e.inputBuffer.getChannelData(0),i=new Float32Array(t),s=i.length/this.srcRate*1e3;let n=0;for(let a=0;a<i.length;a++)n+=i[a]*i[a];const o=Math.sqrt(n/i.length);if(!this.inSpeech){for(this.preroll.push(i),this.prerollMs+=s;this.prerollMs>zf&&this.preroll.length>1;){const a=this.preroll.shift();this.prerollMs-=a.length/this.srcRate*1e3}o>=Bf&&(this.inSpeech=!0,this.speechMs=0,this.silenceMs=0,this.utterance=[...this.preroll],this.preroll=[],this.prerollMs=0,this.speaking="user");return}if(this.utterance.push(i),this.speechMs+=s,o<Uf?this.silenceMs+=s:this.silenceMs=0,this.silenceMs>=Hf){const a=this.utterance,l=this.speechMs-this.silenceMs;this.inSpeech=!1,this.utterance=[],this.speechMs=0,this.silenceMs=0,l>=qf&&this.finishUtterance(a)}}async finishUtterance(e){this.processing=!0,this.muted=!0,this.speaking="thinking",this.ackBlip();try{const t=Vf(Gf(Wf(e),this.srcRate,ja),ja),{text:i}=await qe.voice.stt(t),s=(i||"").trim();if(!s||/^[\s.,!?-]*$/.test(s))return;this.dispatchTranscript({role:"user",text:s});let n="",o="";const a=f.getState(),l=this.threadId==null?sr(a):void 0;for await(const u of Cc({threadId:this.threadId,message:s,kind:"voice",voice:!0,persona:l,view:a.viewContext??void 0}))if(u.type==="thread")u.threadId!==this.threadId&&(this.threadId=u.threadId);else if(u.type==="text")n+=u.text,o=this.enqueueCompleteSentences(o+u.text);else if(u.type==="ops")this.refreshOps([u.action]);else if(u.type==="error")throw new Error(u.error);for(const u of Kf(o))this.enqueueSpeech(u);const d=n.trim();d&&this.dispatchTranscript({role:"mentor",text:d}),await this.drainSpeech()}catch(t){const i=t instanceof Error?t.message:String(t);this.errorMessage=`voice: ${i}`,this.dispatchTranscript({role:"mentor",text:this.errorMessage})}finally{this.processing=!1,this.muted=!1,this.status==="active"&&(this.speaking="user")}}enqueueCompleteSentences(e){const t=e.match(/[^.!?…]+[.!?…]+["')\]]*\s*/g);if(!t)return e;const i=t.join("");let s="";for(const n of t)s+=n,s.trim().length>=20&&(this.enqueueSpeech(s.trim()),s="");return s+e.slice(i.length)}enqueueSpeech(e){e&&(this.speakQueue.push(e),this.pumpPromise||(this.pumpPromise=this.pumpSpeech().finally(()=>{this.pumpPromise=null;const t=this.speakQueue.shift();t&&this.audioCtx&&this.enqueueSpeech(t)})))}async pumpSpeech(){let e=null;for(;this.audioCtx;){if(!e){const n=this.speakQueue.shift();if(n===void 0)break;e={text:n,blob:this.fetchTts(n)}}const t=e,i=await t.blob,s=this.speakQueue.shift();if(e=s!==void 0?{text:s,blob:this.fetchTts(s)}:null,!this.audioCtx)return;i?await this.playWav(i):await this.speakFallback(t.text)}}async drainSpeech(){for(;this.pumpPromise;)await this.pumpPromise}ackBlip(){const e=this.audioCtx;if(e)try{const t=e.currentTime,i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(660,t),i.frequency.setValueAtTime(880,t+.09),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.08,t+.02),s.gain.exponentialRampToValueAtTime(1e-4,t+.18),i.connect(s),s.connect(e.destination),i.start(t),i.stop(t+.2)}catch{}}async fetchTts(e){try{return await qe.voice.tts(e)}catch{return null}}async playWav(e){const t=this.audioCtx;if(!t)return;const i=await t.decodeAudioData(await e.arrayBuffer());await new Promise(s=>{const n=t.createBufferSource();n.buffer=i,n.connect(t.destination),this.ttsSource=n;let o=!1,a;const l=()=>{o||(o=!0,a&&clearTimeout(a),this.ttsSource===n&&(this.ttsSource=null),s())};n.onended=l,a=setTimeout(l,i.duration*1e3+1500),this.speaking="mentor",n.start()})}speakFallback(e){return new Promise(t=>{let i=!1;const s=()=>{i||(i=!0,t())};try{const n=new SpeechSynthesisUtterance(e);n.lang="en-US",n.onstart=()=>{this.speaking="mentor"},n.onend=s,n.onerror=s,window.speechSynthesis.cancel(),window.speechSynthesis.speak(n),setTimeout(s,Math.min(6e4,1500+e.length*80))}catch{s()}})}refreshOps(e){document.dispatchEvent(new CustomEvent("slmai:ops",{detail:e}));const t=e.find(i=>i.week)?.week;document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:t},bubbles:!0,composed:!0}))}dispatchTranscript(e){this.dispatchEvent(new CustomEvent("voice-transcript",{detail:e,bubbles:!0,composed:!0}))}render(){if(this.status==="idle")return c;const e=this.status==="connecting"?"starting…":this.status==="error"?this.errorMessage??"voice error":this.speaking==="user"?"listening…":this.speaking==="thinking"?"thinking…":this.speaking==="mentor"?"speaking…":"listening…",t=this.status==="error"?"bg-red-500":this.status==="connecting"?"bg-amber-400 animate-pulse":this.speaking==="user"?"bg-emerald-500 animate-pulse":this.speaking==="mentor"?"bg-sky-500 animate-pulse":"bg-accent animate-pulse";return r`
      <div
        class="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-surface/95 px-3 py-1.5 text-xs text-ink shadow-lg ring-1 ring-black/10 backdrop-blur"
        role="status"
        aria-live="polite"
      >
        <span class="inline-block h-2 w-2 rounded-full ${t}"></span>
        <span>${e}</span>
      </div>
    `}};En([h()],es.prototype,"status",2);En([h()],es.prototype,"errorMessage",2);En([h()],es.prototype,"speaking",2);es=En([k("voice-controller")],es);function Kf(e){const t=e.replace(/\s+/g," ").trim();if(!t)return[];const i=t.match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g)??[t],s=[];let n="";for(const o of i)n+=o,n.trim().length>=20&&(s.push(n.trim()),n="");return n.trim()&&s.push(n.trim()),s}function Wf(e){let t=0;for(const n of e)t+=n.length;const i=new Float32Array(t);let s=0;for(const n of e)i.set(n,s),s+=n.length;return i}function Gf(e,t,i){if(i>=t)return e;const s=t/i,n=Math.floor(e.length/s),o=new Float32Array(n);for(let a=0;a<n;a++){const l=a*s,d=Math.floor(l),u=Math.min(d+1,e.length-1),p=l-d;o[a]=e[d]*(1-p)+e[u]*p}return o}function Vf(e,t){const i=new ArrayBuffer(44+e.length*2),s=new DataView(i),n=(a,l)=>{for(let d=0;d<l.length;d++)s.setUint8(a+d,l.charCodeAt(d))};n(0,"RIFF"),s.setUint32(4,36+e.length*2,!0),n(8,"WAVE"),n(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,t,!0),s.setUint32(28,t*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),n(36,"data"),s.setUint32(40,e.length*2,!0);let o=44;for(let a=0;a<e.length;a++,o+=2){const l=Math.max(-1,Math.min(1,e[a]));s.setInt16(o,l<0?l*32768:l*32767,!0)}return new Blob([i],{type:"audio/wav"})}class sd{constructor(t,i){this.armedId=null,this.draggingId=null,this.overId=null,this.overPos=null,this.arm=s=>{this.armedId=s,this.host.requestUpdate()},this.disarm=()=>{this.armedId=null,this.host.requestUpdate()},this.isDragging=s=>this.armedId===s||this.draggingId===s,this.onPointerDown=(s,n,o=s.currentTarget)=>{if(!this.hitTest||s.button!==0)return;s.preventDefault(),this.stopPointer?.(),o.focus(),o.setPointerCapture(s.pointerId);const a=s.clientX,l=s.clientY;let d=null;const u=v=>{if(v.pointerId!==s.pointerId||this.draggingId===null&&Math.hypot(v.clientX-a,v.clientY-l)<6)return;this.draggingId=n,this.onMove?.(n,{dx:v.clientX-a,dy:v.clientY-l});const w=this.hitTest(v.clientX,v.clientY),x=w&&(this.axis==="x"?v.clientX<w.rect.left+w.rect.width/2:v.clientY<w.rect.top+w.rect.height/2)?"before":"after";d=w?{index:w.index,pos:x}:null,(this.overId!==(w?.id??null)||this.overPos!==x)&&(this.overId=w?.id??null,this.overPos=x,this.host.requestUpdate())},p=()=>{window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",m),window.removeEventListener("pointercancel",g),o.hasPointerCapture(s.pointerId)&&o.releasePointerCapture(s.pointerId),this.stopPointer=void 0,this.onMove?.(n,null),this.onDragEnd()},m=v=>{if(v.pointerId!==s.pointerId)return;const w=d,x=this.draggingId!==null;p(),x&&w&&this.onReorder(n,w.index+(w.pos==="after"?1:0))},g=()=>p();this.stopPointer=p,window.addEventListener("pointermove",u),window.addEventListener("pointerup",m),window.addEventListener("pointercancel",g)},this.onDragStart=(s,n)=>{if(this.armedId!==n){s.preventDefault();return}this.draggingId=n,s.dataTransfer&&(s.dataTransfer.setData(this.type,String(n)),s.dataTransfer.effectAllowed="move")},this.onDragEnd=()=>{this.armedId=this.draggingId=this.overId=null,this.overPos=null,this.host.requestUpdate()},this.onDragOver=(s,n,o)=>{if(!s.dataTransfer?.types.includes(this.type))return;s.preventDefault(),s.dataTransfer.dropEffect="move";const a=s.currentTarget.getBoundingClientRect(),l=(this.axis==="x"?s.clientX<a.left+a.width/2:s.clientY<a.top+a.height/2)?"before":"after";(this.overId!==n||this.overPos!==l)&&(this.overId=n,this.overPos=l,this.host.requestUpdate())},this.onDragLeave=()=>{this.overId!==null&&(this.overId=null,this.overPos=null,this.host.requestUpdate())},this.onDrop=(s,n,o)=>{const a=s.dataTransfer?.getData(this.type),l=a?Number(a):NaN,d=this.overPos;if(this.overId=null,this.overPos=null,this.draggingId=null,this.armedId=null,!Number.isFinite(l))return;s.preventDefault();const u=d==="after"?o+1:o;this.onReorder(l,u)},this.dropClass=s=>this.axis==="x"?this.overId!==s?"border-l-2 border-r-2 border-transparent":this.overPos==="before"?"border-l-2 border-l-accent border-r-2 border-r-transparent":"border-r-2 border-r-accent border-l-2 border-l-transparent":this.overId!==s?"border-t-2 border-b-2 border-transparent":this.overPos==="before"?"border-t-2 border-t-accent border-b-2 border-b-transparent":"border-b-2 border-b-accent border-t-2 border-t-transparent",this.host=t,this.type=i.type,this.axis=i.axis??"y",this.onReorder=i.onReorder,this.hitTest=i.hitTest,this.onMove=i.onMove,t.addController(this)}hostDisconnected(){this.stopPointer?.(),this.armedId=this.draggingId=this.overId=null,this.overPos=null}get active(){return this.draggingId!==null}}var Yf=Object.defineProperty,Qf=Object.getOwnPropertyDescriptor,ye=(e,t,i,s)=>{for(var n=s>1?void 0:s?Qf(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Yf(t,i,n),n};const Jf=["🍎","🍌","🍓","🍇","🍊","🍅","🥕","🥦","🥬","🧅","🥔","🌽","🥑","🍞","🥐","🍚","🍝","🥚","🥛","🧀","🧈","🍗","🥩","🥓","🐟","🦐","🥜","🍯","🧂","🫒","🥫","🍪","🍫","🍬","🍿","🍕","☕","🍵","🧃","🥤","🍺","🍷","🧻","🧼","🧴","💊","🍼","🛒"];let X=class extends S{constructor(){super(...arguments),this.items=[],this.loading=!0,this.adding=!1,this.error="",this.boughtExpanded=!1,this.editingId=null,this.editingExpiryId=null,this.emojiPickerFor=null,this.draftActive=!1,this.draftValue="",this.sortMode=localStorage.getItem("cockpit.grocery_sort")==="type"?"type":localStorage.getItem("cockpit.grocery_sort")==="manual"?"manual":"az",this.pantrySort=this.loadPantrySort(),this.settingsOpen=!1,this.expiryEnabled=localStorage.getItem("cockpit.grocery_expiry")==="1",this.list=localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery",this.poll=null,this.drag=new sd(this,{type:"text/x-grocery-id",onReorder:(e,t)=>this.reorder(e,t)}),this._closeMenus=()=>{this.emojiPickerFor!==null&&(this.emojiPickerFor=null),this.settingsOpen&&(this.settingsOpen=!1)},this.onShoppingChanged=e=>{const t=e.detail;if(!t||t.list!=="grocery"&&t.list!=="buy"||this.adding&&this.list!==t.list)return;t.ack?.();const i=this.list!==t.list;if(i&&this.setList(t.list),t.sort==="az"||t.sort==="type"||t.sort==="manual"){this.sortMode=t.sort;try{localStorage.setItem("cockpit.grocery_sort",t.sort)}catch{}}if(typeof t.expiry=="boolean"){this.expiryEnabled=t.expiry;try{localStorage.setItem("cockpit.grocery_expiry",t.expiry?"1":"0")}catch{}}typeof t.bought=="boolean"&&(this.boughtExpanded=t.bought),!i&&this.editingId===null&&this.editingExpiryId===null&&!this.adding&&this.refresh()}}setList(e){if(!(this.list===e||this.adding)){this.list=e,this.draftActive=!1,this.draftValue="",this.error="",this.boughtExpanded=!1,this.items=[],this.loading=!0;try{localStorage.setItem("cockpit.shopping_tab",e)}catch{}this.refresh()}}toggleSort(){this.sortMode=this.sortMode==="az"?"type":"az";try{localStorage.setItem("cockpit.grocery_sort",this.sortMode)}catch{}}loadPantrySort(){const e=localStorage.getItem("cockpit.pantry_sort");return e==="az"||e==="type"||e==="manual"?e:null}setPantrySort(e){this.pantrySort=e;try{localStorage.setItem("cockpit.pantry_sort",e)}catch{}}toggleExpiry(){this.expiryEnabled=!this.expiryEnabled;try{localStorage.setItem("cockpit.grocery_expiry",this.expiryEnabled?"1":"0")}catch{}}inferCategory(e){const t=e.toLowerCase(),i=(...s)=>s.some(n=>t.includes(n));return i("beef","chicken","lamb","mutton","pork","fish","prawn","shrimp","meat","turkey","duck","salmon","tuna","crab","squid","sardine")?"Meat & Fish":i("milk","yogurt","yoghurt","cheese","butter","cream","egg")?"Dairy & Eggs":i("rice","pasta","flour","bread","oat","cereal","noodle","coconut milk","gula","basmati","soy sauce","fish sauce","stock","broth","lentil","bean","chickpea","tamarind paste","tomato paste","tomato sauce")?"Pantry":i("cardamom","cinnamon","cumin","turmeric","clove","nutmeg","bay leaf","bay leave","star anise","paprika","masala","saffron","garam","chili","chilli","coriander powder","fennel","mustard seed")?"Spices":i("oil","sugar","salt","sauce","paste","vinegar")?"Pantry":i("cucumber","lime","lemon","cabbage","eggplant","aubergine","okra","ocra","mango","pandan","lemongrass","tom yam","coriander","garlic","onion","ginger","tomato","domates","patates","potato","carrot","spinach","lettuce","kale","broccoli","celery","mushroom","pear","apple","banana","orange","grape","berry","avocado","capsicum","chive","biber","pepper","herb","leaf","leaves","tamarind")?"Produce":"Other"}gearIcon(){return r`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>`}renderSettings(){return r`<div
      class="absolute right-0 top-full mt-1 z-30 w-56 p-2 rounded-lg border border-line bg-surface shadow-lg"
      @click=${e=>e.stopPropagation()}
    >
      <div class="flex items-center justify-between gap-3 px-1.5 py-1 text-xs text-ink">
        <span>Expiry dates</span>
        <button
          type="button"
          role="switch"
          aria-label="Expiry dates"
          aria-checked=${this.expiryEnabled}
          class="relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${this.expiryEnabled?"bg-accent":"bg-line"}"
          @click=${this.toggleExpiry}
        >
          <span class="inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${this.expiryEnabled?"translate-x-3.5":"translate-x-0.5"}"></span>
        </button>
      </div>
      <p class="px-1.5 pt-0.5 text-[10px] text-muted/70 leading-snug">Show freshness pills on pantry items.</p>
    </div>`}connectedCallback(){super.connectedCallback(),this.refresh(),document.addEventListener("click",this._closeMenus),window.addEventListener("mana:shopping-changed",this.onShoppingChanged),this.poll=setInterval(()=>{this.editingId===null&&this.editingExpiryId===null&&this.emojiPickerFor===null&&!this.draftActive&&!this.drag.active&&this.refresh()},4e3)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._closeMenus),window.removeEventListener("mana:shopping-changed",this.onShoppingChanged),this.poll&&clearInterval(this.poll)}async refresh(){const e=this.list;try{const t=await fetch(`/api/grocery?list=${e}`);if(!t.ok)throw new Error;const i=await t.json();if(this.list!==e)return;this.items=i.items}catch{this.list===e&&this.loading&&(this.error="Couldn't load your items. Please reopen this tab to try again.")}this.list===e&&(this.loading=!1)}itemText(e){return[e.quantity?.trim(),e.name].filter(Boolean).join(" ")}openDraft(){this.draftActive=!0,this.error="",this.updateComplete.then(()=>this.focusDraft())}cancelDraft(){this.adding||(this.draftActive=!1,this.draftValue="",this.error="")}async setStatus(e,t){await fetch(`/api/grocery/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({status:t})}),await this.refresh()}async rename(e,t){if(this.editingId!==e.id)return!1;this.editingId=null;const i=t.trim();if(!i||i===this.itemText(e))return!0;try{if(!(await fetch(`/api/grocery/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({name:i,quantity:null})})).ok)throw new Error;return this.error="",await this.refresh(),!0}catch{return this.error="Couldn't update this item. Please try again.",!1}}async commitName(e,t,i){await this.rename(e,t)&&i&&this.openDraft()}focusDraft(){this.renderRoot?.querySelector(".grocery-draft")?.focus()}async commitDraft(e){if(!this.draftActive||this.adding)return;const t=this.draftValue.trim();if(!t){this.cancelDraft();return}this.adding=!0,this.error="";try{if(!(await fetch("/api/grocery",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:t,list:this.list})})).ok)throw new Error;this.draftValue="",await this.refresh(),this.draftActive=e,e&&this.updateComplete.then(()=>this.focusDraft())}catch{this.error="Couldn't add this item. Your text is still here. Try again."}finally{this.adding=!1}}async reorder(e,t){const i=this.list==="grocery"&&this.items.find(n=>n.id===e)?.status==="pantry";if(!(await fetch(`/api/grocery/${e}/reorder`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({targetIndex:t})})).ok){this.error="Could not save the item order. Please try again.";return}if(i)this.setPantrySort("manual");else{this.sortMode="manual";try{localStorage.setItem("cockpit.grocery_sort","manual")}catch{}}await this.refresh()}iconUrl(e){if(!/\p{Extended_Pictographic}/u.test(e))return null;const i=[.../‍/.test(e)?e:e.replace(/️/g,"")].map(s=>s.codePointAt(0).toString(16)).join("-");return i?`/twemoji/${i}.svg`:null}renderIcon(e){const t=e.emoji,i=t?this.iconUrl(t):null,s=i?r`<img src=${i} alt="" class="w-[18px] h-[18px] select-none" draggable="false" />`:t?r`<span class="text-[15px] leading-none">${t}</span>`:r`<span class="text-muted/40 text-[13px] leading-none">🛒</span>`;return r`<button
      type="button"
      class="shrink-0 inline-flex items-center justify-center w-[18px] h-[18px]"
      title="Change icon"
      @dblclick=${n=>{n.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===e.id?null:e.id}}
    >${s}</button>`}async pickEmoji(e,t){this.emojiPickerFor=null,await fetch(`/api/grocery/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({emoji:t||null})}),await this.refresh()}renderEmojiPalette(e){return r`<div
      class="absolute left-0 top-full mt-1 z-30 w-56 p-1.5 rounded-lg border border-line bg-surface shadow-lg flex flex-wrap gap-0.5"
      @click=${t=>t.stopPropagation()}
    >
      ${Jf.map(t=>r`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-base leading-none"
          @click=${()=>void this.pickEmoji(e,t)}>${t}</button>`)}
      <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>void this.pickEmoji(e,"")}>none</button>
    </div>`}async removeItem(e){await fetch(`/api/grocery/${e.id}`,{method:"DELETE"}),await this.refresh()}async setExpiryDays(e,t){this.editingExpiryId=null;const i=Math.round(Number(t));if(!Number.isFinite(i))return;const s=e.bought_at?Math.floor(Date.now()/1e3-e.bought_at)/86400:0,n=Math.max(0,Math.round(s)+i);await fetch(`/api/grocery/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({shelf_life_days:n})}),await this.refresh()}fmtDuration(e){const t=Math.abs(e);return t<30?`${e}d`:t<365?`${Math.round(e/30)}m`:`${Math.round(e/365)}y`}hourglass(){return r`<svg class="hidden" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 2h12a1 1 0 0 1 0 2h-1v2.5a5 5 0 0 1-1.9 3.92L13 12l2.1 1.58A5 5 0 0 1 17 17.5V20h1a1 1 0 1 1 0 2H6a1 1 0 1 1 0-2h1v-2.5a5 5 0 0 1 1.9-3.92L11 12 8.9 10.42A5 5 0 0 1 7 6.5V4H6a1 1 0 0 1 0-2z" />
    </svg>`}expiryInput(e,t){return r`<span class="shrink-0 inline-flex items-center gap-1 text-[10px] text-ink">
      ${this.hourglass()}
      <input
        type="number"
        class="w-10 bg-transparent border-b border-line text-[11px] outline-none text-right"
        .value=${t!=null?String(t):""}
        autofocus
        @keydown=${i=>{i.key==="Enter"?(i.preventDefault(),this.setExpiryDays(e,i.target.value)):i.key==="Escape"&&(this.editingExpiryId=null)}}
        @blur=${i=>void this.setExpiryDays(e,i.target.value)}
      />d
    </span>`}renderExpiry(e){if(this.list==="buy"||!this.expiryEnabled||e.status!=="pantry"||!e.bought_at)return c;if(this.editingExpiryId===e.id){const s=e.shelf_life_days!=null?Math.floor((e.bought_at+e.shelf_life_days*86400-Date.now()/1e3)/86400):null;return this.expiryInput(e,s)}if(e.shelf_life_days==null)return c;const t=Math.floor((e.bought_at+e.shelf_life_days*86400-Date.now()/1e3)/86400);if(t>3)return c;const i=t<0?"text-red-600 bg-red-500/10":"text-amber-600 bg-amber-500/10";return r`<button
      type="button"
      class="ml-auto shrink-0 inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full leading-none ${i}"
      title="Expiry — click to edit"
      @click=${()=>{this.editingExpiryId=e.id}}
    >${this.hourglass()}${this.fmtDuration(t)}</button>`}renderCheck(e){const t=e.status==="pantry",i=t?"shopping":"pantry";return r`
      <button
        type="button"
        class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${t?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
        style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
        aria-label=${t?"Move back to shopping":"Mark bought"}
        title=${t?"Bought — click to move back":"Mark bought"}
        @click=${()=>void this.setStatus(e,i)}
      >
        ${t?r`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 8.5 L6.5 12 L13 4.5" />
            </svg>`:c}
      </button>
    `}renderItem(e,t,i=!1,s=!0){const n=this.editingId===e.id;return r`
      <li
        data-row-key=${`grocery:${e.id}`}
        draggable=${this.drag.isDragging(e.id)?"true":"false"}
        @dragstart=${o=>this.drag.onDragStart(o,e.id)}
        @dragend=${this.drag.onDragEnd}
        @dragover=${s?o=>this.drag.onDragOver(o,e.id,t):c}
        @dragleave=${this.drag.onDragLeave}
        @drop=${s?o=>this.drag.onDrop(o,e.id,t):c}
        class="group relative flex min-h-11 items-center gap-2 px-3 rounded-md hover:bg-hover focus-within:bg-hover ${this.drag.dropClass(e.id)}"
      >
        ${s?r`<span
          class="hidden lg:inline-flex shrink-0 cursor-grab text-muted opacity-0 group-hover:opacity-60 group-focus-within:opacity-60 hover:!opacity-100 select-none leading-none"
          style="font-size:14px;letter-spacing:-1px;"
          title="Drag to reorder"
          @mousedown=${()=>this.drag.arm(e.id)}
          @mouseup=${this.drag.disarm}
        >⠿</span>`:c}
        ${this.renderCheck(e)}
        <span class="relative shrink-0">
          ${this.renderIcon(e)}
          ${this.emojiPickerFor===e.id?this.renderEmojiPalette(e):c}
        </span>
        <!-- Content carries the divider, so the line is inset (starts after the
             checkbox) — iOS-list style. Subtle on both mobile and desktop. -->
        <div class="flex-1 min-w-0 flex items-center gap-2 py-2.5 border-b border-line/30">
          ${n?r`<input
                class="flex-1 min-w-0 bg-transparent text-base text-ink outline-none border-b border-accent"
                aria-label="Item"
                .value=${this.itemText(e)}
                autofocus
                @keydown=${o=>{o.key==="Enter"?(o.preventDefault(),this.commitName(e,o.target.value,i)):o.key==="Escape"&&(this.editingId=null)}}
                @blur=${o=>void this.rename(e,o.target.value)}
              />`:r`<span class="flex-1 min-w-0 text-[17px] text-ink cursor-text break-words" role="button" tabindex="0" aria-label=${`Edit ${this.itemText(e)}`}
                @click=${()=>this.editItem(e)}
                @keydown=${o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),this.editItem(e))}}>${this.itemText(e)}</span>`}
          ${this.renderExpiry(e)}
        </div>
        <button
          type="button"
          class="shrink-0 grid place-items-center w-7 h-8 rounded text-muted opacity-50 lg:opacity-0 lg:group-hover:opacity-70 group-focus-within:opacity-70 focus-visible:opacity-100 hover:bg-hover hover:!opacity-100 text-base"
          aria-label=${`Remove ${this.itemText(e)}`}
          title="Consumed — remove"
          @click=${()=>void this.removeItem(e)}
        >×</button>
      </li>
    `}editItem(e){this.editingId=e.id,this.updateComplete.then(()=>this.querySelector(`[data-row-key="grocery:${e.id}"] input`)?.focus())}renderDraftRow(){return r`
      <li class="flex min-h-11 items-center gap-2 px-3 rounded-md bg-accent/5">
        <span class="hidden lg:inline-flex shrink-0 w-[14px]"></span>
        <span class="shrink-0 rounded-full border border-accent/40 w-4 h-4" aria-hidden="true"></span>
        <span class="shrink-0 w-[18px] h-[18px]" aria-hidden="true"></span>
          <input
            class="grocery-draft flex-1 min-w-0 py-2.5 bg-transparent text-base text-ink outline-none placeholder:text-muted"
            aria-label="New item"
            placeholder=${this.list==="grocery"?"e.g. 4 apples":"New item"}
            .value=${this.draftValue}
            ?readonly=${this.adding}
            @input=${e=>{this.draftValue=e.target.value}}
            @keydown=${e=>{e.isComposing||(e.key==="Enter"?(e.preventDefault(),this.commitDraft(!0)):e.key==="Escape"&&(e.preventDefault(),this.cancelDraft()))}}
            @blur=${()=>void this.commitDraft(!1)}
          />
        <button type="button" aria-label="Add item to list" class="grid place-items-center w-8 h-8 shrink-0 rounded-md text-accent hover:bg-accent/10 disabled:opacity-40"
          ?disabled=${this.adding||!this.draftValue.trim()}
          @mousedown=${e=>e.preventDefault()}
          @click=${()=>void this.commitDraft(!1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
        </button>
        <button type="button" aria-label="Cancel new item" class="w-8 h-8 shrink-0 rounded-md text-muted hover:text-ink hover:bg-hover"
          ?disabled=${this.adding}
          @mousedown=${e=>e.preventDefault()}
          @click=${this.cancelDraft}>×</button>
      </li>
    `}renderSection(e,t,i,s=!1,n=c){const o=s&&this.draftActive,a=Ba();return r`
      <section class="rounded-lg bg-surface p-2 sm:p-3">
        ${this.renderSectionHeader(e,t.length,s&&!a,n)}
        ${t.length===0&&!o?r`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:r`<ul class="pb-2">
              ${o&&!a?this.renderDraftRow():c}
              ${t.map((l,d)=>this.renderItem(l,d,s&&d===t.length-1))}
              ${o&&a?this.renderDraftRow():c}
            </ul>`}
        ${s&&a&&!o?this.renderAddRow():c}
      </section>
    `}renderSectionGrouped(e,t,i,s=!1,n=c){const o=new Map;for(const u of t){const p=u.category||this.inferCategory(u.name);o.has(p)||o.set(p,[]),o.get(p).push(u)}for(const u of o.values())u.sort((p,m)=>p.name.localeCompare(m.name));const a=X.CATEGORY_ORDER.filter(u=>o.has(u)).concat([...o.keys()].filter(u=>!X.CATEGORY_ORDER.includes(u))),l=s&&this.draftActive,d=Ba();return r`
      <section class="rounded-lg bg-surface p-2 sm:p-3">
        ${this.renderSectionHeader(e,t.length,s&&!d,n)}
        ${t.length===0&&!l?r`<p class="px-3 py-4 text-sm text-muted">${i}</p>`:r`<div class="pb-2">
              ${a.length===0&&l&&!d?r`<ul>${this.renderDraftRow()}</ul>`:c}
              ${a.map((u,p)=>r`<div>
                <div class="px-3 pt-4 pb-1 text-sm font-medium text-muted select-none">${u}</div>
                <ul>
                  ${p===0&&l&&!d?this.renderDraftRow():c}
                  ${o.get(u).map((m,g)=>this.renderItem(m,g,!1,s))}
                </ul>
              </div>`)}
              ${l&&d?r`<ul class="pt-2">${this.renderDraftRow()}</ul>`:c}
            </div>`}
        ${s&&d&&!l?this.renderAddRow():c}
      </section>
    `}renderAddRow(){return r`<button type="button" class="flex w-full min-h-11 items-center gap-2 px-3 rounded-md text-sm font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
      ?disabled=${this.adding} @click=${this.openDraft}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      Add item
    </button>`}renderSectionHeader(e,t,i,s){return r`<div class="flex items-center justify-between gap-3 px-3 pt-1 pb-2">
      <h3 class="text-base font-medium text-ink">${e} ${t?r`<span class="ml-1.5 text-xs font-normal text-muted tabular-nums">${t}</span>`:c}</h3>
      ${i?r`<button type="button" class="inline-flex items-center gap-1.5 h-8 px-2 rounded-md text-xs font-medium text-accent hover:bg-accent/10 disabled:opacity-50"
        ?disabled=${this.adding} @mousedown=${n=>{this.draftActive&&n.preventDefault()}} @click=${this.openDraft}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        Add item
      </button>`:s}
    </div>`}renderBought(e){return e.length?r`<section class="rounded-lg bg-surface p-2 sm:p-3">
      <button type="button" class="flex w-full items-center gap-2 px-3 py-2 text-sm text-ink rounded-md hover:bg-hover"
        aria-expanded=${this.boughtExpanded} aria-controls="shopping-bought-items"
        @click=${()=>{this.boughtExpanded=!this.boughtExpanded}}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d=${this.boughtExpanded?"m6 9 6 6 6-6":"m9 6 6 6-6 6"} /></svg>
        <span>Bought</span><span class="text-xs text-muted tabular-nums">${e.length}</span>
      </button>
      <ul id="shopping-bought-items" ?hidden=${!this.boughtExpanded} class="pt-1 pb-2">${this.boughtExpanded?e.map((t,i)=>this.renderItem(t,i)):c}</ul>
    </section>`:c}render(){const e=(d,u=this.sortMode)=>u==="az"?[...d].sort((p,m)=>p.name.localeCompare(m.name)):d,t=e(this.items.filter(d=>d.status==="shopping")),i=this.list==="grocery"?this.pantrySort??this.sortMode:this.sortMode,s=e(this.items.filter(d=>d.status==="pantry"),i),n=this.sortMode==="type"&&this.list==="grocery",o=this.list==="buy"?"To buy":"Shopping",a=this.list==="buy"?"Add something you want to get.":"Your shopping list is clear.",l=r`<button type="button"
      class="h-8 px-2 rounded-md text-xs font-medium text-muted hover:bg-hover hover:text-ink aria-pressed:bg-active aria-pressed:text-ink"
      aria-label="Sort Pantry by type" aria-pressed=${i==="type"}
      @click=${()=>this.setPantrySort(i==="type"?"az":"type")}
    >By type</button>`;return r`
      <div class="flex flex-col h-full min-h-0">
        <header class="w-full max-w-[35rem] mx-auto px-4 pt-2 shrink-0 flex flex-wrap items-center justify-between gap-x-3">
          <div class="flex items-center gap-5" role="tablist" aria-label="Shopping lists">
            ${["grocery","buy"].map(d=>r`<button
              type="button"
              role="tab"
              aria-selected=${this.list===d}
              class="px-0.5 py-3 border-b-2 text-sm transition-colors ${this.list===d?"text-ink font-semibold border-ink":"text-muted border-transparent hover:text-ink"}"
              @click=${()=>this.setList(d)}
            ><span class="tab-label" data-label=${d==="grocery"?"Grocery":"To buy"}>${d==="grocery"?"Grocery":"To buy"}</span></button>`)}
          </div>
          <div class="flex items-center gap-1">
            <button type="button"
              class="grid place-items-center min-w-8 h-8 px-2 rounded-md text-ink bg-hover transition-colors text-xs font-medium leading-none"
              aria-label="Toggle sort between A to Z and by type" @click=${this.toggleSort}
            >${this.sortMode==="type"?"Type":this.sortMode==="manual"?"Custom":"A–Z"}</button>
            ${this.list==="grocery"?r`<div class="relative">
                  <button type="button"
                    class="grid place-items-center w-8 h-8 rounded-md ${this.settingsOpen?"text-ink bg-hover":"text-muted hover:text-ink hover:bg-hover"} transition-colors"
                    aria-label="Grocery settings"
                    @click=${d=>{d.stopPropagation(),this.settingsOpen=!this.settingsOpen}}
                  >${this.gearIcon()}</button>
                  ${this.settingsOpen?this.renderSettings():c}
                </div>`:c}
          </div>
        </header>

        <div class="flex-1 min-h-0 overflow-y-auto p-3 sm:p-4 pb-24" style="scrollbar-gutter:stable" aria-busy=${this.loading}>
          <div class="w-full max-w-[35rem] mx-auto space-y-4">
          ${this.error?r`<p role="alert" class="px-3 py-2 text-sm text-red-600">${this.error}</p>`:c}
          ${this.loading?r`<div class="h-24 rounded-lg bg-surface animate-pulse motion-reduce:animate-none" aria-label="Loading items"></div>`:r`
            ${n?this.renderSectionGrouped(o,t,a,!0):this.renderSection(o,t,a,!0)}
            ${this.list==="buy"?this.renderBought(s):s.length?i==="type"?this.renderSectionGrouped("Pantry",s,"",!1,l):this.renderSection("Pantry",s,"",!1,l):c}
          `}
          </div>
        </div>
      </div>
    `}};X.CATEGORY_ORDER=["Produce","Meat & Fish","Dairy & Eggs","Spices","Pantry","Other"];ye([h()],X.prototype,"items",2);ye([h()],X.prototype,"loading",2);ye([h()],X.prototype,"adding",2);ye([h()],X.prototype,"error",2);ye([h()],X.prototype,"boughtExpanded",2);ye([h()],X.prototype,"editingId",2);ye([h()],X.prototype,"editingExpiryId",2);ye([h()],X.prototype,"emojiPickerFor",2);ye([h()],X.prototype,"draftActive",2);ye([h()],X.prototype,"draftValue",2);ye([h()],X.prototype,"sortMode",2);ye([h()],X.prototype,"pantrySort",2);ye([h()],X.prototype,"settingsOpen",2);ye([h()],X.prototype,"expiryEnabled",2);ye([h()],X.prototype,"list",2);X=ye([k("grocery-section")],X);function Ba(){return typeof matchMedia=="function"&&matchMedia("(max-width: 1023px)").matches}const Ua=e=>String(e).padStart(2,"0"),Xf=()=>{const e=new Date;return`${e.getFullYear()}-${Ua(e.getMonth()+1)}-${Ua(e.getDate())}`};function nd(e){if(!e)return null;const t=Math.round((Date.parse(Xf())-Date.parse(e))/864e5);return Number.isFinite(t)?Math.max(0,t):null}function Go(e,t){const i=nd(e);return i===null||i>t}function od(e){const t=nd(e);return t===null?"on an unknown date":t===0?"today":t===1?"yesterday":`${t} days ago`}var Zf=Object.defineProperty,eg=Object.getOwnPropertyDescriptor,Ut=(e,t,i,s)=>{for(var n=s>1?void 0:s?eg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Zf(t,i,n),n};const Ha=["idea","paused","shipped","archived"],tg={idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},qa=r`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>`;let $t=class extends S{constructor(){super(...arguments),this.data=null,this.failed=!1,this.otherOpen=!1,this.noBlockOpen=!1,this.search="",this.searchOpen=!1,this.sort="updated",this.loadVersion=0}connectedCallback(){super.connectedCallback(),this.reload()}get staleDays(){return this.data?.staleDays??14}async reload(e=!1){const t=++this.loadVersion;try{const i=await fetch("/api/projects",e?{cache:"no-cache"}:void 0);if(!i.ok)throw new Error(String(i.status));const s=await i.json();if(t!==this.loadVersion)return;this.data=s,this.failed=!1}catch{t===this.loadVersion&&(this.failed=!this.data)}}open(e){this.dispatchEvent(new CustomEvent("open-project",{detail:e,bubbles:!0,composed:!0}))}fits(e){const t=this.search.trim().toLowerCase();return t?[e.name,e.purpose,e.state?.goal].some(i=>(i??"").toLowerCase().includes(t)):!0}groups(){const e=this.data?.staleDays??14,t=(this.data?.projects??[]).filter(d=>this.fits(d)),i=d=>d.state?.blockers.length??0,s=t.filter(d=>d.state&&d.status!=="archived").sort((d,u)=>{const p=this.sort==="blockers"?i(u)-i(d):0,m=(u.state?.updated??"").localeCompare(d.state?.updated??"");return p||m||u.unread-d.unread||d.name.localeCompare(u.name)}),n=t.filter(d=>!d.state&&d.status==="active").sort((d,u)=>u.unread-d.unread||d.name.localeCompare(u.name,void 0,{sensitivity:"base"})),o=t.filter(d=>!s.includes(d)&&!n.includes(d)).sort((d,u)=>Ha.indexOf(d.status??"")-Ha.indexOf(u.status??"")||d.name.localeCompare(u.name,void 0,{sensitivity:"base"})),a=s.filter(d=>i(d)>0).length,l=s.filter(d=>!i(d)&&Go(d.state?.updated??null,e)).length;return{withBlock:s,noBlock:n,other:o,staleDays:e,blocked:a,stale:l}}logo(e,t){return e.icon?r`<img src=${e.icon} alt="" loading="lazy" class="${t} rounded-md object-contain bg-surface border border-line shrink-0" />`:r`<span class="${t} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${e.name.charAt(0).toUpperCase()}</span>`}unreadPill(e){return e.unread?r`<span class="shrink-0 px-1.5 py-0.5 rounded-full bg-accent/10 text-accent text-[11px] font-medium tabular-nums"
      title="${e.unread} unread handoff${e.unread===1?"":"s"}: its next agent session picks ${e.unread===1?"it":"them"} up">${e.unread} unread</span>`:c}statusTag(e){const t=e.status?tg[e.status]:null;return t?r`<span class="shrink-0 px-1.5 rounded border border-line text-[10px] text-muted">${t}</span>`:c}renderCard(e,t){const i=e.state,s=Go(i.updated,t),n=i.blockers.length;return r`
      <li data-row-key=${e.id!=null?`office:${e.id}`:e.key}>
        <button type="button" class="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-hover transition-colors" @click=${()=>this.open(e)}>
          ${this.logo(e,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm font-medium text-ink truncate">${e.name}</span>
              ${this.statusTag(e)}
            </span>
            ${i.goal?r`<span class="block text-xs text-muted truncate">${i.goal}</span>`:c}
          </span>
          ${this.unreadPill(e)}
          ${n?r`<span class="shrink-0 text-xs font-medium text-red-500 tabular-nums" title=${i.blockers.map(o=>o.text).join(`
`)}>${n} blocked</span>`:c}
          <span class="shrink-0 w-24 text-right text-[11px] ${s?"text-warn":"text-muted"}"
            title=${s?"Out of date: check before relying on it":i.by?`Updated by ${i.by}`:""}>${od(i.updated)}</span>
        </button>
      </li>`}renderRow(e,t=!1){return r`
      <li data-row-key=${e.id!=null?`office:${e.id}`:e.key}>
        <button type="button" class="w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>this.open(e)}>
          ${this.logo(e,"w-7 h-7")}
          <span class="flex-1 min-w-0">
            <span class="flex items-center gap-1.5">
              <span class="text-sm text-ink truncate">${e.name}</span>
              ${t?this.statusTag(e):c}
            </span>
            ${e.purpose?r`<span class="block text-[11px] text-muted truncate">${e.purpose}</span>`:c}
          </span>
          ${this.unreadPill(e)}
        </button>
      </li>`}renderDispatcher(){const e=this.data?.dispatcher;if(!e)return c;const t=e.since?new Date(e.since).toLocaleDateString(void 0,{day:"numeric",month:"short"}):null,i=e.since!=null&&Date.now()-e.since<12*6e4,s=e.paused?`Handoff dispatcher paused${t?` since ${t}`:""}.`:i?"Handoff dispatcher is on: it starts agents for unread handoffs every 5 minutes.":`Handoff dispatcher hasn't run${t?` since ${t}`:""}.`;return r`
      <p class="px-4 pt-2 pb-5 text-[11px] text-muted">
        ${s}
        ${e.paused?r`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!1)}>Resume</button>`:i?r`<button type="button" class="ml-1 underline underline-offset-2 hover:text-ink" @click=${()=>void this.setPaused(!0)}>Pause</button>`:c}
      </p>`}async setPaused(e){if(!(!e&&!confirm("Resume the handoff dispatcher? Every 5 minutes it starts agents on the Air to answer unread handoffs."))){try{await fetch("/api/bus/pause",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({paused:e})})}catch{}await this.reload()}}openSearch(){this.searchOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector("#projects-search")?.focus())}renderHeader(e){const t=[];return e.blocked&&t.push(`${e.blocked} ${e.blocked===1?"project":"projects"} with blockers`),e.stale&&t.push(`${e.stale} status ${e.stale===1?"update needs":"updates need"} review`),r`
      <header class="px-4 pt-3 pb-2 border-b border-line shrink-0">
        <div class="max-w-3xl">
        <div class="flex flex-wrap items-center gap-2 min-h-7">
          <h2 class="text-base font-semibold text-ink">Projects</h2>
          <span class="flex-1"></span>
          <select aria-label="Sort projects" class="rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-ink hover:bg-hover"
            .value=${this.sort} @change=${i=>this.sort=i.currentTarget.value}>
            <option value="updated">Last updated</option>
            <option value="blockers">Most blockers</option>
          </select>
          ${this.searchOpen?r`<span class="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-muted">
                ${qa}
                <input id="projects-search" type="text" placeholder="Search projects" .value=${this.search}
                  class="w-36 bg-transparent text-xs text-ink outline-none placeholder:text-muted"
                  @input=${i=>{this.search=i.target.value}}
                  @keydown=${i=>{i.key==="Escape"&&(this.search="",this.searchOpen=!1)}} />
                <button type="button" title="Clear" class="hover:text-ink" @click=${()=>{this.search="",this.searchOpen=!1}}>✕</button>
              </span>`:r`<button type="button" title="Search" class="p-1.5 rounded-md text-muted hover:text-ink hover:bg-hover" @click=${()=>this.openSearch()}>${qa}</button>`}
        </div>
        ${!this.search&&t.length?r`<p class="text-xs text-muted">${t.join(" · ")}</p>`:c}
        </div>
      </header>`}render(){if(!this.data)return r`<div class="flex-1 grid place-items-center text-xs text-muted">
        ${this.failed?r`<span>Couldn't load projects. <button type="button" class="underline hover:text-ink" @click=${()=>void this.reload()}>Try again</button></span>`:"Loading…"}
      </div>`;const e=this.groups(),t=this.otherOpen||!!this.search.trim(),i=this.noBlockOpen||!!this.search.trim(),s=this.search.trim()&&!e.withBlock.length&&!e.noBlock.length&&!e.other.length;return r`
      ${this.renderHeader(e)}
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="max-w-3xl @container">
        ${s?r`<p class="px-4 py-8 text-xs text-muted">No project matches "${this.search.trim()}".</p>`:c}
        ${e.withBlock.length?r`<ul class="mt-3 mx-3 rounded-xl border border-line bg-surface divide-y divide-line overflow-hidden">${e.withBlock.map(n=>this.renderCard(n,e.staleDays))}</ul>`:c}
        ${e.noBlock.length?r`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                aria-expanded=${i} @click=${()=>this.noBlockOpen=!this.noBlockOpen}>
                <span class="transition-transform ${i?"rotate-90":""}">›</span>
                More active projects
              </button>
              ${i?r`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${e.noBlock.map(n=>this.renderRow(n))}</ul>`:c}
            </section>`:c}
        ${e.other.length?r`<section class="px-2 pt-4">
              <button type="button" class="w-full flex items-center gap-1.5 px-2 py-1 text-xs text-muted hover:text-ink"
                @click=${()=>this.otherOpen=!this.otherOpen}>
                <span class="transition-transform ${t?"rotate-90":""}">›</span>
                Ideas, paused, shipped and archived · ${e.other.length}
              </button>
              ${t?r`<ul class="grid grid-cols-1 @xl:grid-cols-2 gap-x-2">${e.other.map(n=>this.renderRow(n,!0))}</ul>`:c}
            </section>`:c}
        ${this.renderDispatcher()}
        </div>
      </div>`}};Ut([h()],$t.prototype,"data",2);Ut([h()],$t.prototype,"failed",2);Ut([h()],$t.prototype,"otherOpen",2);Ut([h()],$t.prototype,"noBlockOpen",2);Ut([h()],$t.prototype,"search",2);Ut([h()],$t.prototype,"searchOpen",2);Ut([h()],$t.prototype,"sort",2);$t=Ut([k("projects-list")],$t);const Vo=new Map,Xn=new Map;function cn(e){return Vo.get(e)}function rd(e){const t=Vo.get(e);if(t!=null)return Promise.resolve(t);let i=Xn.get(e);return i||(i=fetch(`/api/inbox/${e}`).then(s=>s.ok?s.json():null).then(s=>{const n=s?.message.body??null;return n!=null&&Vo.set(e,n),n}).catch(()=>null).finally(()=>Xn.delete(e)),Xn.set(e,i)),i}var ig=Object.defineProperty,sg=Object.getOwnPropertyDescriptor,xe=(e,t,i,s)=>{for(var n=s>1?void 0:s?sg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ig(t,i,n),n};const ng=["active","idea","paused","shipped","archived"],og={active:"Active",idea:"Idea",paused:"Paused",shipped:"Shipped",archived:"Archived"},rg={active:"bg-emerald-500",idea:"bg-sky-400",paused:"bg-amber-500",shipped:"bg-violet-400",archived:"bg-zinc-500"},za=512*1024,ag=8,lg=new Intl.DateTimeFormat(void 0,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),cg=new Intl.DateTimeFormat(void 0,{dateStyle:"medium"}),dg=1216;function Zn(e){if(!e)return null;const t=new Date(e);return Number.isFinite(t.valueOf())?cg.format(t):null}let ce=class extends S{constructor(){super(...arguments),this.staleDays=14,this.detail=null,this.failed=!1,this.app=null,this.docsOpen=!1,this.docsLoaded=!1,this.docsFailed=!1,this.openDoc=null,this.wideReader=!1,this.openHandoff=null,this.allHandoffs=!1,this.editingField=null,this.loadVersion=0,this.loadingDocs=!1}connectedCallback(){super.connectedCallback(),this.load(),this.updateComplete.then(()=>{this.isConnected&&(this.resizeObserver=new ResizeObserver(([e])=>{e&&(this.wideReader=e.contentRect.width>=dg)}),this.resizeObserver.observe(this))})}disconnectedCallback(){this.resizeObserver?.disconnect(),super.disconnectedCallback()}updated(){if(!this.editingField)return;const e=this.renderRoot.querySelector("[data-editing]");e&&document.activeElement!==e&&(e.focus(),e.select())}async load(e=!1){await Promise.all([this.reloadState(e),this.loadApp()])}async reloadState(e=!1){const t=this.project.key,i=++this.loadVersion;try{const s=await fetch(`/api/projects/detail?key=${encodeURIComponent(t)}`,e?{cache:"no-cache"}:void 0);if(!s.ok)throw new Error(String(s.status));const n=await s.json();if(i!==this.loadVersion||this.project.key!==t)return;this.detail=n,this.failed=!1}catch{i===this.loadVersion&&this.project.key===t&&!this.detail&&(this.failed=!0)}}async loadApp(){const e=this.project.id;if(e!=null)try{const t=await fetch("/api/office?lean=1");if(!t.ok)return;const i=(await t.json()).apps.find(s=>s.id===e)??null;if(this.project.id!==e)return;this.app=i&&this.docsLoaded&&this.app?{...i,docs:this.app.docs}:i}catch{}}async loadDocs(){const e=this.project.id;if(!(e==null||this.docsLoaded||this.loadingDocs)){this.loadingDocs=!0,this.docsFailed=!1;try{const t=await fetch(`/api/office/${e}`);if(!t.ok)throw new Error(String(t.status));const{app:i}=await t.json();this.project.id===e&&this.app&&(this.app={...this.app,docs:i.docs},this.docsLoaded=!0)}catch{this.project.id===e&&(this.docsFailed=!0)}finally{this.loadingDocs=!1}}}close(){this.dispatchEvent(new CustomEvent("close-project",{bubbles:!0,composed:!0}))}async patch(e){this.app&&(await fetch(`/api/office/${this.app.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),await this.loadApp())}async onLogoFile(e){const t=e.target,i=t.files?.[0];if(t.value="",!i)return;if(!i.type.startsWith("image/")){alert("Please choose an image file.");return}if(i.size>za){alert(`Image is too large (max ${Math.round(za/1024)}KB).`);return}const s=await new Promise((n,o)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>o(a.error),a.readAsDataURL(i)});await this.patch({icon:s})}renderEvidence(e,t){const i=e.proof&&/^https?:\/\/\S+$/.test(e.proof)?e.proof:null;return r`
      <details>
        <summary aria-label="Details for ${e.text}" title="Details"
          class="absolute right-4 top-2.5 grid size-7 cursor-pointer list-none place-items-center rounded-full text-sm text-muted hover:bg-hover hover:text-ink [&::-webkit-details-marker]:hidden">ⓘ</summary>
        <div class="mt-2 space-y-1 rounded-lg bg-bg px-3 py-2 text-xs leading-relaxed text-muted">
          ${e.why?r`<p>${e.why}</p>`:c}
          ${e.details?r`<p class="wrap-break-word">${e.details}</p>`:c}
          ${e.status==="verified"?r`<p class="break-words">Verified${e.proof?r` · ${i?r`<a class="text-link underline underline-offset-2" href=${i} target="_blank" rel="noopener">Open evidence</a>`:e.proof}`:c}</p>`:t&&e.status==="intended"?r`<p>Unverified</p>`:c}
        </div>
      </details>`}renderItem(e,t){const i=t==="blocker"||t==="decision",s=!!(e.proof||e.why||e.details||e.status&&i),n=t==="blocker"?r`<span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-nsc-red/10 text-xs font-semibold text-nsc-red" aria-hidden="true">!</span>`:t==="in-progress"?r`<span class="mt-[9px] mx-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>`:r`<span class="mt-[9px] ml-1.5 mr-1.5 size-1.5 shrink-0 rounded-full bg-ink/35" aria-hidden="true"></span>`;return r`
      <li class="relative px-4 py-3.5">
        <div class="flex items-start gap-2.5 ${s?"pr-8":""}">
          ${n}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p class="min-w-0 text-sm leading-relaxed font-medium wrap-break-word text-ink">${e.text}</p>
              ${e.date?r`<time datetime=${e.date} class="shrink-0 text-xs text-muted">${lg.format(new Date(e.date))}</time>`:c}
            </div>
            ${e.impact?r`<p class="mt-0.5 text-xs leading-relaxed text-ink-2"><span class="text-muted">Affects</span> ${e.impact}</p>`:c}
          </div>
        </div>
        ${s?this.renderEvidence(e,i):c}
      </li>`}renderSection(e,t,i,s){return r`
      <section class="min-w-0 overflow-hidden rounded-xl bg-surface ring-1 ring-inset ring-line">
        <h2 class="px-4 py-3 text-sm font-semibold text-ink ${i==="blocker"?"bg-nsc-red/8":"bg-hover/60"}">${e}</h2>
        ${t.length?r`<ul class="divide-y divide-line/70">${t.map(n=>this.renderItem(n,i))}</ul>`:r`<p class="px-4 py-3.5 text-sm text-muted">${s}</p>`}
      </section>`}renderDisclosure(e,t,i=!0){return r`
      <details ?open=${i} class="group/disclosure rounded-xl bg-surface ring-1 ring-inset ring-line">
        <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold text-ink hover:bg-hover [&::-webkit-details-marker]:hidden">
          ${e}
          <span class="text-base font-normal text-muted group-open/disclosure:rotate-90" aria-hidden="true">›</span>
        </summary>
        ${t}
      </details>`}renderDecisions(){const e=this.detail?.state;return!e||!e.decided.length&&!e.ruled_out.length?c:this.renderDisclosure("Decision history",r`
      <div class="space-y-4 border-t border-line px-4 py-4">
        ${e.decided.length?r`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Decided</h3>
          <ul class="divide-y divide-line/70">${e.decided.map(t=>this.renderItem(t,"decision"))}</ul>
        </section>`:c}
        ${e.ruled_out.length?r`<section>
          <h3 class="px-4 text-xs font-semibold text-ink">Ruled out</h3>
          <ul class="divide-y divide-line/70">${e.ruled_out.map(t=>this.renderItem(t,"decision"))}</ul>
        </section>`:c}
      </div>`)}renderState(){if(!this.detail)return r`<p class="px-4 py-4 text-sm text-muted">${this.failed?r`Couldn't load this project. <button type="button" class="underline hover:text-ink" @click=${()=>void this.load(!0)}>Try again</button>`:"Loading…"}</p>`;const e=this.detail.state;return e?r`
      <div class="space-y-4">
        ${e.blockers.length?this.renderSection("Needs attention",e.blockers,"blocker"):c}
        ${e.in_progress?.length?this.renderSection("In progress",e.in_progress,"in-progress"):c}
        ${this.renderSection("Planned next",e.next,"next","Nothing planned yet.")}
      </div>`:r`<p class="rounded-xl bg-surface px-4 py-4 text-sm text-muted ring-1 ring-inset ring-line">No project update yet.</p>`}fmtTime(e){return new Date(e*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}toggleHandoff(e){if(this.openHandoff===e){this.openHandoff=null;return}this.openHandoff=e,cn(e)==null&&rd(e).then(()=>this.requestUpdate())}renderHandoff(e){const t=this.openHandoff===e.id,i=e.inbound&&e.read_at==null,s=e.inbound?e.from_agent:e.to_agent;return r`
      <div data-row-key=${`message:${e.id}`}>
        <button type="button" class="w-full space-y-1 px-3 py-2.5 text-left hover:bg-hover" aria-expanded=${t} @click=${()=>this.toggleHandoff(e.id)}>
          <span class="block text-sm wrap-break-word text-ink ${i?"font-semibold":""}">${e.subject||"No subject"}</span>
          <span class="flex flex-wrap gap-x-2 text-xs text-muted">
            <span>${e.inbound?"From":"To"} ${s}</span>
            <span>${this.fmtTime(e.created_at)}</span>
            ${i?r`<span class="font-medium text-link">Unread</span>`:c}
          </span>
        </button>
        ${t?r`<pre class="px-3 py-2 text-[11px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-bg border-t border-line max-h-72 overflow-y-auto">${cn(e.id)??"Loading…"}</pre>`:c}
      </div>`}renderHandoffs(){const e=this.detail;if(!e?.messages.length)return c;const t=this.allHandoffs?e.messages:e.messages.slice(0,ag),i=this.project.unread;return this.renderDisclosure(i?`Handoffs · ${i} unread`:"Handoffs",r`
      <div class="border-t border-line">
        <div class="divide-y divide-line/60">${t.map(s=>this.renderHandoff(s))}</div>
        ${e.messages.length>t.length?r`<button type="button" class="px-3 py-2 text-xs text-link underline underline-offset-2" @click=${()=>this.allHandoffs=!0}>Show ${e.messages.length-t.length} more</button>`:e.more?r`<p class="px-3 py-2 text-xs text-muted">${e.more} older not shown.</p>`:c}
      </div>`)}renderLogo(e){const t=this.app?.icon??this.project.icon;return t?r`<img src=${t} alt="" class="${e} rounded-md object-contain bg-surface border border-line shrink-0" loading="lazy" />`:r`<span class="${e} rounded-md grid place-items-center bg-ink/10 text-ink text-sm font-semibold shrink-0">${this.project.name.charAt(0).toUpperCase()}</span>`}commitEdit(e,t,i){this.editingField=null;const s=i.trim();s!==(t??"")&&(e==="name"&&!s||this.patch({[e]:s||null}))}editableText(e,t,i){return this.editingField===e?r`<input data-editing type="text"
        class="w-full px-1.5 py-0.5 text-sm bg-surface border border-ink/50 rounded focus:outline-none"
        .value=${t??""}
        @keydown=${s=>{s.key==="Enter"?s.target.blur():s.key==="Escape"&&(this.editingField=null)}}
        @blur=${s=>this.commitEdit(e,t,s.target.value)} />`:r`
      <span class="flex min-w-0 items-start gap-1">
        <button type="button" class="group/e flex min-w-0 flex-1 items-start gap-1.5 rounded px-1 py-0.5 text-left hover:bg-hover ${i.display}"
          @click=${()=>this.editingField=e}>
          <span class="min-w-0 ${i.truncate===!1?"wrap-break-word":"truncate"} ${t?"":"text-muted font-normal"}">${t||i.placeholder||"Add"}</span>
          <span class="shrink-0 text-[11px] text-muted opacity-0 group-hover/e:opacity-100 group-focus-visible/e:opacity-100" aria-hidden="true">✎</span>
        </button>
        ${i.link?r`<a href=${i.link} target="_blank" rel="noopener" class="shrink-0 px-1 text-sm text-link" aria-label="Open repository">↗</a>`:c}
      </span>`}metaRow(e,t){return r`<dt class="text-xs text-muted">${e}</dt><dd class="min-w-0">${t}</dd>`}statusControl(e){return r`
      <div class="relative inline-block">
        <span class="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${rg[e.status]}"></span>
        <select class="appearance-none bg-surface border border-line rounded-full pl-6 pr-7 py-1 text-xs text-ink hover:bg-hover focus:outline-none focus:border-ink cursor-pointer"
          title="Status"
          @change=${t=>void this.patch({status:t.target.value})}>
          ${ng.map(t=>r`<option value=${t} ?selected=${e.status===t}>${og[t]}</option>`)}
        </select>
        <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted">▾</span>
      </div>`}toggleDocuments(){this.docsOpen=!this.docsOpen,this.docsOpen||(this.openDoc=null)}openDocument(e){this.openDoc=e,this.loadDocs(),this.updateComplete.then(()=>this.querySelector("#project-doc-heading")?.focus({preventScroll:this.wideReader}))}closeDocument(){this.openDoc=null,this.updateComplete.then(()=>this.docsButton?.focus({preventScroll:!0}))}renderDocuments(e){return!e.length||!this.docsOpen?c:r`
      <div id="project-documents" class="mt-5 border-t border-line pt-2">
        <ul aria-label="Project documents" class="max-h-64 divide-y divide-line/60 overflow-auto [scrollbar-gutter:stable]">
          ${e.map(t=>r`
            <li>
              <button type="button" aria-current=${this.openDoc===t.file?"true":"false"}
                class="flex w-full flex-wrap items-baseline justify-between gap-x-3 gap-y-1 rounded-lg px-2 py-2.5 text-left hover:bg-hover aria-[current=true]:bg-hover"
                @click=${()=>this.openDocument(t.file)}>
                <span class="min-w-0 wrap-anywhere text-sm font-medium">${t.file}</span>
                <span class="shrink-0 text-xs text-muted">${Zn(t.updatedAt)??"Date unavailable"}</span>
              </button>
            </li>`)}
        </ul>
        ${this.wideReader?c:this.renderDocumentReader()}
      </div>`}renderDocumentReader(){const e=this.openDoc;if(!e)return c;const t=this.app?.docs?.find(o=>o.file===e),i=Zn(t?.updatedAt),s=Zn(t?.capturedAt),n=r`
      <header class="flex shrink-0 items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div class="min-w-0">
          <h2 id="project-doc-heading" tabindex="-1" class="wrap-anywhere text-base font-semibold">${e}</h2>
          <p class="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            <span>${i?r`Last updated <time datetime=${t?.updatedAt}>${i}</time>`:"Update date unavailable"}</span>
            ${s?r`<span>Synced <time datetime=${t?.capturedAt}>${s}</time></span>`:c}
          </p>
        </div>
        <button type="button" aria-label="Close document" class="rounded-md px-2 text-lg leading-none text-muted hover:bg-hover hover:text-ink"
          @click=${()=>this.closeDocument()}>×</button>
      </header>
      ${nr(e,r`
        <div class="min-h-0 flex-1 overflow-auto px-5 py-4 [scrollbar-gutter:stable]">
          ${t?.content?r`<article class="chat-md min-w-0 wrap-anywhere text-sm leading-relaxed">${V(wr(t.content))}</article>`:this.docsFailed?r`<p class="text-sm text-muted">Couldn’t load this document.
                <button type="button" class="text-link underline" @click=${()=>void this.loadDocs()}>Try again</button></p>`:r`<p class="text-sm text-muted">${this.docsLoaded?"No content available.":"Loading…"}</p>`}
        </div>`)}`;return this.wideReader?r`<aside aria-labelledby="project-doc-heading"
          class="sticky top-4 mt-[4.25rem] mr-7 flex max-h-[calc(100dvh-8rem)] min-w-0 max-w-[50rem] flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-inset ring-line">${n}</aside>`:r`<section aria-labelledby="project-doc-heading"
          class="mt-3 flex max-h-[70dvh] min-w-0 flex-col overflow-hidden rounded-xl ring-1 ring-inset ring-line">${n}</section>`}renderCatalog(e,t){return r`
      ${e?r`<dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
          ${this.metaRow("Purpose",this.editableText("purpose",e.purpose,{display:"text-sm text-ink",placeholder:"What it's for",truncate:!1}))}
          ${this.metaRow("Serves goal",this.editableText("goal",e.goal,{display:"text-sm text-ink",placeholder:"The goal it serves",truncate:!1}))}
        </dl>`:c}
      ${this.renderDisclosure("Technical details",r`
        <div class="space-y-4 border-t border-line px-4 py-3">
          ${e?r`
            <dl class="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
              ${this.metaRow("Stack",this.editableText("stack",e.stack,{display:"text-sm text-ink",placeholder:"Tech stack",truncate:!1}))}
              ${this.metaRow("Repo",this.editableText("repo",e.repo,{display:"text-xs font-mono text-ink break-all",placeholder:"Repo URL",link:e.repo,truncate:!1}))}
              ${this.metaRow("Local path",this.editableText("path",e.path,{display:"text-xs font-mono text-ink",placeholder:"Add path",truncate:!1}))}
            </dl>`:c}
          ${t?r`<p class="text-xs text-muted">Source <span class="font-mono wrap-break-word">${t}</span></p>`:c}
        </div>`,!1)}`}render(){const e=this.app,t=this.detail?.state,i=this.detail?.note??null,s=t&&Go(t.updated,this.staleDays);return r`
      <div class="h-full min-h-0 overflow-y-auto bg-bg @container [scrollbar-gutter:stable]">
        <div class="grid items-start ${this.wideReader?"grid-cols-[50rem_minmax(0,1fr)]":"grid-cols-1"}">
          <div class="max-w-[50rem] space-y-5 px-4 pt-3 pb-10 @lg:px-7">
            <nav aria-label="Project navigation">
              <button type="button" class="inline-flex min-h-9 items-center gap-2 rounded-md px-2 text-sm font-medium text-ink hover:bg-hover"
                @click=${()=>this.close()}><span aria-hidden="true">←</span> Projects</button>
            </nav>
            <header class="rounded-2xl bg-surface px-5 py-5 ring-1 ring-inset ring-line @lg:px-6">
              <div class="flex flex-wrap items-center gap-3">
                <div class="flex min-w-0 flex-[1_0_12rem] items-center gap-3">
                  ${e?r`<div class="relative group/logo shrink-0 size-10">
                        <button type="button" class="block w-full h-full" title="Replace logo" @click=${()=>this.logoInput?.click()}>
                          ${this.renderLogo("size-10")}
                          <span aria-hidden="true" class="absolute inset-0 grid place-items-center rounded-md bg-black/55 text-white text-sm opacity-0 group-hover/logo:opacity-100 group-focus-within/logo:opacity-100 transition-opacity">↻</span>
                        </button>
                        ${e.icon?r`<button type="button" title="Remove logo" @click=${()=>void this.patch({icon:null})}
                              class="absolute -top-1.5 -right-1.5 size-4 grid place-items-center rounded-full bg-bg ring-1 ring-line text-[10px] leading-none text-muted hover:text-nsc-red opacity-0 group-hover/logo:opacity-100 focus-visible:opacity-100">×</button>`:c}
                        <input id="logo-file" type="file" accept="image/*" class="hidden" @change=${n=>void this.onLogoFile(n)} />
                      </div>`:this.renderLogo("size-10")}
                  <h1 class="min-w-0 flex-1 truncate text-xl font-semibold text-ink">
                    ${e?this.editableText("name",e.name,{display:"text-xl font-semibold text-ink"}):this.project.name}
                  </h1>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  ${e?this.statusControl(e):c}
                  ${t?r`
                    <span class="rounded-full border border-line px-2.5 py-1 text-xs ${s?"text-warn":"text-muted"}"
                      title=${t.updated??""}>Updated ${od(t.updated)}${s?" · needs review":""}</span>`:c}
                  ${e?.docs?.length?r`
                    <button id="project-docs-button" type="button" aria-controls="project-documents" aria-expanded=${this.docsOpen}
                      class="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:bg-hover aria-expanded:bg-hover"
                      @click=${()=>this.toggleDocuments()}>Documents</button>`:c}
                </div>
              </div>
              ${t?.goal?r`<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-2">${t.goal}</p>`:c}
              ${this.renderDocuments(e?.docs??[])}
            </header>
            <div class="space-y-5">
              ${this.renderState()}
              <div class="space-y-2">
                ${this.renderDecisions()}
                ${this.renderHandoffs()}
                ${e||i?this.renderDisclosure("Project details",r`
                  <div class="space-y-4 border-t border-line px-4 py-4">
                    ${this.renderCatalog(e,i)}
                    ${t?.by?r`<p class="text-xs text-muted">Updated by ${t.by}${t.where&&t.where!==this.project.name?` in ${t.where}`:""}</p>`:c}
                  </div>`):c}
              </div>
            </div>
          </div>
          ${this.wideReader?this.renderDocumentReader():c}
        </div>
      </div>`}};xe([b({attribute:!1})],ce.prototype,"project",2);xe([b({type:Number})],ce.prototype,"staleDays",2);xe([h()],ce.prototype,"detail",2);xe([h()],ce.prototype,"failed",2);xe([h()],ce.prototype,"app",2);xe([h()],ce.prototype,"docsOpen",2);xe([h()],ce.prototype,"docsLoaded",2);xe([h()],ce.prototype,"docsFailed",2);xe([h()],ce.prototype,"openDoc",2);xe([h()],ce.prototype,"wideReader",2);xe([h()],ce.prototype,"openHandoff",2);xe([h()],ce.prototype,"allHandoffs",2);xe([h()],ce.prototype,"editingField",2);xe([W("#logo-file")],ce.prototype,"logoInput",2);xe([W("#project-docs-button")],ce.prototype,"docsButton",2);ce=xe([k("project-detail")],ce);var hg=Object.defineProperty,ug=Object.getOwnPropertyDescriptor,Dn=(e,t,i,s)=>{for(var n=s>1?void 0:s?ug(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&hg(t,i,n),n};let ts=class extends S{constructor(){super(...arguments),this.open=null,this.onProjectsLive=()=>{this.detail?this.detail.reloadState(!0):this.list?.reload(!0)}}connectedCallback(){super.connectedCallback(),document.addEventListener("projects-live",this.onProjectsLive)}disconnectedCallback(){document.removeEventListener("projects-live",this.onProjectsLive),super.disconnectedCallback()}onClose(){this.open=null,this.list?.reload(!0)}render(){return r`
      <projects-list class="${this.open?"hidden":"flex"} flex-col h-full"
        @open-project=${e=>this.open=e.detail}></projects-list>
      ${this.open?r`<project-detail class="flex flex-col h-full" .project=${this.open} .staleDays=${this.list?.staleDays??14}
            @close-project=${()=>this.onClose()}></project-detail>`:c}
    `}};Dn([h()],ts.prototype,"open",2);Dn([W("projects-list")],ts.prototype,"list",2);Dn([W("project-detail")],ts.prototype,"detail",2);ts=Dn([k("office-section")],ts);var pg=Object.defineProperty,mg=Object.getOwnPropertyDescriptor,_i=(e,t,i,s)=>{for(var n=s>1?void 0:s?mg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&pg(t,i,n),n};let oi=class extends S{constructor(){super(...arguments),this.embedded=!1,this.messages=[],this.activity=null,this.loading=!0,this.openId=null}connectedCallback(){super.connectedCallback(),this.refresh(),this.timer=setInterval(()=>void this.refresh(),15e3)}disconnectedCallback(){super.disconnectedCallback(),this.timer&&clearInterval(this.timer)}async refresh(){try{const[e,t]=await Promise.all([fetch("/api/inbox?lean=1"),fetch("/api/bus/activity")]);e.ok&&(this.messages=(await e.json()).messages),t.ok&&(this.activity=await t.json())}catch{}this.loading=!1}async markRead(e){await fetch(`/api/inbox/${e}/read`,{method:"POST"}),await this.refresh()}toggle(e){if(this.openId===e){this.openId=null;return}this.openId=e,cn(e)==null&&rd(e).then(()=>this.requestUpdate())}stateOf(e){const t=this.activity;return t?.quarantined.some(i=>i.id===String(e.id))?"quarantined":e.read_at!=null?"done":t?.live.includes(e.to_agent)?"working":"pending"}fmtTime(e){return new Date(e*1e3).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}ago(e){if(e==null)return"—";const t=Math.max(0,Math.floor((Date.now()-e)/1e3));return t<60?`${t}s`:t<3600?`${Math.floor(t/60)}m`:t<86400?`${Math.floor(t/3600)}h`:`${Math.floor(t/86400)}d`}renderStrip(){const e=this.activity;if(!e)return c;const t=e.live.length,i=t>0?{cls:"bg-emerald-500 animate-pulse",label:`${t} agent${t>1?"s":""} working now`}:e.stale?{cls:"bg-amber-500",label:"Dispatcher idle (no tick in 12m+)"}:{cls:"bg-ink/30",label:"Idle — waiting for the next tick"},s=this.messages.filter(n=>n.read_at==null).length;return r`
      <div class="flex items-center gap-2 px-4 py-2 border-b border-line shrink-0 bg-bg">
        <span class="w-2 h-2 rounded-full shrink-0 ${i.cls}"></span>
        <span class="text-xs text-ink font-medium">${i.label}</span>
        ${t>0?r`<span class="text-[11px] text-muted font-mono">${e.live.join(", ")}</span>`:c}
        <span class="ml-auto text-[11px] text-muted">
          ${s} pending · last tick ${this.ago(e.lastTickAt)} ago
          ${e.quarantined.length>0?r`· <span class="text-amber-600">${e.quarantined.length} quarantined</span>`:c}
        </span>
      </div>
    `}renderBadge(e){const i={pending:{label:"pending",cls:"bg-bg text-muted border border-line"},working:{label:"working",cls:"bg-amber-100 text-amber-700",pulse:!0},done:{label:"done",cls:"bg-emerald-50 text-emerald-700"},quarantined:{label:"quarantined",cls:"bg-red-100 text-red-700"}}[e];return r`<span class="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded ${i.cls}">
      ${i.pulse?r`<span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>`:c}${i.label}
    </span>`}renderRun(e){const t=this.activity?.handled[String(e.id)];if(!t)return c;const i=t.durationMs!=null?`${Math.round(t.durationMs/1e3)}s`:null,s=t.batchedWith.length?` · with ${t.batchedWith.map(n=>`#${n}`).join(", ")}`:"";return r`
      <div class="mt-2 flex items-start gap-2 px-2.5 py-1.5 bg-surface border-l-2 border-emerald-400 text-[11px] text-muted">
        <span class="mt-px text-emerald-600">⊙</span>
        <span class="flex-1 min-w-0">
          Answered by a read-only agent · ${this.ago(t.at)} ago${i?` · ${i}`:""}${t.exit!=null&&t.exit!==0?` · exit ${t.exit}`:""}${s}
          ${t.summary?r`<span class="block mt-1 text-ink/70 line-clamp-3 break-words">${t.summary}</span>`:c}
        </span>
      </div>
    `}renderMessage(e){const t=this.openId===e.id,i=this.stateOf(e),s=e.read_at==null;return r`
      <li data-row-key=${`message:${e.id}`} class="last:[&_.row-divider]:border-b-0">
        <button
          type="button"
          class="group w-full flex items-start gap-3 pl-3 text-left hover:bg-hover"
          @click=${()=>this.toggle(e.id)}
        >
          <span class="mt-2.5 shrink-0">${this.renderBadge(i)}</span>
          <span class="row-divider flex-1 min-w-0 flex items-start gap-3 py-2.5 mr-4 border-b border-line">
            <span class="flex-1 min-w-0">
              <span class="flex items-center gap-1.5 text-xs text-muted">
                <span class="font-mono text-ink">${e.from_agent}</span>
                <span>→</span>
                <span class="font-mono text-ink">${e.to_agent}</span>
                <span class="ml-auto shrink-0">${this.fmtTime(e.created_at)}</span>
              </span>
              <span class="block text-sm mt-0.5 truncate ${s?"text-ink font-medium":"text-muted"}">${e.subject||"(no subject)"}</span>
            </span>
            <span class="shrink-0 mt-0.5 text-muted transition-transform ${t?"rotate-90":"opacity-0 group-hover:opacity-100"}">›</span>
          </span>
        </button>
        ${t?r`
              <div class="px-4 pb-3">
                <pre class="text-[12px] leading-relaxed text-ink whitespace-pre-wrap break-words bg-surface border border-line rounded p-3 max-h-96 overflow-y-auto">${cn(e.id)??"Loading…"}</pre>
                ${this.renderRun(e)}
                ${s?r`<button
                      type="button"
                      class="mt-2 text-xs px-3 py-1 border border-line rounded hover:bg-hover"
                      @click=${()=>void this.markRead(e.id)}
                    >Mark read</button>`:r`<span class="mt-2 inline-block text-[10px] text-muted">Read ${e.read_at?this.fmtTime(e.read_at):""}</span>`}
              </div>
            `:c}
      </li>
    `}renderGroup(e,t){return t.length===0?c:r`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">
          ${e} (${t.length})
        </h3>
        <ul>${t.map(i=>this.renderMessage(i))}</ul>
      </section>
    `}render(){const e=this.messages.filter(i=>i.read_at==null),t=this.messages.filter(i=>i.read_at!=null);return r`
      <div class="flex flex-col h-full">
        ${this.embedded?r`<p class="px-4 py-2 text-[11px] text-muted border-b border-line shrink-0">Handoffs between your agents, and the runs that answer them. They send, read, and reply on their own.</p>`:r`<header class="px-4 py-3 border-b border-line shrink-0">
              <div class="flex items-baseline justify-between">
                <h2 class="text-lg font-semibold text-ink">Inbox</h2>
                <span class="text-xs text-muted">${e.length} unread · ${this.messages.length} total</span>
              </div>
              <p class="text-[11px] text-muted mt-0.5">Handoffs between your agents, and the runs that answer them.</p>
            </header>`}

        ${this.renderStrip()}

        <div class="flex-1 min-h-0 overflow-y-auto">
          ${this.loading?r`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.messages.length===0?r`<p class="px-4 py-3 text-xs text-muted">No messages yet. When one agent finishes something another needs, it leaves a note here.</p>`:r`${this.renderGroup("Unread",e)}${this.renderGroup("Read",t)}`}
        </div>
      </div>
    `}};_i([b({type:Boolean})],oi.prototype,"embedded",2);_i([h()],oi.prototype,"messages",2);_i([h()],oi.prototype,"activity",2);_i([h()],oi.prototype,"loading",2);_i([h()],oi.prototype,"openId",2);oi=_i([k("inbox-section")],oi);var fg=Object.defineProperty,gg=Object.getOwnPropertyDescriptor,An=(e,t,i,s)=>{for(var n=s>1?void 0:s?gg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&fg(t,i,n),n};const bg=86400,vg=5e3;function Ka(e){if(!e)return{type:"none"};try{return JSON.parse(e)}catch{return{type:"none"}}}function yg(e){return e.label?e.label:e.type==="agent"?"Hand to an agent":e.type==="note"?"Open the note":e.type==="none"?"Got it":"Open"}function xg(e){if(e.from)return e.from;const t=e.source.replace(/[-_]+/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):"Mana"}function wg(e){const i=Math.floor(Date.now()/1e3)-e;if(i<60)return"Just now";if(i<3600)return`${Math.floor(i/60)}m ago`;const s=new Date;s.setHours(0,0,0,0);const n=Math.floor(s.getTime()/1e3);return e>=n?`${Math.floor(i/3600)}h ago`:e>=n-bg?"Yesterday":new Date(e*1e3).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}function kg(e,t){e.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"canvas"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:t,ack:()=>{o=!0}}})),o};if(i())return;const s=performance.now(),n=()=>{!i()&&performance.now()-s<4e3&&setTimeout(n,100)};setTimeout(n,50)}let is=class extends S{constructor(){super(...arguments),this.store=new Ql(this,f,e=>({items:e.notifications,unread:e.notificationsUnread})),this.loaded=!1,this.aboutOpen=!1,this.handed=[],this.fresh=new Set,this.onVisible=()=>this.markSeenSoon()}connectedCallback(){super.connectedCallback(),this.loaded=f.getState().notifications.length>0,f.getState().loadNotifications().finally(()=>{this.loaded=!0}),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onVisible),this.seenTimer&&clearTimeout(this.seenTimer)}willUpdate(){for(const e of f.getState().notifications)e.read_at==null&&this.fresh.add(e.id)}updated(){this.markSeenSoon()}markSeenSoon(){this.seenTimer||document.visibilityState!=="visible"||f.getState().notificationsUnread!==0&&(this.seenTimer=setTimeout(()=>{this.seenTimer=void 0,this.isConnected&&document.visibilityState==="visible"&&f.getState().markAllNotificationsRead()},800))}act(e){const t=Ka(e.action);if(t.type==="agent")this.handed=[...this.handed,{row:e,to:t.to}],setTimeout(()=>{this.handed=this.handed.filter(i=>i.row.id!==e.id)},vg);else if(t.type==="url")window.open(t.href,"_blank","noopener");else if(t.type==="note")kg(this,t.file);else if(t.type==="persona"||t.type==="mode"){if(e.kind==="circle-suggest"){try{localStorage.setItem("circle.intent","review")}catch{}document.dispatchEvent(new CustomEvent("circle-open-review"))}const i=t.type==="persona"?{persona:t.persona}:{mode:t.mode};this.dispatchEvent(new CustomEvent("notif-navigate",{detail:i,bubbles:!0,composed:!0}))}f.getState().actOnNotification(e.id)}dismiss(e){f.getState().dismissNotification(e)}render(){const e=this.store.state.notifications,t=new Set(this.handed.map(s=>s.row.id)),i=[...e.filter(s=>!t.has(s.id)),...this.handed.map(s=>s.row)].sort((s,n)=>n.created_at-s.created_at||n.id-s.id);return r`
      <div class="flex flex-col flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable]">
        <div class="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
          <div class="flex items-center gap-2">
            <h2 class="text-base font-semibold text-ink">Notifications</h2>
            <button
              type="button"
              class="text-muted hover:text-ink text-sm leading-none"
              @click=${()=>this.aboutOpen=!0}
              aria-label="About notifications"
            >ⓘ</button>
          </div>
          ${e.length>0?r`<button
                type="button"
                class="text-xs text-muted hover:text-ink px-2 py-1 rounded-md hover:bg-hover"
                @click=${()=>void f.getState().clearAllNotifications()}
              >Clear all</button>`:c}
        </div>
        ${i.length===0?this.loaded?r`<div class="px-4 py-12 text-center text-sm text-muted">You're all caught up.</div>`:c:r`<ul class="px-2 pb-4 space-y-0.5">${i.map(s=>this.renderCard(s))}</ul>`}
        <sc-dialog label="About notifications" ?open=${this.aboutOpen} @sc-hide=${()=>this.aboutOpen=!1}>
          <p class="text-muted leading-relaxed">
            Each card says what happened and has one button: it does the thing, or takes you where it gets done.
            Hand to an agent sends the details to that app's inbox, and the next agent session there picks them up.
            Cards clear themselves after 30 days, or sooner once they no longer apply.
          </p>
        </sc-dialog>
      </div>
    `}renderCard(e){const t=this.handed.find(n=>n.row.id===e.id);if(t){const n=t.to==="mana"?"Mana's":`${t.to.charAt(0).toUpperCase()}${t.to.slice(1)}'s`;return r`
        <li class="flex items-start gap-2.5 px-3 py-3 rounded-lg" role="status">
          <span class="mt-0.5 shrink-0 text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <p class="flex-1 min-w-0 text-sm text-muted leading-snug">
            Handed to an agent. ${n} inbox has it, and the next agent session there picks it up.
          </p>
        </li>
      `}const i=Ka(e.action),s=this.fresh.has(e.id);return r`
      <li class="group relative flex items-start gap-2.5 px-3 py-3 rounded-lg hover:bg-hover">
        <span
          class="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 ${s?"bg-blue-500":"bg-transparent"}"
          aria-label=${s?"New":c}
        ></span>
        <div class="flex-1 min-w-0">
          <p class="text-sm text-ink leading-snug pr-6">${e.title}</p>
          ${e.body?r`<p class="text-xs text-muted mt-1 leading-snug whitespace-pre-line line-clamp-4">${e.body}</p>`:c}
          <div class="flex items-center justify-between gap-3 mt-1.5">
            <span class="text-[11px] text-muted truncate">${xg(e)} · ${wg(e.created_at)}</span>
            <button
              type="button"
              class="shrink-0 px-2 py-1 rounded-md text-xs font-semibold text-accent hover:bg-accent-soft"
              @click=${()=>this.act(e)}
            >${yg(i)}</button>
          </div>
        </div>
        <button
          type="button"
          class="absolute top-2.5 right-2.5 p-1 rounded-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 text-muted hover:text-ink"
          aria-label="Dismiss"
          @click=${()=>this.dismiss(e.id)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </li>
    `}};An([h()],is.prototype,"loaded",2);An([h()],is.prototype,"aboutOpen",2);An([h()],is.prototype,"handed",2);is=An([k("notifications-section")],is);var $g=Object.defineProperty,Sg=Object.getOwnPropertyDescriptor,Mn=(e,t,i,s)=>{for(var n=s>1?void 0:s?Sg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&$g(t,i,n),n};let ss=class extends S{constructor(){super(...arguments),this.config=null,this.height="200px",this.label="Finance chart",this.chart=null,this.gen=0}render(){return this.height==="fill"?r`<div style="position:absolute;inset:0"><canvas role="img" aria-label=${this.label}></canvas></div>`:r`<div style="position:relative;height:${this.height};width:100%"><canvas role="img" aria-label=${this.label}></canvas></div>`}async updated(){const e=++this.gen,t=this.querySelector("canvas");if(!t||(this.chart&&(this.chart.destroy(),this.chart=null),!this.config))return;const{Chart:i}=await me(async()=>{const{Chart:s}=await import("./auto-DhYMk4xX.js");return{Chart:s}},[]);e!==this.gen||!this.isConnected||(this.chart=new i(t,{...this.config,options:{...this.config.options,animation:!1}}))}disconnectedCallback(){super.disconnectedCallback(),this.chart?.destroy(),this.chart=null}};Mn([b({attribute:!1})],ss.prototype,"config",2);Mn([b({type:String})],ss.prototype,"height",2);Mn([b({type:String})],ss.prototype,"label",2);ss=Mn([k("finance-chart")],ss);var Tg=Object.defineProperty,Cg=Object.getOwnPropertyDescriptor,dt=(e,t,i,s)=>{for(var n=s>1?void 0:s?Cg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Tg(t,i,n),n};const Eg=240,Dg=160;let Ge=class extends S{constructor(){super(...arguments),this.value="EUR",this.name="currency",this.options=[],this.saved=[],this.open=!1,this.q="",this.px=0,this.py=0,this.flipUp=!1,this._onDoc=e=>{this.open&&!this.contains(e.target)&&this.close()},this._onReflow=e=>{this.open&&(e&&e.target instanceof Node&&this.contains(e.target)||this.close())}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDoc),window.addEventListener("scroll",this._onReflow,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDoc),window.removeEventListener("scroll",this._onReflow,!0)}close(){this.open=!1,this.q=""}toggle(e){if(e.stopPropagation(),this.open){this.close();return}const t=e.currentTarget.getBoundingClientRect(),i=window.innerWidth,n=window.innerHeight-t.bottom,o=t.top;this.flipUp=n<Eg+8&&o>n,this.py=this.flipUp?Math.max(8,t.top-4):t.bottom+4,this.px=Math.max(8,Math.min(t.left,i-Dg-8)),this.open=!0}pick(e){this.value=e,this.close(),this.dispatchEvent(new CustomEvent("currency-pick",{detail:e,bubbles:!0,composed:!0}))}updated(){this.open&&!window.matchMedia("(pointer: coarse)").matches&&this.querySelector("input.cs-search")?.focus()}render(){const e=this.q.trim().toUpperCase(),t=this.options.length?this.options:this.saved,i=e?t.filter(s=>s.includes(e)):[...this.saved.filter(s=>t.includes(s)),...t.filter(s=>!this.saved.includes(s))];return r`
      <input type="hidden" name=${this.name} .value=${this.value} />
      <button type="button" class="inline-flex h-8 items-center gap-1 px-2 text-xs uppercase bg-surface border border-line rounded hover:border-ink"
        @click=${s=>this.toggle(s)}>${this.value||"—"} <span class="text-[8px] text-muted">▾</span></button>
      ${this.open?r`<div class="rounded-lg border border-line bg-surface shadow-lg w-40"
            style="position:fixed;left:${this.px}px;${this.flipUp?`bottom:${window.innerHeight-this.py}px`:`top:${this.py}px`};z-index:50"
            @click=${s=>s.stopPropagation()}>
            <input type="text" class="cs-search w-full px-2 py-1.5 text-xs border-b border-line bg-bg focus:outline-none" placeholder="Search currency…"
              .value=${this.q} @input=${s=>{this.q=s.target.value}}
              @keydown=${s=>{s.key==="Enter"?(s.preventDefault(),i[0]&&this.pick(i[0])):s.key==="Escape"&&this.close()}} />
            <div class="max-h-52 overflow-y-auto py-1">
              ${i.length?i.map(s=>r`<button type="button"
                    class="flex w-full items-center justify-between px-3 py-1.5 text-sm hover:bg-hover ${s===this.value?"font-semibold text-ink":"text-ink"}"
                    @click=${()=>this.pick(s)}><span>${s}</span>${this.saved.includes(s)?r`<span class="text-[9px] text-muted">saved</span>`:c}</button>`):r`<div class="px-3 py-2 text-xs text-muted">No match</div>`}
            </div>
          </div>`:c}
    `}};dt([b({type:String})],Ge.prototype,"value",2);dt([b({type:String})],Ge.prototype,"name",2);dt([b({attribute:!1})],Ge.prototype,"options",2);dt([b({attribute:!1})],Ge.prototype,"saved",2);dt([h()],Ge.prototype,"open",2);dt([h()],Ge.prototype,"q",2);dt([h()],Ge.prototype,"px",2);dt([h()],Ge.prototype,"py",2);dt([h()],Ge.prototype,"flipUp",2);Ge=dt([k("currency-select")],Ge);var Ag=Object.defineProperty,Mg=Object.getOwnPropertyDescriptor,A=(e,t,i,s)=>{for(var n=s>1?void 0:s?Mg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Ag(t,i,n),n};const Pg=["expenses","fixed","savings","donut"],Wa=["#6366f1","#8b5cf6","#ec4899","#f59e0b","#10b981","#06b6d4","#ef4444","#84cc16","#f97316","#14b8a6","#a855f7","#3b82f6","#eab308","#22c55e","#e11d48","#0ea5e9","#d946ef","#65a30d"],Ga=e=>Wa[e%Wa.length],Ig=["🍎","🛒","🍕","🍔","☕","🍺","🚗","⛽","🏠","💡","💧","❤️","💊","🏥","🛍️","👕","🎬","🎮","🎵","✈️","🏖️","💻","📱","📶","🐤","👶","🎓","🎁","💰","🏦","📈","🐱","⚽","🏋️","🔧","📚","🎉","✂️","🌳","🚌"],Es=[{key:"type",label:"Type"},{key:"category",label:"Category"},{key:"amount",label:"Amount"},{key:"frequency",label:"Frequency"},{key:"next",label:"Next due"},{key:"account",label:"Account"},{key:"end",label:"End"}],_g=["type","amount","frequency","next","category"];function tt(){return new Date().toISOString().slice(0,7)}function Va(e,t){const[i,s]=e.split("-").map(Number),n=new Date(Date.UTC(i,s-1+t,1));return`${n.getUTCFullYear()}-${String(n.getUTCMonth()+1).padStart(2,"0")}`}function Bi(e){const[t,i]=e.split("-").map(Number);return!t||!i?e:new Date(Date.UTC(t,i-1,1)).toLocaleDateString(void 0,{month:"short",year:"numeric",timeZone:"UTC"})}let D=class extends S{constructor(){super(...arguments),this.tab="budget",this.month=tt(),this.loading=!0,this.loadError=!1,this.loadRevision=0,this.base="EUR",this.budget=null,this.expandedCat=null,this.catTxns=[],this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,this.showHidden=!1,this.logDay=new Date().getDate(),this.networth=null,this.recurring=[],this.recurringLoaded=!1,this.recurringIncome=null,this.year=null,this.yearN=new Date().getUTCFullYear(),this.expandedYearMonth=null,this.yearMonthTxns=[],this.editingSavings=!1,this.editingGoals=!1,this.editingTxnId=null,this.savingTxn=!1,this.saveError="",this.savingAccount=!1,this.confirmDelete=null,this.showIncome=!1,this.incomeTxns=[],this.showAccountAdd=!1,this.editingBalanceId=null,this.showRecurringAdd=!1,this.editingRecurId=null,this.cancelingRecurId=null,this.recurringColumns=[..._g],this.currencies=["EUR"],this.supportedCurrencies=[],this.lastCurrency="EUR",this.showSettings=!1,this.demoMode=!1,this.cards={savingsGoal:!0,fixedPayments:!0,expenseDonut:!0},this.recurringAsPaid=!1,this.showEnded=!1,this.budgetLayout=null,this.dragCardId=null,this.dropTarget=null,this._onOps=e=>{e.detail?.action==="refresh"&&this.refresh()},this._onCurrencyPick=e=>{const t=e.detail;t&&(this.lastCurrency=t,!this.currencies.includes(t)&&this.supportedCurrencies.includes(t)&&this.saveCurrencies([...this.currencies,t]))},this.onCardDragEnd=()=>{this.dragCardId=null,this.dropTarget=null}}connectedCallback(){super.connectedCallback(),this.loadSettings(),this.refresh(),document.addEventListener("ops-event",this._onOps),this.addEventListener("currency-pick",this._onCurrencyPick)}async loadSettings(){try{const e=await fetch("/api/finance/settings");if(!e.ok)return;const t=await e.json();Array.isArray(t.currencies)&&t.currencies.length&&(this.currencies=t.currencies),Array.isArray(t.supportedCurrencies)&&(this.supportedCurrencies=t.supportedCurrencies),t.lastCurrency&&(this.lastCurrency=t.lastCurrency),t.baseCurrency&&(this.base=t.baseCurrency),t.recurringColumns&&t.recurringColumns.length&&(this.recurringColumns=t.recurringColumns),t.cards&&(this.cards={...this.cards,...t.cards}),typeof t.recurringAsPaid=="boolean"&&(this.recurringAsPaid=t.recurringAsPaid),Array.isArray(t.budgetLayout)&&t.budgetLayout.length&&(this.budgetLayout=t.budgetLayout)}catch{}}renderCurrencySelect(e){const t=this.supportedCurrencies.length?this.supportedCurrencies:this.currencies;return r`<currency-select name="currency" .value=${e} .saved=${this.currencies}
      .options=${t.includes(e)?t:[e,...t]}></currency-select>`}async changeBaseCurrency(e){await this.post("/base-currency",{currency:e}),await this.loadSettings(),await this.refresh()}async saveCurrencies(e){await this.post("/currencies",{currencies:e}),await this.loadSettings()}addCurrency(e){!e||this.currencies.includes(e)||this.saveCurrencies([...this.currencies,e])}removeCurrency(e){e!==this.base&&this.saveCurrencies(this.currencies.filter(t=>t!==e))}toggleCard(e){this.cards={...this.cards,[e]:!this.cards[e]},this.post("/cards",{cards:{[e]:this.cards[e]}})}toggleRecurringAsPaid(){this.recurringAsPaid=!this.recurringAsPaid,(async()=>(await this.post("/recurring-as-paid",{value:this.recurringAsPaid}),await this.refresh()))()}renderSettings(){const e=this.supportedCurrencies.filter(i=>!this.currencies.includes(i)),t=[["savingsGoal","Savings goal"],["fixedPayments","Fixed payments"],["expenseDonut","Expense breakdown"]];return r`
      <section class="mana-card fin-settings" id="finance-settings">
        <div class="fin-card-header">
          <h2>Finance settings</h2>
          <button type="button" class="fin-icon-btn" aria-label="Close Finance settings"
            @click=${()=>{this.showSettings=!1}}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>
        </div>
        <div class="fin-settings-grid">
          <label for="finance-base">Base currency</label>
          <select id="finance-base" class="fin-field"
            @change=${i=>void this.changeBaseCurrency(i.target.value)}>
            ${(this.supportedCurrencies.length?this.supportedCurrencies:this.currencies).map(i=>r`<option value=${i} ?selected=${i===this.base}>${i}</option>`)}
          </select>
          <span>My currencies</span>
          <div class="fin-currencies">
            ${this.currencies.map(i=>r`<span>
              ${i}
              ${i!==this.base?r`<button type="button" class="fin-icon-btn" aria-label=${`Remove ${i}`}
                @click=${()=>this.removeCurrency(i)}><sc-icon name="lucide-x" aria-hidden="true"></sc-icon></button>`:c}
            </span>`)}
            ${e.length?r`<select class="fin-field" aria-label="Add currency"
              @change=${i=>{const s=i.target;s.value&&this.addCurrency(s.value),s.value=""}}>
              <option value="">Add currency</option>
              ${e.map(i=>r`<option value=${i}>${i}</option>`)}
            </select>`:c}
          </div>
          <h3>Budget</h3>
          <span>Expense categories</span>
          <button type="button" class="fin-text-btn justify-self-start" aria-label="Edit categories"
            @click=${()=>{this.showSettings=!1,this.setTab("budget"),this.editingGoals||this.toggleEditGoals()}}>Edit</button>
          ${t.map(([i,s])=>r`<span>${s}</span>
            <sc-toggle .label=${s} .checked=${this.cards[i]} @sc-change=${()=>this.toggleCard(i)}></sc-toggle>`)}
          <span class="fin-settings-info">Count recurring payments as spent
            <button type="button" class="fin-icon-btn" aria-label="About counting recurring payments as spent"
              popovertarget="finance-recurring-help"><sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
            <span id="finance-recurring-help" popover="auto" class="fin-info-popover">Include this month’s recurring expenses in Spent from day one. Otherwise, they appear as due until paid.</span>
          </span>
          <sc-toggle label="Count recurring payments as spent" .checked=${this.recurringAsPaid} @sc-change=${()=>this.toggleRecurringAsPaid()}></sc-toggle>
          <h3>Recurring</h3>
          <span>Table columns</span>
          <div class="fin-column-choices" role="group" aria-label="Recurring table columns">
            ${Es.map(i=>{const s=this.recurringColumns.includes(i.key);return r`<button type="button" class="fin-text-btn" aria-pressed=${s} @click=${()=>this.toggleColumn(i.key)}>
                <sc-icon name="lucide-${s?"check":"plus"}" aria-hidden="true"></sc-icon>${i.label}</button>`})}
          </div>
        </div>
      </section>`}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("ops-event",this._onOps),this.removeEventListener("currency-pick",this._onCurrencyPick)}updated(e){["tab","month","yearN","expandedCat","showIncome","budget"].some(i=>e.has(i))&&this.publishView()}publishView(){const e={budget:"Budget",recurring:"Recurring",networth:"Net worth",year:"Year"};let t;if(this.tab==="budget"){if(t=`${Bi(this.month)}`,this.showIncome&&(t+=", income panel open"),this.expandedCat!=null){const i=this.budget?.categories.find(s=>s.id===this.expandedCat);t+=`, expanded category "${i?.name??this.expandedCat}" (this month's transactions listed)`}}else this.tab==="year"?t=`${this.yearN} · spending-by-category chart + monthly income/spent/saved table`:this.tab==="networth"?t=`${Bi(this.month)} · accounts grouped by bucket + net-worth trend`:t="recurring income/expenses table";f.getState().setViewContext({tool:"finance",summary:`Finance · ${e[this.tab]} tab · ${t}`})}async refresh(){const e=++this.loadRevision,{tab:t,month:i,yearN:s}=this,n=()=>e===this.loadRevision,o=async a=>{const l=await fetch(`/api/finance${a}`);if(!l.ok)throw new Error("Finance request failed");return l.json()};this.loading=!0,this.loadError=!1;try{if(t==="budget"){const a=await o(`/budget?month=${i}`);if(!n())return;this.budget=a,this.base=a.baseCurrency,await Promise.all([this.expandedCat==null?void 0:this.loadCatTxns(this.expandedCat),this.showIncome?this.loadIncomeTxns():void 0])}else if(t==="networth"){const a=await o(`/networth?month=${i}`);if(!n())return;this.networth=a,this.base=a.baseCurrency}else if(t==="recurring"){const[a,l,d]=await Promise.all([o("/recurring"),o("/settings").catch(()=>null),o(`/budget?month=${tt()}`).catch(()=>null)]);if(!n())return;this.recurring=a.items,this.recurringLoaded=!0,l?.recurringColumns?.length&&(this.recurringColumns=l.recurringColumns),this.recurringIncome=d?d.income.actual+(d.income.committed??0):null,d&&(this.base=d.baseCurrency)}else{const a=await o(`/year?year=${s}`);if(!n())return;this.year=a,this.base=a.baseCurrency}}catch{n()&&(this.loadError=!0)}finally{n()&&(this.loading=!1)}}async loadCatTxns(e){const t=this.month;try{const i=await fetch(`/api/finance/transactions?month=${t}&categoryId=${e}`);if(!i.ok)return;const{items:s}=await i.json();this.month===t&&this.expandedCat===e&&(this.catTxns=s)}catch{}}async loadIncomeTxns(){const e=this.month;try{const t=await fetch(`/api/finance/transactions?month=${e}&type=income`);if(!t.ok)return;const{items:i}=await t.json();this.month===e&&this.showIncome&&(this.incomeTxns=i)}catch{}}async toggleIncome(){this.showIncome=!this.showIncome,this.showIncome&&(this.incomeTxns=[],await this.loadIncomeTxns())}async post(e,t){await fetch(`/api/finance${e}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}async del(e){await fetch(`/api/finance${e}`,{method:"DELETE"})}async patch(e,t){await fetch(`/api/finance${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}fmt(e,t=this.base,i=0){try{return new Intl.NumberFormat(void 0,{style:"currency",currency:t,currencyDisplay:"narrowSymbol",minimumFractionDigits:0,maximumFractionDigits:i}).format(e)}catch{return`${Math.round(e)} ${t}`}}fmtShort(e){const t=Math.abs(e),i=t>=1e3?`${(e/1e3).toFixed(t>=1e4?0:1)}k`:String(Math.round(e));return`${this.base==="EUR"?"€":""}${i}`}infoTip(e,t){return r`<button type="button" class="fin-info-btn" title=${t} aria-label=${t} popovertarget=${e}>
        <sc-icon name="lucide-info" aria-hidden="true"></sc-icon></button>
      <span id=${e} popover="auto" class="fin-info-popover">${t}</span>`}stat(e,t,i=""){return r`<div class="fin-stat">
      <span>${e}${i?this.infoTip(`fin-info-${e.replace(/\W+/g,"-").toLowerCase()}`,i):c}</span>
      <strong class="tabular-nums">${this.fmt(t,this.base,2)}</strong>
    </div>`}renderUtilities(){return r`<div class="fin-utilities">
      <button type="button" class="fin-icon-btn" aria-label="Hide amounts" aria-pressed=${this.demoMode}
        @click=${()=>{this.demoMode=!this.demoMode}}><sc-icon name="lucide-${this.demoMode?"eye-off":"eye"}" aria-hidden="true"></sc-icon></button>
      <button type="button" class="fin-icon-btn" aria-label="Finance settings" aria-expanded=${this.showSettings}
        @click=${()=>this.toggleSettings()}><sc-icon name="lucide-settings" aria-hidden="true"></sc-icon></button>
    </div>`}summary(e,t,i=c,s=""){return r`<section class="fin-summary" aria-label=${e}>
      ${this.renderUtilities()}
      ${this.renderPeriod()}
      ${i}
      <div class="fin-headline">
        <span>${e}${s?this.infoTip("fin-info-headline",s):c}</span>
        <strong class="tabular-nums ${t<0?"fin-negative":""}">${this.fmt(t,this.base,2)}</strong>
      </div>
    </section>`}renderPeriod(){if(this.tab==="recurring")return r`<div class="fin-period"><span class="fin-period-label">${Bi(tt())}</span></div>`;const e=this.tab==="year",t=e?String(this.yearN):Bi(this.month),i=e?"year":"month",s=n=>e?this.gotoYear(n):this.gotoMonth(n);return r`<div class="fin-period" role="group" aria-label=${`Browse by ${i}`}>
      <button type="button" class="fin-icon-btn" aria-label=${`Previous ${i}`} @click=${()=>s(-1)}>
        <sc-icon name="lucide-chevron-left" aria-hidden="true"></sc-icon>
      </button>
      ${!e&&this.month!==tt()?r`<button type="button" class="fin-period-label" aria-label=${`${t}. Jump to current month`}
            @click=${()=>this.toCurrentMonth()}>${t}</button>`:r`<span class="fin-period-label">${t}</span>`}
      <button type="button" class="fin-icon-btn" aria-label=${`Next ${i}`} @click=${()=>s(1)}>
        <sc-icon name="lucide-chevron-right" aria-hidden="true"></sc-icon>
      </button>
    </div>`}iconUrl(e){if(!/\p{Extended_Pictographic}/u.test(e))return null;const i=[.../\u200D/.test(e)?e:e.replace(/\uFE0F/g,"")].map(s=>s.codePointAt(0).toString(16)).join("-");return i?`/twemoji/${i}.svg`:null}renderIcon(e){if(!e)return r`<span class="text-muted text-sm">•</span>`;const t=this.iconUrl(e);return t?r`<img src=${t} alt="" class="w-5 h-5 select-none" draggable="false"
          @error=${i=>{i.target.replaceWith(Object.assign(document.createElement("span"),{className:"text-sm",textContent:e}))}} />`:r`<span class="text-sm">${e}</span>`}setTab(e){this.tab!==e&&(this.tab=e,this.saveError="",this.querySelector(".fin-scroll")?.scrollTo({top:0}),this.refresh())}toggleSettings(){this.showSettings=!this.showSettings,this.showSettings&&this.updateComplete.then(()=>{this.querySelector(".fin-scroll")?.scrollTo({top:0})})}gotoMonth(e){this.month=Va(this.month,e),this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh()}toCurrentMonth(){const e=tt();this.month!==e&&(this.month=e,this.logDay=this.defaultLogDay(),this.expandedCat=null,this.editingSavings=!1,this.refresh())}daysInMonth(e){const[t,i]=e.split("-").map(Number);return new Date(Date.UTC(t,i,0)).getUTCDate()}defaultLogDay(){return this.month===tt()?new Date().getDate():this.daysInMonth(this.month)}stepDay(e){const t=this.daysInMonth(this.month);this.logDay=Math.min(t,Math.max(1,this.logDay+e))}fmtLogDay(){const[e,t]=this.month.split("-").map(Number),i=Math.min(this.logDay,this.daysInMonth(this.month));return new Date(Date.UTC(e,t-1,i)).toLocaleDateString(void 0,{weekday:"short",day:"numeric",timeZone:"UTC"})}renderDayPicker(){return r`
      <div class="fin-day-picker" role="group" aria-label="Transaction date">
        <button type="button" class="fin-icon-btn" aria-label="Earlier day"
          @click=${()=>this.stepDay(-1)}>‹</button>
        <span class="min-w-[3.25rem] text-center text-sm tabular-nums text-ink select-none">${this.fmtLogDay()}</span>
        <button type="button" class="fin-icon-btn" aria-label="Later day"
          @click=${()=>this.stepDay(1)}>›</button>
      </div>
    `}async toggleCat(e){if(this.expandedCat===e){this.expandedCat=null,this.catTxns=[];return}this.catTxns=[],this.expandedCat=e,await this.loadCatTxns(e)}async addCategory(){const e=this.newCat.trim();e&&(await this.post("/category",{name:e,icon:this.newCatIcon||null}),this.newCat="",this.newCatIcon="",this.emojiPickerFor=null,await this.refresh())}pickEmoji(e,t){if(e==="new"){this.newCatIcon=t,this.emojiPickerFor=null;return}(async()=>(await this.patch(`/category/${e}`,{icon:t||null}),this.emojiPickerFor=null,await this.refresh()))()}saveCatName(e,t){const i=t.trim();i&&this.patch(`/category/${e}`,{name:i})}renderEmojiPalette(e){return r`
      <div class="px-4 py-2 border-t border-line bg-bg/40 flex flex-wrap gap-1" @click=${t=>t.stopPropagation()}>
        ${Ig.map(t=>r`<button type="button" class="w-7 h-7 rounded hover:bg-hover flex items-center justify-center text-lg leading-none"
            @click=${()=>this.pickEmoji(e,t)}>${t}</button>`)}
        <button type="button" class="px-2 text-[11px] text-muted hover:text-ink self-center" @click=${()=>this.pickEmoji(e,"")}>none</button>
      </div>
    `}async logTxn(e,t,i,s,n,o){if(!Number.isFinite(i)||i<=0)return;if(!(await fetch("/api/finance/transaction",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({type:t,amount:i,currency:s||this.base,categoryId:e,name:n,date:o})})).ok)throw new Error("Transaction save failed");await this.refresh()}async setBudget(e,t){Number.isFinite(t)&&(await this.post("/budget",{categoryId:e,amount:t,month:this.month}),await this.refresh())}toggleEditGoals(){this.editingGoals=!this.editingGoals,this.emojiPickerFor=null,this.editingGoals?this.expandedCat=null:this.refresh()}saveGoalInline(e,t){!Number.isFinite(t)||t<0||this.post("/budget",{categoryId:e,amount:t,month:this.month})}async deleteTxn(e){await this.del(`/transaction/${e}`),await this.refresh()}startEditTxn(e){e.recurring_id==null&&(this.editingTxnId=e.id)}onSaveTxn(e,t){e.preventDefault();const i=e.target,s=i.elements.namedItem("date")?.value||t.date,n=i.elements.namedItem("name")?.value.trim()??"",o=Number(i.elements.namedItem("amount")?.value),a=(i.elements.namedItem("currency")?.value||t.original_currency).toUpperCase().trim();!Number.isFinite(o)||o<=0||this.saveTxnEdit(t.id,{date:s,name:n,amount:o,currency:a})}async saveTxnEdit(e,t){await this.patch(`/transaction/${e}`,t),this.editingTxnId=null,await this.refresh()}async archiveCategory(e){await this.patch(`/category/${e.id}`,{active:0}),this.expandedCat=null,await this.refresh()}async restoreCategory(e){await this.patch(`/category/${e}`,{active:1}),await this.refresh()}deleteCategoryHard(e){this.confirmDelete={path:`/category/${e.id}`,title:`Delete ${e.name}?`,detail:"This permanently removes the category."}}async removeConfirmed(){const e=this.confirmDelete;if(e)try{if(!(await fetch(`/api/finance${e.path}`,{method:"DELETE"})).ok)throw new Error("Delete failed");this.confirmDelete=null,this.editingRecurId=null,await this.refresh()}catch{this.confirmDelete=null,this.saveError="Couldn’t delete the item. Try again."}}onQuickAdd(e,t,i){e.preventDefault();const s=e.target,n=Number(s.elements.namedItem("amount")?.value),o=(s.elements.namedItem("currency")?.value||this.base).toUpperCase().trim(),a=s.elements.namedItem("name")?.value.trim()||"";this.lastCurrency=o;const l=Math.min(this.logDay,this.daysInMonth(this.month)),d=`${this.month}-${String(l).padStart(2,"0")}`;!Number.isFinite(n)||n<=0||this.savingTxn||(this.savingTxn=!0,this.saveError="",this.logTxn(t,i,n,o,a,d).then(()=>s.reset()).catch(()=>{this.saveError="Couldn’t log the transaction. Try again."}).finally(()=>{this.savingTxn=!1}))}renderBar(e){return r`
      <div class="h-1.5 w-full rounded-full bg-line overflow-hidden">
        <div class="h-full rounded-full bg-accent-auto" style="width:${Math.min(100,e)}%"></div>
      </div>
    `}renderQuickAdd(e,t){return r`
      <form class="fin-quick-add" @submit=${i=>this.onQuickAdd(i,e,t)}>
        <div>
          <label>Amount<input name="amount" type="number" min="0.01" step="any" inputmode="decimal" required class="fin-field" /></label>
          ${this.renderCurrencySelect(this.lastCurrency)}
          ${this.renderDayPicker()}
        </div>
        <div>
          <label>Description<input name="name" type="text" class="fin-field" /></label>
          <button type="submit" class="fin-primary" ?disabled=${this.savingTxn}>Log ${t}</button>
        </div>
      </form>
    `}renderTxnRow(e){const t=e.recurring_id!=null;return this.editingTxnId===e.id?r`
        <li class="py-1">
          <form class="flex flex-wrap items-center gap-1.5 text-sm" @submit=${i=>this.onSaveTxn(i,e)}>
            <mana-date-picker name="date" label="Date" .value=${e.date}
              field-class="px-1.5 py-1 text-xs bg-surface border border-line rounded"></mana-date-picker>
            <input name="name" type="text" .value=${e.name??""} placeholder="what for…"
              class="flex-1 min-w-[5rem] px-2 py-1 bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input name="amount" type="number" step="0.01" inputmode="decimal" .value=${String(e.original_amount)}
              class="w-20 px-2 py-1 text-right bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            ${this.renderCurrencySelect(e.original_currency)}
            <button type="submit" class="px-2 py-1 text-xs rounded border border-ink text-ink hover:bg-hover">Save</button>
            <button type="button" class="sm:hidden px-2 py-1 text-xs text-muted hover:text-red-500" @click=${()=>{this.editingTxnId=null,this.deleteTxn(e.id)}}>Delete</button>
            <button type="button" class="px-2 py-1 text-xs text-muted hover:text-ink" @click=${()=>{this.editingTxnId=null}}>Cancel</button>
          </form>
        </li>
      `:r`
      <li class="group flex items-center gap-2 py-1 text-sm ${t?"italic":""}">
        <span class="text-muted text-xs w-16 shrink-0 ${t?"":"cursor-pointer"}" @click=${()=>this.startEditTxn(e)}>${e.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate ${t?"text-muted":"text-ink cursor-pointer hover:underline decoration-dotted underline-offset-2"}"
          @click=${()=>this.startEditTxn(e)} title=${t?"":"Edit"}>
          ${t?r`<span class="not-italic" title="Recurring — manage in the Recurring tab">↻ </span>`:c}${e.name||(e.type==="income"?"income":"—")}
        </span>
        <span class="shrink-0 tabular-nums ${t?"":"cursor-pointer"} ${e.type==="income"?"text-green-600":t?"text-muted":"text-ink"}"
          @click=${()=>this.startEditTxn(e)}>
          ${e.base!=null?this.fmt(e.base,this.base,2):this.fmt(e.original_amount,e.original_currency,2)}
        </span>
        ${e.original_currency!==e.baseCurrency?r`<span class="text-[10px] text-muted shrink-0">${e.original_amount} ${e.original_currency}</span>`:c}
        ${t?r`<span class="w-3 shrink-0"></span>`:r`<button type="button" class="text-[10px] text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 shrink-0"
              @click=${()=>void this.deleteTxn(e.id)} title="Delete">×</button>`}
      </li>
    `}renderCatTxns(){return this.catTxns.length?r`
      <ul class="px-3 pb-1">
        ${this.catTxns.map(e=>this.renderTxnRow(e))}
      </ul>
    `:r`<p class="px-3 py-2 text-xs text-muted">No transactions this month.</p>`}renderCategory(e,t=!1){const i=this.editingGoals,s=this.expandedCat===e.id&&!i&&!t,n=e.committed??0,o=e.spent+n,a=e.budget>0&&o>e.budget,d=e.budget>0&&o>0?r`<span class="fin-category-progress" aria-hidden="true">
          <span class=${a?"fin-over":""} style="width:${Math.min(100,100*o/e.budget)}%"></span>
        </span>`:c,u=r`
      ${this.renderIcon(e.icon)}
      <span class="fin-category-name">${e.name}${d}</span>`;return r`
      <li class="fin-row-item" data-category=${e.id}>
        <div class="fin-category-row ${s?"fin-row-open":""}">
          ${i?r`<div class="fin-category-identity">
            <button type="button" class="fin-icon-btn" aria-label=${`Change icon for ${e.name}`}
              @click=${p=>{p.stopPropagation(),this.emojiPickerFor=this.emojiPickerFor===e.id?null:e.id}}>${this.renderIcon(e.icon)}</button>
            <input class="fin-field" type="text" aria-label=${`Name of ${e.name}`} .value=${e.name}
              @change=${p=>this.saveCatName(e.id,p.target.value)} />
          </div>`:t?r`<div class="fin-category-identity">${u}</div>`:r`<button type="button" class="fin-category-identity fin-category-trigger" aria-expanded=${s}
                @click=${()=>void this.toggleCat(e.id)}>${u}</button>`}
          <div class="fin-category-bar">${i||t?c:d}</div>
          <div class="fin-category-actual">
            ${e.spent||n?r`<strong class="tabular-nums ${a?"fin-negative":""}">${this.fmt(e.spent,this.base,2)}</strong>`:c}
            ${n>0?r`<small class="tabular-nums">${this.fmt(n,this.base,2)} due</small>`:c}
          </div>
          ${i?r`<input class="fin-field fin-goal-field tabular-nums" type="number" min="0" step="any" inputmode="decimal"
            aria-label=${`Budget goal for ${e.name}`} .value=${e.budget>0?String(e.budget):""}
            @change=${p=>this.saveGoalInline(e.id,Number(p.target.value))} />`:r`<span class="fin-category-goal tabular-nums">${e.budget>0?this.fmt(e.budget):c}</span>`}
          ${t?r`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.restoreCategory(e.id)}>Unhide</button>
            <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.deleteCategoryHard(e)}>Delete</button>
          </div>`:i?r`<div class="fin-category-actions">
            <button type="button" class="fin-text-btn" @click=${()=>void this.archiveCategory(e)}>Hide</button>
          </div>`:c}
        </div>
        ${i&&this.emojiPickerFor===e.id?this.renderEmojiPalette(e.id):c}
        ${s?r`<div class="fin-category-detail">
          ${this.renderQuickAdd(e.id,"expense")}
          ${this.renderCatTxns()}
        </div>`:c}
      </li>
    `}renderIncomePanel(){const e=this.budget?.income.committedItems??[],t=this.incomeTxns.reduce((n,o)=>n+(o.base??0),0),i=e.reduce((n,o)=>n+o.base,0),s=n=>new Date(`${n}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return r`
      <div class="mana-card overflow-hidden">
        <div class="flex items-center justify-between px-4 py-2 border-b border-line bg-bg/40">
          <span class="text-[10px] text-muted">Income · ${Bi(this.month)}</span>
          <span class="text-sm font-semibold tabular-nums text-emerald-600">${this.fmt(t+i)}</span>
        </div>
        ${this.incomeTxns.length||e.length?r`<ul class="px-3 py-1">
              ${this.incomeTxns.map(n=>this.renderTxnRow(n))}
              ${e.map(n=>r`
                <li class="flex items-center gap-2 py-1 text-sm italic text-muted" title="Expected recurring income">
                  <span class="text-xs w-16 shrink-0">${s(n.date)}</span>
                  <span class="flex-1 min-w-0 truncate"><span class="not-italic">↻ </span>${n.name}</span>
                  <span class="shrink-0 tabular-nums text-emerald-600/70">${this.fmt(n.base)}</span>
                  <span class="text-[10px] shrink-0">expected</span>
                </li>`)}
            </ul>`:r`<p class="px-4 py-2 text-xs text-muted">No income logged this month.</p>`}
        <div class="border-t border-line">${this.renderQuickAdd(null,"income")}</div>
      </div>
    `}presentCards(e){const t=this.cards.expenseDonut&&e.categories.some(i=>i.spent>0);return Pg.filter(i=>i==="expenses"?!0:i==="savings"?this.cards.savingsGoal:i==="fixed"?this.cards.fixedPayments&&e.fixedPayments.count>0:t)}effectiveLayout(e){const t=this.presentCards(e),i=new Set(t),s=(this.budgetLayout??[]).filter(o=>i.has(o.id)).map(o=>({id:o.id,span:1})),n=new Set(s.map(o=>o.id));for(const o of t)n.has(o)||s.push({id:o,span:1});return s}async saveBudgetLayout(e){this.budgetLayout=e,await this.post("/budget-layout",{layout:e})}onCardDragStart(e,t){if(this.dragCardId=t,e.dataTransfer){e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",t);const i=e.currentTarget.closest("[data-card]");i&&e.dataTransfer.setDragImage(i,24,16)}}dropModeFor(e,t){const i=t.getBoundingClientRect();return(e.clientY-i.top)/i.height<.5?"stack-before":"stack-after"}onCardDragOver(e,t){if(!this.dragCardId||t===this.dragCardId||t==="expenses")return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");const i=this.dropModeFor(e,e.currentTarget);(this.dropTarget?.id!==t||this.dropTarget?.mode!==i)&&(this.dropTarget={id:t,mode:i})}onCardDrop(e,t){e.preventDefault();const i=this.dragCardId,s=this.dropTarget?.mode;if(this.dragCardId=null,this.dropTarget=null,!i||!s||i===t||!this.budget)return;const n=this.effectiveLayout(this.budget),o=n.find(d=>d.id===i);if(!o)return;const a=n.filter(d=>d.id!==i),l=a.findIndex(d=>d.id===t);l<0||(a.splice(s==="stack-before"?l:l+1,0,o),this.saveBudgetLayout(a))}cardContent(e,t,i){return e==="expenses"?this.renderExpensesCard(t):e==="savings"?this.renderSavingsCard(t,i):e==="fixed"?this.renderFixedCard(t,i):this.renderExpenseDonut(t)}renderDropIndicator(e){const t="pointer-events-none absolute z-20 rounded-full bg-blue-500",i=e==="stack-before"?`${t} -top-2 left-2 right-2 h-1`:`${t} -bottom-2 left-2 right-2 h-1`;return r`<div class=${i}></div>`}renderCardTile(e,t,i,s=!1){const n=this.dropTarget?.id===e?this.dropTarget.mode:null;return r`
      <div data-card=${e} class="group relative min-w-0 w-full ${s?"fin-fill":""}"
        @dragover=${o=>this.onCardDragOver(o,e)}
        @drop=${o=>this.onCardDrop(o,e)}>
        ${t}
        ${i?r`<button type="button" draggable="true" title="Drag to rearrange"
          class="hidden @2xl:flex absolute top-1.5 right-full z-10 h-6 w-4 items-center justify-center rounded-md
                 text-sm text-muted/60 hover:text-ink hover:bg-hover cursor-grab active:cursor-grabbing
                 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
          aria-label="Drag to rearrange"
          @dragstart=${o=>this.onCardDragStart(o,e)}
          @dragend=${this.onCardDragEnd} @click=${o=>o.stopPropagation()}>
          <sc-icon name="lucide-grip-vertical"></sc-icon>
        </button>`:c}
        ${n?this.renderDropIndicator(n):c}
      </div>
    `}renderCardGrid(e,t){const i=this.effectiveLayout(e).filter(n=>n.id!=="expenses"),s=(n,o=!1)=>this.renderCardTile(n,this.cardContent(n,e,t),n!=="expenses"&&i.length>1,o);return r`
      <div class="fin-card-grid ${i.length?"":"fin-card-grid-solo"}">
        <div class="min-w-0 w-full">${s("expenses")}</div>
        ${i.length?r`<div class="fin-side-column">
          ${i.map((n,o)=>s(n.id,o===i.length-1))}
        </div>`:c}
      </div>
    `}renderExpensesCard(e){const t=e.categories.filter(s=>s.active===1),i=e.categories.filter(s=>s.active===0);return r`
      <section class="mana-card fin-expenses" aria-label="Expenses">
        <div class="fin-card-header">
          <h2>Expenses</h2>
          ${this.editingGoals?r`<button type="button" class="fin-text-btn"
            @click=${()=>this.toggleEditGoals()}>Done</button>`:c}
        </div>
        ${this.editingGoals?r`
              ${this.emojiPickerFor==="new"?this.renderEmojiPalette("new"):c}
              <div class="flex gap-2 px-3 py-2 border-t border-line">
                <button type="button" class="w-9 h-9 shrink-0 rounded-lg border border-line flex items-center justify-center hover:bg-hover"
                  aria-label="Pick an icon" @click=${()=>{this.emojiPickerFor=this.emojiPickerFor==="new"?null:"new"}}>
                  ${this.newCatIcon?this.renderIcon(this.newCatIcon):r`<sc-icon name="lucide-image-plus" class="text-muted" aria-hidden="true"></sc-icon>`}
                </button>
                <input type="text" placeholder="Category name" aria-label="Category name" .value=${this.newCat}
                  class="flex-1 min-w-0 px-3 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink"
                  @input=${s=>{this.newCat=s.target.value}}
                  @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),this.addCategory())}} />
                <button type="button" class="fin-primary"
                  @click=${()=>void this.addCategory()}>Add category</button>
              </div>`:c}
        ${t.length?r`<div class="fin-category-row fin-category-head">
          <span>Category</span><span class="fin-category-bar"></span><span>Spent</span><span>Goal</span>
        </div>`:c}
        <ul>
          ${t.length?t.map(s=>this.renderCategory(s)):r`<li class="fin-empty">Add a category to start logging expenses.</li>`}
        </ul>
        ${i.length?r`
              <div class="fin-hidden-section">
                <button type="button" class="px-4 py-2 text-[11px] ${this.showHidden?"text-ink":"text-muted"} hover:text-ink"
                  @click=${()=>{this.showHidden=!this.showHidden}}>Hidden categories (${i.length})</button>
                ${this.showHidden?r`<ul>${i.map(s=>this.renderCategory(s,!0))}</ul>`:c}
              </div>`:c}
      </section>
    `}renderBudget(){const e=this.budget;if(!e)return c;const t=e.income.actual+(e.income.committed??0);return r`
      ${this.summary("Left to spend",e.leftToSpend,r`<div class="fin-stats">
        <button type="button" class="fin-stat fin-income" aria-expanded=${this.showIncome} aria-label="View and log income"
          @click=${()=>void this.toggleIncome()}>
          <span>Income <sc-icon name="lucide-${this.showIncome?"chevron-up":"chevron-down"}" aria-hidden="true"></sc-icon></span>
          <strong class="tabular-nums">${this.fmt(t)}</strong>
        </button>
        ${this.stat("Spent",e.totalSpent)}
      </div>`)}
      ${this.showIncome?this.renderIncomePanel():c}
      ${this.renderCardGrid(e,t)}
    `}onSaveSavings(e){e.preventDefault();const t=e.target,i=Number(t.elements.namedItem("amount").value);!Number.isFinite(i)||i<0||(async()=>(await this.post("/savings-goal",{month:this.month,amount:i}),this.editingSavings=!1,await this.refresh()))()}renderSavingsCard(e,t){const i=e.savingsGoal,s=t-e.totalSpent-e.totalCommitted,n=i&&i>0?Math.round(s/i*100):0;return r`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between">
          <h2 class="fin-card-subtitle">Savings goal</h2>
          ${i!=null&&!this.editingSavings?r`<span class="text-[11px] tabular-nums ${s>=i?"text-emerald-600":"text-muted"}">${n}%</span>`:c}
        </div>
        ${this.editingSavings?r`
              <form class="mt-1 flex items-center gap-1.5" @submit=${o=>this.onSaveSavings(o)}>
                <input name="amount" type="number" step="1" inputmode="decimal" .value=${i!=null?String(i):""} placeholder="0" autofocus
                  class="w-24 px-2 py-1 text-sm bg-bg border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${this.base}</span>
                <button type="submit" class="ml-auto text-[11px] text-ink hover:underline">Save</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingSavings=!1}}>cancel</button>
              </form>`:r`
              <button type="button" class="mt-1 block text-left group" title="Edit savings goal" @click=${()=>{this.editingSavings=!0}}>
                ${i!=null?r`<span class="text-lg font-bold tabular-nums text-ink">${this.fmt(Math.max(0,s))}</span><span class="text-xs font-normal text-muted"> / ${this.fmt(i)}</span> <span class="text-[10px] text-muted group-hover:text-ink">✎</span>`:r`<span class="text-sm text-muted group-hover:text-ink">Set a savings goal ✎</span>`}
              </button>
              ${i!=null?r`<div class="mt-1.5">${this.renderBar(Math.max(0,n))}</div>`:c}`}
      </div>
    `}renderFixedCard(e,t){const i=e.fixedPayments,s=t>0?Math.round(i.total/t*100):0,n=o=>new Date(`${o}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"});return r`
      <div class="mana-card px-4 py-3">
        <div class="flex items-baseline justify-between gap-2">
          <h2 class="fin-chart-title">Fixed payments</h2>
          ${t>0?r`<span class="text-xs tabular-nums text-muted">${s}% of income</span>`:c}
        </div>
        <div class="mt-1 text-lg font-bold tabular-nums text-ink">${this.fmt(i.total)}</div>
        ${i.items.length?r`<ul class="fin-fixed-list">
              ${i.items.map(o=>r`<li>
                <span class="text-muted tabular-nums">${n(o.date)}</span>
                <span class="truncate text-ink">${o.name}</span>
                <span class="tabular-nums text-muted text-right">${this.fmt(o.base)}</span>
              </li>`)}
            </ul>`:c}
      </div>
    `}renderExpenseDonut(e){const t=e.categories.filter(s=>s.spent>0).sort((s,n)=>n.spent-s.spent);if(!t.length)return c;const i={type:"doughnut",data:{labels:t.map(s=>s.name),datasets:[{data:t.map(s=>Math.round(s.spent)),backgroundColor:t.map((s,n)=>Ga(n)),borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:"62%",plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:11},padding:8}},tooltip:{callbacks:{label:s=>`${s.label}: ${this.fmt(Number(s.parsed))}`}}}}};return r`
      <div class="mana-card px-4 py-3 flex flex-col">
        <div class="flex items-baseline justify-between mb-1">
          <h2 class="fin-card-subtitle">Expense breakdown</h2>
          <span class="text-[11px] tabular-nums text-muted">${this.fmt(e.totalSpent)}</span>
        </div>
        <finance-chart class="relative block flex-1 min-h-[200px] @2xl:min-h-[160px]" label="Spending by category" .config=${i} height="fill"></finance-chart>
      </div>
    `}onAddAccount(e){e.preventDefault();const t=e.target,i=t.elements.namedItem("name").value.trim(),s=(t.elements.namedItem("currency").value||this.base).toUpperCase().trim(),n=t.elements.namedItem("bucket").value,o=t.elements.namedItem("subtype").value.trim(),a=Number(t.elements.namedItem("openingBalance").value);if(!i||!s||!Number.isFinite(a)||a<=0||this.savingAccount)return;const l=`${this.month}-${String(this.month===tt()?new Date().getDate():1).padStart(2,"0")}`,d=n==="Debts"?"debt":"asset";(async()=>{this.savingAccount=!0,this.saveError="";try{if(!(await fetch("/api/finance/account",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:i,currency:s,type:d,bucket:n,subtype:o||null,openingBalance:a,date:l})})).ok)throw new Error("Account save failed");this.showAccountAdd=!1,await this.refresh()}catch{this.saveError="Couldn’t save the account. Try again."}finally{this.savingAccount=!1}})()}onSetBalance(e,t){t.preventDefault();const i=t.target,s=Number(i.elements.namedItem("amount").value);Number.isFinite(s)&&(async()=>(await this.post("/networth",{accountId:e,amount:s}),this.editingBalanceId=null,await this.refresh()))()}renderNwAccount(e){const t=this.editingBalanceId===e.id;return r`
      <li class="border-b border-line/60 last:border-0">
        <button type="button" class="fin-account-row" aria-expanded=${t}
          @click=${()=>{this.editingBalanceId=t?null:e.id}}>
          <span class="flex-1 min-w-0 truncate">
            <span class="text-sm text-ink">${e.name}</span>
            ${e.subtype?r`<span class="ml-1.5 text-[10px] text-muted">${e.subtype}</span>`:c}
          </span>
          <span class="text-sm font-semibold shrink-0 tabular-nums ${e.type==="debt"?"text-red-500":"text-ink"}">
            ${e.base!=null?this.fmt(e.base,this.base,2):this.fmt(e.original,e.currency,2)}
          </span>
        </button>
        ${t?r`
              <form class="fin-form flex gap-2 items-center flex-wrap px-4 py-2 bg-bg/40 border-t border-line"
                @submit=${i=>this.onSetBalance(e.id,i)}>
                <span class="text-[10px] text-muted">Balance</span>
                <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Balance" .value=${String(e.original)}
                  class="w-28 px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <span class="text-xs text-muted">${e.currency}</span>
                <span class="text-[10px] text-muted">last: ${e.asOf}</span>
                <button type="submit" class="ml-auto px-2.5 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save (today)</button>
              </form>`:c}
      </li>
    `}renderNetworth(){const e=this.networth;return e?r`
      ${this.summary("Net worth",e.total,r`<div class="fin-stats">
        ${this.stat("Assets",e.groups.filter(t=>t.bucket!=="Debts").reduce((t,i)=>t+i.total,0))}
        ${this.stat("Debts",Math.abs(e.groups.find(t=>t.bucket==="Debts")?.total??0))}
      </div>`)}

      <section aria-label="Accounts">
        <div class="fin-card-header fin-section-header">
          <h2>Accounts</h2>
          <button type="button" class="fin-primary" aria-expanded=${this.showAccountAdd}
            @click=${()=>{this.showAccountAdd=!this.showAccountAdd}}>
            <sc-icon name="lucide-plus" aria-hidden="true"></sc-icon> Add account</button>
        </div>
        ${this.showAccountAdd?r`
              <form class="fin-form flex flex-wrap gap-2 items-center px-3 py-2 rounded-xl border border-line bg-bg/40" @submit=${t=>this.onAddAccount(t)}>
                <input name="name" aria-label="Account name" placeholder="Account name" required autofocus
                  class="flex-1 min-w-[8rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                ${this.renderCurrencySelect(this.lastCurrency)}
                <select name="bucket" aria-label="Account group" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="Liquid Assets">Liquid Assets</option>
                  <option value="Investments">Investments</option>
                  <option value="Physical Assets">Physical Assets</option>
                  <option value="Debts">Debts</option>
                </select>
                <input name="subtype" aria-label="Account type" list="nw-subtypes" placeholder="Account type (optional)"
                  class="flex-1 min-w-[7rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <datalist id="nw-subtypes">
                  <option value="Bank Account"></option><option value="Cash"></option><option value="Crypto"></option>
                  <option value="Stocks"></option><option value="Gold Investment"></option><option value="Vehicles"></option>
                  <option value="Primary Residence"></option><option value="Silver"></option>
                </datalist>
                <input name="openingBalance" type="number" inputmode="decimal" min="0.01" step="any" required
                  aria-label="Opening balance" placeholder="Opening balance" class="fin-field fin-opening-balance" />
                <button type="submit" class="fin-primary" ?disabled=${this.savingAccount}>Add account</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.showAccountAdd=!1}}>Cancel</button>
              </form>`:c}
        ${e.groups.length?r`<div class="fin-account-grid">
          ${e.groups.map(t=>r`<section class="mana-card">
            <div class="fin-card-header"><h3>${t.bucket}</h3>
              <strong class="tabular-nums ${t.total<0?"fin-negative":""}">${this.fmt(t.total)}</strong>
            </div>
            <ul>${t.accounts.map(i=>this.renderNwAccount(i))}</ul>
          </section>`)}
        </div>`:r`<p class="fin-empty">Add an account to track its balance.</p>`}
      </section>
      ${this.renderNetworthChart(e)}
    `:r`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`}renderNetworthChart(e){if(e.series.length<2)return c;const t=e.series.slice(-24),i=["Liquid Assets","Investments","Physical Assets","Debts"],s={"Liquid Assets":"#6366f1",Investments:"#10b981","Physical Assets":"#f59e0b",Debts:"#ef4444"},n={type:"bar",data:{labels:t.map(o=>o.month),datasets:i.map(o=>({label:o,data:t.map(a=>Math.round(a.buckets[o]??0)),backgroundColor:s[o]}))},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!0,position:"bottom",labels:{boxWidth:10,font:{size:10}}},tooltip:{callbacks:{label:o=>`${o.dataset.label}: ${this.fmt(Number(o.parsed.y))}`}}},scales:{x:{stacked:!0,ticks:{maxTicksLimit:8,font:{size:10}},grid:{display:!1}},y:{stacked:!0,ticks:{callback:o=>this.fmtShort(Number(o)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"}}}}};return r`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Net worth over time</h2>
        <finance-chart label="Net worth by account group over time" .config=${n} height="220px"></finance-chart>
      </div>
    `}onAddRecurring(e){e.preventDefault();const t=e.target,i=t.elements.namedItem("name").value.trim(),s=Number(t.elements.namedItem("amount").value),n=(t.elements.namedItem("currency").value||this.base).toUpperCase().trim(),o=t.elements.namedItem("type").value,a=t.elements.namedItem("frequency").value,l=t.elements.namedItem("category").value.trim();if(!i||!Number.isFinite(s)||s<=0)return;const d={name:i,amount:s,currency:n,type:o,frequency:a};o==="expense"&&l&&(d.category=l),(async()=>(await this.post("/recurring",d),this.showRecurringAdd=!1,await this.refresh()))()}nextDue(e){const t=new Date().toISOString().slice(0,10),i=p=>!e.end_date||p<=e.end_date,[s,n,o]=e.start_date.split("-").map(Number);if(!s||!n||!o)return null;const a=p=>String(p).padStart(2,"0");if(e.frequency==="weekly"){let p=new Date(`${e.start_date}T00:00:00Z`);const m=new Date(`${t}T00:00:00Z`);if(p<m){const v=Math.ceil((m.getTime()-p.getTime())/6048e5);p=new Date(p.getTime()+v*7*864e5)}const g=p.toISOString().slice(0,10);return i(g)?g:null}const l=e.frequency==="yearly"?12:e.frequency==="quarterly"?3:1;let d=s,u=n;for(let p=0;p<2400;p++){const m=new Date(Date.UTC(d,u,0)).getUTCDate(),g=`${d}-${a(u)}-${a(Math.min(o,m))}`;if(g>=t)return i(g)?g:null;for(u+=l;u>12;)u-=12,d+=1}return null}toggleColumn(e){const t=this.recurringColumns.includes(e)?this.recurringColumns.filter(i=>i!==e):[...this.recurringColumns,e];this.recurringColumns=t,this.post("/recurring-columns",{columns:t})}toggleEditRecur(e){this.editingRecurId=this.editingRecurId===e?null:e,this.cancelingRecurId=null}startCancel(e){this.cancelingRecurId=this.cancelingRecurId===e?null:e,this.editingRecurId=null}onSaveRecur(e,t){e.preventDefault();const i=e.target,s=l=>i.elements.namedItem(l)?.value??"",n=s("type")==="income"?"income":"expense",o=Number(s("amount"));if(!s("name").trim()||!Number.isFinite(o)||o<=0)return;const a={name:s("name").trim(),amount:o,currency:(s("currency")||this.base).toUpperCase().trim(),type:n,frequency:s("frequency"),start:s("start"),category:n==="expense"&&s("category").trim()||null,end:s("end")||null};(async()=>(await this.patch(`/recurring/${t}`,a),this.editingRecurId=null,await this.refresh()))()}onConfirmCancel(e,t){e.preventDefault();const i=e.target.elements.namedItem("end")?.value;i&&(async()=>(await this.patch(`/recurring/${t}`,{end:i}),this.cancelingRecurId=null,await this.refresh()))()}async resumeRecur(e){await this.patch(`/recurring/${e}`,{end:null}),await this.refresh()}deleteRecur(e){this.confirmDelete={path:`/recurring/${e}`,title:"Delete recurring item?",detail:"Previously logged transactions stay in your history."}}cancelIcon(){return r`<svg viewBox="0 0 16 16" class="w-3.5 h-3.5 inline-block" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="8" cy="8" r="6"></circle><line x1="4" y1="4" x2="12" y2="12"></line></svg>`}renderRecurRow(e){const t=e.type==="income",i=new Date().toISOString().slice(0,10),s=this.nextDue(e),n=p=>new Date(`${p}T00:00:00`).toLocaleDateString(void 0,{day:"numeric",month:"short"}),o=!!e.end_date&&e.end_date>=i,a="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink",l=({key:p,label:m})=>{const v={type:t?"Income":"Expense",category:e.category_name,amount:`${t?"+":""}${this.fmt(e.original_amount,e.original_currency,2)}`,frequency:e.frequency,next:s?n(s):"Ended",account:e.account_name,end:e.end_date?n(e.end_date):null}[p];return r`<td role="cell" class="fin-recur-cell ${p==="amount"?"fin-recur-amount tabular-nums":""}
          ${v==null?"fin-cell-empty":""}">
        <span class="fin-cell-label" aria-hidden="true">${m}</span>
        <span>${v??c}</span>
      </td>`},d=2+Es.filter(p=>this.recurringColumns.includes(p.key)).length,u=(p,m)=>p===m?"selected":"";return r`
      <tr role="row" class="fin-recur-row ${this.editingRecurId===e.id?"fin-row-open":""}">
        <th scope="row" role="rowheader" class="fin-recur-name">
          <button type="button" class="fin-row-button" aria-expanded=${this.editingRecurId===e.id}
            @click=${()=>this.toggleEditRecur(e.id)}>${e.name}</button>
          ${o?r`<small>Ends ${n(e.end_date)}</small>`:c}
        </th>
        ${Es.filter(p=>this.recurringColumns.includes(p.key)).map(l)}
        <td role="cell" class="fin-recur-actions">
          <button type="button" class="fin-icon-btn" aria-label=${`Set end date for ${e.name}`}
            @click=${()=>this.startCancel(e.id)}>${this.cancelIcon()}</button>
        </td>
      </tr>
      ${this.cancelingRecurId===e.id?r`<tr class="fin-table-detail"><td colspan=${d} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${p=>p.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${p=>this.onConfirmCancel(p,e.id)}>
              <span class="text-[11px] text-muted">Cancel from</span>
              <mana-date-picker name="end" label="Cancel from" .value=${e.end_date||s||i} field-class=${a}></mana-date-picker>
              <button type="submit" class="px-2.5 py-1 text-sm rounded border border-ink text-ink hover:bg-hover">Confirm</button>
              ${e.end_date?r`<button type="button" class="text-[11px] text-ink/60 hover:text-ink" @click=${()=>void this.resumeRecur(e.id)}>resume</button>`:c}
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.cancelingRecurId=null}}>close</button>
              <span class="text-[11px] text-muted">A payment due on/after this date still runs, then it ends.</span>
            </form>
          </td></tr>`:c}
      ${this.editingRecurId===e.id?r`<tr class="fin-table-detail"><td colspan=${d} class="px-3 py-2 bg-bg/40 border-b border-line" @click=${p=>p.stopPropagation()}>
            <form class="fin-form flex flex-wrap items-center gap-2" @submit=${p=>this.onSaveRecur(p,e.id)}>
              <input name="name" aria-label="Name" .value=${e.name} class="flex-1 min-w-[7rem] ${a}" />
              <input name="amount" type="number" step="any" inputmode="decimal" aria-label="Amount" .value=${String(e.original_amount)} class="w-20 ${a}" />
              ${this.renderCurrencySelect(e.original_currency)}
              <select name="type" aria-label="Type" class=${a}><option value="expense" ?selected=${!t}>expense</option><option value="income" ?selected=${t}>income</option></select>
              <select name="frequency" aria-label="Frequency" class=${a}>
                <option value="monthly" ?selected=${u(e.frequency,"monthly")==="selected"}>monthly</option>
                <option value="weekly" ?selected=${u(e.frequency,"weekly")==="selected"}>weekly</option>
                <option value="quarterly" ?selected=${u(e.frequency,"quarterly")==="selected"}>quarterly</option>
                <option value="yearly" ?selected=${u(e.frequency,"yearly")==="selected"}>yearly</option>
              </select>
              <input name="category" aria-label="Category" placeholder="category" .value=${e.category_name||""} class="flex-1 min-w-[6rem] ${a}" />
              <label class="flex items-center gap-1 text-[10px] text-muted">start<mana-date-picker name="start" label="Start" .value=${e.start_date} field-class=${a}></mana-date-picker></label>
              <label class="flex items-center gap-1 text-[10px] text-muted">cancel from<mana-date-picker name="end" clearable label="Cancel from" placeholder="never" .value=${e.end_date||""} field-class=${a}></mana-date-picker></label>
              <button type="submit" class="px-3 py-1 text-sm rounded-lg border border-ink text-ink hover:bg-hover">Save</button>
              <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.editingRecurId=null}}>close</button>
              ${e.end_date?r`<button type="button" class="ml-auto text-[11px] text-muted hover:text-red-500" @click=${()=>void this.deleteRecur(e.id)}>Delete</button>`:r`<span class="ml-auto text-[10px] text-muted">set a cancel date to enable delete</span>`}
              <span class="basis-full text-[10px] text-muted">A payment due on/after the cancel date still runs, then it ends. Deleting keeps logged transactions.</span>
            </form>
          </td></tr>`:c}
    `}monthlyEquiv(e){const t=e.base??e.original_amount;switch(e.frequency){case"weekly":return t*(52/12);case"quarterly":return t/3;case"yearly":return t/12;default:return t}}renderRecurringChart(){const e=this.recurring.filter(a=>a.type==="expense");if(!e.length)return c;const t=tt(),i=[];for(let a=-11;a<=5;a++)i.push(Va(t,a));const s=i.indexOf(t),n=i.map(a=>{const l=`${a}-31`,d=`${a}-01`;let u=0;for(const p of e)p.start_date>l||p.end_date&&p.end_date<d||(u+=this.monthlyEquiv(p));return Math.round(u)});return r`
      <div class="mana-card fin-chart-card">
        <h2 class="fin-chart-title">Recurring payments over time</h2>
        <finance-chart label="Monthly recurring payments, including future projections" .config=${{type:"line",data:{labels:i,datasets:[{data:n,borderColor:"#8b5cf6",backgroundColor:"rgba(139,92,246,0.10)",borderWidth:2,fill:!0,tension:.25,pointRadius:0,pointHoverRadius:4,segment:{borderDash:a=>a.p1DataIndex>s?[5,4]:void 0}}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{callbacks:{label:a=>`${this.fmt(Number(a.parsed.y))}/mo`}}},scales:{x:{ticks:{maxTicksLimit:6,font:{size:10}},grid:{display:!1}},y:{ticks:{callback:a=>this.fmtShort(Number(a)),font:{size:10},maxTicksLimit:5},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}}} height="180px"></finance-chart>
      </div>
    `}renderRecurringHeader(){const e=`${tt()}-31`,t=`${tt()}-01`,i=this.recurring.filter(l=>l.start_date<=e&&(!l.end_date||l.end_date>=t));let s=0,n=0;for(const l of i)l.type==="income"?n+=this.monthlyEquiv(l):s+=this.monthlyEquiv(l);const o=this.recurringIncome??n,a=o>0?Math.round(s/o*100):0;return this.summary("Monthly net recurring",n-s,r`<div class="fin-stats">
      ${this.stat("Monthly income",n)}
      ${this.stat("Monthly payments",s,o>0?`${a}% of income goes to recurring payments`:"")}
    </div>`)}renderRecurring(){const e=new Date().toISOString().slice(0,10),t=n=>!!n.end_date&&n.end_date<e,i=this.recurring.filter(t),s=this.showEnded?this.recurring:this.recurring.filter(n=>!t(n));return r`
      ${this.renderRecurringHeader()}
      <section class="mana-card fin-recurring" aria-label="Recurring items">
        <div class="fin-card-header fin-card-header-end">
          <div class="fin-action-group">
            <button type="button" class="fin-primary" aria-expanded=${this.showRecurringAdd}
              @click=${()=>{this.showRecurringAdd=!this.showRecurringAdd,this.showRecurringAdd&&this.updateComplete.then(()=>this.querySelector(".fin-recur-add input[name=name]")?.focus())}}>
              <sc-icon name="lucide-plus" aria-hidden="true"></sc-icon> Add recurring</button>
          </div>
        </div>
        ${this.showRecurringAdd?r`
              <form class="fin-form fin-recur-add flex flex-wrap gap-2 items-center px-3 py-2 border-t border-line bg-bg/40" @submit=${n=>this.onAddRecurring(n)}>
                <input name="name" aria-label="Name" placeholder="Name" required autofocus
                  class="flex-1 min-w-[7rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <input name="amount" type="number" min="0.01" step="any" inputmode="decimal" aria-label="Amount" placeholder="Amount" required
                  class="w-20 px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                ${this.renderCurrencySelect(this.lastCurrency)}
                <select name="type" aria-label="Type" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="expense">expense</option>
                  <option value="income">income</option>
                </select>
                <select name="frequency" aria-label="Frequency" class="px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="monthly">monthly</option>
                  <option value="weekly">weekly</option>
                  <option value="quarterly">quarterly</option>
                  <option value="yearly">yearly</option>
                </select>
                <input name="category" aria-label="Category" placeholder="category (expense)"
                  class="flex-1 min-w-[6rem] px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink" />
                <button type="submit" class="fin-primary">Add item</button>
                <button type="button" class="text-[11px] text-muted hover:text-ink" @click=${()=>{this.showRecurringAdd=!1}}>Cancel</button>
              </form>`:c}
        ${s.length?r`
          <table role="table" class="fin-table fin-recur-table" aria-label="Recurring items">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Name</th>
                ${Es.filter(n=>this.recurringColumns.includes(n.key)).map(n=>r`<th scope="col" role="columnheader" class=${n.key==="amount"?"text-right":""}>${n.label}</th>`)}
                <th scope="col" role="columnheader"><span class="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody role="rowgroup">${s.map(n=>this.renderRecurRow(n))}</tbody>
          </table>`:r`<p class="fin-empty">${i.length?"No active recurring items.":"Add a recurring income or payment."}</p>`}
        ${i.length?r`<div class="fin-card-footer">
          <button type="button" class="fin-text-btn" aria-expanded=${this.showEnded}
            @click=${()=>{this.showEnded=!this.showEnded}}>${this.showEnded?"Hide ended items":`Show ended items (${i.length})`}</button>
        </div>`:c}
      </section>
      ${this.recurring.length?this.renderRecurringChart():c}
    `}gotoYear(e){this.yearN+=e,this.expandedYearMonth=null,this.refresh()}async toggleYearMonth(e){if(this.expandedYearMonth===e){this.expandedYearMonth=null;return}this.yearMonthTxns=[],this.expandedYearMonth=e;try{const t=await fetch(`/api/finance/transactions?month=${e}`);if(t.ok){const{items:i}=await t.json();this.expandedYearMonth===e&&(this.yearMonthTxns=i)}}catch{}}renderYearMonthDetail(){const e=this.yearMonthTxns;if(!e.length)return r`<p class="text-xs text-muted">No transactions.</p>`;const t=n=>{const o=n.recurring_id!=null;return r`<li class="flex items-center gap-2 py-0.5 text-xs ${o?"italic text-muted":""}">
        <span class="text-muted w-11 shrink-0 tabular-nums">${n.date.slice(5)}</span>
        <span class="flex-1 min-w-0 truncate">${o?"↻ ":""}${n.name||"—"}</span>
        <span class="shrink-0 tabular-nums ${n.type==="income"?"text-emerald-600":"text-ink"}">${n.base!=null?this.fmt(n.base,this.base,2):this.fmt(n.original_amount,n.original_currency,2)}</span>
      </li>`},i=e.filter(n=>n.type==="income"),s=e.filter(n=>n.type==="expense");return r`
      <div class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
        ${i.length?r`<div><h3 class="text-xs font-medium text-muted">Income</h3><ul>${i.map(t)}</ul></div>`:c}
        ${s.length?r`<div><h3 class="text-xs font-medium text-muted">Expenses</h3><ul>${s.map(t)}</ul></div>`:c}
      </div>
    `}renderYear(){const e=this.year;if(!e)return r`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`;const t=e.months.map(p=>new Date(`${p.month}-01T00:00:00`).toLocaleDateString(void 0,{month:"short"})),i=8,s=e.categories.slice(0,i),n=e.categories.slice(i),o=n.length?Array.from({length:12},(p,m)=>n.reduce((g,v)=>g+(v.monthly[m]??0),0)):null,a=s.map((p,m)=>({type:"bar",label:p.name,data:p.monthly.map(g=>Math.round(g)),backgroundColor:Ga(m),stack:"spend",borderWidth:0}));o&&a.push({type:"bar",label:"Other",data:o.map(p=>Math.round(p)),backgroundColor:"#94a3b8",stack:"spend",borderWidth:0});const l={type:"line",label:"Income",data:e.months.map(p=>Math.round(p.income)),borderColor:"#10b981",backgroundColor:"#10b981",borderWidth:2,tension:.3,pointRadius:0,pointHoverRadius:4,fill:!1,stack:"income"},d={type:"bar",data:{labels:t,datasets:[...a,l]},options:{responsive:!0,maintainAspectRatio:!1,interaction:{mode:"index",intersect:!1},plugins:{legend:{position:"bottom",labels:{boxWidth:10,boxHeight:10,font:{size:10},padding:6}},tooltip:{callbacks:{label:p=>`${p.dataset.label}: ${this.fmt(Number(p.parsed.y))}`}}},scales:{x:{stacked:!0,grid:{display:!1},ticks:{font:{size:10}}},y:{stacked:!0,ticks:{callback:p=>this.fmtShort(Number(p)),font:{size:10},maxTicksLimit:6},grid:{color:"rgba(0,0,0,0.05)"},beginAtZero:!0}}}},u=e.totals;return r`
      ${this.summary("Saved",u.saved,r`<div class="fin-stats">
        ${this.stat("Income",u.income)}
        ${this.stat("Spent",u.spent)}
      </div>`,u.income>0?`Savings rate ${Math.round(u.savingsRate*100)}% of income`:"")}

      ${e.months.some(p=>p.income||p.spent)?r`
        <section class="mana-card fin-chart-card">
          <h2 class="fin-chart-title">Spending and income</h2>
          <finance-chart label="Monthly spending and income for the selected year" .config=${d} height="240px"></finance-chart>
        </section>
        <section class="mana-card fin-year">
          <div class="fin-card-header"><h2>Monthly breakdown</h2></div>
          <table role="table" class="fin-table fin-year-table" aria-label="Monthly breakdown">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">Month</th>
                ${["Income","Spent","Saved","Rate"].map(p=>r`<th scope="col" role="columnheader" class="text-right">${p}</th>`)}
              </tr>
            </thead>
            <tbody role="rowgroup">${e.months.map((p,m)=>{if(!p.income&&!p.spent)return c;const g=this.expandedYearMonth===p.month;return r`<tr role="row" class="fin-year-row ${g?"fin-row-open":""}">
                <th scope="row" role="rowheader">
                  <button type="button" class="fin-row-button" aria-expanded=${g}
                    @click=${()=>void this.toggleYearMonth(p.month)}>${t[m]}</button>
                </th>
                ${[["Income",p.income?this.fmt(p.income):""],["Spent",p.spent?this.fmt(p.spent):""],["Saved",this.fmt(p.saved)],["Rate",p.income>0?`${Math.round(100*p.saved/p.income)}%`:""]].map(([v,w])=>r`<td role="cell" class="fin-year-value tabular-nums ${w?"":"fin-cell-empty"}
                  ${v==="Saved"&&p.saved<0?"fin-negative":""}">
                  <span class="fin-cell-label" aria-hidden="true">${v}</span><span>${w}</span>
                </td>`)}
              </tr>
              ${g?r`<tr class="fin-table-detail"><td colspan="5" class="px-4 py-3 bg-bg/40">${this.renderYearMonthDetail()}</td></tr>`:c}`})}</tbody>
          </table>
        </section>`:r`<p class="fin-empty">No transactions recorded for ${e.year}.</p>`}

    `}render(){const e=(s,n)=>r`<button type="button" class="fin-tab"
      aria-pressed=${this.tab===s} @click=${()=>this.setTab(s)}>${n}</button>`,t=this.tab==="year",i=this.tab==="budget"?this.budget?.month===this.month:this.tab==="networth"?this.networth?.month===this.month:t?this.year?.year===this.yearN:this.recurringLoaded;return r`
      ${this.confirmDelete?r`<sc-dialog open label=${this.confirmDelete.title}
        @sc-hide=${()=>{this.confirmDelete=null}}
        @keydown=${s=>{s.key==="Escape"&&(this.confirmDelete=null)}}>
        <p>${this.confirmDelete.detail}</p>
        <div slot="footer" class="fin-action-group">
          <button type="button" class="fin-text-btn" autofocus @click=${()=>{this.confirmDelete=null}}>Cancel</button>
          <button type="button" class="fin-text-btn fin-negative" @click=${()=>void this.removeConfirmed()}>Delete</button>
        </div>
      </sc-dialog>`:c}
      <div class="fin-shell ${this.demoMode?"finance-demo":""}">
        <header class="fin-toolbar">
          <div class="fin-toolbar-inner">
            <nav class="fin-tabs" aria-label="Finance views">
              ${e("budget","Budget")} ${e("recurring","Recurring")}
              ${e("networth","Net worth")} ${e("year","Year")}
            </nav>
          </div>
        </header>
        <div class="fin-scroll">
          <div class="fin-page @container" aria-busy=${this.loading}>
            ${this.showSettings?this.renderSettings():c}
            ${this.saveError?r`<p class="fin-error" role="alert">${this.saveError}</p>`:c}
            ${this.loadError?r`<div class="fin-error" role="alert">${this.renderUtilities()}
              Couldn’t load Finance. <button type="button" class="fin-text-btn" @click=${()=>void this.refresh()}>Try again</button>
            </div>`:c}
            ${i?this.tab==="budget"?this.renderBudget():this.tab==="networth"?this.renderNetworth():t?this.renderYear():this.renderRecurring():this.loading?r`<section class="fin-summary" aria-label="Loading">${this.renderUtilities()}${this.renderPeriod()}</section>
                  <div class="fin-skeleton" role="status" aria-label="Loading finance"></div>`:c}
          </div>
        </div>
      </div>
    `}};A([h()],D.prototype,"tab",2);A([h()],D.prototype,"month",2);A([h()],D.prototype,"loading",2);A([h()],D.prototype,"loadError",2);A([h()],D.prototype,"base",2);A([h()],D.prototype,"budget",2);A([h()],D.prototype,"expandedCat",2);A([h()],D.prototype,"catTxns",2);A([h()],D.prototype,"newCat",2);A([h()],D.prototype,"newCatIcon",2);A([h()],D.prototype,"emojiPickerFor",2);A([h()],D.prototype,"showHidden",2);A([h()],D.prototype,"logDay",2);A([h()],D.prototype,"networth",2);A([h()],D.prototype,"recurring",2);A([h()],D.prototype,"recurringLoaded",2);A([h()],D.prototype,"year",2);A([h()],D.prototype,"yearN",2);A([h()],D.prototype,"expandedYearMonth",2);A([h()],D.prototype,"yearMonthTxns",2);A([h()],D.prototype,"editingSavings",2);A([h()],D.prototype,"editingGoals",2);A([h()],D.prototype,"editingTxnId",2);A([h()],D.prototype,"savingTxn",2);A([h()],D.prototype,"saveError",2);A([h()],D.prototype,"savingAccount",2);A([h()],D.prototype,"confirmDelete",2);A([h()],D.prototype,"showIncome",2);A([h()],D.prototype,"incomeTxns",2);A([h()],D.prototype,"showAccountAdd",2);A([h()],D.prototype,"editingBalanceId",2);A([h()],D.prototype,"showRecurringAdd",2);A([h()],D.prototype,"editingRecurId",2);A([h()],D.prototype,"cancelingRecurId",2);A([h()],D.prototype,"recurringColumns",2);A([h()],D.prototype,"currencies",2);A([h()],D.prototype,"supportedCurrencies",2);A([h()],D.prototype,"lastCurrency",2);A([h()],D.prototype,"showSettings",2);A([h()],D.prototype,"demoMode",2);A([h()],D.prototype,"cards",2);A([h()],D.prototype,"recurringAsPaid",2);A([h()],D.prototype,"showEnded",2);A([h()],D.prototype,"budgetLayout",2);A([h()],D.prototype,"dragCardId",2);A([h()],D.prototype,"dropTarget",2);D=A([k("finance-section")],D);async function Og(e,t=400,i=.85){const s=await ad(e,t);if(!s)return await Lg(e);const n=s.toDataURL("image/webp",i);return n.startsWith("data:image/webp")?n:s.toDataURL("image/jpeg",i)}async function xy(e,t=1600,i=.85){let s;try{s=await ad(e,t)}catch{return e}if(!s)return e;const n=a=>new Promise(l=>s.toBlob(l,a,i));let o=await n("image/webp");return(!o||o.type!=="image/webp")&&(o=await n("image/jpeg")),o&&o.size<e.size?o:e}async function ad(e,t){const i=URL.createObjectURL(e);try{const s=await new Promise((u,p)=>{const m=new Image;m.onload=()=>u(m),m.onerror=()=>p(new Error("could not decode image")),m.src=i}),n=Math.min(1,t/Math.max(s.width,s.height)),o=Math.max(1,Math.round(s.width*n)),a=Math.max(1,Math.round(s.height*n)),l=document.createElement("canvas");l.width=o,l.height=a;const d=l.getContext("2d");return d?(d.drawImage(s,0,0,o,a),l):null}finally{URL.revokeObjectURL(i)}}function Lg(e){return new Promise((t,i)=>{const s=new FileReader;s.onload=()=>t(s.result),s.onerror=()=>i(s.error),s.readAsDataURL(e)})}var Rg=Object.defineProperty,Ng=Object.getOwnPropertyDescriptor,Y=(e,t,i,s)=>{for(var n=s>1?void 0:s?Ng(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Rg(t,i,n),n};let G=class extends S{constructor(){super(...arguments),this.view="list",this.circles=[],this.people=[],this.pendingCount=0,this.loading=!0,this.filter="all",this.selectedId=null,this.detail=null,this.adding=!1,this.pending=[],this.draftName="",this.draftCircle="",this.editingNote=null,this.creatingCircle=!1,this.editingField=null,this.settingsOpen=!1,this.showCompletedActions=!1,this.detailsOpen=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.onDocPointerDown=e=>{const t=e.composedPath();if(this.editingNote==="new"){const i=this.renderRoot.querySelector(".newnote-card");i&&!t.includes(i)&&this.saveNewNote()}if(this.editingField==="newfact"&&this.selectedId!=null){const i=this.renderRoot.querySelector(".newfact-form");i&&!t.includes(i)&&this.submitNewFact(this.selectedId)}else if(this.editingField==="newaction"&&this.selectedId!=null){const i=this.renderRoot.querySelector(".newaction-form");i&&!t.includes(i)&&this.submitAction(this.selectedId)}else if(this.editingField!=null){const i=this.renderRoot.querySelector(".inline-edit");i&&!t.includes(i)&&(i.blur(),i.dispatchEvent(new Event("blur")))}},this.onOpsEvent=e=>{const t=e.detail,i=t?.action;if(i==="open-person"&&typeof t?.person=="number"){this.open(t.person);return}i==="refresh"&&this.editingField==null&&this.editingNote==null&&this.refresh()},this.onOpenReviewIntent=()=>{try{localStorage.removeItem("circle.intent")}catch{}this.openReview()},this.onPaste=async e=>{const t=e;if(this.selectedId==null||!t.clipboardData)return;const i=document.activeElement;if(i&&/^(INPUT|TEXTAREA)$/.test(i.tagName))return;for(const n of Array.from(t.clipboardData.items))if(n.type.startsWith("image/")){const o=n.getAsFile();if(o){t.preventDefault(),await this.uploadPhotoFile(this.selectedId,o);return}}const s=t.clipboardData.getData("text").trim();if(/^https?:\/\/.+/i.test(s)){t.preventDefault();try{const n=await fetch(`/api/circle/person/${this.selectedId}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:s})});if(!n.ok){const o=await n.json().catch(()=>({}));alert(`Couldn't use that image URL: ${o.error??n.status}`);return}await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocPointerDown,!0),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("circle-open-review",this.onOpenReviewIntent),document.addEventListener("paste",this.onPaste);const e=(()=>{try{return localStorage.getItem("circle.open")}catch{return null}})(),t=e?this.fetchDetail(Number(e)):null;this.refresh().then(()=>{this.restoreOpen(t),this.consumeReviewIntent()})}disconnectedCallback(){document.removeEventListener("pointerdown",this.onDocPointerDown,!0),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("circle-open-review",this.onOpenReviewIntent),document.removeEventListener("paste",this.onPaste),this.reportFocus(null),super.disconnectedCallback()}consumeReviewIntent(){try{localStorage.getItem("circle.intent")==="review"&&(localStorage.removeItem("circle.intent"),this.openReview())}catch{}}async refresh(){try{const e=await fetch("/api/circle");if(e.ok){const t=await e.json();this.circles=t.circles,this.people=t.people,this.pendingCount=t.pending_count}}catch{}this.loading=!1,this.selectedId!=null&&await this.loadDetail(this.selectedId)}async fetchDetail(e){try{const t=await fetch(`/api/circle/person/${e}`);if(t.ok)return(await t.json()).person}catch{}return null}async loadDetail(e,t){const i=await(t??this.fetchDetail(e));i&&this.selectedId===e&&(this.detail=i)}open(e,t){this.selectedId=e,this.view="detail",this.editingNote=null,this.editingField=null,this.settingsOpen=!1,this.creatingCircle=!1,this.showCompletedActions=!1,this.expandedNotes=[],this.photoMenuOpen=!1,this.detailsOpen=!1;try{localStorage.setItem("circle.open",String(e))}catch{}this.reportFocus(e),this.loadDetail(e,t)}back(){this.view="list",this.selectedId=null,this.detail=null;try{localStorage.removeItem("circle.open")}catch{}this.reportFocus(null),this.refresh()}reportFocus(e){fetch("/api/circle/focus",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:e})}).catch(()=>{})}restoreOpen(e=null){try{const t=localStorage.getItem("circle.open");t&&this.people.some(i=>i.id===Number(t))&&this.open(Number(t),e??void 0)}catch{}}circleName(e){return e==null?"New":this.circles.find(t=>t.id===e)?.name??"New"}circleNames(e){const i=(e.circle_ids?.length?e.circle_ids:e.circle_id!=null?[e.circle_id]:[]).map(s=>this.circles.find(n=>n.id===s)?.name).filter(s=>!!s);return i.length?i:["New"]}primaryCircleName(e){return this.circleNames(e)[0]??"New"}async patchPerson(e,t){await fetch(`/api/circle/person/${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.refresh()}async post(e,t){const i=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});await this.refresh();try{return await i.json()}catch{return null}}async patch(e,t){await fetch(e,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.refresh()}async del(e){await fetch(e,{method:"DELETE"}),await this.refresh()}async createAndAssign(e,t){const i=t.trim();if(this.creatingCircle=!1,!i)return;const s=await this.post("/api/circle/circle",{name:i});s?.id&&await this.post(`/api/circle/person/${e}/circle`,{circle_id:s.id})}async addPerson(){const e=this.draftName.trim();if(!e)return;const t=await this.post("/api/circle/person",{name:e,circle:this.draftCircle||null});this.draftName="",this.draftCircle="",this.adding=!1,t?.id&&this.open(t.id)}async removePerson(e){confirm(`Remove ${e.name} and everything you've remembered about them?`)&&(await this.del(`/api/circle/person/${e.id}`),this.back())}async onPhotoFile(e,t){const i=t.target,s=i.files?.[0];i.value="",s&&await this.uploadPhotoFile(e.id,s)}async uploadPhotoFile(e,t){if(!t.type.startsWith("image/")){alert("That's not an image.");return}if(t.size>25*1024*1024){alert("That image is enormous (max 25MB).");return}this.photoMenuOpen=!1;try{const i=await Og(t,400,.85);await this.patchPerson(e,{photo:i})}catch{alert("Couldn't process that image.")}}initials(e){const t=e.trim().split(/\s+/);return t.length===1?(t[0]?.slice(0,2)??"").toUpperCase():((t[0]?.[0]??"")+(t[t.length-1]?.[0]??"")).toUpperCase()}avatarStyle(e){let t=0;for(const i of e)t=(t*31+i.charCodeAt(0))%360;return`background:linear-gradient(135deg, hsl(${t} 68% 55%), hsl(${(t+48)%360} 70% 45%));`}renderAvatar(e,t="w-9 h-9",i="text-xs"){return e.photo?r`<img src=${e.photo} alt="" class="${t} rounded-full object-cover shrink-0" loading="lazy" />`:r`<span class="${t} ${i} rounded-full grid place-items-center text-white font-semibold shrink-0 shadow-sm" style=${this.avatarStyle(e.name)}>${this.initials(e.name)}</span>`}relTime(e){if(!e)return"never";const t=Math.floor((Date.now()/1e3-e)/86400);return t<=0?"today":t===1?"yesterday":t<30?`${t}d ago`:t<365?`${Math.floor(t/30)}mo ago`:`${Math.floor(t/365)}y ago`}fmtDate(e,t){const i=e?new Date(e+"T12:00:00"):new Date(t*1e3),s={month:"long",day:"numeric"};return i.getFullYear()!==new Date().getFullYear()&&(s.year="numeric"),i.toLocaleDateString(void 0,s)}fmtMeetDate(e){const t=new Date(e+"T12:00:00"),i={weekday:"long",month:"short",day:"numeric"};return t.getFullYear()!==new Date().getFullYear()&&(i.year="numeric"),t.toLocaleDateString(void 0,i)}filteredPeople(){return this.filter==="needs"?this.people.filter(e=>(e.open_actions??0)>0):this.filter==="all"?this.people:this.people.filter(e=>this.circleNames(e).includes(this.filter))}renderRow(e){const t=e.title&&e.company?`${e.title}, ${e.company}`:e.company??e.title??this.circleNames(e).join(", "),i=e.open_actions??0;return r`
      <li class="last:[&_.row-divider]:border-b-0">
        <button type="button" class="group w-full flex items-center gap-3 pl-3 text-left hover:bg-hover" @click=${()=>this.open(e.id)}>
          ${this.renderAvatar(e,"w-10 h-10","text-sm")}
          <span class="row-divider flex-1 min-w-0 flex items-center gap-3 py-2.5 pr-3 border-b border-line">
            <span class="flex-1 min-w-0">
              <span class="block text-sm font-medium text-ink truncate">${e.name}</span>
              <span class="block text-xs text-muted truncate">${t}</span>
            </span>
            ${i>0?r`<span class="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-600 text-white">${i} to do</span>`:c}
            <span class="shrink-0 text-muted opacity-0 group-hover:opacity-100">›</span>
          </span>
        </button>
      </li>`}renderListBody(){const e=this.filteredPeople();if(e.length===0)return r`<p class="px-4 py-3 text-xs text-muted">${this.filter==="needs"?"Nothing open. You're caught up.":"No one here yet. Add someone, or tell the Circle keeper about a person you met."}</p>`;if(this.filter!=="all")return r`<ul>${e.map(n=>this.renderRow(n))}</ul>`;const t=[...this.circles.map(n=>n.name),"New"],i=new Set,s=t.filter(n=>!i.has(n)&&(i.add(n),!0)).map(n=>({name:n,people:e.filter(o=>this.primaryCircleName(o)===n)})).filter(n=>n.people.length>0);return r`${s.map(n=>r`
      <section>
        <h3 class="px-4 py-2 text-xs font-semibold tracking-wide text-muted bg-surface sticky top-0 z-10">${n.name} (${n.people.length})</h3>
        <ul>${n.people.map(o=>this.renderRow(o))}</ul>
      </section>`)}`}renderList(){const e=this.people.some(o=>(o.open_actions??0)>0),t=[{key:"all",label:"All"}];e&&t.push({key:"needs",label:"Needs you"});const i=this.circles.filter(o=>o.id<=9),s=this.circles.filter(o=>o.id>9),n=o=>r`<button type="button" class="shrink-0 px-2.5 py-1 text-xs rounded-full border transition-colors ${this.filter===o.key?"border-accent bg-accent text-white":"border-line text-muted hover:bg-hover"}" @click=${()=>this.filter=o.key}>${o.label}</button>`;return r`
      <header class="px-4 py-3 border-b border-line shrink-0">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-lg font-semibold text-ink">Circles</h2>
          <div class="flex items-center gap-2">
            ${this.pendingCount>0?r`<button type="button" class="text-xs px-2 py-1 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400 hover:bg-violet-500/25" @click=${()=>void this.openReview()}>${this.pendingCount} to confirm</button>`:c}
            <button type="button" class="text-xs px-2.5 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{this.adding=!this.adding}}>+ Add</button>
          </div>
        </div>
        ${this.adding?r`
          <div class="flex flex-wrap gap-1.5 mt-2.5">
            <input type="text" placeholder="Name" class="flex-1 min-w-[8rem] px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftName} @input=${o=>this.draftName=o.target.value}
              @keydown=${o=>{o.key==="Enter"&&this.addPerson(),o.key==="Escape"&&(this.adding=!1)}} autofocus />
            <input type="text" list="circle-options" placeholder="Circle" class="w-32 px-2 py-1.5 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
              .value=${this.draftCircle} @input=${o=>this.draftCircle=o.target.value}
              @keydown=${o=>{o.key==="Enter"&&this.addPerson()}} />
            <datalist id="circle-options">${this.circles.map(o=>r`<option value=${o.name}></option>`)}</datalist>
            <button type="button" class="text-sm px-3 py-1.5 rounded bg-ink text-bg hover:opacity-90 disabled:opacity-40" ?disabled=${!this.draftName.trim()} @click=${()=>void this.addPerson()}>Add</button>
          </div>`:c}
        <div class="flex items-center gap-1.5 mt-2.5 overflow-x-auto -mx-1 px-1 pb-0.5 no-scrollbar">
          ${t.map(n)}
          ${i.map(o=>n({key:o.name,label:o.name}))}
          ${s.length>0?r`<span class="shrink-0 w-px h-4 bg-line mx-0.5 self-center"></span>`:c}
          ${s.map(o=>n({key:o.name,label:o.name}))}
        </div>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.loading?r`<p class="px-4 py-3 text-xs text-muted">Loading…</p>`:this.renderListBody()}
      </div>`}section(e,t,i){return r`
      <section class="px-4 pt-4 pb-1">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[11px] font-medium tracking-wide text-muted">${e}</h3>
          ${i??c}
        </div>
        ${t}
      </section>`}collapsibleSection(e,t,i,s){return r`
      <section class="px-4 pt-4 pb-1">
        <button type="button" class="flex items-center gap-1 mb-2 group/sec" @click=${i}>
          <span class="text-[11px] font-medium tracking-wide text-muted group-hover/sec:text-ink">${e}</span>
          <span class="text-[10px] text-muted group-hover/sec:text-ink transition-transform ${t?"rotate-90":""}">›</span>
        </button>
        ${t?s:c}
      </section>`}headerInput(e,t,i,s){return r`<input type="text" placeholder=${t} class="${i} bg-transparent w-full focus:outline-none focus:bg-surface rounded px-1 -mx-1"
      .value=${e??""} @change=${n=>s(n.target.value.trim())} />`}toggleNoteExpand(e){this.expandedNotes=this.expandedNotes.includes(e)?this.expandedNotes.filter(t=>t!==e):[...this.expandedNotes,e]}noteRows(e){const t=e.split(`
`).reduce((i,s)=>i+Math.max(1,Math.ceil(s.length/65)),0);return Math.min(40,Math.max(3,t+1))}autoGrow(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}truncateBody(e){const t=e.split(`
`);if(t.length>=6)return t.slice(0,5).join(`
`).trimEnd();if(e.length<=280)return e;const i=e.slice(0,260),s=i.lastIndexOf(" ");return(s>200?i.slice(0,s):i).trimEnd()}renderNoteCard(e,t){const i=t.body.length>280||(t.body.match(/\n/g)?.length??0)>=6,s=this.expandedNotes.includes(t.id);return r`
      <article class="group/note rounded-lg border border-line p-3 mb-2">
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1 min-w-0">
            ${this.editingField===`ntitle:${t.id}`?r`<input class="inline-edit w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" .value=${t.title??""} autofocus
                  @blur=${n=>{this.patch(`/api/circle/note/${t.id}`,{title:n.target.value.trim()||null}),this.editingField=null}}
                  @keydown=${n=>{n.key==="Enter"?n.target.blur():n.key==="Escape"&&(this.editingField=null)}} />`:r`<h4 class="text-sm font-semibold text-ink cursor-text hover:bg-hover rounded px-1 -mx-1 truncate" @click=${()=>{this.editingField=`ntitle:${t.id}`}}>${t.title||r`<span class="text-muted/50 font-normal italic">Add a title</span>`}</h4>`}
          </div>
          <button type="button" class="opacity-0 group-hover/note:opacity-100 text-muted hover:text-red-500 text-xs shrink-0" @click=${()=>void this.del(`/api/circle/note/${t.id}`)}>✕</button>
        </div>
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(t.occurred_on,t.created_at)}</div>
        ${this.editingField===`nbody:${t.id}`?r`<textarea class="inline-edit w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none overflow-hidden mt-2" rows=${this.noteRows(t.body)} autofocus
              @input=${n=>this.autoGrow(n.target)}
              @blur=${n=>{this.patch(`/api/circle/note/${t.id}`,{body:n.target.value.trim()}),this.editingField=null}}>${t.body}</textarea>`:r`
              <p class="text-sm text-ink/90 mt-2 whitespace-pre-wrap leading-relaxed cursor-text hover:bg-hover rounded px-1 -mx-1" @click=${()=>{this.editingField=`nbody:${t.id}`}}>${s||!i?t.body:this.truncateBody(t.body)}${i?r`<button type="button" class="text-xs font-medium text-ink/70 hover:text-ink ml-1 align-baseline" @click=${n=>{n.stopPropagation(),this.toggleNoteExpand(t.id)}}>${s?" Show less":"… Read more"}</button>`:c}</p>`}
      </article>`}renderNewNoteCard(){return r`
      <article class="newnote-card rounded-lg border border-ink/40 p-3 mb-2">
        <input id="nn-title" type="text" placeholder="Title" class="w-full text-sm font-semibold text-ink bg-transparent focus:outline-none" />
        <div class="text-[10px] text-muted mt-0.5">${this.fmtDate(new Date().toISOString().slice(0,10),0)}</div>
        <textarea id="nn-body" rows="4" placeholder="What happened, what you talked about, your read on them…"
          class="w-full text-sm text-ink/90 bg-transparent focus:outline-none leading-relaxed resize-none mt-2" autofocus></textarea>
      </article>`}async saveNewNote(){if(this.editingNote!=="new"||this.selectedId==null)return;const e=this.renderRoot.querySelector("#nn-title")?.value.trim()||null,t=this.renderRoot.querySelector("#nn-body")?.value.trim();this.editingNote=null,t&&await this.post(`/api/circle/person/${this.selectedId}/note`,{title:e,body:t,kind:"talk",date:new Date().toISOString().slice(0,10)})}renderFacts(e){return r`
      ${e.facts.length===0?r`<p class="text-xs text-muted italic mb-1">Nothing yet. Add a detail, or it fills in as you talk about them.</p>`:c}
      <div class="space-y-1">
        ${e.facts.map(t=>r`
          <div class="flex items-center gap-2 group/f">
            <input type="text" placeholder="label" class="w-28 shrink-0 text-[11px] text-muted bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface focus:text-ink"
              .value=${t.label??""} @change=${i=>void this.patch(`/api/circle/fact/${t.id}`,{label:i.target.value.trim()||null})} />
            <input type="text" class="flex-1 min-w-0 text-sm text-ink bg-transparent px-1 py-0.5 rounded focus:outline-none focus:bg-surface"
              .value=${t.value} @change=${i=>{const s=i.target.value.trim();s?this.patch(`/api/circle/fact/${t.id}`,{value:s}):this.del(`/api/circle/fact/${t.id}`)}} />
            <button type="button" class="opacity-0 group-hover/f:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/fact/${t.id}`)}>✕</button>
          </div>`)}
      </div>
      <div class="flex gap-1.5 mt-2">
        <input id="fact-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
        <input id="fact-value" type="text" placeholder="add a detail…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
          @keydown=${t=>{t.key==="Enter"&&this.submitFact(e.id)}} />
        <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitFact(e.id)}>Add</button>
      </div>`}parseTags(e){if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.map(String):[]}catch{return[]}}async setTags(e,t){await this.patch(`/api/circle/person/${e}`,{tags:t})}renderTags(e){const t=this.parseTags(e.tags);return r`
      <div class="flex flex-wrap items-center gap-1.5">
        ${t.map(i=>r`<span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${i}
          <button type="button" class="text-muted hover:text-red-500" @click=${()=>void this.setTags(e.id,t.filter(s=>s!==i))}>✕</button></span>`)}
        <input type="text" placeholder="+ tag" class="w-20 text-xs bg-transparent px-1 py-0.5 focus:outline-none focus:bg-surface rounded text-ink"
          @keydown=${i=>{if(i.key==="Enter"){const s=i.target,n=s.value.trim();n&&!t.includes(n)&&(this.setTags(e.id,[...t,n]),s.value="")}}} />
      </div>`}submitFact(e){const t=this.renderRoot.querySelector("#fact-label"),i=this.renderRoot.querySelector("#fact-value"),s=i?.value.trim();s&&(this.post(`/api/circle/person/${e}/fact`,{value:s,label:t?.value.trim()||null}),t&&(t.value=""),i&&(i.value=""))}renderCheck(e,t){return r`<button type="button"
      class="shrink-0 inline-flex items-center justify-center rounded-full transition-colors ${e?"bg-accent border-accent":"bg-transparent border-line hover:border-ink"}"
      style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
      aria-label=${e?"Mark not done":"Mark done"}
      @click=${t}>
      ${e?r`<svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>`:c}
    </button>`}renderActions(e){const t=e.actions.filter(n=>n.done!==1),i=e.actions.filter(n=>n.done===1),s=this.showCompletedActions?[...t,...i]:t;return r`
      <ul class="space-y-0.5">${s.map(n=>r`
        <li class="flex items-center gap-2 group/a text-sm">
          ${this.renderCheck(n.done===1,()=>void this.patch(`/api/circle/action/${n.id}`,{done:n.done!==1}))}
          ${this.editingField===`action:${n.id}`?r`<input type="text" class="flex-1 px-1 py-0 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
                .value=${n.body}
                @blur=${o=>{const a=o.target.value.trim();a&&a!==n.body&&this.patch(`/api/circle/action/${n.id}`,{body:a}),this.editingField=null}}
                @keydown=${o=>{o.key==="Enter"?o.target.blur():o.key==="Escape"&&(this.editingField=null)}}
                @click=${o=>o.stopPropagation()} />`:r`<span class="flex-1 cursor-text ${n.done?"line-through text-muted":"text-ink"}" @click=${()=>{this.editingField=`action:${n.id}`}}>${n.body}</span>`}
          <button type="button" class="opacity-0 group-hover/a:opacity-100 text-muted hover:text-red-500 text-xs" @click=${()=>void this.del(`/api/circle/action/${n.id}`)}>✕</button>
        </li>`)}</ul>
      ${this.editingField==="newaction"?r`<div class="newaction-form flex gap-1.5 mt-1.5">
            <input id="action-body" type="text" placeholder="something you owe them…" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${n=>{n.key==="Enter"?this.submitAction(e.id):n.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitAction(e.id)}>Add</button>
          </div>`:r`<div class="flex items-center gap-4 ${t.length?"mt-1.5":""}">
            <button type="button" class="text-xs text-muted hover:text-ink" @click=${()=>{this.editingField="newaction"}}>+ add</button>
            ${i.length?r`<button type="button" class="text-xs hover:text-ink ${this.showCompletedActions?"text-ink":"text-muted"}" @click=${()=>{this.showCompletedActions=!this.showCompletedActions}}>done (${i.length})</button>`:c}
          </div>`}`}submitAction(e){const i=this.renderRoot.querySelector("#action-body")?.value.trim();this.editingField=null,i&&this.post(`/api/circle/person/${e}/action`,{body:i})}inlineField(e,t,i){return r`
      <label class="block">
        <span class="text-[10px] text-muted">${e}</span>
        <input type="text" class="w-full px-2 py-1 text-sm bg-surface border border-line rounded focus:outline-none focus:border-ink"
          .value=${t??""} @change=${s=>i(s.target.value.trim())} />
      </label>`}readKeepingInTouch(e){return e.next_meet_date?r`<div class="px-4 pt-1 pb-2 text-xs text-muted">Next meet · ${this.fmtDate(e.next_meet_date,0)}</div>`:c}readFacts(e){if(!e.facts.length)return c;const t=e.facts.filter(s=>s.label),i=e.facts.filter(s=>!s.label);return this.section("Details",r`
      ${t.map(s=>r`<div class="flex gap-3 py-0.5 text-sm">
        <span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${s.label}</span>
        <span class="text-ink flex-1">${s.value}</span></div>`)}
      ${i.length?r`<ul class="mt-1 space-y-0.5">${i.map(s=>r`<li class="text-sm text-ink flex gap-2"><span class="text-muted">•</span>${s.value}</li>`)}</ul>`:c}`)}readTags(e){const t=this.parseTags(e.tags);return t.length?this.section("Tags",r`<div class="flex flex-wrap gap-1.5">${t.map(i=>r`<span class="text-xs px-2 py-0.5 rounded-full bg-surface border border-line text-ink">${i}</span>`)}</div>`):c}readActions(e){return e.actions.length?this.section("Action items",r`<ul class="space-y-0.5">${e.actions.map(t=>r`
      <li class="flex items-center gap-2 text-sm">
        ${this.renderCheck(t.done===1,()=>void this.patch(`/api/circle/action/${t.id}`,{done:t.done!==1}))}
        <span class="${t.done?"line-through text-muted":"text-ink"}">${t.body}</span>
      </li>`)}</ul>`):c}readContact(e){const t=[];return e.email&&t.push(["Email",e.email]),e.phone&&t.push(["Phone",e.phone]),t.length?this.section("Details",r`${t.map(([i,s])=>r`<div class="flex gap-3 py-0.5 text-sm"><span class="text-[11px] text-muted w-28 shrink-0 pt-0.5">${i}</span><span class="text-ink flex-1">${s}</span></div>`)}`):c}renderDetailAvatar(e){return r`
      <div class="relative shrink-0">
        <button type="button" class="relative group/av w-16 h-16 rounded-full overflow-hidden block" title="Set photo" @click=${()=>{this.photoMenuOpen=!this.photoMenuOpen}}>
          ${e.photo?r`<img src=${e.photo} alt="" class="w-16 h-16 rounded-full object-cover" />`:r`<span class="w-16 h-16 text-xl rounded-full grid place-items-center text-white font-semibold shadow-sm" style=${this.avatarStyle(e.name)}>${this.initials(e.name)}</span>`}
          <span class="absolute inset-0 rounded-full bg-black/45 text-white text-[10px] grid place-items-center opacity-0 group-hover/av:opacity-100 transition-opacity">${e.photo?"Change":"Photo"}</span>
        </button>
        <input id="photo-file" type="file" accept="image/*" class="hidden" @change=${t=>void this.onPhotoFile(e,t)} />
        ${this.photoMenuOpen?this.renderPhotoMenu(e):c}
      </div>`}renderPhotoMenu(e){return r`
      <div class="fixed inset-0 z-20" @click=${()=>{this.photoMenuOpen=!1}}></div>
      <div class="absolute top-full left-0 mt-1.5 z-30 w-64 rounded-lg border border-line bg-bg shadow-lg p-3 text-sm" @click=${t=>t.stopPropagation()}>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-ink" @click=${()=>this.photoInput?.click()}>Upload from computer</button>
        <div class="my-2 text-[11px] text-muted text-center">or paste an image URL</div>
        <div class="flex gap-1.5">
          <input id="photo-url-input" type="text" placeholder="https://…" class="flex-1 min-w-0 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink"
            @keydown=${t=>{t.key==="Enter"&&this.setPhotoFromUrl(e.id)}} />
          <button type="button" class="text-xs px-2 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>void this.setPhotoFromUrl(e.id)}>Set</button>
        </div>
        <p class="text-[11px] text-muted mt-2">Tip: copy any image (⌘C) and press ⌘V right here.</p>
        ${e.photo?r`<button type="button" class="text-xs text-muted hover:text-red-500 mt-2" @click=${()=>{this.patchPerson(e.id,{photo:null}),this.photoMenuOpen=!1}}>Remove photo</button>`:c}
      </div>`}async setPhotoFromUrl(e){const i=this.renderRoot.querySelector("#photo-url-input")?.value.trim();if(i)try{const s=await fetch(`/api/circle/person/${e}/photo-url`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:i})});if(!s.ok){const n=await s.json().catch(()=>({}));alert(`Couldn't use that image URL: ${n.error??s.status}`);return}this.photoMenuOpen=!1,await this.refresh()}catch{alert("Couldn't fetch that image URL.")}}editable(e,t,i,s,n=""){return this.editingField===e?r`<input type="text" class="inline-edit ${i} bg-surface rounded px-1 -mx-1 ring-1 ring-ink focus:outline-none w-full"
        .value=${t??""} autofocus
        @blur=${o=>{s(o.target.value.trim()),this.editingField=null}}
        @keydown=${o=>{o.key==="Enter"?o.target.blur():o.key==="Escape"&&(this.editingField=null)}} />`:t?r`<span class="${i} cursor-text hover:bg-hover rounded px-1 -mx-1 inline-block" @click=${()=>{this.editingField=e}}>${t}</span>`:n?r`<span class="${i} opacity-40 italic cursor-text hover:opacity-70 rounded px-1 -mx-1" @click=${()=>{this.editingField=e}}>${n}</span>`:c}onCircleSelect(e,t){const i=t.target.value;if(this.editingField=null,!!i){if(i==="__new__"){this.creatingCircle=!0;return}this.post(`/api/circle/person/${e.id}/circle`,{circle_id:Number(i)})}}detailCircles(e){return e.circles?.length?e.circles:e.circle_id!=null&&e.circle_name?[{id:e.circle_id,name:e.circle_name}]:[]}renderCirclePills(e){const t=this.detailCircles(e),i=this.circles.filter(s=>!t.some(n=>n.id===s.id));return r`
      ${t.map(s=>r`<span class="group/pill inline-flex items-center text-xs px-2.5 py-0.5 rounded-full bg-surface border border-line text-ink">${s.name}
        <button type="button" class="w-0 overflow-hidden group-hover/pill:w-3.5 group-hover/pill:ml-0.5 transition-all text-muted hover:text-red-500" title="Remove from ${s.name}" @click=${()=>void this.del(`/api/circle/person/${e.id}/circle/${s.id}`)}>✕</button></span>`)}
      ${this.editingField==="circle"?r`<select class="inline-edit px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus @change=${s=>this.onCircleSelect(e,s)} @blur=${()=>{this.editingField=null}}>
            <option value="" selected disabled>add to…</option>
            ${i.map(s=>r`<option value=${s.id}>${s.name}</option>`)}
            <option value="__new__">+ New circle…</option>
          </select>`:this.creatingCircle?r`<input type="text" placeholder="new circle" class="w-24 px-2 py-0.5 text-xs bg-surface border border-ink rounded-full focus:outline-none" autofocus
              @keydown=${s=>{s.key==="Enter"&&this.createAndAssign(e.id,s.target.value),s.key==="Escape"&&(this.creatingCircle=!1)}}
              @blur=${()=>{this.creatingCircle=!1}} />`:r`<button type="button" class="text-xs px-2 py-0.5 rounded-full border border-line text-muted hover:text-ink hover:bg-hover" title="Add to a circle" @click=${()=>{this.editingField="circle"}}>${t.length?"+":"+ circle"}</button>`}`}renderBio(e){return this.editingField==="bio"?r`<textarea rows="5" class="inline-edit w-full text-sm text-ink bg-surface rounded p-2 ring-1 ring-ink focus:outline-none leading-relaxed resize-y"
        .value=${e.bio??""} autofocus
        @blur=${t=>{this.patchPerson(e.id,{bio:t.target.value.trim()||null}),this.editingField=null}}>${e.bio??""}</textarea>`:e.bio?r`<p class="text-sm text-ink leading-relaxed whitespace-pre-wrap cursor-text hover:bg-hover rounded p-1 -m-1" @click=${()=>{this.editingField="bio"}}>${e.bio}</p>`:r`<p class="text-sm opacity-40 italic cursor-text hover:opacity-70" @click=${()=>{this.editingField="bio"}}>Add a note on who they are to you…</p>`}isFollowingOnly(e){const t=this.detailCircles(e);return t.length>0&&t.every(i=>i.id>9)}renderKit(e){if(this.isFollowingOnly(e))return c;const t=e.next_meet_date,i="nextmeet",s=r`<button type="button" class="rounded px-1 -mx-1 hover:bg-hover ${t?"text-ink":"text-muted/50"}"
        @click=${n=>void this.querySelector(`mana-date-picker[data-field="${i}"]`)?.show(n.currentTarget)}>${t?this.fmtMeetDate(t):"—"}</button>
      <mana-date-picker headless clearable data-field=${i} label="Next meet" .value=${t??""}
        @change=${n=>void this.patchPerson(e.id,{next_meet_date:n.target.value||null})}></mana-date-picker>`;return r`<div>
      <span class="block text-[11px] text-muted">Next meet</span>
      <span class="block mt-0.5 text-sm leading-tight">${s}</span>
    </div>`}tidyLabel(e){return e===e.toUpperCase()&&e!==e.toLowerCase()?e.toLowerCase():e}renderDetailsList(e){return r`
      ${e.facts.map(t=>r`
        <div class="flex gap-3 py-0.5 text-sm group/d items-start">
          ${t.label?r`<span class="text-[11px] capitalize tracking-wide text-muted w-28 shrink-0 pt-1 cursor-text hover:text-ink" @click=${()=>{this.editingField=`factlabel:${t.id}`}}>${this.editingField===`factlabel:${t.id}`?r`<input type="text" class="inline-edit w-full bg-surface ring-1 ring-ink rounded px-1 focus:outline-none text-ink normal-case" .value=${t.label} autofocus @blur=${i=>{this.patch(`/api/circle/fact/${t.id}`,{label:i.target.value.trim()||null}),this.editingField=null}} @keydown=${i=>{i.key==="Enter"&&i.target.blur()}} />`:this.tidyLabel(t.label)}</span>`:r`<span class="text-muted pt-0.5">•</span>`}
          <span class="flex-1 min-w-0">${this.editable(`fact:${t.id}`,t.value,"text-ink",i=>i?void this.patch(`/api/circle/fact/${t.id}`,{value:i}):void this.del(`/api/circle/fact/${t.id}`))}</span>
          <button type="button" class="opacity-0 group-hover/d:opacity-100 text-muted hover:text-red-500 text-xs pt-1" @click=${()=>void this.del(`/api/circle/fact/${t.id}`)}>✕</button>
        </div>`)}
      ${this.editingField==="newfact"?r`<div class="newfact-form flex gap-1.5 mt-1.5">
            <input id="nf-label" type="text" placeholder="label" class="w-28 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" />
            <input id="nf-value" type="text" placeholder="detail" class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink" autofocus
              @keydown=${t=>{t.key==="Enter"?this.submitNewFact(e.id):t.key==="Escape"&&(this.editingField=null)}} />
            <button type="button" class="text-xs px-2 py-1 border border-line rounded hover:bg-hover" @click=${()=>this.submitNewFact(e.id)}>Add</button>
          </div>`:r`<button type="button" class="text-xs text-muted hover:text-ink mt-1.5" @click=${()=>{this.editingField="newfact"}}>+ add detail</button>`}`}submitNewFact(e){const t=this.renderRoot.querySelector("#nf-label"),s=this.renderRoot.querySelector("#nf-value")?.value.trim();if(!s){this.editingField=null;return}this.post(`/api/circle/person/${e}/fact`,{value:s,label:t?.value.trim()||null}),this.editingField=null}renderDetailBody(e){return r`
      <div class="px-4 py-4 flex items-start gap-3">
        ${this.renderDetailAvatar(e)}
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <div class="text-lg font-semibold text-ink min-w-0">${this.editable("name",e.name,"text-lg font-semibold text-ink",t=>t&&void this.patchPerson(e.id,{name:t}))}</div>
            <div class="flex flex-wrap items-center justify-end gap-1 shrink-0 pt-1">${this.renderCirclePills(e)}</div>
          </div>
          <div class="text-sm text-muted">${this.editable("location",e.location,"text-sm text-muted",t=>void this.patchPerson(e.id,{location:t||null}),"+ add address")}</div>
          <div class="text-sm text-muted">${this.editable("title",e.title,"text-sm text-muted",t=>void this.patchPerson(e.id,{title:t||null}),"+ what they do")}</div>
          ${e.company||this.editingField==="company"?r`<div class="text-sm text-muted">${this.editable("company",e.company,"text-sm text-muted",t=>void this.patchPerson(e.id,{company:t||null}))}</div>`:c}
        </div>
      </div>

      ${this.isFollowingOnly(e)?c:r`<div class="px-4 pb-1">${this.renderKit(e)}</div>`}

      ${this.section("Action items",this.renderActions(e))}

      ${this.section("Notes",r`
        ${this.editingNote==="new"?this.renderNewNoteCard():c}
        ${e.notes.length===0&&this.editingNote!=="new"?r`<p class="text-xs text-muted italic">No notes yet.</p>`:c}
        ${e.notes.map(t=>this.renderNoteCard(e,t))}
      `,r`<button type="button" class="text-xs text-ink hover:underline" @click=${()=>{this.editingNote="new"}}>+ New note</button>`)}

      ${this.collapsibleSection("Details",this.detailsOpen,()=>{this.detailsOpen=!this.detailsOpen},r`
        <div class="mb-3">
          <span class="block text-[11px] text-muted mb-1">About</span>
          ${this.renderBio(e)}
        </div>
        ${this.renderDetailsList(e)}
        <div class="mt-4">
          <button type="button" class="text-xs text-muted/60 hover:text-red-500" @click=${()=>void this.removePerson(e)}>Remove contact</button>
        </div>
      `)}`}renderSettingsPanel(){return this.settingsOpen?r`
      <div class="fixed inset-0 z-30" @click=${()=>{this.settingsOpen=!1}}></div>
      <div class="absolute right-3 top-12 z-40 w-56 rounded-lg border border-line bg-bg shadow-lg p-2 text-sm" @click=${e=>e.stopPropagation()}>
        <div class="px-2 py-1 text-[11px] font-medium tracking-wide text-muted">Circles settings</div>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Import contacts · soon</button>
        <button type="button" class="w-full text-left px-2 py-1.5 rounded hover:bg-hover text-muted cursor-default">Manage circles · soon</button>
      </div>`:c}renderDetail(){const e=this.detail;return e?r`
      <header class="relative px-3 py-2.5 shrink-0 flex items-center justify-between gap-2">
        <button type="button" class="text-base text-ink hover:bg-hover flex items-center gap-1 px-2 py-1 -ml-1 rounded" @click=${()=>this.back()}>‹ All</button>
        <button type="button" class="text-muted hover:text-ink p-1.5 rounded hover:bg-hover" title="Settings" @click=${()=>{this.settingsOpen=!this.settingsOpen}}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </button>
        ${this.renderSettingsPanel()}
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto">
        ${this.renderDetailBody(e)}
      </div>`:r`<div class="flex-1 grid place-items-center text-muted text-sm">Loading…</div>`}async openReview(){try{const e=await fetch("/api/circle/pending");e.ok&&(this.pending=(await e.json()).pending)}catch{}this.view="review"}async confirmPending(e,t){await fetch(`/api/circle/pending/${e}/confirm`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({person_id:t})}),this.pending=this.pending.filter(i=>i.id!==e),await this.refresh(),this.pending.length===0&&(this.view="list")}async rejectPending(e){await this.del(`/api/circle/pending/${e}`),this.pending=this.pending.filter(t=>t.id!==e),this.pending.length===0&&(this.view="list")}renderReview(){return r`
      <header class="px-3 py-2.5 border-b border-line shrink-0 flex items-center gap-2">
        <button type="button" class="text-sm text-muted hover:text-ink flex items-center gap-1 px-1.5 py-1 rounded hover:bg-hover" @click=${()=>{this.view="list"}}>‹ All</button>
        <span class="text-sm text-ink font-medium">Confirm what I picked up</span>
      </header>
      <div class="flex-1 min-h-0 overflow-y-auto px-4 py-3">
        ${this.pending.length===0?r`<p class="text-sm text-muted">Nothing to confirm.</p>`:c}
        <ul class="space-y-3">${this.pending.map(e=>{const t=e.target_kind==="person",i=e.person_id==null&&!t;return r`
          <li class="border border-line rounded-lg p-3">
            ${t?r`<p class="text-sm font-medium text-ink mb-0.5">Add ${e.person_hint??"this person"} to your circle?</p>`:c}
            <p class="text-sm ${t?"text-muted":"text-ink"} mb-2">${e.suggestion}</p>
            ${i?r`
              <div class="flex items-center gap-1.5 mb-2">
                <span class="text-[10px] tracking-wide text-muted">Who?</span>
                <select id=${`pend-${e.id}`} class="flex-1 px-2 py-1 text-xs bg-surface border border-line rounded focus:outline-none focus:border-ink">
                  <option value="">pick a person…</option>
                  ${this.people.map(s=>r`<option value=${s.id}>${s.name}</option>`)}
                </select>
              </div>`:c}
            <div class="flex justify-end gap-2">
              <button type="button" class="text-xs px-2.5 py-1 text-muted hover:text-red-500" @click=${()=>void this.rejectPending(e.id)}>${t?"Not now":"No"}</button>
              <button type="button" class="text-xs px-3 py-1 rounded bg-ink text-bg hover:opacity-90" @click=${()=>{const s=this.renderRoot.querySelector(`#pend-${e.id}`),n=e.person_id??(s?.value?Number(s.value):null);if(i&&n==null){alert("Pick a person first.");return}this.confirmPending(e.id,n)}}>${t?"Add":"Yes"}</button>
            </div>
          </li>`})}</ul>
      </div>`}render(){return r`<div class="flex flex-col h-full">
      ${this.view==="detail"?this.renderDetail():this.view==="review"?this.renderReview():this.renderList()}
    </div>`}};Y([h()],G.prototype,"view",2);Y([h()],G.prototype,"circles",2);Y([h()],G.prototype,"people",2);Y([h()],G.prototype,"pendingCount",2);Y([h()],G.prototype,"loading",2);Y([h()],G.prototype,"filter",2);Y([h()],G.prototype,"selectedId",2);Y([h()],G.prototype,"detail",2);Y([h()],G.prototype,"adding",2);Y([h()],G.prototype,"pending",2);Y([h()],G.prototype,"draftName",2);Y([h()],G.prototype,"draftCircle",2);Y([h()],G.prototype,"editingNote",2);Y([h()],G.prototype,"creatingCircle",2);Y([h()],G.prototype,"editingField",2);Y([h()],G.prototype,"settingsOpen",2);Y([h()],G.prototype,"showCompletedActions",2);Y([h()],G.prototype,"detailsOpen",2);Y([h()],G.prototype,"expandedNotes",2);Y([h()],G.prototype,"photoMenuOpen",2);Y([W("#photo-file")],G.prototype,"photoInput",2);G=Y([k("circle-section")],G);var Fg=Object.defineProperty,jg=Object.getOwnPropertyDescriptor,ht=(e,t,i,s)=>{for(var n=s>1?void 0:s?jg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Fg(t,i,n),n};const Ds="/api/learn/practice",Bg=[{value:"understand",label:"Understand",icon:"lightbulb"},{value:"apply",label:"Apply",icon:"wrench"},{value:"rehearse",label:"Rehearse",icon:"mic"}],Et=e=>r`<sc-icon name=${"lucide-"+e} aria-hidden="true"></sc-icon>`;async function As(e,t){const i=await fetch(e,t&&{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),s=await i.json().catch(()=>null);if(!i.ok||!s)throw new Error(typeof s?.error=="string"?s.error:"Learn couldn't connect. Try again.");return s}let Ve=class extends S{constructor(){super(...arguments),this.recent=[],this.loading=!0,this.listFailed=!1,this.topic="",this.mode="understand",this.session=null,this.answer="",this.busy="",this.error=""}connectedCallback(){super.connectedCallback(),this.loadRecent()}async loadRecent(){this.loading=!0,this.listFailed=!1;try{const{sessions:e}=await As(Ds);this.recent=[...this.recent,...e.filter(t=>!this.recent.some(i=>i.id===t.id))].slice(0,30)}catch{this.listFailed=!0}finally{this.loading=!1}}async perform(e,t){if(!this.busy){this.error="",this.busy=e;try{await t()}catch(i){this.error=i instanceof Error?i.message:"Something went wrong. Try again."}finally{this.busy=""}}}focusTarget(e){this.updateComplete.then(()=>this.renderRoot.querySelector(e)?.focus())}showSession(e,t=!0){const i=this.session?.id!==e.id;this.session=e,i&&(this.answer=e.answer??e.exercise.starterJson??"",this.focusTarget(".lp-session-title")),t&&(this.recent=[e,...this.recent.filter(s=>s.id!==e.id)].slice(0,30))}create(e){!e&&!this.topic.trim()||this.perform("Preparing your exercise…",async()=>{const t=e?{previousId:e}:{topic:this.topic.trim(),mode:this.mode};this.showSession(await As(Ds,t))})}open(e){this.perform("Opening practice…",async()=>{this.showSession(await As(`${Ds}/${e}`),!1)})}checkAnswer(){const e=this.session;!e||!this.answer.trim()||this.perform(e.exercise.starterJson?"Running your payload…":"Reading your response…",async()=>{this.showSession(await As(`${Ds}/${e.id}`,{answer:this.answer.trim(),attempts:e.attempts}))})}home(){this.session=null,this.error="",this.focusTarget("#lp-home-title")}renderStatus(){return r`
      ${this.busy?r`<p class="lp-status" role="status">${this.busy}</p>`:c}
      ${this.error?r`<p class="lp-error" role="alert">${this.error}</p>`:c}
    `}renderHome(){const e=this.recent[0];return r`
      <section class="lp-home" aria-label="Practice">
        ${e?r`
          <button class="lp-resume" ?disabled=${!!this.busy} @click=${()=>this.open(e.id)}>
            ${Et("play")}
            <span><strong>Continue practicing</strong><small>${e.title}</small></span>
            ${Et("arrow-right")}
          </button>
        `:c}
        <form class="lp-new" @submit=${t=>{t.preventDefault(),this.create()}}>
          <h2 id="lp-home-title" tabindex="-1"><label for="lp-topic">What do you want to learn?</label></h2>
          <textarea id="lp-topic" .value=${this.topic} rows="5" maxlength=${Id}
            placeholder="Describe what you want to learn, what you already know, or what you’d like to be able to do."
            @input=${t=>{this.topic=t.target.value}} ?disabled=${!!this.busy}></textarea>
          <div class="lp-entry-actions">
            <fieldset class="lp-modes" ?disabled=${!!this.busy}>
              <legend class="sr-only">How do you want to practice?</legend>
              ${Bg.map(({value:t,label:i,icon:s})=>r`
                <label>${Et(s)}<input type="radio" name="practice-mode" .value=${t} .checked=${this.mode===t}
                  @change=${()=>{this.mode=t}}><span>${i}</span></label>
              `)}
            </fieldset>
            <button class="lp-primary" ?disabled=${!!this.busy||!this.topic.trim()}>Start practice ${Et("arrow-right")}</button>
          </div>
        </form>
        ${this.renderStatus()}
        ${this.loading?r`<p class="lp-status" role="status">Loading practice history…</p>`:c}
        ${this.listFailed?r`<button class="lp-quiet" @click=${this.loadRecent}>Retry loading your practice history</button>`:c}
        ${this.recent.length>1?r`
          <section class="lp-history" aria-label="Recent practice">
            <h3>Recent practice</h3>
            ${this.recent.slice(1).map(t=>r`
              <button class="lp-history-row" ?disabled=${!!this.busy} @click=${()=>this.open(t.id)}>
                <span><strong>${t.title}</strong><small>${t.topic}</small></span>${Et("chevron-right")}
              </button>
            `)}
          </section>
        `:c}
      </section>
    `}renderSession(e){const{exercise:t,feedback:i,topic:s}=e,n=s.length>100||s.includes(`
`),o=!!this.busy;return r`
      <div><button class="lp-quiet" ?disabled=${o} @click=${this.home}>${Et("arrow-left")} Practice</button></div>
      <section class="lp-work" aria-labelledby="lp-session-title">
        <header>
          ${n?c:r`<p class="lp-topic">${s}</p>`}
          <h2 id="lp-session-title" class="lp-session-title" tabindex="-1">${t.title}</h2>
          ${n?r`<details class="lp-detail lp-learning-goal"><summary>Learning goal</summary><p>${s}</p></details>`:c}
        </header>
        <form class="lp-prompt" @submit=${a=>{a.preventDefault(),this.checkAnswer()}}>
          <p>${t.prompt}</p>
          ${t.selfGuided?c:r`
            <details class="lp-detail">
              <summary>See an example</summary>
              <div class="chat-md">${V(wr(t.example))}</div>
            </details>
          `}
          <textarea id="lp-answer" class=${t.starterJson?"lp-json":""} aria-label="Answer" placeholder="Answer"
            rows=${t.starterJson?8:4} maxlength="6000" .value=${this.answer} ?readonly=${o}
            spellcheck=${t.starterJson?"false":"true"}
            @input=${a=>{this.answer=a.target.value}}></textarea>
          <div class="lp-answer-actions">
            <details class="lp-detail lp-hint">
              <summary>Hint</summary>
              <p>${t.hint}</p>
            </details>
            <button class="lp-primary" ?disabled=${!this.answer.trim()} aria-disabled=${o?"true":c}>
              ${t.starterJson?"Run payload":t.selfGuided?"Review":"Get feedback"} ${Et("arrow-right")}
            </button>
          </div>
        </form>
        <div class="lp-outcome">
          <div class="lp-feedback" role="status" aria-label=${t.starterJson?"Payload result":"Review"}>
            ${i?r`
              ${t.selfGuided?c:r`<p>${i.observation}</p>`}
              <p>${i.nextMove}</p>
            `:c}
          </div>
          ${i?r`
            <div class="lp-actions">
              <button class=${i.ready?"lp-primary":"lp-quiet"} ?disabled=${o}
                @click=${()=>this.create(e.id)}>Next exercise ${Et("arrow-right")}</button>
            </div>
          `:c}
          ${this.renderStatus()}
        </div>
      </section>
    `}render(){return r`
      <div class="lp-scroll">
        <div class="lp-card">
          ${this.session?this.renderSession(this.session):this.renderHome()}
        </div>
      </div>
    `}};ht([h()],Ve.prototype,"recent",2);ht([h()],Ve.prototype,"loading",2);ht([h()],Ve.prototype,"listFailed",2);ht([h()],Ve.prototype,"topic",2);ht([h()],Ve.prototype,"mode",2);ht([h()],Ve.prototype,"session",2);ht([h()],Ve.prototype,"answer",2);ht([h()],Ve.prototype,"busy",2);ht([h()],Ve.prototype,"error",2);Ve=ht([k("learn-section")],Ve);var Ug=Object.defineProperty,Hg=Object.getOwnPropertyDescriptor,Pr=(e,t,i,s)=>{for(var n=s>1?void 0:s?Hg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Ug(t,i,n),n};let dn=class extends S{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await me(()=>import("./been-to-section-SlrY-PH_.js"),__vite__mapDeps([11,6,7,8,12,9,13])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<been-to-section class="flex flex-col flex-1 min-h-0"></been-to-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load Been to. Retry</button>`:r`<span>Loading your map…</span>`}</div>${c}`}};Pr([h()],dn.prototype,"ready",2);Pr([h()],dn.prototype,"failed",2);dn=Pr([k("been-to-loader")],dn);var qg=Object.defineProperty,zg=Object.getOwnPropertyDescriptor,Ir=(e,t,i,s)=>{for(var n=s>1?void 0:s?zg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&qg(t,i,n),n};let hn=class extends S{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await me(()=>import("./about-section-CMyp1Ez7.js"),__vite__mapDeps([14,6,7,4,3,8,9,15])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<about-section class="flex flex-col flex-1 min-h-0"></about-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load About Serdar. Retry</button>`:r`<span>Loading…</span>`}</div>`}};Ir([h()],hn.prototype,"ready",2);Ir([h()],hn.prototype,"failed",2);hn=Ir([k("about-loader")],hn);var Kg=Object.defineProperty,Wg=Object.getOwnPropertyDescriptor,_r=(e,t,i,s)=>{for(var n=s>1?void 0:s?Wg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Kg(t,i,n),n};let un=class extends S{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await me(()=>import("./quran-section-4VAHjxD7.js"),__vite__mapDeps([16,6,7,8,17,9,18])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<quran-section class="flex flex-col flex-1 min-h-0"></quran-section>`:r`<div class="flex-1 grid place-items-center text-sm" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>Could not load the Quran. Retry</button>`:r`<span>Opening the Quran…</span>`}</div>`}};_r([h()],un.prototype,"ready",2);_r([h()],un.prototype,"failed",2);un=_r([k("quran-loader")],un);var Gg=Object.defineProperty,Vg=Object.getOwnPropertyDescriptor,Or=(e,t,i,s)=>{for(var n=s>1?void 0:s?Vg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Gg(t,i,n),n};let Ya=null,eo=null;const to=new Set,Ms={get:()=>Ya,set(e,t){Ya=e,t&&(eo=t);for(const i of to)i()},toggle:()=>eo?.toggle(),stop:()=>eo?.stop(),subscribe(e){return to.add(e),()=>to.delete(e)}};let pn=class extends S{constructor(){super(...arguments),this.compact=!1,this.tick=0,this.rerender=()=>{this.tick++}}connectedCallback(){super.connectedCallback(),this.off=Ms.subscribe(this.rerender)}disconnectedCallback(){this.off?.(),super.disconnectedCallback()}render(){const e=Ms.get();if(!e)return c;const t=e.paused?"Resume recitation":"Pause recitation",i=r`<button type="button" class="qnp-button" aria-label=${t} title=${t} @click=${()=>Ms.toggle()}>
      <sc-icon name=${e.paused?"lucide-play":"lucide-pause"}></sc-icon></button>`;return this.compact?r`<div class="qnp is-compact">${i}</div>`:r`<div class="qnp" role="group" aria-label="Quran recitation">
      <a class="qnp-label" href="#/tools/quran" title="Open the Quran">${At("quran")?r`<img src=${At("quran")} alt="" />`:c}<span>${e.label}</span></a>
      ${i}
      <button type="button" class="qnp-button" aria-label="Stop recitation" title="Stop recitation" @click=${()=>Ms.stop()}><sc-icon name="lucide-x"></sc-icon></button>
    </div>`}};Or([b({type:Boolean})],pn.prototype,"compact",2);Or([h()],pn.prototype,"tick",2);pn=Or([k("quran-now-playing")],pn);var Yg=Object.defineProperty,Qg=Object.getOwnPropertyDescriptor,ee=(e,t,i,s)=>{for(var n=s>1?void 0:s?Qg(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Yg(t,i,n),n};const Pn="h-8 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-colors duration-[120ms] disabled:opacity-50 disabled:pointer-events-none",ns=`${Pn} bg-ink text-surface hover:opacity-85`,Yo=`${Pn} bg-surface text-ink ring-1 ring-line shadow-card hover:bg-hover`,Jg=`${Pn} text-ink-2 hover:text-[#dc2626] hover:bg-[#dc2626]/10`,Xg=`${Pn} bg-[#dc2626] text-white hover:bg-[#b91c1c]`,Qa="h-9 w-full px-3 rounded-lg bg-surface text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink/40",io="inline-flex items-center gap-1.5 h-5 px-2 rounded-full text-xs font-medium shrink-0",mn=e=>e.name||e.login;function Lr(e){return new Date(e*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}function ld(e){if(!e)return"";const t=Math.floor((Date.now()/1e3-e)/60);return t<2?"Now":t<60?`${t}m ago`:t<1440?`${Math.floor(t/60)}h ago`:t<1440*7?`${Math.floor(t/1440)}d ago`:Lr(e)}async function cd(e,t,i){const s=await fetch(t,{method:e,headers:{"content-type":"application/json"},body:i===void 0?void 0:JSON.stringify(i)}),n=await s.json().catch(()=>({}));if(!s.ok||!n.member)throw new Error(n.error||"Something went wrong. Try again.");return{member:n.member}}const Zg=(e,t)=>cd("PATCH",`/api/members/${encodeURIComponent(e)}`,t).then(i=>i.member);function Ja(e){return r`<span class="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full bg-hover text-xs font-semibold text-ink">${(e||"?").slice(0,1).toUpperCase()}</span>`}let os=class extends S{constructor(){super(...arguments),this.data=null,this.failed=!1,this.showRemoved=!1}connectedCallback(){super.connectedCallback(),this.refresh()}async refresh(){try{const e=await fetch("/api/members");if(!e.ok)throw new Error(String(e.status));this.data=await e.json(),this.failed=!1}catch{this.failed=!this.data}}openAdd(){const e=document.createElement("member-add-dialog");e.signInUrl=this.data?.signInUrl||location.origin,e.addEventListener("member-changed",()=>void this.refresh()),document.body.append(e)}openMember(e){const t=document.createElement("member-dialog");t.member=e,t.signInUrl=this.data?.signInUrl||location.origin,t.addEventListener("member-changed",()=>void this.refresh()),document.body.append(t)}renderRow(e){const t=mn(e),i=e.status==="removed",s=!i&&!e.lastSeen,n=()=>this.openMember(e);return r`
      <tr
        class="group cursor-pointer hover:bg-hover focus-visible:bg-hover outline-none"
        tabindex="0"
        @click=${n}
        @keydown=${o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),n())}}
      >
        <td class="py-2.5 pr-3">
          <div class="flex items-center gap-3 min-w-0">
            ${Ja(t)}
            <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span class="text-sm text-ink truncate group-hover:underline underline-offset-2">${t}</span>
              ${e.name?r`<span class="text-sm text-ink truncate">${e.login}</span>`:c}
            </div>
            ${s?r`<span class="${io} bg-warn/12 text-warn"><span class="w-1.5 h-1.5 rounded-full bg-warn"></span>Not signed in yet</span>`:c}
            ${!i&&e.ai==="off"?r`<span class="${io} bg-ink/6 text-ink-2">AI off</span>`:c}
          </div>
        </td>
        <td class="py-2.5 text-sm text-muted text-right whitespace-nowrap">
          ${i?e.removedAt?Lr(e.removedAt):"":ld(e.lastSeen)}
        </td>
      </tr>
    `}renderTable(e,t){const i=this.data?.owner;return r`
      <div class="mana-card px-4">
        <table class="w-full sm:table-fixed">
          <colgroup><col class="sm:w-[75%]" /><col class="sm:w-[25%]" /></colgroup>
          <thead>
            <tr>
              <th class="pt-3.5 pb-2 text-left text-sm font-semibold text-ink-2">Name</th>
              <th class="pt-3.5 pb-2 text-right text-sm font-semibold text-ink-2">${t?"Last seen":"Removed"}</th>
            </tr>
          </thead>
          <tbody class="[&>tr>td]:border-t-[0.5px] [&>tr>td]:border-line">
            ${t&&i?r`<tr>
                  <td class="py-2.5 pr-3">
                    <div class="flex items-center gap-3 min-w-0">
                      ${Ja(i.name||i.login)}
                      <div class="min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                        <span class="text-sm text-ink truncate">${i.name||i.login}</span>
                        <span class="text-sm text-ink truncate">${i.login}</span>
                      </div>
                      <span class="${io} bg-ink/6 text-ink-2">You</span>
                    </div>
                  </td>
                  <td></td>
                </tr>`:c}
            ${e.map(s=>this.renderRow(s))}
          </tbody>
        </table>
      </div>
    `}render(){const e=this.data?.members??[],t=e.filter(s=>s.status==="active"),i=e.filter(s=>s.status==="removed");return r`
      <div class="flex-1 min-h-0 overflow-y-auto">
        <div class="mx-auto w-full max-w-[58rem] px-4 py-5 space-y-3">
          <div class="flex justify-end">
            <button type="button" class=${ns} @click=${()=>this.openAdd()}>
              <sc-icon name="lucide-plus" class="w-4 h-4"></sc-icon>Add member
            </button>
          </div>

          ${this.failed?r`<div class="mana-card px-4 py-3 text-sm text-ink">Couldn't load members. <button type="button" class="underline underline-offset-2" @click=${()=>void this.refresh()}>Try again</button></div>`:this.data?this.renderTable(t,!0):r`<div class="mana-card px-4 py-3"><div class="h-5 rounded bg-hover animate-pulse"></div></div>`}

          ${i.length?r`
                <button type="button" class="text-sm text-muted hover:text-ink px-1" @click=${()=>{this.showRemoved=!this.showRemoved}}>
                  ${this.showRemoved?"Hide removed":`Show ${i.length} removed`}
                </button>
                ${this.showRemoved?this.renderTable(i,!1):c}
              `:c}
        </div>
      </div>
    `}};ee([h()],os.prototype,"data",2);ee([h()],os.prototype,"failed",2);ee([h()],os.prototype,"showRemoved",2);os=ee([k("members-section")],os);let rt=class extends S{constructor(){super(...arguments),this.signInUrl="",this.email="",this.name="",this.ai=!0,this.busy=!1,this.error="",this.added=null,this.copied=!1}close(){this.busy||this.remove()}firstUpdated(){requestAnimationFrame(()=>this.querySelector("input[name=email]")?.focus())}async submit(){if(!(this.busy||!this.email.trim())){this.busy=!0,this.error="";try{const{member:e}=await cd("POST","/api/members",{email:this.email,name:this.name,ai:this.ai?"on":"off"});this.added=e,this.dispatchEvent(new CustomEvent("member-changed"))}catch(e){this.error=e instanceof Error?e.message:String(e)}finally{this.busy=!1}}}async copyUrl(){try{await navigator.clipboard.writeText(this.signInUrl),this.copied=!0,setTimeout(()=>{this.copied=!1},2e3)}catch{}}renderAdded(e){const t=this.signInUrl.replace(/^https?:\/\//,"");return r`<sc-dialog label="${mn(e)} can sign in now" open @sc-hide=${this.close}>
      <div class="space-y-3 text-sm text-ink">
        <p>Send them this link. They sign in with the Google account for <span class="font-medium">${e.login}</span>.</p>
        <div class="flex items-center gap-2">
          <span class="flex-1 min-w-0 h-9 px-3 inline-flex items-center rounded-lg bg-hover truncate">${t}</span>
          <button type="button" class=${Yo} @click=${()=>void this.copyUrl()}>
            <sc-icon name="lucide-${this.copied?"check":"copy"}" class="w-4 h-4"></sc-icon>${this.copied?"Copied":"Copy"}
          </button>
        </div>
      </div>
      <div slot="footer" class="flex justify-end">
        <button type="button" class=${ns} @click=${()=>this.close()}>Done</button>
      </div>
    </sc-dialog>`}render(){if(this.added)return this.renderAdded(this.added);const e=t=>{t.key==="Enter"&&(t.preventDefault(),this.submit())};return r`<sc-dialog label="Add member" open @sc-hide=${this.close}>
      <div class="space-y-4">
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Email</span>
          <input name="email" type="email" autocomplete="off" placeholder="name@gmail.com" class=${Qa}
            .value=${this.email} @input=${t=>{this.email=t.target.value,this.error=""}} @keydown=${e} />
        </label>
        <label class="block space-y-1.5">
          <span class="text-sm font-medium text-ink-2">Name</span>
          <input name="name" type="text" autocomplete="off" placeholder="Optional" class=${Qa}
            .value=${this.name} @input=${t=>{this.name=t.target.value}} @keydown=${e} />
        </label>
        <div class="flex items-center justify-between gap-4">
          <span class="text-sm text-ink">Uses your AI subscription</span>
          <sc-toggle .checked=${this.ai} @sc-change=${t=>{this.ai=t.detail.checked}}></sc-toggle>
        </div>
        ${this.error?r`<p class="text-sm text-[#dc2626]">${this.error}</p>`:c}
      </div>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Yo} @click=${()=>this.close()}>Cancel</button>
        <button type="button" class=${ns} ?disabled=${this.busy||!this.email.trim()} @click=${()=>void this.submit()}>
          ${this.busy?"Adding…":"Add member"}
        </button>
      </div>
    </sc-dialog>`}};ee([b({attribute:!1})],rt.prototype,"signInUrl",2);ee([h()],rt.prototype,"email",2);ee([h()],rt.prototype,"name",2);ee([h()],rt.prototype,"ai",2);ee([h()],rt.prototype,"busy",2);ee([h()],rt.prototype,"error",2);ee([h()],rt.prototype,"added",2);ee([h()],rt.prototype,"copied",2);rt=ee([k("member-add-dialog")],rt);let Ft=class extends S{constructor(){super(...arguments),this.member=null,this.signInUrl="",this.saving=!1,this.saved=!1,this.error="",this.confirming=!1}close(){this.saving||this.remove()}async save(e){if(!this.member)return!1;this.saving=!0,this.error="";try{return this.member=await Zg(this.member.login,e),this.saved=!0,setTimeout(()=>{this.saved=!1},1500),this.dispatchEvent(new CustomEvent("member-changed")),!0}catch(t){return this.error=t instanceof Error?t.message:String(t),!1}finally{this.saving=!1}}saveName(e){const i=e.target.value.trim().replace(/\s+/g," ");!this.member||i===this.member.name||this.save({name:i})}renderConfirm(e){const t=mn(e);return r`<sc-dialog label="Remove ${t}?" open @sc-hide=${()=>{this.confirming=!1}}>
      <p class="text-sm text-ink leading-relaxed">${t} won't be able to sign in on any device. Their notes, goals and chats stay, and adding them back restores everything.</p>
      <div slot="footer" class="flex justify-end gap-2">
        <button type="button" class=${Yo} autofocus @click=${()=>{this.confirming=!1}}>Cancel</button>
        <button type="button" class=${Xg} ?disabled=${this.saving}
          @click=${async()=>{await this.save({status:"removed"})&&this.remove()}}>
          ${this.saving?"Removing…":"Remove access"}
        </button>
      </div>
    </sc-dialog>`}render(){const e=this.member;if(!e)return c;if(this.confirming)return this.renderConfirm(e);const t=e.status==="removed",i=e.lastSeen?`${ld(e.lastSeen)}${e.lastDoor?` via ${e.lastDoor==="google"?"Google":"Tailscale"}`:""}`:"";return r`<sc-dialog label=${mn(e)} open @sc-hide=${this.close}>
      <div class="space-y-4">
        <dl class="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-3 items-center text-sm">
          <dt class="text-ink-2">Name</dt>
          <dd>
            <input type="text" placeholder="Add a name"
              class="w-full h-8 -mx-2 px-2 rounded-lg bg-transparent text-ink ring-0 hover:ring-1 hover:ring-line focus:ring-2 focus:ring-ink/40 focus:bg-surface focus:outline-none placeholder:text-muted"
              .value=${e.name} ?disabled=${t}
              @blur=${s=>this.saveName(s)}
              @keydown=${s=>{s.key==="Enter"&&s.target.blur()}} />
          </dd>
          <dt class="text-ink-2">Email</dt>
          <dd class="text-ink truncate">${e.login}</dd>
          ${t?c:r`<dt class="text-ink-2">AI</dt>
                <dd class="flex items-center justify-between gap-3">
                  <span class="text-ink">Uses your AI subscription</span>
                  <sc-toggle .checked=${e.ai==="on"} ?disabled=${this.saving}
                    @sc-change=${s=>void this.save({ai:s.detail.checked?"on":"off"})}></sc-toggle>
                </dd>`}
          <dt class="text-ink-2">Last seen</dt>
          <dd class=${i?"text-ink":"text-muted"}>${i||"Not signed in yet"}</dd>
          <dt class="text-ink-2">${t?"Removed":"Added"}</dt>
          <dd class="text-ink">${Lr(t&&e.removedAt?e.removedAt:e.addedAt)}</dd>
        </dl>
        ${this.error?r`<p class="text-sm text-[#dc2626]">${this.error}</p>`:c}
      </div>
      <div slot="footer" class="w-full flex items-center justify-between gap-2">
        ${t?r`<span></span>`:r`<button type="button" class=${Jg} @click=${()=>{this.confirming=!0}}>Remove access</button>`}
        <div class="flex items-center gap-3">
          <span class="text-sm text-muted" aria-live="polite">${this.saving?"Saving…":this.saved?"Saved":""}</span>
          ${t?r`<button type="button" class=${ns} ?disabled=${this.saving}
                @click=${async()=>{await this.save({status:"active"})&&this.remove()}}>Restore access</button>`:r`<button type="button" class=${ns} @click=${()=>this.close()}>Done</button>`}
        </div>
      </div>
    </sc-dialog>`}};ee([b({attribute:!1})],Ft.prototype,"member",2);ee([b({attribute:!1})],Ft.prototype,"signInUrl",2);ee([h()],Ft.prototype,"saving",2);ee([h()],Ft.prototype,"saved",2);ee([h()],Ft.prototype,"error",2);ee([h()],Ft.prototype,"confirming",2);Ft=ee([k("member-dialog")],Ft);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Qo extends Ed{}Qo.directiveName="unsafeSVG",Qo.resultType=2;const eb=rs(Qo),tb=3,so=600,no=1200,Jo=3e3,Xa=80,Xo=1250,ib=[/\bdelv(e|es|ing)\b/i,/\btapestry\b/i,/\btestament to\b/i,/\b(ever-evolving|fast-paced)\b/i,/\bin today'?s\b/i,/\bgame[- ]?changer\b/i,/\bunlock(s|ing)?\b/i,/\bunleash/i,/\belevate(s|d)?\b/i,/\bseamless(ly)?\b/i,/\brobust\b/i,/\bleverag(e|es|ing)\b/i,/\bharness(es|ing)?\b/i,/\bpivotal\b/i,/\bembark/i,/\brevolutioni[sz]e/i,/\bcutting-edge\b/i,/\bsynerg/i,/\bsupercharge/i,/\bnavigat(e|ing) the\b/i,/\brealm\b/i,/\bhere'?s the thing\b/i,/\blet that sink in\b/i,/\b(it'?s|this is|that'?s) not (just|only|about) [^.\n]{1,50}[,;:]\s*(it'?s|but|this is)\b/i,/\bunpopular opinion\b/i,/\bhot take\b/i,/\bplot twist\b/i,/^the result\?/im,/\bnobody (talks|tells you) about\b/i,/\bwhat nobody tells you\b/i,/\btoday years old\b/i,/\b(thrilled|humbled) to (announce|share)\b/i,/\bread that again\b/i,/\bbuckle up\b/i,/\blet me explain\b/i,/\bthat'?s it\. that'?s the post\b/i,/(^|\n)\s*(agree|thoughts)\?\s*$/i,/\brepost\s*♻/i,/\bfollow me for more\b/i,/\bin der heutigen\b/i,/\bnahtlos/i,/\bbahnbrechend/i,/\brevolutionier/i,/\bgamechanger\b/i];function sb(e){const t=[];for(const i of ib){const s=e.match(i);s&&t.push(s[0])}return t}const Za=/https?:\/\/|\bwww\.[a-z]/i;function dd({body:e,firstComment:t,hasImage:i}){const s=[],n=e.trim(),o=n.length,a=n.split(`
`).find(m=>m.trim())??"";s.push(a.length<=Xa?{key:"hook",kind:"reach",level:"pass",label:'Opening line lands before "see more"'}:{key:"hook",kind:"reach",level:"warn",label:`Opening line is ${a.length} characters`,detail:`Under ${Xa} so it lands before "see more" on a phone.`}),o>Jo?s.push({key:"length",level:"fail",label:`${o} characters, over LinkedIn's ${Jo}`}):o<so?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the short side`,detail:`Posts that do well run ${so}-${no}.`}):o>no?s.push({key:"length",kind:"style",level:"warn",label:`${o} characters, on the long side`,detail:`Posts that do well run ${so}-${no}.`}):s.push({key:"length",kind:"style",level:"pass",label:`${o} characters`});const l=(t??"").trim();Za.test(n)?s.push({key:"link",kind:"reach",level:"warn",label:"Link in the post",detail:"A link in the body costs 11-36% of reach. Move it to the first comment."}):s.push({key:"link",kind:"reach",level:"pass",label:Za.test(l)?"The link goes in the first comment":"No link in the post"}),i!==void 0&&s.push(i?{key:"image",kind:"reach",level:"pass",label:"Has an image"}:{key:"image",kind:"reach",level:"warn",label:"No image",detail:"Posts with an image stop the scroll more often than text alone."}),l.length>Xo&&s.push({key:"comment",level:"fail",label:`First comment is ${l.length} characters, over LinkedIn's ${Xo}`});const d=n.match(/(^|\s)#[\p{L}\d_]+/gu)??[];d.length>3&&s.push({key:"hashtags",kind:"style",level:"warn",label:`${d.length} hashtags`,detail:"Three at most; LinkedIn treats them as a nice-to-have."});const u=(n.match(/—| – /g)??[]).length;u&&s.push({key:"dashes",kind:"style",level:"warn",label:`${u} em dash${u===1?"":"es"}`,detail:"A strong AI tell. Use a full stop or a comma."});const p=sb(n);return p.length&&s.push({key:"ai",kind:"style",level:"warn",label:"Sounds machine-written in places",detail:p.join(", ")}),s}function nb(e,t){return dd({body:e,firstComment:t}).filter(s=>s.level==="fail").map(s=>s.key==="numbers"&&s.detail?`${s.label}: ${s.detail}`:s.label)}var ob=Object.defineProperty,rb=Object.getOwnPropertyDescriptor,ut=(e,t,i,s)=>{for(var n=s>1?void 0:s?rb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&ob(t,i,n),n};let el=null;function ab(){return el??=fetch("/api/me").then(e=>e.ok?e.json():null).catch(()=>null),el}const tl="publisher.li_headline",lb='-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Fira Sans", Ubuntu, Oxygen, Cantarell, "Droid Sans", "Apple Color Emoji", "Segoe UI Emoji", Helvetica, Arial, sans-serif',il="rgba(0,0,0,.9)",Dt="rgba(0,0,0,.6)",Ps={like:zt`<path d="M7 10v11H3V10h4Zm2 10.5V10.2l4.6-7.2c.3-.4.8-.6 1.3-.4 1 .3 1.6 1.3 1.4 2.3L15.5 9H20a2 2 0 0 1 2 2.3l-1.3 7.6A2.5 2.5 0 0 1 18.2 21H10a1 1 0 0 1-1-.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,comment:zt`<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 9.5h10M7 12.5h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,repost:zt`<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,send:zt`<path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Zm-11 10 4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`,more:zt`<circle cx="5" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="19" cy="12" r="1.8" fill="currentColor"/>`,globe:zt`<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.7 3.8 2.7 6.2S9.8 12.5 8 14.2C6.2 12.5 5.3 10.4 5.3 8S6.2 3.5 8 1.8Z" fill="none" stroke="currentColor" stroke-width="1.2"/>`};let Ye=class extends S{constructor(){super(...arguments),this.text="",this.mode="mobile",this.imageUrl=null,this.authorName=null,this.expanded=!1,this.truncated=!1,this.me=null,this.editingHeadline=!1,this.headline=f.getState().settings[tl]??""}connectedCallback(){super.connectedCallback(),ab().then(e=>{this.me=e})}willUpdate(e){e.has("mode")&&(this.expanded=!1)}updated(){const e=this.querySelector("[data-li-text]"),t=!!e&&!this.expanded&&e.scrollHeight>e.clientHeight+1;t!==this.truncated&&!this.expanded&&(this.truncated=t)}async saveHeadline(e){this.editingHeadline=!1;const t=e.trim();if(t!==this.headline){this.headline=t;try{await f.getState().setSetting(tl,t)}catch{}}}renderHeadline(e){return this.editingHeadline?r`<input type="text" class="block w-full px-1 -mx-1 rounded border outline-none" style="font-size:${e};line-height:16px;color:${il};border-color:rgba(0,0,0,.3);background:#fff"
        aria-label="Your LinkedIn headline" placeholder="Your headline, as it shows on LinkedIn" .value=${this.headline}
        @keydown=${t=>{t.key==="Enter"&&this.saveHeadline(t.target.value),t.key==="Escape"&&(this.editingHeadline=!1)}}
        @blur=${t=>void this.saveHeadline(t.target.value)} />`:r`<button type="button" class="block w-full text-left truncate hover:underline" style="font-size:${e};line-height:16px;color:${Dt}"
      title="Your headline on LinkedIn. Click to change it."
      @click=${()=>{this.editingHeadline=!0,this.updateComplete.then(()=>this.querySelector("input[aria-label='Your LinkedIn headline']")?.focus())}}
      >${this.headline||r`<span style="font-style:italic">Add your LinkedIn headline</span>`}</button>`}render(){const e=f.getState().settings,t=this.me,i=(t?e[`user:${t.login}:profile_pic_url`]:"")||(t?.role==="owner"?e["cockpit.profile_pic_url"]:"")||t?.profilePic||"",s=this.authorName||t?.displayName||"You",n=this.mode==="mobile",o=this.expanded?"":`display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${tb};overflow:hidden;`,a=n?"...more":"…more",l=[["like","Like"],["comment","Comment"],["repost","Repost"],["send","Send"]],d=r`
      <div style="background:#fff;color:${il};font-family:${lb};${n?"":"border-radius:8px;box-shadow:0 0 0 1px rgba(140,140,140,.2);"}overflow:hidden;">
        <div class="flex gap-2" style="padding:12px 16px 0 16px;">
          <span class="shrink-0 rounded-full overflow-hidden grid place-items-center font-semibold" style="width:48px;height:48px;background:#e9e5df;color:${Dt};font-size:18px">
            ${i?r`<img src=${i} alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" />`:s.slice(0,1)}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block truncate" style="font-size:14px;line-height:20px;font-weight:600">${s}<span style="font-weight:400;color:${Dt}"> • You</span></span>
            ${this.renderHeadline("12px")}
            <span class="flex items-center gap-1" style="font-size:12px;line-height:16px;color:${Dt}">now •
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">${Ps.globe}</svg></span>
          </span>
          <svg viewBox="0 0 24 24" width="24" height="24" class="shrink-0" style="color:${Dt}" aria-hidden="true">${Ps.more}</svg>
        </div>
        <div class="relative" style="margin:8px 16px 0 16px;">
          <div data-li-text class="whitespace-pre-wrap break-words" style="font-size:14px;line-height:20px;${o}">${this.text}</div>
          ${this.truncated&&!this.expanded?r`<button type="button" class="absolute right-0 bottom-0 hover:underline" style="font-size:14px;line-height:20px;color:${Dt};background:#fff;padding-left:6px;box-shadow:-12px 0 8px #fff"
                @click=${()=>{this.expanded=!0}}>${a}</button>`:c}
        </div>
        ${this.expanded&&this.truncated?r`<button type="button" class="hover:underline" style="margin:2px 16px 0 16px;font-size:12px;color:${Dt}" @click=${()=>{this.expanded=!1}}>show less</button>`:c}
        ${this.imageUrl?r`<img src=${this.imageUrl} alt="" class="w-full block" style="margin-top:8px" />`:r`<div style="height:8px"></div>`}
        <div style="margin:0 ${n?16:12}px;border-top:1px solid rgba(0,0,0,.08)"></div>
        <div class="flex ${n?"justify-between":"justify-around"}" style="padding:${n?"6px 20px 10px":"4px 8px"};color:${Dt}">
          ${l.map(([u,p])=>n?r`<span class="flex flex-col items-center gap-0.5" style="font-size:12px;line-height:16px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${Ps[u]}</svg>${p}</span>`:r`<span class="flex items-center gap-1.5 rounded" style="padding:10px 8px;font-size:14px;line-height:20px;font-weight:600">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${Ps[u]}</svg>${p}</span>`)}
        </div>
      </div>`;return n?r`<div class="mx-auto" style="width:390px;max-width:100%;background:#f4f2ee;padding:8px 0;border-radius:12px;overflow:hidden">${d}</div>`:r`<div class="mx-auto" style="width:555px;max-width:100%">${d}</div>`}};ut([b()],Ye.prototype,"text",2);ut([b()],Ye.prototype,"mode",2);ut([b()],Ye.prototype,"imageUrl",2);ut([b()],Ye.prototype,"authorName",2);ut([h()],Ye.prototype,"expanded",2);ut([h()],Ye.prototype,"truncated",2);ut([h()],Ye.prototype,"me",2);ut([h()],Ye.prototype,"editingHeadline",2);ut([h()],Ye.prototype,"headline",2);Ye=ut([k("linkedin-preview")],Ye);function U(e,t,i={}){e.dispatchEvent(new CustomEvent("publisher-toast",{detail:{text:t,...i},bubbles:!0,composed:!0}))}function It(e,t){return new Promise(i=>{const s={...t,resolve:i};e.dispatchEvent(new CustomEvent("publisher-confirm",{detail:s,bubbles:!0,composed:!0})),s.handled||i(!1)})}const cb=e=>new Date(e*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"});var db=Object.defineProperty,hb=Object.getOwnPropertyDescriptor,F=(e,t,i,s)=>{for(var n=s>1?void 0:s?hb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&db(t,i,n),n};const yi=(e,t)=>{if(!e)return t;try{return JSON.parse(e)}catch{return t}},ub=1500,oo=(e,t,i,s,n,o,a)=>JSON.stringify([e.trim(),t,[...i].sort((l,d)=>l-d),s,n.trim(),o,a.trim()]),pb={pass:r`<span class="text-accent">✓</span>`,warn:r`<span class="text-amber-500">!</span>`,fail:r`<span class="text-red-600">✕</span>`};let _=class extends S{constructor(){super(...arguments),this.draft=null,this.topics=[],this.defaultTopicId=null,this.linkedinConnected=!1,this.webhookConfigured=!1,this.twoCol=!0,this.defaultScheduleAt=null,this.aiWriting=!1,this.improving=!1,this.aiError="",this.backLabel="Drafts",this.authorName=null,this.body="",this.pillar="story",this.aiAngle="",this.commentOpen=!1,this.verticalId=null,this.proofIds=[],this.hooks=[],this.firstComment="",this.questions=[],this.answers={},this.fixing=!1,this.fixResult=null,this.dirty=!1,this.saveState="idle",this.posting=!1,this.proofs=[],this.mode="mobile",this.postMenu=!1,this.scheduleAt="",this.copiedFor=null,this.leaveBlocked=!1,this.loadedFor=null,this.draftId=null,this.editSeq=0,this.inflight=null,this.autosaveTimer=null,this.synced="",this.superseded=new Set,this.beforeFix=null,this.onVisibility=()=>{document.visibilityState==="hidden"&&this.dirty&&this.flush()},this.onPublisherReference=e=>{const t=e.detail?.text;if(!t)return;const i=Tc(this.body,t),s=this.renderRoot.querySelector("textarea[data-draft-body]");!i||!s||(s.focus({preventScroll:!0}),s.setSelectionRange(i.start,i.end,"forward"),this.scrollReferenceIntoView(s,i.start))},this.menuHost=null,this.menuAnchor=null,this.closeMenu=()=>{this.postMenu=!1},this.onMenuPress=e=>{const t=e.target;t&&(this.menuHost?.contains(t)||this.menuAnchor?.contains(t))||(this.postMenu=!1)},this.onMenuKey=e=>{e.key==="Escape"&&(e.stopPropagation(),this.postMenu=!1,this.menuAnchor?.focus())},this.onMenuScroll=e=>{const t=e.target;t instanceof Node&&this.menuHost?.contains(t)||this.menuHost?.contains(document.activeElement)||(this.postMenu=!1)}}connectedCallback(){super.connectedCallback(),this.loadProofs(),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("publisher-reference",this.onPublisherReference)}disconnectedCallback(){super.disconnectedCallback(),this.removeMenu(),document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("publisher-reference",this.onPublisherReference),this.dirty&&this.flush()}scrollReferenceIntoView(e,t){const i=getComputedStyle(e),s=document.createElement("div");s.style.cssText=["position:fixed","left:-10000px","top:0","visibility:hidden","pointer-events:none",`box-sizing:${i.boxSizing}`,`width:${e.getBoundingClientRect().width}px`,`padding:${i.padding}`,`border:${i.border}`,`font:${i.font}`,`letter-spacing:${i.letterSpacing}`,`line-height:${i.lineHeight}`,"white-space:pre-wrap","overflow-wrap:break-word","word-break:break-word"].join(";"),s.append(document.createTextNode(e.value.slice(0,t)));const n=document.createElement("span");n.textContent="​",s.append(n),document.body.append(s);const o=n.offsetTop;s.remove();let a=e.parentElement;for(;a;){const d=getComputedStyle(a).overflowY;if((d==="auto"||d==="scroll")&&a.scrollHeight>a.clientHeight)break;a=a.parentElement}if(!a){e.scrollIntoView({behavior:"smooth",block:"center"});return}const l=e.getBoundingClientRect().top-a.getBoundingClientRect().top+a.scrollTop;a.scrollTo({top:Math.max(0,l+o-a.clientHeight*.32),behavior:"smooth"})}willUpdate(e){if(!e.has("draft"))return;const t=this.draft,i=t?.id??this.draftId??"new";if(i!==this.loadedFor){this.loadedFor=i,this.draftId=t?.id??null,this.body=t?.body??"",this.pillar=t?.pillar??"story",this.aiAngle=t?.source_note??"",this.commentOpen=!1,this.verticalId=t?.vertical_id??this.defaultTopicId??this.topics[0]?.id??null,this.proofIds=yi(t?.proof_ids??null,[]),this.hooks=yi(t?.hooks??null,[]),this.firstComment=t?.first_comment??"",this.questions=yi(t?.questions??null,[]),this.answers={},this.fixResult=null,this.beforeFix=null,this.dirty=!1,this.saveState="idle",this.leaveBlocked=!1,this.superseded.clear(),this.synced=t?oo(t.body,t.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle):"";return}if(!t)return;const s=yi(t.proof_ids,[]),n=yi(t.hooks,[]),o=yi(t.questions??null,[]),a=oo(t.body,t.pillar,s,n,t.first_comment??"",o,t.source_note??"");a===this.synced||this.superseded.has(a)||this.dirty||this.inflight||this.fixing||(t.body!==this.body&&(this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.fixResult={reply:"Changed from chat.",changes:[],warnings:[]}),this.aiAngle=t.source_note??"",this.body=t.body,this.pillar=t.pillar,this.proofIds=s,this.hooks=n,this.firstComment=t.first_comment??"",this.questions=o,this.synced=a)}async loadProofs(){try{const e=await fetch("/api/publisher/proofs");e.ok&&(this.proofs=(await e.json()).proofs.filter(t=>t.status==="active"))}catch{}}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get linkedProofs(){return this.proofs.filter(e=>this.proofIds.includes(e.id))}get checks(){return dd({body:this.body,proofs:this.linkedProofs,firstComment:this.firstComment,hasImage:this.draftId!=null?!!this.draft?.image_url:void 0})}touched(){this.editSeq++,this.dirty=!0,this.leaveBlocked=!1,this.autosaveTimer&&clearTimeout(this.autosaveTimer),this.autosaveTimer=setTimeout(()=>{this.autosaveTimer=null,this.autosave()},ub)}async autosave(){const e=this.draftId!=null&&this.dirty;await this.flush()&&e&&!this.dirty&&U(this,"Saved")}edit(e){this.body=e,this.fixResult=null,this.beforeFix=null,this.touched()}async fix(e=[]){if(this.fixing||!this.body.trim())return;if(!await this.flush()||this.draftId==null){U(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const t=this.draftId,i=this.body;this.fixing=!0;try{const s=await this.patch(t,{action:"fix",...e.length?{answers:e}:{}}),n=await s.json().catch(()=>({}));if(!s.ok||typeof n.body!="string"){U(this,n.error||"Mana's rewrite didn't come back. Try again.",{tone:"error"});return}if(this.draftId!==t||this.body!==i)return;this.beforeFix={body:this.body,hooks:this.hooks,pillar:this.pillar,questions:this.questions},this.body=n.body,this.hooks=n.hooks??[],n.format&&(!this.draft||this.draft.status==="draft"||this.draft.status==="approved")&&(this.pillar=n.format),this.questions=n.questions??[],this.answers={},this.fixResult={reply:n.reply??"",changes:n.changes??[],warnings:n.warnings??[]},this.touched(),await this.flush()&&this.emit("improved",{id:t,image:n.image??""})}catch{U(this,"No answer from the cockpit. Try again.",{tone:"error"})}finally{this.fixing=!1}}undoFix(){const e=this.beforeFix;e&&(this.body=e.body,this.hooks=e.hooks,this.pillar=e.pillar,this.questions=e.questions,this.beforeFix=null,this.fixResult=null,this.touched(),U(this,"Back to the version before Fix it"))}addAnswers(){const e=this.questions.map((t,i)=>({question:t,answer:(this.answers[i]??"").trim()})).filter(t=>t.answer);e.length&&this.fix(e)}dismissQuestions(){this.questions=[],this.answers={},this.touched()}swapHook(e){const t=this.body.split(`
`),i=t.findIndex(o=>o.trim()),s=i>=0?t[i]:"";i>=0?t[i]=e:t.unshift(e),this.body=t.join(`
`);const n=this.hooks.filter(o=>o!==e);this.hooks=s.trim()?[s,...n].slice(0,3):n,this.touched()}async flush(){for(this.autosaveTimer&&(clearTimeout(this.autosaveTimer),this.autosaveTimer=null);this.inflight;)await this.inflight;if(!this.dirty)return!0;this.inflight=this.saveOnce();try{return await this.inflight}finally{this.inflight=null}}async saveOnce(){const e=this.editSeq,t=this.body.trim();if(!t||this.verticalId==null)return!0;const i=oo(t,this.pillar,this.proofIds,this.hooks,this.firstComment,this.questions,this.aiAngle),s={body:t,source_note:this.aiAngle.trim()||null,pillar:this.pillar,proof_ids:this.proofIds,hooks:this.hooks,first_comment:this.firstComment.trim(),questions:this.questions};this.saveState="saving";try{const n=this.draftId==null,o=n?await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify({verticalId:this.verticalId,...s})}):await fetch(`/api/publisher/drafts/${this.draftId}`,{method:"PATCH",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify(s)});if(!o.ok)throw new Error(String(o.status));if(n){const{id:a}=await o.json();this.draftId=a,this.loadedFor=a}return this.synced&&this.synced!==i&&this.superseded.add(this.synced),this.synced=i,this.editSeq===e&&(this.dirty=!1),this.saveState="idle",n&&(this.emit("opened",{id:this.draftId}),this.emit("changed")),!0}catch{return this.saveState="error",!1}}async beforeClose(){return await this.flush()||this.leaveBlocked?!0:(this.leaveBlocked=!0,!1)}get blockers(){return nb(this.body,this.firstComment)}patch(e,t){return fetch(`/api/publisher/drafts/${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}async act(e,t){this.postMenu=!1;const i=this.blockers;if(e==="publish"){if(i.length){await It(this,{title:"This post can't go out yet",body:"Fix these first:",items:i});return}if(!await It(this,{title:this.linkedinConnected?"Post to LinkedIn now?":"Post through n8n now?",body:this.linkedinConnected?"It goes out as soon as you confirm, with its image and first comment.":"The n8n webhook posts the text only, without the image.",confirm:"Post now",tone:"primary"}))return}if(e==="schedule"&&i.length&&!await It(this,{title:"Some checks still fail",body:"It's scheduled, but it won't post until these are fixed:",items:i,confirm:"Schedule anyway",tone:"warning"}))return;if(!await this.flush()||this.draftId==null){U(this,"Couldn't save the post first. Try again.",{tone:"error"});return}const s=this.draftId,n={status:this.draft?.status??"draft",scheduledAt:this.draft?.scheduled_at??null};this.postMenu=!1,e==="publish"&&(this.posting=!0);let o;try{o=await this.patch(s,{action:e,...t?{at:t}:{}})}catch{this.posting=!1,U(this,"No answer from the cockpit. Check Published before trying again.",{tone:"error"}),this.emit("changed");return}this.posting=!1;const a=await o.json().catch(()=>({}));if(!o.ok){a.reasons?.length?await It(this,{title:a.error??"Not posted",items:a.reasons}):U(this,a.error||"That didn't work. Try again.",{tone:"error"}),this.emit("changed");return}const l=this.closest("publisher-section"),d={label:"Undo",run:()=>void this.restore(l,s,n)};e==="schedule"&&t?(U(this,`Scheduled for ${cb(t)}`,{action:d}),this.emit("moved",{stage:"scheduled"})):e==="publish"?a.status==="posted"?(U(this,a.commentError?"Posted. The first comment didn't go up; the notification has it.":"Posted to LinkedIn"),this.emit("moved",{stage:"posted"})):(U(this,"Mana can't post it. Copy it to LinkedIn by hand, then tap I posted it."),this.emit("changed")):e==="discard"?(U(this,"Draft deleted",{action:d}),this.emit("moved",{stage:"draft"})):e==="mark-posted"?(U(this,"Marked as posted"),this.emit("moved",{stage:"posted"})):this.emit("changed")}async restore(e,t,i){const s=i.scheduledAt?{action:"schedule",at:i.scheduledAt}:{action:"reopen"},n=await this.patch(t,s),o=i.scheduledAt?"scheduled":"draft",a=e??this;n.ok||U(a,(await n.json().catch(()=>({}))).error||"Couldn't undo that.",{tone:"error"}),a.dispatchEvent(new CustomEvent("publisher-refresh",{detail:{stage:n.ok?o:void 0},bubbles:!0,composed:!0}))}openPostMenu(e){if(this.menuAnchor=e.currentTarget,!this.scheduleAt){const t=this.defaultScheduleAt&&this.defaultScheduleAt*1e3>Date.now()+6e4?new Date(this.defaultScheduleAt*1e3):null,i=t??new Date(Date.now()+864e5);t||i.setHours(9,0,0,0);const s=n=>String(n).padStart(2,"0");this.scheduleAt=`${i.getFullYear()}-${s(i.getMonth()+1)}-${s(i.getDate())}T${s(i.getHours())}:${s(i.getMinutes())}`}this.postMenu=!this.postMenu}updated(){this.renderRoot.querySelectorAll("textarea[data-grow]").forEach(e=>this.growTextarea(e)),this.postMenu?(this.menuHost||(this.menuHost=document.createElement("div"),document.body.appendChild(this.menuHost),document.addEventListener("pointerdown",this.onMenuPress,!0),document.addEventListener("keydown",this.onMenuKey,!0),window.addEventListener("scroll",this.onMenuScroll,!0),window.addEventListener("resize",this.closeMenu)),fe(this.renderPostMenu(),this.menuHost,{host:this}),this.placeMenu()):this.menuHost&&this.removeMenu()}growTextarea(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}removeMenu(){document.removeEventListener("pointerdown",this.onMenuPress,!0),document.removeEventListener("keydown",this.onMenuKey,!0),window.removeEventListener("scroll",this.onMenuScroll,!0),window.removeEventListener("resize",this.closeMenu),this.menuHost&&(fe(c,this.menuHost),this.menuHost.remove()),this.menuHost=null}placeMenu(){const e=this.menuHost?.firstElementChild;if(!e||!this.menuAnchor)return;const t=this.menuAnchor.getBoundingClientRect(),i=this.getBoundingClientRect(),s=8,n=Math.max(i.left,0)+s,o=Math.min(i.right,window.innerWidth)-s,a=Math.max(220,Math.min(320,o-n));e.style.width=`${a}px`,e.style.left=`${Math.max(n,Math.min(t.right-a,o-a))}px`;const l=e.offsetHeight,d=window.innerHeight-t.bottom-s,u=l<=d||d>=t.top-s,p=u?t.bottom+4:Math.max(s,t.top-4-l);e.style.top=`${p}px`,e.style.maxHeight=`${Math.max(160,u?d:t.top-s-4)}px`}renderPostMenu(){const e=Date.now()/1e3,t=this.scheduleAt?Math.floor(new Date(this.scheduleAt).getTime()/1e3):0,i=l=>{const d=new Date;return d.setDate(d.getDate()+l),d.setHours(9,0,0,0),Math.floor(d.getTime()/1e3)},s=(8-new Date().getDay())%7||7,n=[];this.defaultScheduleAt&&this.defaultScheduleAt>e+60&&n.push({label:"Next free slot",at:this.defaultScheduleAt}),n.push({label:"Tomorrow morning",at:i(1)}),s>1&&n.push({label:"Monday morning",at:i(s)});const o=new Set,a=l=>new Date(l*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return r`
      <div class="fixed z-[1000] p-1.5 rounded-xl border border-line bg-surface shadow-lg overflow-y-auto" role="dialog" aria-label="Schedule post">
        ${n.filter(l=>!o.has(l.at)&&o.add(l.at)).map(l=>r`
          <button type="button" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-hover" @click=${()=>void this.act("schedule",l.at)}>
            <span class="flex-1 text-sm text-ink">${l.label}</span>
            <span class="text-[12px] text-muted tabular-nums">${a(l.at)}</span>
          </button>`)}
        <div class="mx-3 my-1.5 border-t border-line/60"></div>
        <div class="px-3 pt-1 pb-2 space-y-2">
          <span class="block text-[12px] text-muted">Pick a date and time</span>
          <div class="flex items-center gap-2">
            <mana-date-picker label="Post on" class="flex-1 min-w-0" field-class="w-full px-2 py-1.5 text-[13px] bg-bg border border-line rounded-lg"
              .value=${this.scheduleAt.slice(0,10)} @change=${l=>{this.scheduleAt=`${l.target.value}T${this.scheduleAt.slice(11,16)||"09:00"}`}}></mana-date-picker>
            <input type="time" aria-label="Post at" class="w-[6.5rem] px-2 py-1.5 text-[13px] bg-bg border border-line rounded-lg text-ink"
              .value=${this.scheduleAt.slice(11,16)} @input=${l=>{const d=l.target.value;d&&(this.scheduleAt=`${this.scheduleAt.slice(0,10)}T${d}`)}} />
          </div>
          <button type="button" class="w-full py-1.5 text-[13px] rounded-lg bg-accent text-white font-medium hover:brightness-105 ${t>e?"":"opacity-40 pointer-events-none"}"
            @click=${()=>void this.act("schedule",t)}>Schedule</button>
          ${this.linkedinConnected?c:r`<p class="text-[11px] text-muted">${this.webhookConfigured?"Goes out through n8n, text only.":"Connect LinkedIn so it goes out on its own."}</p>`}
        </div>
      </div>`}async copyAndOpen(){window.open("https://www.linkedin.com/feed/?shareActive=true","_blank","noopener"),await this.copy(),this.copiedFor=this.draftId}async copy(){try{await navigator.clipboard.writeText(this.body),U(this,this.firstComment.trim()?"Copied. The first comment is below the text.":"Copied")}catch{U(this,"Couldn't copy. Select the text and copy it by hand.",{tone:"error"})}}renderSaveState(){return this.saveState==="error"?r`<span class="inline-flex items-center gap-2 text-[11px] text-red-600">Couldn't save
        <button type="button" class="font-medium text-ink hover:underline" @click=${()=>void this.flush()}>Retry</button>
        ${this.leaveBlocked?r`<button type="button" class="text-muted hover:text-ink hover:underline" @click=${()=>this.emit("force-close")}>Leave without saving</button>`:c}</span>`:c}get statusNow(){const e=this.draft,t=e?.status==="approved"&&e.scheduled_at?e.scheduled_at:null;return{status:e?.status==="approved"&&!t?"draft":e?.status??"draft",scheduled:t}}renderHeader(){this.draft;const{status:e,scheduled:t}=this.statusNow,i=t?`Scheduled ${new Date(t*1e3).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"})}`:e==="posting"?"Posting…":e==="posted"?"Published":e==="draft"?"Draft":"Discarded";return r`
      <div class="shrink-0 px-3 pt-3">
        <div class="relative flex flex-wrap items-center gap-2 px-4 py-3 mx-auto w-full ${this.twoCol?"max-w-[65rem]":"max-w-2xl"} mana-card">
          <button type="button" class="flex items-center h-7 pl-0.5 pr-1.5 -ml-1 rounded-lg text-sm text-accent hover:bg-hover"
            @click=${()=>this.emit("close")}><sc-icon name="lucide-chevron-left" class="w-4 h-4"></sc-icon>${this.backLabel}</button>
          <span class="flex-1"></span>
          ${this.renderSaveState()}
          <span class="text-[11px] px-2 py-0.5 rounded-full font-medium ${t||e==="posting"?"bg-accent-soft text-accent":"bg-line text-muted"}">${i}</span>
        </div>
      </div>`}renderActions(){const{status:e,scheduled:t}=this.statusNow;if(this.posting)return r`<p class="flex items-center justify-end gap-1.5 text-[12px] text-ink">
      <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Posting…</p>`;if(this.draftId==null||e!=="draft"&&!t)return c;const i=this.linkedinConnected||this.webhookConfigured,s="inline-flex items-center gap-1 px-3 py-1.5 text-[13px] rounded-lg border border-line text-ink hover:bg-hover",n="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] rounded-lg bg-accent text-white font-medium hover:brightness-105";return r`
      <div class="flex flex-wrap items-center justify-end gap-2">
        ${t?r`<button type="button" class="text-[12px] text-muted hover:text-ink px-1 mr-auto" @click=${()=>void this.act("unschedule")}>Unschedule</button>`:r`<button type="button" class="mr-auto px-3 py-1.5 text-[13px] rounded-lg border border-line text-muted hover:text-red-600 hover:border-red-600/60" @click=${()=>void this.act("discard")}>Delete draft</button>`}
        <button type="button" class=${s} aria-haspopup="dialog" aria-expanded=${this.postMenu}
          @click=${o=>this.openPostMenu(o)}><sc-icon name="lucide-clock" class="w-3.5 h-3.5"></sc-icon>${t?"Reschedule":"Schedule"}</button>
        ${i?r`<button type="button" class=${n} @click=${()=>void this.act("publish")}><sc-icon name="lucide-send" class="w-3.5 h-3.5"></sc-icon>Post now</button>`:this.copiedFor===this.draftId?r`<button type="button" class=${n} @click=${()=>void this.act("mark-posted")}><sc-icon name="lucide-check" class="w-3.5 h-3.5"></sc-icon>I posted it</button>`:r`<button type="button" class=${n} title="Copies the text and opens LinkedIn"
                @click=${()=>void this.copyAndOpen()}><sc-icon name="lucide-copy" class="w-3.5 h-3.5"></sc-icon>Copy and open LinkedIn</button>`}
      </div>`}renderChecks(){const e=this.checks,t=e.filter(n=>n.level==="fail"),i=e.filter(n=>n.kind==="reach"),s=i.filter(n=>n.level==="pass").length;return r`
      ${t.length?r`
        <section class="rounded-xl border border-red-500/40 bg-surface px-3 py-2.5 space-y-1.5">
          <h4 class="text-[12px] font-semibold text-red-600">Before it can go out</h4>
          ${t.map(n=>r`<div class="text-[12px] leading-snug">
            <p class="text-ink">${n.label}</p>
            ${n.detail?r`<p class="text-[11px] text-muted whitespace-pre-wrap">${n.detail}</p>`:c}
          </div>`)}
        </section>`:c}
      <details class="group px-1">
        <summary class="flex items-center gap-1.5 cursor-pointer list-none text-[12px] text-muted select-none">
          <span class="w-14 shrink-0 font-semibold">Reach</span>
          <span class="tabular-nums ${s===i.length?"text-accent":"text-ink"}">${s} of ${i.length} checks pass</span>
          <sc-icon name="lucide-chevron-right" class="w-3.5 h-3.5 transition-transform group-open:rotate-90"></sc-icon>
        </summary>
        <div class="mt-1.5 pl-[3.875rem] space-y-1">
          ${i.map(n=>r`<div class="text-[12px] leading-snug">
            <div class="flex gap-2"><span class="w-3 shrink-0 text-center font-bold">${pb[n.level]}</span><span class="${n.level==="pass"?"text-muted":"text-ink"}">${n.label}</span></div>
            ${n.detail&&n.level!=="pass"?r`<p class="pl-5 text-[11px] text-muted">${n.detail}</p>`:c}
          </div>`)}
        </div>
      </details>`}renderFix(){const e=this.fixResult;return r`
      ${this.fixing||this.improving?r`<p class="flex items-center gap-2 px-1 text-[11px] text-ink">
          <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
          Mana is looking at strong posts on this and rewriting yours. About two minutes.</p>`:c}
      ${e?r`
        <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
          <div class="flex items-center gap-2">
            <h4 class="flex-1 flex items-center gap-1.5 text-[12px] font-semibold text-ink"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5 text-accent"></sc-icon>Mana</h4>
            <button type="button" class="text-[12px] font-medium text-accent hover:underline" @click=${()=>this.undoFix()}>Undo</button>
          </div>
          ${e.reply?r`<p class="text-[13px] text-ink leading-relaxed whitespace-pre-wrap">${e.reply}</p>`:c}
          ${e.changes.length?r`<div class="space-y-0.5">
            <p class="text-[11px] font-semibold text-muted">What I changed</p>
            ${e.changes.map(t=>r`<p class="text-[12px] text-muted leading-snug">· ${t}</p>`)}
          </div>`:c}
          ${e.warnings.map(t=>r`<p class="text-[12px] text-amber-600 leading-snug">! ${t}</p>`)}
        </section>`:c}
      ${this.questions.length?this.renderQuestions():c}`}renderQuestions(){const e=this.questions.some((t,i)=>(this.answers[i]??"").trim());return r`
      <section class="rounded-xl border border-accent/40 bg-surface px-3 py-2.5 space-y-2">
        <div class="flex items-center gap-2">
          <h4 class="flex-1 text-[12px] font-semibold text-ink">Mana needs from you</h4>
          <button type="button" class="text-[11px] text-muted hover:text-ink" ?disabled=${this.fixing} @click=${()=>this.dismissQuestions()}>Dismiss</button>
        </div>
        <p class="text-[11px] text-muted leading-snug">Answer any of these and Mana works them in. It won't guess them.</p>
        ${this.questions.map((t,i)=>r`
          <label class="block text-[12px] text-ink leading-snug">${t}
            <input type="text" class="mt-1 w-full px-2.5 py-1.5 text-[12px] bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink"
              ?disabled=${this.fixing} .value=${this.answers[i]??""}
              @input=${s=>{this.answers={...this.answers,[i]:s.target.value}}}
              @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),this.addAnswers())}} /></label>`)}
        <button type="button" class="px-3 py-1.5 text-[12px] rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium disabled:opacity-40 disabled:pointer-events-none"
          ?disabled=${!e||this.fixing} @click=${()=>this.addAnswers()}>Add to post</button>
      </section>`}renderAiStart(){const e=this.aiWriting,t=this.draftId==null&&!this.body.trim(),i=!this.draft||this.draft.status==="draft"||this.draft.status==="approved",s=i&&!t&&!!this.body.trim()&&!e&&!this.fixing&&!this.improving,n=()=>{e||this.verticalId==null||!t||this.emit("ai-draft",{topicId:this.verticalId,angle:this.aiAngle})};return r`
      <div class="space-y-1.5">
        <div class="flex items-center gap-2">
          <input type="text" class="flex-1 min-w-0 px-3 py-2 text-[15px] font-semibold bg-surface border border-line rounded-xl focus:outline-none focus:border-ink text-ink placeholder:font-normal"
            placeholder="What's it about?" aria-label="Title" ?disabled=${e} ?readonly=${!i}
            .value=${this.aiAngle}
            @input=${o=>{this.aiAngle=o.target.value,this.draftId!=null&&this.touched()}}
            @keydown=${o=>{o.key==="Enter"&&(o.preventDefault(),n())}} />
          ${t&&!e?r`<button type="button" class="shrink-0 inline-flex items-center gap-1 px-3 py-2 text-sm rounded-xl border border-accent text-accent hover:bg-accent/10 font-medium ${this.verticalId==null?"opacity-40 pointer-events-none":""}"
                title="Mana writes the post from the title" @click=${n}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Write it</button>`:i&&!e?r`<button type="button" class="shrink-0 inline-flex items-center gap-1 px-3 py-2 text-sm rounded-xl border border-accent text-accent hover:bg-accent/10 font-medium disabled:opacity-40 disabled:pointer-events-none"
                  ?disabled=${!s} title="Mana rewrites it into a post worth reading, in your voice. You can undo it."
                  @click=${()=>void this.fix()}><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon> Improve it</button>`:c}
        </div>
        ${e?r`<p class="flex items-center gap-2 px-1 text-xs text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Mana is writing it. About two minutes.</p>`:c}
        ${this.aiError&&t?r`<p class="px-1 text-[11px] text-red-600">The draft didn't come back: ${this.aiError}</p>`:c}
      </div>`}render(){const e=this.draft,t=!e||e.status==="draft"?this.hooks:[],i=!e||e.status==="draft"||e.status==="approved",s=this.twoCol,n=this.posting||this.draftId!=null&&(this.statusNow.status==="draft"||!!this.statusNow.scheduled),o=r`
      <section class="min-w-0 mana-card p-4 ${s?"flex flex-col gap-3":"space-y-3"}">
        ${this.renderAiStart()}
        <textarea data-grow data-draft-body class="w-full ${s?"min-h-[20rem]":"min-h-[22rem]"} overflow-hidden resize-none px-3 py-2.5 text-sm bg-surface border border-line rounded-xl focus:outline-none focus:border-ink leading-relaxed text-ink"
          placeholder="Hook first. One line that makes them need the second."
          maxlength=${Jo}
          ?readonly=${!i||this.aiWriting||this.fixing||this.improving}
          .value=${this.body}
          @input=${d=>{const u=d.target;this.growTextarea(u),this.edit(u.value)}}
          @keydown=${d=>{(d.metaKey||d.ctrlKey)&&d.key==="s"&&(d.preventDefault(),this.flush())}}></textarea>
      </section>`,a=r`
      <section class="space-y-3 min-w-0 mana-card p-4">
        ${i&&this.body.trim()?this.renderFix():c}
        ${this.commentOpen||this.firstComment.trim()?r`<label class="block text-[12px] text-muted">First comment (links go here)
          <textarea data-grow class="mt-1 w-full min-h-[3.25rem] overflow-hidden px-3 py-2 text-sm bg-surface border border-line rounded-xl resize-none focus:outline-none focus:border-ink leading-relaxed text-ink"
            placeholder=${this.linkedinConnected?"Mana posts it as a comment right after the post":"Shown with the post, to add as the first comment"}
            ?readonly=${!i}
            maxlength=${Xo}
            .value=${this.firstComment}
            @input=${d=>{const u=d.target;this.growTextarea(u),this.firstComment=u.value,this.touched()}}></textarea></label>`:i?r`<button type="button" class="text-[12px] text-muted hover:text-ink"
              @click=${()=>{this.commentOpen=!0,this.updateComplete.then(()=>this.querySelector("label textarea")?.focus())}}>+ First comment</button>`:c}
        ${t.length?r`<div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] text-muted/70 font-semibold">Other hooks</span>
              ${t.map(d=>r`<button type="button" title=${d}
                class="max-w-full truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
                @click=${()=>this.swapHook(d)}>${d}</button>`)}
            </div>`:c}
        ${this.renderChecks()}
        ${e&&this.renderImage?this.renderImage(e):c}
      </section>`,l=r`
      <aside class="min-w-0 mana-card p-3 ${s?"self-start sticky top-0":""}">
        <div class="flex items-center justify-center gap-1 mb-2">
          ${["mobile","desktop"].map(d=>r`<button type="button"
            class="px-2.5 py-1 text-[11px] rounded-full ${this.mode===d?"bg-hover text-ink font-medium":"text-muted hover:text-ink"}"
            @click=${()=>{this.mode=d}}>${d==="mobile"?"Phone":"Desktop"}</button>`)}
        </div>
        <linkedin-preview .text=${this.body} .mode=${this.mode} .imageUrl=${e?.image_url??null} .authorName=${this.authorName}></linkedin-preview>
      </aside>`;return r`
      <div class="flex flex-col flex-1 min-h-0">
        ${this.renderHeader()}
        <div class="flex-1 min-h-0 overflow-y-auto p-3 pb-24">
          ${s?r`<div class="grid grid-cols-[minmax(0,34rem)_minmax(0,30rem)] justify-center gap-x-4 gap-y-3">
                ${o}${l}
                <div class="col-span-2 min-w-0">${a}</div>
                ${n?r`<div class="col-span-2 mana-card px-4 py-3">${this.renderActions()}</div>`:c}
              </div>`:r`<div class="max-w-2xl mx-auto space-y-4">${o}${a}${n?r`<div class="mana-card px-4 py-3">${this.renderActions()}</div>`:c}${l}</div>`}
        </div>
      </div>`}};F([b({attribute:!1})],_.prototype,"draft",2);F([b({attribute:!1})],_.prototype,"topics",2);F([b({attribute:!1})],_.prototype,"defaultTopicId",2);F([b({type:Boolean})],_.prototype,"linkedinConnected",2);F([b({type:Boolean})],_.prototype,"webhookConfigured",2);F([b({type:Boolean})],_.prototype,"twoCol",2);F([b({attribute:!1})],_.prototype,"defaultScheduleAt",2);F([b({attribute:!1})],_.prototype,"renderImage",2);F([b({type:Boolean})],_.prototype,"aiWriting",2);F([b({type:Boolean})],_.prototype,"improving",2);F([b()],_.prototype,"aiError",2);F([b()],_.prototype,"backLabel",2);F([b()],_.prototype,"authorName",2);F([h()],_.prototype,"body",2);F([h()],_.prototype,"pillar",2);F([h()],_.prototype,"aiAngle",2);F([h()],_.prototype,"commentOpen",2);F([h()],_.prototype,"verticalId",2);F([h()],_.prototype,"proofIds",2);F([h()],_.prototype,"hooks",2);F([h()],_.prototype,"firstComment",2);F([h()],_.prototype,"questions",2);F([h()],_.prototype,"answers",2);F([h()],_.prototype,"fixing",2);F([h()],_.prototype,"fixResult",2);F([h()],_.prototype,"dirty",2);F([h()],_.prototype,"saveState",2);F([h()],_.prototype,"posting",2);F([h()],_.prototype,"proofs",2);F([h()],_.prototype,"mode",2);F([h()],_.prototype,"postMenu",2);F([h()],_.prototype,"scheduleAt",2);F([h()],_.prototype,"copiedFor",2);F([h()],_.prototype,"leaveBlocked",2);_=F([k("publisher-editor")],_);var mb=Object.defineProperty,fb=Object.getOwnPropertyDescriptor,T=(e,t,i,s)=>{for(var n=s>1?void 0:s?fb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&mb(t,i,n),n};const sl="mana.publisher.copy",gb=640,nl=176,ol=400,Is=224,Be=(e,t="w-4 h-4")=>r`<sc-icon name="lucide-${e}" class=${t}></sc-icon>`,_s=[{key:"draft",label:"Drafts",icon:"file-text"},{key:"scheduled",label:"Scheduled",icon:"clock"},{key:"posted",label:"Published",icon:"send"}];function ro(e){return e.status==="posting"?"scheduled":e.status==="approved"?e.scheduled_at?"scheduled":"draft":e.status==="draft"||e.status==="posted"?e.status:null}const Os=()=>Math.floor(Date.now()/1e3),bb=e=>new Date(e*1e3).toLocaleString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),ao=["impressions","reactions","comments","leads"],Ls={proof:"Case study",teach:"How-to",take:"Opinion",story:"Story"},rl={proof:"bg-emerald-500/10 text-emerald-600",teach:"bg-sky-500/10 text-sky-600",take:"bg-amber-500/10 text-amber-600",story:"bg-pink-500/10 text-pink-600"},_e=e=>e.format==="yt_script",al="bg-violet-500/10 text-violet-600",Ui=[{key:"name",q:"Name this topic.",hint:'Shows in the sidebar, e.g. "Voice agents" or "EDU APAC"',required:!0},{key:"audience",q:"Who are you writing for?",hint:"People, interests or roles, e.g. clinic owners in DACH who still book by phone",required:!0},{key:"goal",q:"What should posting about this get you?",hint:'One concrete outcome, e.g. "2 demo calls a month"',required:!1}],ll={name:"",goal:"",audience:"",offer:"",opinions:"",cta:"",extra:""},cl={auto:'<rect width="48" height="32" rx="4" fill="#2a3446"/><path d="M24 7l2.2 6.3L32 16l-5.8 2.7L24 25l-2.2-6.3L16 16l5.8-2.7z" fill="#8ab4ff"/>',photo:'<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5b26b"/><stop offset="1" stop-color="#7d8fb3"/></linearGradient></defs><rect width="48" height="32" rx="4" fill="url(#sk)"/><circle cx="34" cy="11" r="4" fill="#ffe6a8"/><path d="M0 26l12-10 9 7 8-6 19 12v3H0z" fill="#33415c"/>',illustration:'<rect width="48" height="32" rx="4" fill="#ffe9d6"/><circle cx="17" cy="15" r="7" fill="#ff8a65"/><rect x="26" y="9" width="13" height="13" rx="3" fill="#4db6ac"/><path d="M6 27h36" stroke="#5d4037" stroke-width="2" stroke-linecap="round"/>',diagram:'<rect width="48" height="32" rx="4" fill="#f4f6fa"/><rect x="5" y="11" width="11" height="9" rx="2" fill="#5b8def"/><rect x="32" y="5" width="11" height="9" rx="2" fill="#5b8def"/><rect x="32" y="18" width="11" height="9" rx="2" fill="#5b8def"/><path d="M16 15.5h8m0 0V9.5h8m-8 6v6.5h8" stroke="#8a94a6" stroke-width="1.5" fill="none"/>',"text-card":'<rect width="48" height="32" rx="4" fill="#111827"/><rect x="7" y="9" width="30" height="4" rx="1" fill="#fff"/><rect x="7" y="16" width="22" height="4" rx="1" fill="#fff"/><rect x="7" y="24" width="12" height="2" rx="1" fill="#f59e0b"/>'},dl=(e,t="w-12 h-8")=>r`<svg viewBox="0 0 48 32" class="${t} shrink-0 rounded" aria-hidden="true">${eb(cl[e]??cl.auto)}</svg>`,Hi=[{key:"auto",label:"Mana picks per post",dna:""},{key:"photo",label:"Photo",dna:""},{key:"illustration",label:"Illustration",dna:""},{key:"diagram",label:"Diagram",dna:""},{key:"text-card",label:"Text card",dna:""}];let $=class extends S{constructor(){super(...arguments),this.chatOpen=!1,this.verticals=[],this.drafts=[],this.webhookConfigured=!1,this.linkedinConfigured=!1,this.loading=!0,this.fromCopy=!1,this.activeVerticalId=(()=>{try{const e=Number(localStorage.getItem("cockpit.publisher_vertical"));return Number.isFinite(e)&&e>0?e:null}catch{return null}})(),this.stage="draft",this.view="queue",this.wide=!0,this.navOpen=!1,this.navWidth=(()=>{try{const e=Number(localStorage.getItem("cockpit.publisher_nav_width"));return e>=nl&&e<=ol?e:Is}catch{return Is}})(),this.navHidden=(()=>{try{return localStorage.getItem("cockpit.publisher_nav_hidden")==="1"}catch{return!1}})(),this.wizardEditId=null,this.wizardStep=0,this.wizard={...ll},this.wizardLang="de",this.wizardFormality="du",this.langOther=!1,this.editPostsPerWeek=4,this.editImageStyle="auto",this.editImageDna="",this.editImageRef=null,this.imaging=[],this.improving=[],this.imageErrors={},this.toldImageErrors=new Set,this.started=!1,this.stylePickerFor=null,this.imageStyleFor={},this.libraryFor=null,this.saving=!1,this.editingId=null,this.editBody="",this.composing=!1,this.editorId=null,this.createdId=null,this.twoCol=!0,this.aiTopicId=null,this.aiStartedAt=null,this.aiError="",this.generating=!1,this.genStartedAt=null,this.genTicker=null,this.webhookUrl="",this.webhookSecret="",this.linkedinToken="",this.linkedin=null,this.liClientId="",this.liClientSecret="",this.liSaving=!1,this.showLegacy=!1,this.postUrlForId=null,this.postUrlDraft="",this.syncingId=null,this.copiedId=null,this.researchOpenId=null,this.expandedId=null,this.toastMsg=null,this.toastTimer=null,this.ask=null,this.insights=null,this.metricsForId=null,this.metricsDraft={impressions:"",reactions:"",comments:"",leads:""},this.poll=null,this.topicDrag=new sd(this,{type:"text/x-publisher-topic",onReorder:(e,t)=>this.reorderTopic(e,t)}),this.dirtyFields=new Set,this.onToast=e=>{e.stopPropagation(),this.toastMsg=e.detail,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastMsg=null},this.toastMsg.action?8e3:5e3)},this.onConfirm=e=>{e.stopPropagation();const t=e.detail;t.handled=!0,this.ask?.resolve(!1),this.ask=t,this.updateComplete.then(()=>requestAnimationFrame(()=>this.querySelector("[data-dialog-default]")?.focus()))},this.onNotifNavigate=e=>{e.detail?.mode==="publisher"&&(this.view==="editor"||this.view==="wizard"||this.openResults())},this.onOutsideChange=()=>{this.refresh()},this.onRefreshRequest=e=>{const t=e.detail?.stage;t&&this.view==="queue"&&this.setStage(t),this.refresh()},this.topicSaveTimer=null,this.viewKey="",this.insightsFor=""}connectedCallback(){super.connectedCallback(),this.paintSavedCopy(),this.refresh(),this.resizeObs=new ResizeObserver(()=>{const e=this.clientWidth>=gb;e!==this.wide&&(this.wide=e);const t=this.clientWidth>=1100;t!==this.twoCol&&(this.twoCol=t)}),this.resizeObs.observe(this),this.addEventListener("publisher-toast",this.onToast),this.addEventListener("publisher-confirm",this.onConfirm),this.viewKey="",this.addEventListener("publisher-refresh",this.onRefreshRequest),document.addEventListener("notif-navigate",this.onNotifNavigate),document.addEventListener("ops-event",this.onOutsideChange),document.addEventListener("publisher-live",this.onOutsideChange),this.poll=setInterval(()=>{const e=this.view==="queue"&&this.editingId===null&&this.metricsForId===null&&this.postUrlForId===null&&!this.composing&&!this.topicDrag.active,t=this.view==="wizard"&&this.wizardEditId!=null,i=this.aiStartedAt!==null,s=this.imaging.length>0||this.improving.length>0;(e||t||i||s)&&this.refresh()},5e3)}disconnectedCallback(){super.disconnectedCallback(),this.flushTopicSave(),this.poll&&clearInterval(this.poll),this.genTicker&&clearInterval(this.genTicker),this.resizeObs?.disconnect(),this.removeEventListener("publisher-toast",this.onToast),this.removeEventListener("publisher-confirm",this.onConfirm),this.removeEventListener("publisher-refresh",this.onRefreshRequest),document.removeEventListener("notif-navigate",this.onNotifNavigate),document.removeEventListener("ops-event",this.onOutsideChange),document.removeEventListener("publisher-live",this.onOutsideChange),this.toastTimer&&clearTimeout(this.toastTimer),this.ask?.resolve(!1)}answer(e){const t=this.ask;this.ask=null,t?.resolve(e)}renderToast(){const e=this.toastMsg;return e?r`
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 w-max max-w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-2 rounded-xl ${e.tone==="error"?"bg-red-600":"bg-ink"} text-surface text-sm shadow-lg" role="status">
        <span class="min-w-0">${e.text}</span>
        ${e.action?r`<button type="button" class="shrink-0 font-semibold hover:underline"
          @click=${()=>{const t=e.action.run;this.toastMsg=null,t()}}>${e.action.label}</button>`:c}
      </div>`:c}renderDialog(){const e=this.ask;if(!e)return c;const t=e.tone==="danger"?"bg-red-600":e.tone==="warning"?"bg-amber-500":"bg-accent";return r`
      <sc-dialog open label=${e.title}
        @sc-hide=${()=>this.answer(!1)}
        @keydown=${i=>{i.key==="Escape"?(i.preventDefault(),this.answer(!1)):i.key==="Enter"&&e.confirm&&!(i.target instanceof HTMLTextAreaElement)&&(i.preventDefault(),this.answer(!0))}}>
        ${e.body?r`<p class="text-sm text-muted leading-snug">${e.body}</p>`:c}
        ${e.items?.length?r`<ul class="mt-2 space-y-1 text-sm text-ink list-disc pl-5">${e.items.map(i=>r`<li>${i}</li>`)}</ul>`:c}
        <div slot="footer" class="flex items-center justify-end gap-2">
          <button type="button" class="px-3 py-1.5 text-sm rounded-lg text-muted hover:text-ink hover:bg-hover" ?data-dialog-default=${!e.confirm}
            @click=${()=>this.answer(!1)}>${e.cancel??(e.confirm?"Cancel":"Close")}</button>
          ${e.confirm?r`<button type="button" data-dialog-default class="px-3 py-1.5 text-sm rounded-lg font-semibold text-white hover:opacity-90 ${t}"
            @click=${()=>this.answer(!0)}>${e.confirm}</button>`:c}
        </div>
      </sc-dialog>`}get activeVertical(){return this.verticals.find(e=>e.id===this.activeVerticalId)??null}setVertical(e){this.activeVerticalId=e,this.stage="draft",this.composing=!1,this.editingId=null,this.expandedId=null,this.view="queue",this.navOpen=!1;try{localStorage.setItem("cockpit.publisher_vertical",String(e??0))}catch{}}setStage(e){this.stage=e,this.expandedId=null,this.view="queue",this.navOpen=!1}willUpdate(e){super.willUpdate(e),!(this.view!=="queue"||!this.verticals.length)&&(this.activeVerticalId!==null&&this.verticals.some(t=>t.id===this.activeVerticalId)||(this.activeVerticalId=this.verticals[0].id,this.stage="draft"))}inTopic(e){return this.activeVerticalId===null||e.vertical_id===this.activeVerticalId}takenTimes(e){return this.drafts.filter(t=>(t.status==="approved"||t.status==="posting")&&t.scheduled_at&&t.id!==e).map(t=>t.scheduled_at)}postedThisWeek(e){const t=Od(Os());return this.drafts.filter(i=>i.vertical_id===e.id&&i.status==="posted"&&(i.posted_at??0)>=t).length}async reorderTopic(e,t){const i=this.verticals.findIndex(o=>o.id===e);if(i<0)return;const s=[...this.verticals],[n]=s.splice(i,1);s.splice(i<t?t-1:t,0,n),!s.every((o,a)=>o.id===this.verticals[a]?.id)&&(this.verticals=s,await fetch("/api/publisher/verticals/order",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({ids:s.map(o=>o.id)})}))}async deleteTopic(e){const t=this.drafts.filter(n=>n.vertical_id===e.id).length;if(!await It(this,{title:`Delete ${e.name}?`,body:`${t?`Its ${t} post${t===1?"":"s"} go with it. `:""}This can't be undone. Anything already on LinkedIn stays there, and its proof and voice samples stay as general items.`,confirm:"Delete topic",tone:"danger"}))return;if(!(await fetch(`/api/publisher/verticals/${e.id}?drafts=delete`,{method:"DELETE"})).ok){U(this,"Couldn't delete the topic. Try again.",{tone:"error"});return}this.activeVerticalId===e.id&&this.setVertical(null),await this.refresh(),U(this,`Deleted ${e.name}`)}openCompose(){this.navOpen=!1,this.editorId=null,this.composing=!0,this.aiStartedAt===null&&(this.aiError=""),this.view="editor"}openEditor(e){if(this.fromCopy){U(this,"Still fetching the latest version of this post. Try again in a moment.");return}this.navOpen=!1,this.composing=!1,this.editorId=e,this.view="editor"}async closeEditor(){const e=this.querySelector("publisher-editor");if(e&&!await e.beforeClose()){U(this,"Couldn't save your last edit.",{tone:"error",action:{label:"Leave anyway",run:()=>this.leaveEditor()}});return}this.leaveEditor()}follow(e){this.leaveEditor(),this.setStage(e)}leaveEditor(){this.composing=!1,this.editorId=null,this.createdId=null,this.view="queue",this.refresh()}pickUpAiDraft(){if(this.aiStartedAt===null||this.generating)return;const e=Math.floor(this.aiStartedAt/1e3)-5,t=this.drafts.filter(i=>i.created_at>=e&&i.vertical_id===this.aiTopicId).sort((i,s)=>s.created_at-i.created_at)[0];t?(this.aiStartedAt=null,(this.view==="editor"&&this.composing||this.view==="queue")&&this.openEditor(t.id)):Date.now()-this.aiStartedAt>480*1e3&&(this.aiStartedAt=null)}paintSavedCopy(){try{const e=JSON.parse(localStorage.getItem(sl)||"null");if(!e||e.login!==localStorage.getItem("mana.api.login"))return;this.verticals=e.data.verticals??[],this.drafts=e.data.drafts??[],this.webhookConfigured=e.data.webhookConfigured??!1,this.linkedinConfigured=e.data.linkedinConfigured??!1,this.linkedin=e.data.linkedin??null,this.fromCopy=!0,this.loading=!1}catch{}}async refresh(){try{const e=await fetch("/api/publisher");if(e.ok){const t=await e.text();try{const n=localStorage.getItem("mana.api.login");n&&t.length<3e5&&localStorage.setItem(sl,JSON.stringify({login:n,data:JSON.parse(t)}))}catch{}this.fromCopy=!1;const i=JSON.parse(t);this.linkedin=i.linkedin??null;const s=this.imaging;this.imaging=i.imaging??[],this.improving=i.improving??[],this.imageErrors=i.imageErrors??{};for(const[n,o]of Object.entries(this.imageErrors)){const a=`${n}:${o}`;this.toldImageErrors.has(a)||(this.toldImageErrors.add(a),this.started&&U(this,`The image didn't come: ${o}`,{tone:"error"}))}if(this.started=!0,s.some(n=>!this.imaging.includes(n))&&me(()=>import("./notes-media-TYGNySFe.js"),__vite__mapDeps([10,6,7,8,9])).then(n=>n.forgetMediaCache()),this.verticals=i.verticals,this.drafts=i.drafts,this.webhookConfigured=i.webhookConfigured,this.linkedinConfigured=i.linkedinConfigured??!1,this.setGenerating(i.generating??!1),this.view==="results"&&this.loadInsights(),this.aiStartedAt!==null&&i.draftError&&i.draftError.at>=this.aiStartedAt&&!i.generating&&(this.aiStartedAt=null,this.aiError=i.draftError.message),this.pickUpAiDraft(),this.view==="wizard"&&this.wizardEditId!=null){const n=this.verticals.find(o=>o.id===this.wizardEditId);n&&this.mergeServerIntoForm(n)}this.loading=!1}}catch{}}setGenerating(e){const t=this.genStartedAt!==null&&Date.now()-this.genStartedAt<8e3,i=e||t;i&&!this.generating&&(this.genStartedAt===null&&(this.genStartedAt=Date.now()),this.genTicker||(this.genTicker=setInterval(()=>this.requestUpdate(),1e3))),!i&&this.generating&&(this.genStartedAt=null,this.genTicker&&(clearInterval(this.genTicker),this.genTicker=null)),this.generating=i}genStatusText(){const e=this.genStartedAt?Math.floor((Date.now()-this.genStartedAt)/1e3):0;return`${e<40?"searching what your buyers are talking about":e<100?"reading sources + writing the draft":"still writing — long research pass"}… ${e}s (typically 60–120s)`}mergeServerIntoForm(e){const t={name:e.name,goal:e.goal??"",audience:e.audience??"",offer:e.offer??"",opinions:e.opinions??"",cta:e.cta??"",extra:e.extra??""};let i=this.wizard,s=!1;for(const n of Object.keys(t))!this.dirtyFields.has(n)&&t[n]!==i[n]&&(s||(i={...i}),i[n]=t[n],s=!0);s&&(this.wizard=i),!this.dirtyFields.has("language")&&e.language!==this.wizardLang&&(this.wizardLang=e.language),!this.dirtyFields.has("formality")&&e.formality!==this.wizardFormality&&(this.wizardFormality=e.formality),!this.dirtyFields.has("posts_per_week")&&e.posts_per_week!==this.editPostsPerWeek&&(this.editPostsPerWeek=e.posts_per_week)}openWizard(e){this.flushTopicSave(),e?(this.wizardEditId=e.id,this.wizard={name:e.name,goal:e.goal??"",audience:e.audience??"",offer:e.offer??"",opinions:e.opinions??"",cta:e.cta??"",extra:e.extra??""},this.wizardLang=e.language,this.wizardFormality=e.formality,this.editPostsPerWeek=e.posts_per_week,this.editImageStyle=e.image_style&&e.image_style!=="line-art"?e.image_style:"photo",this.editImageDna=e.image_dna||"",this.editImageRef=e.image_ref_url):(this.wizardEditId=null,this.wizard={...ll},this.wizardLang="de",this.wizardFormality="du",this.editPostsPerWeek=3,this.editImageStyle="photo",this.editImageDna="",this.editImageRef=null),this.dirtyFields=new Set,this.wizardStep=0,this.view="wizard",this.navOpen=!1,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}updated(e){super.updated?.(e),this.reportView();const t=["wizard","wizardLang","wizardFormality","editPostsPerWeek","editImageStyle","editImageDna","editImageRef"];this.view!=="wizard"||this.wizardEditId==null||!this.dirtyFields.size||t.some(i=>e.has(i))&&(this.topicSaveTimer&&clearTimeout(this.topicSaveTimer),this.topicSaveTimer=setTimeout(()=>void this.flushTopicSave(),1e3))}reportView(){const e=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null,t=n=>this.verticals.find(o=>o.id===n)?.name??"no topic",i=e?`Publisher · editing draft#${e.id} (${t(e.vertical_id)})${e.source_note?`: "${e.source_note.slice(0,120)}"`:""}`:this.composing?"Publisher · writing a new post (not saved yet, no draft id)":`Publisher · ${this.view==="queue"?`${_s.find(n=>n.key===this.stage)?.label??this.stage} list${this.activeVertical?` in ${this.activeVertical.name}`:""}`:this.view}`,s=`${i}|${e?.id??""}`;s!==this.viewKey&&(this.viewKey=s,f.getState().setViewContext({tool:"publisher",summary:i,item:e?.id??null}))}async flushTopicSave(){this.topicSaveTimer&&(clearTimeout(this.topicSaveTimer),this.topicSaveTimer=null);const e=this.wizardEditId;if(e==null||!this.dirtyFields.size||!this.wizard.name.trim())return;const t=new Set(this.dirtyFields);this.dirtyFields=new Set;const i={...this.wizard,language:this.wizardLang.trim()||"en",formality:this.wizardFormality,image_style:this.editImageStyle,image_dna:this.editImageDna,image_ref_url:this.editImageRef,posts_per_week:this.editPostsPerWeek};if(!(await fetch(`/api/publisher/verticals/${e}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(i)}).catch(()=>null))?.ok){for(const n of t)this.dirtyFields.add(n);U(this,"Couldn't save the topic. Try again.",{tone:"error"});return}U(this,"Saved"),this.refresh()}async closeEditForm(){await this.flushTopicSave(),this.view="queue"}async saveWizard(){if(!this.saving){this.saving=!0;try{const e={...this.wizard,language:this.wizardLang,formality:this.wizardFormality};if(e.image_style=this.editImageStyle,e.image_dna=this.editImageDna,e.image_ref_url=this.editImageRef,e.posts_per_week=this.editPostsPerWeek,this.wizardEditId!=null)await fetch(`/api/publisher/verticals/${this.wizardEditId}`,{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)});else{const t=await fetch("/api/publisher/verticals",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)});if(t.ok){const{id:i}=await t.json();this.setVertical(i)}}await this.refresh(),this.view="queue"}finally{this.saving=!1}}}renderLangPills(){const e=[["en","English"],["tr","Türkçe"],["de","Deutsch"]],t=this.wizardLang==="de+en"?"de":this.wizardLang,i=this.langOther||!e.some(([l])=>l===t),s=(l,d,u)=>r`
      <button type="button"
        class="px-3 py-1 rounded-full text-xs border ${l?"border-ink bg-ink text-surface":"border-line text-muted hover:text-ink hover:border-ink/40"}"
        @click=${u}>${d}</button>`,n=l=>{this.dirtyFields.add("language"),this.wizardLang=l},o=t==="de"?["Du","Sie"]:t==="tr"?["Sen","Siz"]:null,a=l=>{this.dirtyFields.add("formality"),this.wizardFormality=l};return r`
      <div class="mt-1 flex flex-wrap items-center gap-1.5">
        ${e.map(([l,d])=>s(!i&&t===l,d,()=>{this.langOther=!1,n(l)}))}
        ${s(i,"Other",()=>{this.langOther=!0,i||n("")})}
        ${i?r`<input class="w-32 px-2 py-1 text-xs bg-surface border border-line rounded-full focus:outline-none focus:border-ink"
          placeholder="e.g. Spanish" maxlength="30" .value=${this.wizardLang}
          @input=${l=>n(l.target.value)} />`:c}
      </div>
      ${o?r`<div class="mt-3">Anrede<div class="mt-1 flex gap-1.5">
        ${s(this.wizardFormality!=="sie",o[0],()=>a("du"))}
        ${s(this.wizardFormality==="sie",o[1],()=>a("sie"))}
      </div></div>`:c}`}renderEditForm(){const e=this.verticals.find(i=>i.id===this.wizardEditId),t=(i,s,n=!1)=>r`
      <label class="block text-xs text-muted">${s}
        <textarea class="mt-1 w-full ${n?"h-40":"h-20"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
          .value=${this.wizard[i]}
          @input=${o=>{this.dirtyFields.add(i),this.wizard={...this.wizard,[i]:o.target.value}}}
        ></textarea></label>`;return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-lg mx-auto mana-card p-4 space-y-3 mb-24">
          <label class="block text-xs text-muted">Name
            <input type="text" class="mt-1 w-full px-3 py-2 text-sm bg-surface border border-line rounded-lg focus:outline-none focus:border-ink text-ink"
              .value=${this.wizard.name}
              @input=${i=>{this.dirtyFields.add("name"),this.wizard={...this.wizard,name:i.target.value}}} /></label>
          ${t("audience","Who are you writing for?")}
          ${t("goal","What should posting about this get you?")}
          <div class="flex-1 text-xs text-muted">Language${this.renderLangPills()}</div>
          ${t("extra","Notes for Mana (optional): anything it should know or avoid",!0)}
          <details class="group pt-1">
            <summary class="flex items-center gap-1.5 cursor-pointer list-none text-xs font-semibold text-muted hover:text-ink select-none">
              <sc-icon name="lucide-chevron-right" class="w-3 h-3 transition-transform group-open:rotate-90"></sc-icon>More</summary>
            <div class="mt-3 space-y-3">
          <div>
            <label class="flex items-center gap-3 text-xs text-muted">Posts per week (target)
              <input type="number" min="1" max="7" class="w-20 px-2 py-1.5 text-sm bg-surface border border-line rounded-lg text-right"
                .value=${String(this.editPostsPerWeek)}
                @input=${i=>{this.dirtyFields.add("posts_per_week"),this.editPostsPerWeek=Number(i.target.value)||3}} /></label>
            <p class="text-[10px] text-muted/70 mt-1.5">The topic view shows this week's published posts against this target.</p>
          </div>
          ${this.renderImageConfig()}
            </div>
          </details>
          <div class="flex items-center justify-end pt-4">
            ${e?r`<button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-red-500 hover:bg-red-500/10"
              @click=${()=>void this.deleteTopic(e)}>${Be("trash-2")} Delete topic</button>`:c}
          </div>
        </div>
      </div>
    `}renderWizard(){const e=this.wizardStep===Ui.length,t=e?null:Ui[this.wizardStep],i=!t?.required||!!this.wizard[t.key].trim(),s=!!this.wizard.name.trim();return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-lg mx-auto mana-card p-4 mt-4 mb-24">
          <div class="flex items-center gap-1.5 mb-6">
            ${[...Ui,null].map((n,o)=>r`<button type="button"
              class="h-2.5 flex-1 rounded-full transition-colors ${o<=this.wizardStep?"bg-accent":"bg-line hover:bg-muted/40"}"
              title=${o<Ui.length?Ui[o].q:"Language & tone"}
              aria-label="Go to step ${o+1}"
              @click=${()=>{this.wizardStep=o,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus())}}
            ></button>`)}
            <button type="button"
              class="shrink-0 ml-1 w-6 h-6 grid place-items-center rounded-full text-muted hover:text-ink hover:bg-hover text-base leading-none"
              title=${s?"Save what's here and close":"Close without saving"}
              @click=${()=>{s?this.saveWizard():this.view="queue"}}
            >×</button>
          </div>
          ${t?r`
              <h3 class="text-base font-semibold text-ink mb-1">${t.q}</h3>
              <p class="text-xs text-muted mb-3">${t.hint}</p>
              <textarea
                class="wizard-input w-full ${t.key==="name"?"h-12":"h-24"} px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-none focus:outline-none focus:border-ink placeholder:text-muted/50"
                .value=${this.wizard[t.key]}
                placeholder=${t.required?"":"optional"}
                @input=${n=>{this.wizard={...this.wizard,[t.key]:n.target.value}}}
                @keydown=${n=>{n.key==="Escape"?this.view="queue":n.key==="Enter"&&t.key==="name"&&(n.preventDefault(),i&&(this.wizardStep+=1))}}
              ></textarea>`:r`
              <h3 class="text-base font-semibold text-ink mb-1">Language & tone</h3>
              <p class="text-xs text-muted mb-3">The language this topic posts in.</p>
              <div class="flex gap-3">
                <div class="flex-1 text-xs text-muted">Language${this.renderLangPills()}</div>
              </div>`}
          <div class="flex items-center justify-between mt-4">
            <button type="button" class="text-sm text-muted hover:text-ink"
              @click=${()=>{this.wizardStep===0?this.view="queue":this.wizardStep-=1}}
            >← Back</button>
            <button type="button"
              class="px-4 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover ${!i||this.saving?"opacity-40 pointer-events-none":""}"
              @click=${()=>{e?this.saveWizard():(this.wizardStep+=1,this.updateComplete.then(()=>this.renderRoot?.querySelector(".wizard-input")?.focus()))}}
            >${this.saving?"…":e?this.wizardEditId!=null?"Save changes":"Create topic":"Continue →"}</button>
          </div>
        </div>
      </div>
    `}async draftWithAi(e){if(this.generating||this.aiStartedAt!==null)return;this.aiTopicId=e.topicId,this.aiError="",this.genStartedAt=Date.now(),this.setGenerating(!0);const t=await fetch("/api/publisher/draft",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({verticalId:e.topicId,pillar:e.pillar,angle:e.angle?.trim()||void 0})}).catch(()=>null);if(!t?.ok){this.genStartedAt=null,this.setGenerating(!1),U(this,t?.status===409?"A draft is already being written. Give it a minute.":"Couldn't start the draft. Try again.",{tone:"error"});return}this.aiStartedAt=Date.now()}async removeDraft(e){await It(this,{title:"Delete this post for good?",body:"It leaves the archive and its numbers leave Results. The post on LinkedIn stays.",confirm:"Delete",tone:"danger"})&&(await fetch(`/api/publisher/drafts/${e.id}`,{method:"DELETE"}),await this.refresh())}async act(e,t,i){t==="discard"&&!await It(this,{title:"Discard this draft?",body:"It will leave Drafts.",confirm:"Discard draft",tone:"danger"})||(await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:t,...i!==void 0?{body:i}:{}})}),await this.refresh())}startEdit(e){this.editingId=e.id,this.editBody=e.body}swapHook(e,t){const s=(this.editingId===e.id?this.editBody:e.body).split(`
`),n=s.findIndex(o=>o.trim());n>=0?s[n]=t:s.unshift(t),this.editingId=e.id,this.editBody=s.join(`
`)}parseHooks(e){if(!e.hooks)return[];try{const t=JSON.parse(e.hooks);return Array.isArray(t)?t.map(String).map(i=>i.trim()).filter(Boolean):[]}catch{return[]}}async commitEdit(e,t=!1){const i=this.editBody.trim();this.editingId=null,i&&i!==e.body&&await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({body:i})}),t?await this.act({...e,body:i},"approve"):await this.refresh()}async copyBody(e){try{await navigator.clipboard.writeText(e.body),this.copiedId=e.id,setTimeout(()=>{this.copiedId===e.id&&(this.copiedId=null)},2e3)}catch{U(this,"Couldn't copy. Open the post and copy the text by hand.",{tone:"error"})}}openMetrics(e){this.metricsForId=e.id,this.metricsDraft={impressions:e.impressions!=null?String(e.impressions):"",reactions:e.reactions!=null?String(e.reactions):"",comments:e.comments!=null?String(e.comments):"",leads:e.leads!=null?String(e.leads):""}}async saveMetrics(e){const t={};for(const i of ao)t[i]=this.metricsDraft[i].trim()===""?null:Number(this.metricsDraft[i]);this.metricsForId=null,await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),await this.refresh()}async savePosting(){const e={webhookUrl:this.webhookUrl.trim(),webhookSecret:this.webhookSecret.trim()};this.linkedinToken.trim()&&(e.linkedinToken=this.linkedinToken.trim()),await fetch("/api/publisher/posting",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(e)}),this.linkedinToken="",await this.refresh()}async savePostUrl(e){const t=this.postUrlDraft.trim();this.postUrlForId=null,await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({post_url:t})}),await this.refresh()}async syncMetrics(e){this.syncingId=e.id;try{const t=await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:"sync"})});if(!t.ok){const i=await t.json().catch(()=>({}));U(this,`Metrics sync failed: ${i.error||t.status}`,{tone:"error"})}}finally{this.syncingId=null,await this.refresh()}}fileToUploadUrl(e){return new Promise(t=>{const i=new FileReader;i.onload=async()=>{try{const s=await fetch("/api/upload",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({dataUrl:i.result,name:e.name})});if(!s.ok){t(null);return}const{url:n}=await s.json();t(n)}catch{t(null)}},i.onerror=()=>t(null),i.readAsDataURL(e)})}pickImageStyle(e){const t=Hi.find(s=>s.key===e),i=this.editImageDna.trim()===""||Hi.some(s=>s.dna===this.editImageDna.trim());this.editImageStyle=e,t&&i&&(this.editImageDna=t.dna),this.dirtyFields.add("image_style")}async uploadRefImage(e){const t=e.target.files?.[0];if(!t)return;const i=await this.fileToUploadUrl(t);i&&(this.editImageRef=i,this.dirtyFields.add("image_ref_url"),this.requestUpdate())}async genImage(e,t=""){this.imaging=[...new Set([...this.imaging,e.id])];const i={...this.imageErrors};delete i[e.id],this.imageErrors=i;for(const n of[...this.toldImageErrors])n.startsWith(`${e.id}:`)&&this.toldImageErrors.delete(n);let s=null;try{s=await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({action:"gen-image",direction:t,style:this.imageStyleOf(e)})})}catch{}if(!s||!s.ok&&s.status!==409){this.imaging=this.imaging.filter(o=>o!==e.id);const n=s?(await s.json().catch(()=>null))?.error:null;this.imageErrors={...this.imageErrors,[e.id]:n||"Couldn't reach Mana to start the image."},U(this,"Couldn't start the image. Try again.",{tone:"error"});return}setTimeout(()=>void this.refresh(),2500)}async setDraftImage(e,t){await fetch(`/api/publisher/drafts/${e.id}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({image_url:t})}),await this.refresh()}async openLibrary(e){await me(()=>import("./notes-media-TYGNySFe.js"),__vite__mapDeps([10,6,7,8,9])),this.libraryFor=e}renderStylePicker(e,t,i,s={}){const n=this.stylePickerFor===e,o=a=>a==="auto"?"Mana picks":Hi.find(l=>l.key===a)?.label??a.replace(/-/g," ");return r`
      <div class="relative shrink-0">
        <button type="button" class="flex items-center gap-1.5 h-[30px] pl-1.5 pr-2 rounded-lg border border-line hover:border-ink text-left disabled:opacity-40" ?disabled=${!!s.disabled}
          aria-haspopup="listbox" aria-expanded=${n} title="Image style"
          @click=${()=>{this.stylePickerFor=n?null:e}}>
          ${dl(t,"w-[27px] h-[18px]")}
          <span class="truncate text-[12px] text-ink">${o(t)}</span>
          <sc-icon name="lucide-chevron-down" class="w-3.5 h-3.5 text-muted shrink-0"></sc-icon>
        </button>
        ${n?r`
          <div class="fixed inset-0 z-40" @click=${()=>{this.stylePickerFor=null}}></div>
          <ul role="listbox" class="absolute z-50 ${s.up?"bottom-full mb-1 left-0":"top-full mt-1 right-0"} w-60 p-1 rounded-xl border border-line bg-popover shadow-lg">
            ${Hi.map(a=>r`<li><button type="button" role="option" aria-selected=${a.key===t}
              class="w-full flex items-center gap-3 px-2 py-1.5 rounded-lg text-left ${a.key===t?"bg-accent-soft":"hover:bg-hover"}"
              @click=${()=>{i(a.key),this.stylePickerFor=null}}>
              ${dl(a.key)}<span class="text-[13px] text-ink">${o(a.key)}</span></button></li>`)}
          </ul>`:c}
      </div>`}renderImageConfig(){return r`
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-3">
          <span class="flex items-center gap-1 text-xs text-muted">Image style
            <span class="inline-flex text-muted/70 hover:text-ink cursor-help" tabindex="0"
              title="The default for this topic's images. Each post can pick another style next to Make image.">${Be("info","w-3.5 h-3.5")}</span></span>
          ${this.renderStylePicker(-1,this.editImageStyle,e=>this.pickImageStyle(e))}
        </div>
        <label class="block text-xs text-muted">Image brand notes: palette, motifs, do's and don'ts
          <textarea class="mt-1 w-full h-20 px-3 py-2 text-sm bg-surface border border-line rounded-lg resize-y focus:outline-none focus:border-ink text-ink"
            .value=${this.editImageDna}
            @input=${e=>{this.dirtyFields.add("image_dna"),this.editImageDna=e.target.value}}></textarea></label>
        <div class="flex items-center gap-3">
          ${this.editImageRef?r`<img src=${this.editImageRef} alt="style reference" class="w-14 h-14 object-cover rounded-lg border border-line" />
                <button type="button" class="text-[11px] text-muted hover:text-red-600" @click=${()=>{this.editImageRef=null,this.dirtyFields.add("image_ref_url")}}>remove reference</button>`:r`<label class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2 cursor-pointer">
                + add a reference image (generation matches its style)
                <input type="file" accept="image/*" class="hidden" @change=${e=>void this.uploadRefImage(e)} /></label>`}
        </div>
      </div>`}renderResearch(e){let t=null;try{t=e.research?JSON.parse(e.research):null}catch{}if(!t||!t.queries?.length&&!t.items?.length)return c;const i=this.researchOpenId===e.id;return r`
      <div class="px-4 pt-1">
        <button type="button" class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2"
          @click=${()=>{this.researchOpenId=i?null:e.id}}
        >${i?"▾":"▸"} research trail (${t.items?.length??0} sources)</button>
        ${i?r`<div class="mt-1.5 mb-1 rounded-lg border border-line/60 bg-bg px-3 py-2 space-y-1.5">
              ${t.queries?.length?r`<p class="text-[11px] text-muted"><span class="font-semibold text-[10px]">searched</span> ${t.queries.join(" · ")}</p>`:c}
              ${(t.items??[]).map(s=>r`
                <p class="text-[11px] leading-snug">
                  ${s.url?r`<a class="text-ink underline decoration-line underline-offset-2 hover:decoration-ink" href=${s.url} target="_blank" rel="noopener">${s.title||s.url}</a>`:r`<span class="text-ink">${s.title||"(untitled)"}</span>`}
                  ${s.note?r`<span class="text-muted"> — ${s.note}</span>`:c}
                </p>`)}
            </div>`:c}
      </div>
    `}renderHookAlts(e){if(e.status!=="draft")return c;const t=this.parseHooks(e);return t.length?r`
      <div class="px-4 pt-1 flex flex-wrap items-center gap-1.5">
        <span class="text-[10px] text-muted/70 font-semibold">try hook</span>
        ${t.map(i=>r`
          <button type="button" title=${i}
            class="max-w-[16rem] truncate px-2 py-0.5 text-[11px] rounded-full border border-line text-muted hover:text-ink hover:border-ink"
            @click=${()=>this.swapHook(e,i)}
          >${i}</button>`)}
      </div>`:c}imageStyleOf(e){const t=this.imageStyleFor[e.id];if(t)return t;const i=this.verticals.find(s=>s.id===e.vertical_id)?.image_style??"";return Hi.some(s=>s.key===i)?i:"photo"}renderDraftImage(e){if(_e(e)||e.status==="posted")return c;const t=this.imaging.includes(e.id),i="shrink-0 px-2.5 py-1.5 text-[12px] rounded-lg border border-line text-ink hover:border-ink disabled:opacity-40",s=this.imageStyleOf(e);return r`
      <section class="px-1 space-y-1.5">
        <div class="flex items-center gap-1.5">
          <span class="w-14 shrink-0 text-[12px] font-semibold text-muted">Image</span>
          ${this.renderStylePicker(e.id,s,n=>{this.imageStyleFor={...this.imageStyleFor,[e.id]:n}},{up:!0,disabled:t})}
          <button type="button" class=${i} ?disabled=${t} @click=${()=>void this.genImage(e)}>${e.image_url?"New image":"Make image"}</button>
          <button type="button" class=${i} @click=${()=>void this.openLibrary(e.id)}>Library</button>
          ${e.image_url?r`<button type="button" class="shrink-0 px-1 text-[12px] text-muted hover:text-red-600" @click=${()=>void this.setDraftImage(e,null)}>Remove</button>`:c}
        </div>
        ${t?r`<p class="flex items-center gap-1.5 px-1 text-[11px] text-ink">
            <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>Making the image, about 40 seconds</p>`:this.imageErrors[e.id]?r`<p role="alert" class="px-1 text-[11px] text-red-600">The image didn't come: ${this.imageErrors[e.id]}</p>`:c}
      </section>`}renderDraftCard(e){const t=this.editingId===e.id,i=t?this.editBody:e.body,s=i.length,n=i.split(/\s+/).filter(Boolean).length;return r`
      <div class="rounded-lg bg-bg">
        <div class="flex items-center gap-2 px-4 pt-3">
          <span class="text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${_e(e)?al:rl[e.pillar]}">${_e(e)?"🎬 Script":Ls[e.pillar]}</span>
          ${e.status!=="draft"?r`<span class="text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${e.status==="posted"?"bg-accent/15 text-accent":"bg-line text-muted"}">${e.status}</span>`:c}
          <span class="ml-auto text-[10px] ${!_e(e)&&s>1300?"text-amber-600":"text-muted"}">${_e(e)?`${n} words`:`${s} chars`}</span>
        </div>
        ${e.source_note?r`<p class="px-4 pt-1 text-[11px] text-muted">why now: ${e.source_note}
              ${e.source_url?r` · <a class="underline hover:text-ink" href=${e.source_url} target="_blank" rel="noopener">source</a>`:c}</p>`:c}
        ${this.renderResearch(e)}
        ${t?r`<textarea
              class="mx-4 my-2 w-[calc(100%-2rem)] h-56 px-3 py-2 text-sm bg-bg border border-line rounded-lg resize-y focus:outline-none focus:border-ink leading-relaxed"
              .value=${this.editBody}
              @input=${o=>{this.editBody=o.target.value}}
              @keydown=${o=>{o.key==="Escape"&&(this.editingId=null)}}
            ></textarea>`:r`<pre class="px-4 py-2 text-sm text-ink whitespace-pre-wrap font-sans leading-relaxed cursor-text" @click=${()=>e.status==="draft"&&this.startEdit(e)}>${e.body}</pre>`}
        ${this.renderHookAlts(e)}
        ${this.renderDraftImage(e)}
        <div class="flex items-center gap-2 px-4 pb-3">
          ${e.status==="draft"?r`
              <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium"
                @click=${()=>t?void this.commitEdit(e,!0):void this.act(e,"approve")}
              >${!_e(e)&&this.webhookConfigured?"Approve & post":"Approve"}</button>
              ${t?r`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" @click=${()=>void this.commitEdit(e)}>Save edit</button>`:r`<button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-muted hover:text-ink hover:bg-hover" @click=${()=>this.startEdit(e)}>Edit</button>`}
              <button type="button" class="ml-auto text-[11px] text-muted hover:text-red-600" @click=${()=>void this.act(e,"discard")}>discard</button>`:e.status==="approved"?r`
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover"
                  @click=${()=>void this.copyBody(e)}>${this.copiedId===e.id?"Copied ✓":_e(e)?"Copy script":"Copy post"}</button>
                <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10"
                  @click=${()=>void this.act(e,"mark-posted")}>${_e(e)?"Video is up":"I posted it"}</button>
                <button type="button" class="ml-auto text-[11px] text-muted hover:text-ink" @click=${()=>void this.act(e,"reopen")}>back to drafts</button>`:r`<span class="text-[11px] text-muted">${e.posted_at?new Date(e.posted_at*1e3).toLocaleDateString():""}</span>
                ${_e(e)?c:this.renderMetrics(e)}
                <span class="ml-auto inline-flex items-center gap-2">
                  <button type="button" class="text-[11px] text-muted hover:text-ink" title="Mis-tap? Back to approved (doesn't touch LinkedIn)" @click=${()=>void this.act(e,"unpost")}>undo</button>
                  <button type="button" class="text-[11px] text-muted hover:text-red-600" title="Delete from the archive" @click=${()=>void this.removeDraft(e)}>delete</button>
                  <button type="button" class="px-2 py-1 text-[11px] rounded-md border border-line text-muted hover:text-ink" @click=${()=>void this.copyBody(e)}>${this.copiedId===e.id?"Copied ✓":"Copy"}</button>
                </span>`}
        </div>
      </div>
    `}renderMetrics(e){if(this.metricsForId===e.id)return r`<span class="inline-flex items-center gap-1.5 flex-wrap">
        ${ao.map(s=>r`<label class="inline-flex items-center gap-0.5 text-[10px] text-muted">${s.slice(0,4)}
          <input type="number" min="0" class="w-14 px-1 py-0.5 text-[11px] bg-bg border border-line rounded text-right focus:outline-none focus:border-ink"
            .value=${this.metricsDraft[s]}
            @input=${n=>{this.metricsDraft={...this.metricsDraft,[s]:n.target.value}}}
            @keydown=${n=>{n.key==="Enter"?this.saveMetrics(e):n.key==="Escape"&&(this.metricsForId=null)}}
          /></label>`)}
        <button type="button" class="px-1.5 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.saveMetrics(e)}>save</button>
      </span>`;const t=ao.some(s=>e[s]!=null),i=e.metrics_synced_at!=null;return r`<span class="inline-flex items-center gap-1.5 flex-wrap">
      <button type="button" class="inline-flex items-center gap-1.5 text-[10px] text-muted hover:text-ink" title=${i?"Auto-synced from LinkedIn — click to override by hand":"Log this post's numbers from LinkedIn analytics"}
        @click=${()=>this.openMetrics(e)}>
        ${t?r`${e.impressions!=null?r`<span>👁 ${e.impressions}</span>`:c}
            ${e.reactions!=null?r`<span>👍 ${e.reactions}</span>`:c}
            ${e.comments!=null?r`<span>💬 ${e.comments}</span>`:c}
            ${e.leads!=null?r`<span class="text-accent font-medium">→ ${e.leads} lead${e.leads===1?"":"s"}</span>`:c}`:r`<span class="underline decoration-line underline-offset-2">+ log metrics</span>`}
      </button>
      ${i?r`<span class="text-[9px] text-accent/80" title="From LinkedIn's Member Post Analytics API">⟳ synced</span>`:c}
      ${this.renderMetricsSource(e)}
    </span>`}renderMetricsSource(e){return this.postUrlForId===e.id?r`<span class="inline-flex items-center gap-1">
        <input type="url" placeholder="https://linkedin.com/…/posts/…" .value=${this.postUrlDraft}
          class="w-52 px-1.5 py-0.5 text-[10px] bg-bg border border-line rounded focus:outline-none focus:border-ink"
          @input=${t=>{this.postUrlDraft=t.target.value}}
          @keydown=${t=>{t.key==="Enter"?this.savePostUrl(e):t.key==="Escape"&&(this.postUrlForId=null)}} />
        <button type="button" class="px-1 py-0.5 text-[10px] rounded border border-ink text-ink hover:bg-hover" @click=${()=>void this.savePostUrl(e)}>save</button>
      </span>`:r`
      ${e.post_url?r`<a class="text-[10px] text-muted hover:text-ink underline decoration-line underline-offset-2" href=${e.post_url} target="_blank" rel="noopener">↗ post</a>`:r`<button type="button" class="text-[10px] text-muted/70 hover:text-ink" title="Paste the LinkedIn post URL to enable metric auto-sync"
            @click=${()=>{this.postUrlForId=e.id,this.postUrlDraft=e.post_url??""}}>+ link post</button>`}
      ${this.linkedinConfigured&&(e.post_url||e.post_urn)?r`<button type="button" class="text-[10px] text-accent/90 hover:text-accent ${this.syncingId===e.id?"opacity-50 pointer-events-none":""}"
            title="Pull real impressions/reactions/comments from LinkedIn now"
            @click=${()=>void this.syncMetrics(e)}>${this.syncingId===e.id?"syncing…":"⟳ sync"}</button>`:c}`}renderListRow(e){const t=this.expandedId===e.id,i=(e.body.split(`
`).find(n=>n.trim())||"").slice(0,100),s=this.activeVerticalId===null&&this.wide?this.verticals.find(n=>n.id===e.vertical_id)?.name:void 0;return r`
      <li class="pub-row">
        <button type="button" class="group w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-hover"
          @click=${()=>{e.status==="posted"?this.expandedId=t?null:e.id:this.openEditor(e.id)}}>
          <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ${_e(e)?al:rl[e.pillar]}">${_e(e)?"🎬 Script":Ls[e.pillar]}</span>
          <span class="flex-1 min-w-0 text-sm text-ink font-semibold group-hover:underline underline-offset-2 truncate">${i}</span>
          ${s?r`<span class="text-[10px] text-muted shrink-0 max-w-[8rem] truncate">${s}</span>`:c}
          ${e.status==="posted"&&e.impressions!=null?r`<span class="text-[10px] text-muted shrink-0">👁 ${e.impressions}${e.leads?r` · <span class="text-accent">→${e.leads}</span>`:c}</span>`:c}
          <span class="text-[10px] ${e.status==="posting"||e.scheduled_at&&e.status==="approved"?"text-accent":"text-muted"} shrink-0">${e.status==="posting"?"Posting…":e.scheduled_at&&e.status==="approved"?bb(e.scheduled_at):new Date((e.posted_at??e.created_at)*1e3).toLocaleDateString(void 0,{month:"short",day:"numeric"})}</span>
        </button>
        ${t?r`<div class="px-2 pb-2">${this.renderDraftCard(e)}</div>`:c}
      </li>
    `}async saveLinkedInApp(){if(!(!this.liClientId.trim()||this.liSaving)){this.liSaving=!0;try{if(!(await fetch("/api/publisher/linkedin/app",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify({clientId:this.liClientId.trim(),clientSecret:this.liClientSecret.trim()||void 0})})).ok){U(this,"Couldn't save the app details. Try again.",{tone:"error"});return}this.liClientSecret="",await this.refresh()}finally{this.liSaving=!1}}}async disconnectLinkedIn(){await It(this,{title:"Disconnect LinkedIn?",body:"Scheduled posts won't go out until you connect again.",confirm:"Disconnect",tone:"warning"})&&(await fetch("/api/publisher/linkedin",{method:"DELETE"}),await this.refresh(),U(this,"LinkedIn disconnected"))}renderSettingsPage(){const e=n=>r`<span class="inline-block w-1.5 h-1.5 rounded-full ${n?"bg-accent":"bg-line"}"></span>`,t=this.linkedin,i=t?.expiresAt?Math.ceil((t.expiresAt-Date.now())/864e5):null,s="mt-1 w-full px-2.5 py-1.5 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:border-ink text-ink";return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-4">
        <div class="max-w-lg mx-auto space-y-5 pb-6">
          <section class="mana-card p-4 space-y-3">
            <div class="flex items-center gap-2">
              <span class="text-sm text-ink font-medium">LinkedIn</span>
              <span class="ml-auto inline-flex items-center gap-1.5 text-[12px] text-muted">${e(!!t?.connected)}
                ${t?.connected?`Connected as ${t.name??"you"}${i!==null?` · ${i} day${i===1?"":"s"} left`:""}`:t?.expiresAt?"Connection expired":"Not connected"}</span>
            </div>
            ${t?.connected?r`<div class="flex items-center gap-2">
                  <a class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover" href="/api/publisher/linkedin/connect">Reconnect</a>
                  <button type="button" class="text-[12px] text-muted hover:text-red-600" @click=${()=>void this.disconnectLinkedIn()}>Disconnect</button>
                  <span class="ml-auto text-[11px] text-muted">LinkedIn logins last 60 days. Mana reminds you 5 days before.</span>
                </div>`:r`
                <ol class="text-[12px] text-muted leading-relaxed list-decimal pl-4 space-y-1">
                  <li>Open <a class="underline decoration-line underline-offset-2 hover:text-ink" href="https://www.linkedin.com/developers/apps/new" target="_blank" rel="noopener">LinkedIn Developers → Create app</a>. It asks for a LinkedIn Page; your company page works. The app stays private to you.</li>
                  <li>Under Products, add <b>Share on LinkedIn</b> and <b>Sign In with LinkedIn using OpenID Connect</b>. Both are instant.</li>
                  <li>Under Auth, add this redirect URL:
                    <code class="block mt-1 px-2 py-1 rounded bg-hover text-ink text-[11px] break-all select-all">${t?.redirectUrl??""}</code></li>
                  <li>Paste the app's Client ID and Client Secret below, save, then Connect.</li>
                </ol>
                <label class="block text-[11px] text-muted">Client ID
                  <input type="text" class=${s} placeholder=${t?.hasApp?"saved, paste to replace":""} .value=${this.liClientId}
                    @input=${n=>{this.liClientId=n.target.value}} /></label>
                <label class="block text-[11px] text-muted">Client Secret
                  <input type="password" class=${s} placeholder=${t?.hasApp?"saved, paste to replace":""} .value=${this.liClientSecret}
                    @input=${n=>{this.liClientSecret=n.target.value}} /></label>
                <div class="flex items-center justify-end gap-2">
                  <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-line text-ink hover:bg-hover ${this.liClientId.trim()?"":"opacity-40 pointer-events-none"}"
                    @click=${()=>void this.saveLinkedInApp()}>${this.liSaving?"Saving…":"Save app"}</button>
                  <a class="px-3 py-1.5 text-sm rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium ${t?.hasApp?"":"opacity-40 pointer-events-none"}"
                    href="/api/publisher/linkedin/connect">Connect LinkedIn</a>
                </div>`}
          </section>

          <section class="space-y-2">
            <button type="button" class="text-[11px] text-muted hover:text-ink underline decoration-line underline-offset-2" @click=${()=>{this.showLegacy=!this.showLegacy}}>
              ${this.showLegacy?"Hide":"Show"} older settings (n8n webhook, analytics token)</button>
            ${this.showLegacy?r`
              <div class="mana-card p-4 space-y-2.5">
                <div class="flex items-center gap-2 text-[11px] text-muted">
                  <span class="inline-flex items-center gap-1">${e(this.webhookConfigured)} n8n webhook ${this.webhookConfigured?"set":"not set"}</span>
                  <span class="inline-flex items-center gap-1 ml-auto">${e(this.linkedinConfigured)} ${this.linkedinConfigured?"metrics token set":"no metrics token"}</span>
                </div>
                <p class="text-[11px] text-muted leading-snug">The webhook only posts when LinkedIn isn't connected above, and it can't send images.</p>
                <label class="block text-[11px] text-muted">Posting webhook (n8n → LinkedIn)
                  <input type="text" placeholder="https://…/webhook/publisher-linkedin" class=${s}
                    .value=${this.webhookUrl} @input=${n=>{this.webhookUrl=n.target.value}} /></label>
                <input type="text" placeholder="shared secret (optional)" class=${s}
                  .value=${this.webhookSecret} @input=${n=>{this.webhookSecret=n.target.value}} />
                <label class="block text-[11px] text-muted">Analytics token (scope <code class="text-[10px]">r_member_postAnalytics</code>, needs LinkedIn's Community Management approval)
                  <input type="password" placeholder=${this.linkedinConfigured?"token set, paste to replace":"LinkedIn access token"} class=${s}
                    .value=${this.linkedinToken} @input=${n=>{this.linkedinToken=n.target.value}} /></label>
                <div class="flex justify-end">
                  <button type="button" class="px-3 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover" @click=${()=>void this.savePosting()}>Save</button>
                </div>
              </div>`:c}
          </section>
        </div>
      </div>`}renderNeedsNumbers(e){const t=this.drafts.filter(i=>i.status==="posted"&&i.impressions==null&&!_e(i)&&this.inTopic(i)&&(i.posted_at??0)<=e-172800&&(i.posted_at??0)>=e-1814400).sort((i,s)=>(s.posted_at??0)-(i.posted_at??0));return t.length?r`
      <section class="mana-card px-3 py-2.5">
        <h4 class="text-sm font-semibold text-ink">How did these do?</h4>
        <p class="text-[11px] text-muted">Their numbers pick the next format and the openings the writer learns from.</p>
        <ul class="mt-1">${t.map(i=>r`<li>
          <button type="button" class="w-full flex items-center gap-2 px-1.5 py-1.5 rounded-lg text-left text-[13px] hover:bg-hover"
            @click=${()=>{this.setVertical(i.vertical_id),this.expandedId=i.id,this.openMetrics(i)}}>
            <span class="flex-1 min-w-0 truncate text-ink">${(i.hook_used||i.body.split(`
`).find(s=>s.trim())||"").trim()}</span>
            <span class="shrink-0 text-[12px] text-accent">Enter numbers</span>
          </button></li>`)}</ul>
      </section>`:c}renderQueue(){if(this.loading)return r`<div class="flex-1"></div>`;if(!this.verticals.length)return r`<div class="flex-1 min-h-0 overflow-y-auto p-3">
        <div class="max-w-3xl mx-auto mana-card px-4 py-6 text-center">
          <p class="text-sm text-ink font-medium">Start with a topic.</p>
          <p class="text-xs text-muted mt-1 max-w-md mx-auto">A topic is one thing you post about, with its own audience, voice, language and weekly target. Nothing posts without your approval.</p>
          <button type="button" class="mt-3 px-4 py-1.5 text-sm rounded-lg border border-ink text-ink hover:bg-hover" @click=${()=>this.openWizard()}>Create a topic</button>
        </div>
      </div>`;const e=t=>this.drafts.filter(i=>ro(i)===t&&this.inTopic(i)).sort((i,s)=>t==="scheduled"?(i.scheduled_at??0)-(s.scheduled_at??0):(s.posted_at??s.created_at)-(i.posted_at??i.created_at)).slice(0,t==="posted"?100:void 0);return this.activeVertical?this.renderTopicList(e):c}renderTopicList(e){const t=_s.map(i=>({...i,items:e(i.key)})).filter(i=>i.items.length);return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="max-w-3xl mx-auto space-y-4">
        ${this.generating?r`<div class="px-4 py-3 mana-card">
              <div class="flex items-center gap-2 text-xs text-ink">
                <span class="inline-block w-3 h-3 rounded-full border-2 border-line border-t-accent animate-spin"></span>
                ${this.genStatusText()}
              </div>
            </div>`:c}
        ${t.length||this.generating?c:r`<p class="px-1 py-6 text-center text-xs text-muted">No posts in ${this.activeVertical.name} yet. Press New post.</p>`}
        ${t.map(i=>r`
          <section class="space-y-1.5">
            <h4 class="px-1 text-[11px] font-semibold text-muted">${i.label} <span class="tabular-nums font-normal">${i.items.length}</span></h4>
            ${i.key==="posted"?this.renderNeedsNumbers(Os()):c}
            <ul class="mana-card overflow-hidden">${i.items.map(s=>this.renderListRow(s))}</ul>
          </section>`)}
       </div>
      </div>`}navRow(e,t){return r`
      <button type="button" class="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm text-left ${t.active?"bg-accent-soft text-ink font-medium":"text-muted hover:text-ink hover:bg-hover"}"
        @click=${t.onClick}>
        ${Be(t.icon,"w-4 h-4 shrink-0")}
        <span class="flex-1 min-w-0 truncate">${e}</span>
        ${t.badge?r`<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-soft text-accent font-medium">${t.badge}</span>`:c}
        ${t.count?r`<span class="text-xs text-muted">${t.count}</span>`:c}
      </button>`}toggleNav(){this.navHidden=!this.navHidden;try{localStorage.setItem("cockpit.publisher_nav_hidden",this.navHidden?"1":"0")}catch{}}startResize(e){const t=e.currentTarget,i=e.clientX,s=this.navWidth;t.setPointerCapture(e.pointerId);const n=a=>{this.navWidth=Math.min(ol,Math.max(nl,s+a.clientX-i))},o=()=>{t.removeEventListener("pointermove",n),t.removeEventListener("pointerup",o),t.removeEventListener("pointercancel",o);try{localStorage.setItem("cockpit.publisher_nav_width",String(this.navWidth))}catch{}};t.addEventListener("pointermove",n),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),e.preventDefault()}groupHeader(e,t){return r`
      <div class="flex items-center pl-1 pr-1 pt-3 pb-0.5">
        <h3 class="flex-1 px-2 py-0.5 text-[0.7rem] font-semibold text-muted">${e}</h3>
        ${t??c}
      </div>`}renderTopicRow(e,t){const i=this.drafts.filter(n=>n.vertical_id===e.id&&ro(n)==="draft").length,s=this.activeVerticalId===e.id&&(this.view==="queue"||this.view==="editor"||this.view==="wizard"&&this.wizardEditId===e.id);return r`
      <div class="relative ${this.topicDrag.dropClass(e.id)}"
        draggable="true"
        @mousedown=${()=>this.topicDrag.arm(e.id)}
        @mouseup=${this.topicDrag.disarm}
        @dragstart=${n=>this.topicDrag.onDragStart(n,e.id)}
        @dragend=${this.topicDrag.onDragEnd}
        @dragover=${n=>this.topicDrag.onDragOver(n,e.id,t)}
        @dragleave=${this.topicDrag.onDragLeave}
        @drop=${n=>this.topicDrag.onDrop(n,e.id,t)}>
        <button type="button" aria-current=${s?"page":c}
          class="w-full min-w-0 flex items-center gap-2 px-3 py-1.5 rounded-lg text-left ${s?"bg-accent-soft":"hover:bg-hover"} ${this.topicDrag.isDragging(e.id)&&this.topicDrag.active?"opacity-40":""}"
          title=${e.name}
          @click=${()=>this.setVertical(e.id)}>
          <span class="flex-1 min-w-0 truncate text-sm text-ink">${e.name}</span>
          ${i?r`<span class="shrink-0 text-xs text-muted tabular-nums" title="${i} draft${i===1?"":"s"}">${i}</span>`:c}
        </button>
      </div>`}pipelineItems(){return[{label:"Results",icon:"bar-chart",active:this.view==="results"&&this.activeVerticalId===null,count:0,onClick:()=>this.openResults()}]}openResults(){this.setVertical(null),this.view="results",this.navOpen=!1,this.loadInsights(!0)}renderNavRail(){const e="relative w-9 h-9 grid place-items-center rounded-lg";return r`
      <aside class="shrink-0 w-12 h-full flex flex-col items-center gap-1 pt-3 pb-2 bg-surface border-r border-line/60 overflow-y-auto">
        <button type="button" class="${e} text-muted hover:text-ink hover:bg-hover" aria-label="Show sidebar" title="Show sidebar"
          @click=${()=>this.toggleNav()}>${Be("layout-sidebar")}</button>
        ${this.pipelineItems().map(t=>r`<button type="button" class="${e} ${t.active?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
          aria-label=${t.label} title=${t.count?`${t.label} (${t.count})`:t.label} @click=${t.onClick}>${Be(t.icon)}</button>`)}
        <div class="w-6 border-t border-line/60 my-1"></div>
        ${this.verticals.map(t=>{const i=this.activeVerticalId===t.id&&this.view!=="settings",s=this.drafts.filter(n=>n.vertical_id===t.id&&ro(n)==="draft").length;return r`<button type="button" class="${e} text-[13px] font-semibold ${i?"bg-accent-soft text-ink":"text-muted hover:text-ink hover:bg-hover"}"
            aria-label=${t.name} title=${s?`${t.name} (${s} draft${s===1?"":"s"})`:t.name} @click=${()=>this.setVertical(t.id)}>
            ${t.name.trim().charAt(0).toUpperCase()}
            ${s?r`<span class="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent"></span>`:c}</button>`})}
      </aside>`}renderNav(){const e=r`<button type="button" aria-label="New topic" title="New topic"
      class="w-6 h-6 grid place-items-center rounded-md text-muted hover:text-ink hover:bg-hover" @click=${()=>this.openWizard()}>${Be("plus","w-3.5 h-3.5")}</button>`;return r`
      ${this.wide?r`<div class="flex items-center justify-between gap-2 pl-4 pr-2 pt-3 pb-1 shrink-0">
        <h2 class="text-sm font-semibold text-ink">Publisher</h2>
        <button type="button" class="w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover"
          aria-label="Hide sidebar" title="Hide sidebar" @click=${()=>this.toggleNav()}>${Be("layout-sidebar")}</button>
      </div>`:c}
      <nav class="flex-1 min-h-0 overflow-y-auto px-2 ${this.wide?"":"pt-3"} pb-2" aria-label="Publisher">
        ${this.pipelineItems().map(t=>this.navRow(t.label,t))}
        ${this.groupHeader("Topics",e)}
        ${this.verticals.map((t,i)=>this.renderTopicRow(t,i))}
        ${this.verticals.length||this.loading?c:r`<button type="button" class="w-full px-3 py-1.5 rounded-lg text-sm text-left text-muted hover:text-ink hover:bg-hover"
          @click=${()=>this.openWizard()}>Create your first topic</button>`}
      </nav>
      <div class="px-2 pb-2 shrink-0 border-t border-line/60 pt-2">
        ${this.navRow(this.linkedin?.connected?"LinkedIn connected":"Connect LinkedIn",{icon:"settings",active:this.view==="settings",badge:this.linkedin?.connected||!this.linkedin?void 0:"off",onClick:()=>{this.view="settings",this.navOpen=!1}})}
      </div>`}renderResults(){const e=this.verticals;if(!e.length)return r`<p class="p-6 text-center text-xs text-muted">No topics yet.</p>`;if(!this.insights)return r`<div class="flex-1 min-h-0 p-3"><p class="p-6 text-center text-xs text-muted">Loading results…</p></div>`;const t=s=>s>=1e3?`${(s/1e3).toFixed(s>=1e4?0:1)}k`:String(Math.round(s)),i=(s,n,o)=>r`
      <div class="rounded-lg border border-line/70 px-3 py-2 min-w-0">
        <div class="text-[11px] text-muted truncate">${s}</div>
        <div class="text-lg font-semibold text-ink leading-tight tabular-nums">${n}</div>
        ${o?r`<div class="text-[10px] text-muted truncate">${o}</div>`:c}
      </div>`;return r`
      <div class="flex-1 min-h-0 overflow-y-auto p-3">
       <div class="max-w-3xl mx-auto space-y-3">
        ${this.renderNeedsNumbers(Os())}
        ${e.map(s=>{const n=this.insights.find(u=>u.topicId===s.id);if(!n)return c;const o=Math.round(s.posts_per_week*30/7),a=n.postedThisWeek,l=n.byFormat.filter(u=>u.avgImpressions!=null),d=Math.max(1,...l.map(u=>u.avgImpressions));return r`
            <section class="mana-card p-3 space-y-3">
              <div>
                <h4 class="text-sm font-semibold text-ink">${s.name}</h4>
                <p class="text-[11px] text-muted">${s.goal?.trim()?`Goal: ${s.goal.trim()}`:"No goal set. Add one in Edit topic."}</p>
              </div>
              <div>
                <div class="flex items-baseline justify-between text-[11px] text-muted mb-1">
                  <span>This week</span><span class="text-ink tabular-nums">${a} of ${s.posts_per_week}</span>
                </div>
                <div class="h-1.5 rounded-full bg-line overflow-hidden" role="meter" aria-valuemin="0" aria-valuemax=${s.posts_per_week} aria-valuenow=${a} aria-label="Posts this week">
                  <div class="h-full rounded-full bg-accent" style="width:${Math.min(100,a/Math.max(1,s.posts_per_week)*100)}%"></div>
                </div>
              </div>
              <div class="grid grid-cols-2 ${this.wide?"sm:grid-cols-4":""} gap-2">
                ${i("Posts, 30 days",String(n.posts),`target about ${o}`)}
                ${i("Avg impressions",n.avgImpressions==null?"–":t(n.avgImpressions),n.measured?`${n.measured} of ${n.posts} measured`:"none measured yet")}
                ${i("Comments",String(n.comments))}
                ${i("Leads",String(n.leads),"logged by hand")}
              </div>
              ${l.length?r`
                <div>
                  <p class="text-[11px] text-muted mb-1.5">Avg impressions by format</p>
                  <div class="space-y-1.5">${l.map(u=>r`
                    <div class="flex items-center gap-2 text-[12px]" title="${Ls[u.format]}: ${Math.round(u.avgImpressions)} average impressions over ${u.measured} measured post${u.measured===1?"":"s"}">
                      <span class="w-20 shrink-0 text-ink">${Ls[u.format]}</span>
                      <span class="flex-1 h-2"><span class="block h-full rounded bg-accent" style="width:${Math.max(2,u.avgImpressions/d*100)}%"></span></span>
                      <span class="w-20 shrink-0 text-right text-muted tabular-nums">${t(u.avgImpressions)} · ${u.measured}</span>
                    </div>`)}</div>
                </div>`:c}
              ${n.top.length?r`
                <div>
                  <p class="text-[11px] text-muted mb-1">Best posts</p>
                  <ul class="space-y-1">${n.top.map(u=>r`
                    <li class="flex items-center gap-2 text-[12px]">
                      <span class="flex-1 min-w-0 truncate text-ink">${u.hook}</span>
                      <span class="shrink-0 text-muted tabular-nums">${u.impressions!=null?`${t(u.impressions)} views`:""}${u.comments?` · ${u.comments} comments`:""}${u.leads?` · ${u.leads} lead${u.leads===1?"":"s"}`:""}</span>
                    </li>`)}</ul>
                </div>`:c}
              <p class="text-[11px] text-muted">${n.writeNext}</p>
              ${n.unmeasured?r`<p class="text-[11px] text-muted">${n.unmeasured} post${n.unmeasured===1?" has":"s have"} no numbers yet.
                <button type="button" class="underline decoration-line underline-offset-2 hover:text-ink" @click=${()=>this.setVertical(s.id)}>Log them in ${s.name}</button></p>`:c}
              ${n.posts?c:r`<p class="text-[11px] text-muted">Nothing published in the last 30 days.</p>`}
            </section>`})}
       </div>
      </div>`}async loadInsights(e=!1){const t=this.drafts.filter(i=>i.status==="posted").map(i=>`${i.id}:${i.pillar}:${i.posted_at}:${i.impressions}:${i.reactions}:${i.comments}:${i.leads}`).join(",");if(!(!e&&t===this.insightsFor&&this.insights)){this.insightsFor=t;try{const i=await fetch("/api/publisher/insights");i.ok&&(this.insights=(await i.json()).insights)}catch{}}}renderEditor(){const e=this.composing?null:this.drafts.find(n=>n.id===this.editorId)??null;if(!this.composing&&!e&&this.editorId!==this.createdId)return r`<p class="p-6 text-center text-xs text-muted">That post is gone.</p>`;const t=this.verticals.find(n=>n.id===(e?.vertical_id??this.activeVerticalId))??this.verticals[0],i=this.drafts.filter(n=>n.id!==e?.id),s=t?_d(t,i,Os(),this.takenTimes(e?.id)):null;return r`<publisher-editor class="flex flex-col flex-1 min-h-0"
      .draft=${e} .topics=${this.verticals} .defaultTopicId=${this.activeVerticalId} .defaultScheduleAt=${s}
      .backLabel=${this.activeVertical?.name??_s.find(n=>n.key===this.stage).label}
      .linkedinConnected=${!!this.linkedin?.connected} .webhookConfigured=${this.webhookConfigured} .twoCol=${this.twoCol} .authorName=${this.linkedin?.name??null}
      .renderImage=${n=>this.renderDraftImage(n)}
      .improving=${e!=null&&this.improving.includes(e.id)}
      .aiWriting=${this.composing&&(this.aiStartedAt!==null||this.generating)} .aiError=${this.composing?this.aiError:""}
      @ai-draft=${n=>void this.draftWithAi(n.detail)}
      @changed=${()=>void this.refresh()}
      @improved=${n=>{const o=this.drafts.find(a=>a.id===n.detail.id);o&&(!o.image_url||n.detail.image)&&!this.imaging.includes(o.id)&&this.genImage(o,n.detail.image)}}
      @opened=${n=>{this.composing=!1,this.editorId=n.detail.id,this.createdId=n.detail.id}}
      @moved=${n=>this.follow(n.detail.stage)}
      @close=${()=>void this.closeEditor()}
      @force-close=${()=>this.leaveEditor()}></publisher-editor>`}renderMainHeader(){if(this.view==="editor")return c;const e=this.activeVertical,t=e&&this.view==="queue",i=this.view==="settings"?"LinkedIn connection":this.view==="wizard"?this.wizardEditId!=null?"":"New topic":t?e.name:this.view==="results"?"Results":_s.find(o=>o.key===this.stage).label,s=this.view==="wizard"?"max-w-lg":"max-w-3xl",n=this.view==="wizard"&&this.wizardEditId!=null;return r`
      <header class="px-3 pt-3 shrink-0"><div class="${s} mx-auto w-full flex items-center gap-2 mana-card px-4 py-3">
        ${n?r`<button type="button" class="flex items-center h-8 pl-1 pr-2 -ml-1 rounded-lg text-sm font-medium text-accent hover:bg-hover"
                @click=${()=>void this.closeEditForm()}>${Be("chevron-left")} ${this.verticals.find(o=>o.id===this.wizardEditId)?.name??"Back"}</button>`:this.wide?c:r`<button type="button" class="shrink-0 w-8 h-8 -ml-2 grid place-items-center rounded-lg text-accent hover:bg-hover"
                aria-label="Back to topics" title="Topics" @click=${()=>{this.navOpen=!0}}>${Be("chevron-left")}</button>`}
        <div class="flex-1 min-w-0 ${this.wide?"min-h-8 flex flex-col justify-center":""}">
          <h3 class="text-sm font-semibold text-ink truncate" title=${i}>${i}</h3>
          ${t?r`<span class="block text-[11px] text-muted tabular-nums truncate">${this.postedThisWeek(e)} of ${e.posts_per_week} this week</span>`:c}
        </div>
        ${t?r`<button type="button" class="shrink-0 flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-sm font-semibold text-accent bg-accent-soft hover:brightness-105"
          title="Write a new post for ${e.name}" @click=${()=>this.openCompose()}>${Be("square-pen","w-3.5 h-3.5")} New post</button>`:c}
        ${t?r`<button type="button" class="shrink-0 w-8 h-8 grid place-items-center rounded-lg text-muted hover:text-ink hover:bg-hover"
          aria-label=${`Settings for ${e.name}`} title="Topic settings"
          @click=${()=>this.openWizard(e)}>${Be("settings")}</button>`:c}
      </div></header>`}render(){const e=this.wide?!this.navHidden:this.navOpen,t=this.wide||!this.navOpen;return r`
      <div class="relative h-full min-h-0 bg-bg p-3 overflow-hidden">
      <div class="publisher-tool-surface flex h-full min-h-0 w-full max-w-[80rem] ${this.chatOpen?"mr-auto":"mx-auto"} overflow-hidden rounded-lg border border-card-border shadow-[var(--card-shadow)]">
        ${this.wide&&this.navHidden?this.renderNavRail():c}
        <aside class="${e?"flex":"hidden"} relative flex-col h-full min-h-0 overflow-hidden bg-surface ${this.wide?"shrink-0 border-r border-line/60":"flex-1 min-w-0"}"
          style=${this.wide?`width:${this.navWidth}px`:""}>
          ${this.renderNav()}
          ${this.wide?r`<div class="absolute top-0 bottom-0 -right-1 w-2 z-10 cursor-col-resize hover:bg-accent/30 transition-colors" role="separator" aria-orientation="vertical"
            title="Drag to resize, double-click to reset"
            @pointerdown=${i=>this.startResize(i)}
            @dblclick=${()=>{this.navWidth=Is;try{localStorage.setItem("cockpit.publisher_nav_width",String(Is))}catch{}}}></div>`:c}
        </aside>
        <section class="${t?"flex":"hidden"} flex-col flex-1 min-w-0 min-h-0">
          ${this.renderMainHeader()}
          ${this.view==="wizard"?this.wizardEditId!=null?this.renderEditForm():this.renderWizard():this.view==="settings"?this.renderSettingsPage():this.view==="results"?this.renderResults():this.view==="editor"?this.renderEditor():this.renderQueue()}
        </section>
        ${this.libraryFor!==null?r`
          <notes-media-library .tab=${"all"}
            @close=${()=>{this.libraryFor=null}}
            @insert=${i=>{const s=this.libraryFor;this.libraryFor=null;const n=this.drafts.find(o=>o.id===s);n&&this.setDraftImage(n,i.detail.url)}}></notes-media-library>`:c}
        ${this.renderToast()}
        ${this.renderDialog()}
      </div>
      </div>
    `}};T([b({type:Boolean})],$.prototype,"chatOpen",2);T([h()],$.prototype,"verticals",2);T([h()],$.prototype,"drafts",2);T([h()],$.prototype,"webhookConfigured",2);T([h()],$.prototype,"linkedinConfigured",2);T([h()],$.prototype,"loading",2);T([h()],$.prototype,"fromCopy",2);T([h()],$.prototype,"activeVerticalId",2);T([h()],$.prototype,"stage",2);T([h()],$.prototype,"view",2);T([h()],$.prototype,"wide",2);T([h()],$.prototype,"navOpen",2);T([h()],$.prototype,"navWidth",2);T([h()],$.prototype,"navHidden",2);T([h()],$.prototype,"wizardEditId",2);T([h()],$.prototype,"wizardStep",2);T([h()],$.prototype,"wizard",2);T([h()],$.prototype,"wizardLang",2);T([h()],$.prototype,"wizardFormality",2);T([h()],$.prototype,"langOther",2);T([h()],$.prototype,"editPostsPerWeek",2);T([h()],$.prototype,"editImageStyle",2);T([h()],$.prototype,"editImageDna",2);T([h()],$.prototype,"editImageRef",2);T([h()],$.prototype,"imaging",2);T([h()],$.prototype,"improving",2);T([h()],$.prototype,"imageErrors",2);T([h()],$.prototype,"stylePickerFor",2);T([h()],$.prototype,"imageStyleFor",2);T([h()],$.prototype,"libraryFor",2);T([h()],$.prototype,"saving",2);T([h()],$.prototype,"editingId",2);T([h()],$.prototype,"editBody",2);T([h()],$.prototype,"composing",2);T([h()],$.prototype,"editorId",2);T([h()],$.prototype,"twoCol",2);T([h()],$.prototype,"aiTopicId",2);T([h()],$.prototype,"aiStartedAt",2);T([h()],$.prototype,"aiError",2);T([h()],$.prototype,"generating",2);T([h()],$.prototype,"genStartedAt",2);T([h()],$.prototype,"webhookUrl",2);T([h()],$.prototype,"webhookSecret",2);T([h()],$.prototype,"linkedinToken",2);T([h()],$.prototype,"linkedin",2);T([h()],$.prototype,"liClientId",2);T([h()],$.prototype,"liClientSecret",2);T([h()],$.prototype,"liSaving",2);T([h()],$.prototype,"showLegacy",2);T([h()],$.prototype,"postUrlForId",2);T([h()],$.prototype,"postUrlDraft",2);T([h()],$.prototype,"syncingId",2);T([h()],$.prototype,"copiedId",2);T([h()],$.prototype,"researchOpenId",2);T([h()],$.prototype,"expandedId",2);T([h()],$.prototype,"toastMsg",2);T([h()],$.prototype,"ask",2);T([h()],$.prototype,"insights",2);T([h()],$.prototype,"metricsForId",2);T([h()],$.prototype,"metricsDraft",2);$=T([k("publisher-section")],$);var vb=Object.defineProperty,yb=Object.getOwnPropertyDescriptor,hd=(e,t,i,s)=>{for(var n=s>1?void 0:s?yb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&vb(t,i,n),n};const ud=["M 100 600 q 0 -500, 500 -500 t 500 500 t -500 500 T 100 600 z","M 100 600 q -50 -400, 500 -500 t 450 550 t -500 500 T 100 600 z","M 100 600 q 0 -400, 500 -500 t 400 500 t -500 500 T 100 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 150 600 q 0 -600, 500 -500 t 500 550 t -500 500 T 150 600 z","M 100 600 q 100 -600, 500 -500 t 400 500 t -500 500 T 100 600 z"],ue=e=>Dd(`path("${ud[e-1]}")`),hl=200;let fn=class extends Pe{constructor(){super(...arguments),this.label="teleporting to the office…"}render(){const e=[0,2,1,3],t=[1,2,3,4,1,2,3,4].map((i,s)=>zt`<g class="blob b${i}${s>3?" alt":""}"><path d=${ud[e[i-1]]}></path></g>`);return r`<div class="orb" aria-hidden="true"><svg viewBox="0 0 1200 1200">${t}</svg></div><span class="label">${this.label}</span>`}};fn.styles=Ne`
    :host { display: grid; place-items: center; align-content: center; gap: .25rem; font-size: .875rem; letter-spacing: .04em;
      --glow: #101030; --blob-1: #984ddf; --blob-2: #4344ad; --blob-3: #74d9e1; --blob-4: #050515; }
    .orb { position: relative; width: ${hl}px; height: ${hl}px; display: grid; place-items: center; }
    .orb::before { content: ""; position: absolute; width: 70%; height: 70%; border-radius: 50%; background: var(--glow); filter: blur(28px); }
    svg { position: relative; width: 100%; height: 100%; overflow: visible; }
    .blob { animation: rotate 25s infinite alternate ease-in-out; transform-origin: 50% 50%; opacity: .7; }
    .blob path { animation: blob-1 5s infinite alternate cubic-bezier(.45, .2, .55, .8); transform-origin: 50% 50%; transform: scale(.8); }
    .blob.alt { animation-direction: alternate-reverse; opacity: .3; }
    .b1 path { fill: var(--blob-1); filter: blur(5px); }
    .b2 { animation-duration: 18s; animation-direction: alternate-reverse; }
    .b2 path { fill: var(--blob-2); animation-name: blob-2; animation-duration: 7s; filter: blur(4px); transform: scale(.78); }
    .b2.alt { animation-direction: alternate; }
    .b3 { animation-duration: 23s; }
    .b3 path { fill: var(--blob-3); animation-name: blob-3; animation-duration: 6s; filter: blur(2.5px); transform: scale(.76); }
    .b4 { animation-duration: 31s; animation-direction: alternate-reverse; opacity: .9; }
    .b4 path { fill: var(--blob-4); animation-name: blob-4; animation-duration: 10s; filter: blur(48px); transform: scale(.5); }
    .b4.alt { animation-direction: alternate; opacity: .8; }
    .label { margin-top: -.5rem; animation: fade 2.4s ease-in-out infinite; }
    @keyframes blob-1 { 0% { d: ${ue(1)}; } 30% { d: ${ue(2)}; } 70% { d: ${ue(3)}; } 100% { d: ${ue(4)}; } }
    @keyframes blob-2 { 0% { d: ${ue(3)}; } 40% { d: ${ue(5)}; } 80% { d: ${ue(2)}; } 100% { d: ${ue(6)}; } }
    @keyframes blob-3 { 0% { d: ${ue(2)}; } 35% { d: ${ue(4)}; } 75% { d: ${ue(6)}; } 100% { d: ${ue(3)}; } }
    @keyframes blob-4 { 0% { d: ${ue(4)}; } 30% { d: ${ue(6)}; } 70% { d: ${ue(2)}; } 100% { d: ${ue(5)}; } }
    @keyframes rotate { to { transform: rotate(360deg); } }
    @keyframes fade { 50% { opacity: .5; } }
    @media (prefers-reduced-motion: reduce) { .blob, .blob path, .label { animation: none; } }
  `;hd([b()],fn.prototype,"label",2);fn=hd([k("office-orb")],fn);var xb=Object.defineProperty,wb=Object.getOwnPropertyDescriptor,Rr=(e,t,i,s)=>{for(var n=s>1?void 0:s?wb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&xb(t,i,n),n};let gn=class extends S{constructor(){super(...arguments),this.ready=!1,this.failed=!1}connectedCallback(){super.connectedCallback(),this.load()}async load(){this.failed=!1;try{await me(()=>import("./newsroom-section-wD8TJ5Zd.js").then(e=>e.n),__vite__mapDeps([19,6,7,20,9])),this.ready=!0}catch{this.failed=!0}}render(){return this.ready?r`<newsroom-section class="flex flex-col flex-1 min-h-0"></newsroom-section>`:r`<div class="flex-1 grid place-items-center text-sm text-muted" role="status">${this.failed?r`<button class="rounded-lg p-3 hover:bg-hover" @click=${()=>void this.load()}>couldn't open the office. retry</button>`:r`<office-orb></office-orb>`}</div>${c}`}};Rr([h()],gn.prototype,"ready",2);Rr([h()],gn.prototype,"failed",2);gn=Rr([k("newsroom-loader")],gn);const pd="slmai.cockpit.ideasCache";let ki=null;function kb(){if(ki)return ki;try{const e=localStorage.getItem(pd);e&&(ki=JSON.parse(e))}catch{}return ki}function md(e){if(ki!==e){ki=e;try{localStorage.setItem(pd,JSON.stringify(e))}catch{}}}var $b=Object.defineProperty,Sb=Object.getOwnPropertyDescriptor,he=(e,t,i,s)=>{for(var n=s>1?void 0:s?Sb(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&$b(t,i,n),n};const ul="slmai.cockpit.ideasCollapsed",lo="slmai.cockpit.ideasSection.title",co="Backlog",Tb='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';let ae=class extends S{constructor(){super(...arguments),this.tabbed=!1,this.taskQuery="",this.collapsed=!1,this.showHidden=!1,this.editingTitle=!1,this.titleValue=co,this.ideas=[],this.highlightIds=on("idea"),this.onFresh=()=>{this.highlightIds=on("idea")},this.flash=new sn(this,"idea"),this.adding=!1,this.newText="",this.editingId=null,this.editText="",this.dragOverId=null,this.dragOverPos=null,this.dragOverCommit=!1,this.draggingId=null,this.movingIds=new Set,this.onIdeasChanged=()=>{this.load()},this.onOpsEvent=e=>{const t=e.detail;!t||t.action!=="refresh"||(this.flash.take(t),t.added?.kind==="idea"&&Sn("idea",t.added.id),this.load())},this.lastEmittedCount=-1,this.onPendingDelete=()=>this.requestUpdate(),this.swiped=new WeakSet,this.onCommitDragOver=e=>{e.dataTransfer?.types.includes("text/x-commit-id")&&(e.preventDefault(),e.dataTransfer.dropEffect="move",this.dragOverCommit=!0)},this.onCommitDragLeave=()=>{this.dragOverCommit=!1},this.onCommitDrop=async e=>{const t=e.dataTransfer?.getData("text/x-commit-id");if(!t)return;e.preventDefault(),this.dragOverCommit=!1;const i=(e.dataTransfer?.getData("text/plain")||"").trim();i&&await Rc(Number(t),i)}}connectedCallback(){super.connectedCallback(),this.collapsed=localStorage.getItem(ul)==="1",this.titleValue=localStorage.getItem(lo)??co,fetch("/api/settings").then(e=>e.json()).then(e=>{const t=e["ui.section.ideas.title"];t&&(this.titleValue=t,localStorage.setItem(lo,t))}).catch(()=>{}),this.ideas=kb()??[],this.load(),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener(ii,this.onPendingDelete),document.addEventListener(Ji,this.onFresh),this.onFresh()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(ii,this.onPendingDelete),document.removeEventListener(Ji,this.onFresh),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("ops-event",this.onOpsEvent)}clearHighlight(e){Lc("idea",e)}attachSwipes(){const e=t=>{const i=Number(t.dataset.rowKey?.replace("idea:",""));return this.ideas.find(s=>s.id===i)??null};for(const t of this.querySelectorAll("li.idea-li"))this.swiped.has(t)||(this.swiped.add(t),$r(t,{onRight:()=>{const i=e(t);i&&this.moveToWeek(i)},onLeft:()=>{const i=e(t);i&&$i(`idea:${i.id}`,"Idea deleted",()=>this.deleteIdea(i.id))}}))}updated(){this.attachSwipes(),md(this.ideas);const e=this.ideas.filter(i=>!i.hidden).length;if(e!==this.lastEmittedCount&&(this.lastEmittedCount=e,document.dispatchEvent(new CustomEvent("mana-ideas-count",{detail:{count:e}}))),this.editingId==null)return;const t=this.querySelector("textarea.idea-edit");t&&this.autoGrow(t)}autoGrow(e){e.style.height="auto",e.style.height=`${e.scrollHeight}px`}async load(){try{const t=await(await fetch("/api/ideas")).json();this.ideas=t.ideas}catch{}}startEditTitle(e){e.stopPropagation(),this.editingTitle=!0}commitTitleEdit(e){const t=e.trim()||co;this.editingTitle=!1,this.titleValue=t,localStorage.setItem(lo,t),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({"ui.section.ideas.title":t})})}onTitleKey(e){e.key==="Enter"?(e.preventDefault(),this.commitTitleEdit(e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editingTitle=!1)}toggleCollapsed(){this.collapsed=!this.collapsed,localStorage.setItem(ul,this.collapsed?"1":"0")}async toggleHidden(e,t){this.ideas=this.ideas.map(i=>i.id===e?{...i,hidden:t}:i);try{await Yi(`/api/ideas/${e}`,{hidden:t})}catch{this.ideas=this.ideas.map(i=>i.id===e?{...i,hidden:!t}:i)}}async moveToWeek(e){if(!this.movingIds.has(e.id)){this.movingIds.add(e.id);try{await Tn(e.id,e.text)}finally{this.movingIds.delete(e.id)}}}async deleteIdea(e){const t=this.ideas;this.ideas=this.ideas.filter(i=>i.id!==e);try{await yn(`/api/ideas/${e}`)}catch{this.ideas=t}}beginAdd(e){e.stopPropagation(),this.cancelEdit(),this.adding=!0,this.newText=""}async commitAdd(e=!1){if(!this.adding)return;const t=this.newText.trim();if(this.newText="",!t){this.adding=!1;return}e||(this.adding=!1);try{const i=await Gt("/api/ideas",{text:t});this.ideas=[...this.ideas,{id:i.id,text:t,hidden:!1}]}catch{}}onAddKey(e){e.key==="Enter"?(e.preventDefault(),this.commitAdd(!0)):e.key==="Escape"&&(e.preventDefault(),this.adding=!1,this.newText="")}startEdit(e){if(nt()){si({kind:"idea",id:e.id,text:e.text,hidden:e.hidden});return}this.adding=!1,this.editingId=e.id,this.editText=e.text}cancelEdit(){this.editingId=null,this.editText=""}async commitEdit(){const e=this.editingId;if(e===null)return;const t=this.editText.trim();if(this.cancelEdit(),!t)return;const i=this.ideas;this.ideas=this.ideas.map(s=>s.id===e?{...s,text:t}:s);try{await Yi(`/api/ideas/${e}`,{text:t})}catch{this.ideas=i}}onEditKey(e){e.key==="Enter"?(e.preventDefault(),this.commitEdit()):e.key==="Escape"&&(e.preventDefault(),this.cancelEdit())}onRowTap(e,t){!nt()||e.target.closest("button, a")||(this.clearHighlight(t.id),this.startEdit(t))}onContextMenu(e,t){nt()||e.target.closest("a")||(e.preventDefault(),this.clearHighlight(t.id),Uc({anchor:e.currentTarget,point:{x:e.clientX,y:e.clientY},label:t.text,onQuote:()=>Tr(t.text,"the parked list",`idea:${t.id}`),onFix:()=>Bc(t.id,t.text)}))}onDragStart(e,t){if(this.draggingId=t,e.dataTransfer){e.dataTransfer.setData("text/x-idea-id",String(t));const i=this.ideas.find(s=>s.id===t);i&&e.dataTransfer.setData("text/plain",i.text),e.dataTransfer.effectAllowed="move"}}onDragEnd(){this.draggingId=null,this.dragOverId=null,this.dragOverPos=null}onDragOver(e,t){if(!e.dataTransfer?.types.includes("text/x-idea-id"))return;e.preventDefault(),e.dataTransfer.dropEffect="move";const i=e.currentTarget.getBoundingClientRect();this.dragOverId=t,this.dragOverPos=e.clientY<i.top+i.height/2?"before":"after"}onDragLeave(){this.dragOverId=null,this.dragOverPos=null}async onDrop(e,t){const i=e.dataTransfer?.getData("text/x-idea-id"),s=i?Number(i):NaN,n=this.dragOverPos;if(this.dragOverId=null,this.dragOverPos=null,this.draggingId=null,!Number.isFinite(s)||s===t)return;e.preventDefault();const o=this.ideas.slice(),a=o.findIndex(p=>p.id===s),l=o.findIndex(p=>p.id===t);if(a<0||l<0)return;const[d]=o.splice(a,1);if(!d)return;const u=l-(a<l?1:0)+(n==="after"?1:0);o.splice(u,0,d),this.ideas=o;try{await Gt(`/api/ideas/${s}/reorder`,{index:u})}catch{this.load()}}renderHiddenToggle(e){return e.length===0?c:Dr({open:this.showHidden,label:`${e.length} hidden`,controls:"hidden-ideas",onToggle:()=>{this.showHidden=!this.showHidden}})}renderIdeas(e,t){return r`
      <ul id=${t} class="flex flex-col">
        ${e.map(i=>this.editingId===i.id?r`
                <li class="flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded bg-hover border-t-2 border-b-2 border-transparent">
                  <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                  <span
                    class="shrink-0 inline-flex rounded-full border-line"
                    style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
                  ></span>
                  <textarea
                    class="idea-edit flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none p-0 resize-none overflow-hidden leading-snug"
                    rows="1"
                    autofocus
                    .value=${this.editText}
                    @input=${s=>{this.editText=s.target.value,this.autoGrow(s.target)}}
                    @keydown=${this.onEditKey}
                    @paste=${rn}
                    @blur=${()=>void this.commitEdit()}
                  ></textarea>
                </li>
              `:r`
                <li
                  data-row-key=${`idea:${i.id}`}
                  data-flash=${this.flash.key(i.id)}
                  class="idea-li wk-row flex items-center gap-2 py-1.5 pl-4 pr-2 -mx-2 rounded hover:bg-hover group/idea ${this.flash.cls(i.id)}
                    ${this.dragOverId===i.id&&this.dragOverPos==="before"?"border-t-2 border-t-accent":this.dragOverId===i.id&&this.dragOverPos==="after"?"border-b-2 border-b-accent":"border-t-2 border-b-2 border-transparent"}"
                  draggable=${this.draggingId===i.id?"true":"false"}
                  @dragstart=${s=>this.onDragStart(s,i.id)}
                  @dragend=${()=>this.onDragEnd()}
                  @dragover=${s=>this.onDragOver(s,i.id)}
                  @dragleave=${()=>this.onDragLeave()}
                  @drop=${s=>this.onDrop(s,i.id)}
                  @click=${s=>this.onRowTap(s,i)}
                  @contextmenu=${s=>this.onContextMenu(s,i)}
                >
                  <span
                    class="idea-handle shrink-0 cursor-grab text-muted opacity-0 group-hover/idea:opacity-60 hover:!opacity-100 select-none leading-none"
                    title="Drag to reorder"
                    style="font-size:14px;letter-spacing:-1px;"
                    @mousedown=${()=>{this.draggingId=i.id}}
                    @mouseup=${()=>{this.draggingId===i.id&&(this.draggingId=null)}}
                  >⠿</span>
                  <button
                    type="button"
                    class="idea-check row-check shrink-0 inline-flex items-center justify-center rounded-full transition-colors bg-transparent border-line hover:border-ink"
                    style="width:16px;height:16px;border-width:1.5px;border-style:solid;"
                    title="Move to Weekly"
                    aria-label=${`Move to Weekly: ${i.text}`}
                    @click=${s=>{s.stopPropagation(),this.moveToWeek(i)}}
                  ></button>
                  <div class="flex-1 min-w-0 flex items-center gap-2">
                  <span
                    class="flex-1 min-w-0 text-sm cursor-text ${this.highlightIds.has(i.id)?"font-medium":"text-ink"}"
                    style=${!i.hidden&&this.highlightIds.has(i.id)?"color:var(--nsc-green);":""}
                    @click=${s=>{s.stopPropagation(),this.clearHighlight(i.id),this.startEdit(i)}}
                  >${Gc(i.text)}</span>
                  <button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 focus:opacity-100 hover:text-ink transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title=${i.hidden?"Show item":"Hide item"}
                    aria-label=${`${i.hidden?"Show":"Hide"} item: ${i.text}`}
                    @click=${s=>{s.stopPropagation(),this.toggleHidden(i.id,!i.hidden)}}
                  >${V(ri(ai[i.hidden?"eye":"eye-off"]))}</button>
                  <button
                    type="button"
                    class="shrink-0 text-muted opacity-0 group-hover/idea:opacity-100 hover:text-red-400 transition-opacity"
                    style="width:14px;height:14px;display:inline-flex;"
                    title="Delete idea"
                    @click=${s=>{s.stopPropagation(),this.deleteIdea(i.id)}}
                  >
                    ${V(Tb)}
                  </button>
                  </div>
                </li>
              `)}
      </ul>
    `}render(){const e=Mr(this.taskQuery),t=this.ideas.filter(o=>!kr(`idea:${o.id}`)&&(!e||e(o.text))),i=t.filter(o=>o.hidden),s=t.filter(o=>!o.hidden),n=this.tabbed||!this.collapsed;return r`
      <section
        class="group/section-header flex flex-col gap-1"
        style=${this.dragOverCommit?"box-shadow: inset 0 0 0 1.5px var(--accent); border-radius:12px;":""}
        @dragover=${this.onCommitDragOver}
        @dragleave=${this.onCommitDragLeave}
        @drop=${this.onCommitDrop}
      >
        ${this.tabbed?c:r`<header
              class="flex items-center gap-2 cursor-pointer select-none pt-4 pb-3"
              @click=${this.toggleCollapsed}
            >
              <span
                class="text-muted opacity-60"
                style="width:12px;height:12px;display:inline-flex;"
                >${V(this.collapsed?ps:us)}</span
              >
              ${this.editingTitle?r`<input
                    class="text-lg font-semibold text-ink leading-none bg-transparent border-b border-line outline-none"
                    style="letter-spacing:-0.01em;min-width:4ch;"
                    .value=${this.titleValue}
                    autofocus
                    @click=${o=>o.stopPropagation()}
                    @keydown=${this.onTitleKey}
                    @blur=${o=>this.commitTitleEdit(o.target.value)}
                  />`:r`<h2
                    class="text-lg font-semibold text-ink leading-none cursor-pointer"
                    style="letter-spacing:-0.01em;"
                    title="Double-click to rename"
                    @dblclick=${this.startEditTitle}
                  >${this.titleValue}</h2>`}
              ${this.ideas.length>0?r`<span
                    class="text-[11px] text-muted px-2 py-0.5 rounded-full leading-none"
                    style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
                    >${this.ideas.length}</span
                  >`:c}
              <span class="flex-1"></span>
            </header>`}

        ${n?r`
              ${this.renderIdeas(s,"active-ideas")}
              ${e?c:this.adding?r`
                    <div class="flex items-center gap-2 py-1 pl-4 pr-2 -mx-2">
                      <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full border-line" style="width:16px;height:16px;border-width:1.5px;border-style:solid;"></span>
                      <input
                        class="flex-1 bg-transparent border-0 text-sm text-ink focus:outline-none"
                        type="text"
                        placeholder="New idea..."
                        autofocus
                        .value=${this.newText}
                        @input=${o=>this.newText=o.target.value}
                        @keydown=${this.onAddKey}
                        @paste=${rn}
                        @blur=${()=>void this.commitAdd()}
                      />
                    </div>
                  `:r`
                    <div
                      class="flex items-center gap-2 py-1 pl-4 pr-2 -mx-2 rounded hover:bg-hover cursor-text"
                      @click=${()=>{this.cancelEdit(),this.adding=!0,this.newText=""}}
                    >
                      <span class="shrink-0 select-none opacity-0" style="font-size:14px;letter-spacing:-1px;">⠿</span>
                      <span class="shrink-0 inline-flex rounded-full opacity-30" style="width:16px;height:16px;border-width:1.5px;border-style:dashed;border-color:currentColor;"></span>
                      <span class="text-sm text-muted opacity-50">New idea...</span>
                    </div>
                  `}
              ${e?r`
                    <p class=${t.length?"sr-only":"px-4 py-2 text-sm text-muted"} role="status">${t.length?`${t.length} matching item${t.length===1?"":"s"}`:"No matching items"}</p>
                    ${i.length>0?r`<div class="mt-3 px-4 text-xs text-muted">Hidden</div>`:c}
                  `:this.renderHiddenToggle(i)}
              ${(e?i.length>0:this.showHidden)?this.renderIdeas(i,"hidden-ideas"):c}
            `:c}
      </section>
    `}};he([b({type:Boolean})],ae.prototype,"tabbed",2);he([b({attribute:!1})],ae.prototype,"taskQuery",2);he([h()],ae.prototype,"collapsed",2);he([h()],ae.prototype,"showHidden",2);he([h()],ae.prototype,"editingTitle",2);he([h()],ae.prototype,"titleValue",2);he([h()],ae.prototype,"ideas",2);he([h()],ae.prototype,"highlightIds",2);he([h()],ae.prototype,"adding",2);he([h()],ae.prototype,"newText",2);he([h()],ae.prototype,"editingId",2);he([h()],ae.prototype,"editText",2);he([h()],ae.prototype,"dragOverId",2);he([h()],ae.prototype,"dragOverPos",2);he([h()],ae.prototype,"dragOverCommit",2);he([h()],ae.prototype,"draggingId",2);ae=he([k("ideas-section")],ae);const Cb=3e3;let pl=null;function ml(){const e=pl;return pl=null,e&&Date.now()-e.at<Cb?e:null}let fl=null,ho=null,uo=null,po=null;function Eb(){fl?.close(),fl=null,ho&&clearTimeout(ho),ho=null,po&&clearTimeout(po),po=null,uo&&clearTimeout(uo),uo=null}let gl=Promise.resolve();function bl(e){if(e.defaultPrevented||e.altKey||!(e.metaKey||e.ctrlKey))return;const t=e.key.toLowerCase(),i=t==="y"||t==="z"&&e.shiftKey?"redo":t==="z"?"undo":null;i&&(e.composedPath().some(s=>s instanceof HTMLElement&&(s.matches("input, textarea")||s.isContentEditable))||document.querySelector('[role="dialog"], [role="menu"]')||(e.preventDefault(),gl=gl.then(async()=>{try{const{changed:s}=await Gt(`/api/planner/${i}`);if(!s){Oe(`Nothing to ${i}`,"user");return}const n=f.getState();await Promise.all([n.loadGoals(),n.loadCommitments()]),document.dispatchEvent(new CustomEvent("mana-ideas-changed")),document.dispatchEvent(new CustomEvent("ops-event",{detail:{action:"refresh",week:n.currentWeek??void 0}})),Oe(i==="undo"?"Undone":"Redone","user")}catch(s){Oe(s instanceof Error?s.message:`Couldn't ${i}`,"error")}})))}var Db=Object.defineProperty,Ab=Object.getOwnPropertyDescriptor,oe=(e,t,i,s)=>{for(var n=s>1?void 0:s?Ab(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&Db(t,i,n),n};const _t=["week","ideas","goals"];function vl(e){try{const t=JSON.parse(e||"[]");if(!Array.isArray(t))return[..._t];const i=[...new Set(t.filter(s=>_t.includes(s)))];return[...i,..._t.filter(s=>!i.includes(s))]}catch{return[..._t]}}const Rs="slmai.cockpit.plannerTab",Mb=6e3,pt={week:{ls:"slmai.cockpit.weekSection.title",setting:"ui.section.week.title",def:"Shipping this week"},ideas:{ls:"slmai.cockpit.ideasSection.title",setting:"ui.section.ideas.title",def:"Backlog"},goals:{ls:"slmai.cockpit.goalsSection.title",setting:"ui.section.goals.title",def:"Goals"}};let Z=class extends S{constructor(){super(...arguments),this.showMeetings=!1,this.order=[..._t],this.reorderKey=null,this.reorderOver=null,this.reorderAfter=!1,this.orderError="",this.orderSetting="",this.savingOrder=!1,this.orderRevision=0,this.ignoreTabClick=!1,this.tabPress=null,this.active="week",this.taskSearchOpen=!1,this.taskQuery="",this.titles={week:pt.week.def,ideas:pt.ideas.def,goals:pt.goals.def},this.ideasCount=0,this.goalsCount=0,this.weekCount=0,this.editing=null,this.dragKind=null,this.dragOverTab=null,this.note="",this.noteKind="user",this.noteTimer=null,this.onPlannerNote=e=>{const t=e.detail;t?.text&&this.showNote(t.text,t.kind)},this.onAgentFollow=()=>{const e=ml();e&&this.follow(e)},this.refreshOrder=async()=>{if(!(!this.orderSetting||this.savingOrder||this.tabPress||this.editing||document.visibilityState==="hidden"))try{const e=this.orderRevision,t=await qe.settings.list();if(this.savingOrder||this.tabPress||e!==this.orderRevision)return;this.order=vl(t[this.orderSetting]),localStorage.setItem(this.orderSetting,JSON.stringify(this.order))}catch{}},this.onTabPointerMove=e=>{const t=this.tabPress;if(!(!t||t.pointerId!==e.pointerId)){if(!this.reorderKey){const i=Math.abs(e.clientX-t.x),s=Math.abs(e.clientY-t.y);if(s>6&&s>i){this.cancelTabReorder();return}if(i<=6)return;this.reorderKey=t.key}e.preventDefault(),this.reorderOver=null;for(const i of this.querySelectorAll("[data-planner-tab]")){const s=i.getBoundingClientRect();if(!(e.clientX<s.left||e.clientX>s.right||e.clientY<s.top-16||e.clientY>s.bottom+16)){this.reorderOver=i.dataset.plannerTab,this.reorderAfter=e.clientX>s.left+s.width/2;break}}}},this.onTabPointerUp=e=>{if(this.tabPress?.pointerId!==e.pointerId)return;const t=this.reorderKey,i=this.reorderOver,s=this.reorderAfter;t&&(this.ignoreTabClick=!0,setTimeout(()=>{this.ignoreTabClick=!1},0)),this.cancelTabReorder(),t&&i&&this.moveTab(t,i,s)},this.cancelTabReorder=()=>{this.tabPress=null,this.reorderKey=this.reorderOver=null,window.removeEventListener("pointermove",this.onTabPointerMove),window.removeEventListener("pointerup",this.onTabPointerUp),window.removeEventListener("pointercancel",this.cancelTabReorder)},this.cancelReorderKey=e=>{e.key==="Escape"&&this.cancelTabReorder()},this.onIdeasChanged=()=>{this.loadIdeasCount(),this.loadCounts()},this.onCountsStale=()=>void this.loadCounts(),this.onOpsEvent=e=>{e.detail?.action==="refresh"&&(this.loadIdeasCount(),this.loadCounts())},this.onIdeasCount=e=>{const t=e.detail?.count;typeof t=="number"&&(this.ideasCount=t)},this.onDocDragStart=e=>{const t=e.dataTransfer?.types;t&&(t.includes("text/x-idea-id")?this.dragKind="idea":t.includes("text/x-commit-id")?this.dragKind="commit":this.dragKind=null)},this.onDocDragEnd=()=>{this.dragKind=null,this.dragOverTab=null}}connectedCallback(){super.connectedCallback();const e=localStorage.getItem(Rs);e&&_t.includes(e)&&(this.active=e);const t={...this.titles};for(const s of _t){const n=localStorage.getItem(pt[s].ls);n&&(t[s]=n)}this.titles=t,fetch("/api/settings").then(s=>s.json()).then(s=>{const n={...this.titles};for(const o of _t){const a=s[pt[o].setting];a&&(n[o]=a,localStorage.setItem(pt[o].ls,a))}this.titles=n}).catch(()=>{}),this.loadOrder(),window.addEventListener("focus",this.refreshOrder),document.addEventListener("visibilitychange",this.refreshOrder),document.addEventListener("keydown",this.cancelReorderKey),this.loadIdeasCount(),this.loadCounts(),this.unsubCounts=f.subscribe((s,n)=>{s.goals!==n.goals&&(this.goalsCount=s.goals.filter(o=>o.status==="active").length),s.commitments!==n.commitments&&(this.weekCount=s.commitments.filter(o=>!o.done).length)}),window.addEventListener("focus",this.onCountsStale),document.addEventListener("mana-ideas-changed",this.onIdeasChanged),document.addEventListener("mana-ideas-count",this.onIdeasCount),document.addEventListener("ops-event",this.onOpsEvent),document.addEventListener("dragstart",this.onDocDragStart),document.addEventListener("dragend",this.onDocDragEnd),document.addEventListener("mana-agent-follow",this.onAgentFollow);const i=ml();i&&this.follow(i),document.addEventListener("mana-planner-note",this.onPlannerNote),document.addEventListener("keydown",bl)}disconnectedCallback(){super.disconnectedCallback(),this.cancelTabReorder(),window.removeEventListener("focus",this.refreshOrder),document.removeEventListener("visibilitychange",this.refreshOrder),document.removeEventListener("keydown",this.cancelReorderKey),this.unsubCounts?.(),window.removeEventListener("focus",this.onCountsStale),document.removeEventListener("mana-ideas-changed",this.onIdeasChanged),document.removeEventListener("mana-ideas-count",this.onIdeasCount),document.removeEventListener("ops-event",this.onOpsEvent),document.removeEventListener("dragstart",this.onDocDragStart),document.removeEventListener("dragend",this.onDocDragEnd),document.removeEventListener("mana-agent-follow",this.onAgentFollow),document.removeEventListener("mana-planner-note",this.onPlannerNote),document.removeEventListener("keydown",bl),this.noteTimer&&clearTimeout(this.noteTimer)}showNote(e,t){this.note=e,this.noteKind=t,this.noteTimer&&clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>{this.note=""},Mb)}async follow(e){const t=document.activeElement,i=!!t&&this.contains(t)&&/^(INPUT|TEXTAREA)$/.test(t.tagName);if(!e.stay&&!i&&!this.editing&&this.active!==e.view){this.active=e.view;try{localStorage.setItem(Rs,e.view)}catch{}}this.showNote(e.note,"agent");const s=f.getState();!i&&e.view==="week"&&e.week&&e.week!==s.currentWeek&&await s.setWeek(e.week).catch(()=>{}),await this.updateComplete;const n={action:"refresh",week:f.getState().currentWeek??e.week,changed:e.changed,added:e.added,removed:e.removed};document.dispatchEvent(new CustomEvent("ops-event",{detail:n,bubbles:!0,composed:!0}))}async loadOrder(){try{const e=await fetch("/api/me");if(!e.ok)return;const t=await e.json();this.orderSetting=`user:${t.login}:planner.tab_order`,this.order=vl(localStorage.getItem(this.orderSetting)),await this.refreshOrder()}catch{}}async moveTab(e,t,i){if(!this.orderSetting||this.savingOrder||e===t)return;const s=[...this.order],n=this.order.filter(o=>o!==e);if(n.splice(n.indexOf(t)+(i?1:0),0,e),!n.every((o,a)=>o===s[a])){this.orderRevision+=1,this.order=n,this.orderError="",this.savingOrder=!0;try{await f.getState().setSetting(this.orderSetting,JSON.stringify(n));try{localStorage.setItem(this.orderSetting,JSON.stringify(n))}catch{}}catch{this.order=s,this.orderError="Tab order could not be saved. Try again."}finally{this.savingOrder=!1}}}onTabPointerDown(e,t){this.editing||this.savingOrder||!this.orderSetting||e.pointerType==="mouse"&&e.button!==0||(this.tabPress={key:t,x:e.clientX,y:e.clientY,pointerId:e.pointerId},window.addEventListener("pointermove",this.onTabPointerMove,{passive:!1}),window.addEventListener("pointerup",this.onTabPointerUp),window.addEventListener("pointercancel",this.cancelTabReorder))}onTabOrderKey(e,t){if(!e.altKey||!["ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault();const i=this.order.indexOf(t),s=this.order[i+(e.key==="ArrowLeft"?-1:1)];s&&this.moveTab(t,s,e.key==="ArrowRight")}async loadCounts(){try{const[e,t]=await Promise.all([fetch("/api/goals").then(i=>i.json()),fetch("/api/week").then(i=>i.json())]);this.goalsCount=e.goals?.filter(i=>i.status==="active").length??0,this.weekCount=t.commitments?.filter(i=>!i.done).length??0}catch{}}async loadIdeasCount(){try{const t=await(await fetch("/api/ideas")).json();this.ideasCount=t.ideas?.filter(i=>!i.hidden).length??0,t.ideas&&md(t.ideas)}catch{}}select(e){if(!(this.editing||this.ignoreTabClick)){this.active=e;try{localStorage.setItem(Rs,e)}catch{}this.loadCounts()}}isDropTarget(e){return this.dragKind==="idea"?e==="week":this.dragKind==="commit"?e==="ideas":!1}onTabDragOver(e,t){this.isDropTarget(t)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),this.dragOverTab=t)}onTabDragLeave(e){this.dragOverTab===e&&(this.dragOverTab=null)}async onTabDrop(e,t){if(!this.isDropTarget(t))return;e.preventDefault();const i=this.dragKind;this.dragKind=null,this.dragOverTab=null;const s=(e.dataTransfer?.getData("text/plain")||"").trim();if(s){if(i==="commit"){const n=Number(e.dataTransfer?.getData("text/x-commit-id"));n&&await Rc(n,s)}else if(i==="idea"){const n=Number(e.dataTransfer?.getData("text/x-idea-id"));if(!n||!await Tn(n,s))return;this.active="week";try{localStorage.setItem(Rs,"week")}catch{}}}}startRename(e,t){e.stopPropagation(),!(this.ignoreTabClick||this.reorderKey)&&(this.active=t,this.editing=t)}commitRename(e,t){const i=t.trim()||pt[e].def;this.editing=null,this.titles={...this.titles,[e]:i},localStorage.setItem(pt[e].ls,i),fetch("/api/settings",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({[pt[e].setting]:i})})}onRenameKey(e,t){e.key==="Enter"?(e.preventDefault(),this.commitRename(t,e.target.value)):e.key==="Escape"&&(e.preventDefault(),this.editing=null)}renderTab(e){if(this.editing===e)return r`<input
        class="planner-tab-rename text-[14px] font-normal text-ink leading-none bg-transparent border-b border-ink outline-none px-0.5 py-1.5"
        style="min-width:4ch;width:${this.titles[e].length+1}ch;letter-spacing:-0.01em;"
        .value=${this.titles[e]}
        autofocus
        @click=${n=>n.stopPropagation()}
        @keydown=${n=>this.onRenameKey(n,e)}
        @blur=${n=>this.commitRename(e,n.target.value)}
      />`;const t=this.active===e,i=this.isDropTarget(e),s=this.dragOverTab===e;return r`<button
      type="button"
      class="planner-tab ${t?"text-ink":"text-muted hover:text-ink"}"
      aria-current=${t?"page":c}
      data-drop=${s?"over":i?"armed":c}
      style="touch-action:pan-y;user-select:none;${this.reorderKey===e?"opacity:.45;":""}"
      data-planner-tab=${e}
      title="Drag to reorder. Double-click to rename"
      @pointerdown=${n=>this.onTabPointerDown(n,e)}
      @keydown=${n=>this.onTabOrderKey(n,e)}
      @dragstart=${n=>n.preventDefault()}
      @click=${()=>this.select(e)}
      @dblclick=${n=>this.startRename(n,e)}
      @dragover=${n=>this.onTabDragOver(n,e)}
      @dragleave=${()=>this.onTabDragLeave(e)}
      @drop=${n=>this.onTabDrop(n,e)}
    >
      ${this.reorderOver===e&&this.reorderKey!==e?r`<span aria-hidden="true" style="position:absolute;top:2px;bottom:2px;width:2px;border-radius:2px;background:var(--accent);${this.reorderAfter?"right:0;":"left:0;"}"></span>`:c}
      <span class="tab-label" data-label=${this.titles[e]}>${this.titles[e]}</span>
      ${this.countFor(e)>0?r`<span
            class="tab-count text-[11px] font-normal text-muted px-1.5 py-0.5 rounded-full leading-none"
            style="background:color-mix(in srgb, var(--color-muted) 13%, transparent);"
            >${this.countFor(e)}</span
          >`:c}
    </button>`}countFor(e){return e==="ideas"?this.ideasCount:e==="goals"?this.goalsCount:this.weekCount}toggleTaskSearch(){this.taskSearchOpen=!this.taskSearchOpen,this.taskSearchOpen||(this.taskQuery="");const e=this.taskSearchOpen?"input.week-search-input":"button.week-search-toggle";this.updateComplete.then(()=>this.querySelector(e)?.focus({preventScroll:!0}))}onTaskSearchKey(e){!this.taskSearchOpen||e.key!=="Escape"||e.isComposing||(e.preventDefault(),e.stopPropagation(),this.toggleTaskSearch())}render(){const e=this.active!=="goals",t=this.active==="ideas"?`Search ${this.titles.ideas}`:"Search tasks",i=this.showMeetings?`${t} and meetings`:t;return r`
      <div class="planner-panel flex-1 flex flex-col ${this.active==="goals"?"pb-16":""}">
        ${""}
        ${""}
        <div class="planner-week-card px-4 ${"is-demo"}"><week-meetings
          .events=${this.showMeetings}
          .taskQuery=${e?this.taskQuery:""}
        ></week-meetings></div>
        ${""}
        <div class="planner-card">
        <div class="planner-header ${e?"planner-list-header":""} flex items-center gap-3 px-4">
          <div class="planner-tabs">
            ${rr(this.order,s=>s,s=>this.renderTab(s))}
          </div>
          <div class="flex-1 min-w-0 flex">
            ${this.note?r`<span
                  class="ml-auto pl-3 min-w-0 inline-flex items-center gap-1.5 text-xs text-muted"
                  role=${this.noteKind==="error"?"alert":"status"}
                  title=${this.noteKind==="agent"?"Changed by an agent":c}
                  ><span class="shrink-0 w-1.5 h-1.5 rounded-full" style="background:var(${this.noteKind==="error"?"--nsc-red":"--nsc-green"});"></span
                  ><span class="truncate">${this.note}</span></span
                >`:c}
          </div>
          ${e?r`
            <div class="week-search" ?data-open=${this.taskSearchOpen} @keydown=${this.onTaskSearchKey}>
              <div class="week-search-pill" ?hidden=${!this.taskSearchOpen}>
                <input
                  type="search"
                  class="week-search-input"
                  aria-label=${i}
                  placeholder=${this.showMeetings?"Search this page":this.active==="week"?"Search this week":t}
                  .value=${this.taskQuery}
                  @input=${s=>{this.taskQuery=s.target.value}}
                >
              </div>
              <button
                type="button"
                class="week-search-toggle"
                aria-label=${this.taskSearchOpen?"Close task search":i}
                title=${this.taskSearchOpen?c:i}
                aria-expanded=${this.taskSearchOpen}
                @click=${this.toggleTaskSearch}
              ><sc-icon name=${this.taskSearchOpen?"lucide-x":"lucide-search"} aria-hidden="true"></sc-icon></button>
            </div>`:c}
          ${e?r`<div class="week-bar"><week-nav class="shrink-0" jump></week-nav></div>`:c}
          ${this.active==="goals"?r`<button
                type="button"
                class="goals-add shrink-0 inline-flex items-center gap-1.5 rounded px-2 py-1 text-sm text-accent hover:bg-hover"
                @click=${()=>this.querySelector("goals-section")?.openCreate()}
              ><span class="inline-flex w-3.5 h-3.5" aria-hidden="true">${V(Fo)}</span>New goal</button>`:c}
        </div>
        ${this.orderError?r`<div role="alert" class="px-4 pt-3 text-sm text-red-500">${this.orderError}</div>`:c}
        <div class="planner-panel-body flex-1 px-4 py-3">
          ${this.active==="week"?r`<week-section tabbed .showMeetings=${this.showMeetings} .taskQuery=${this.taskQuery}></week-section>`:c}
          ${this.active==="ideas"?r`<ideas-section tabbed .taskQuery=${this.taskQuery}></ideas-section>`:c}
          ${this.active==="goals"?r`<goals-section tabbed></goals-section>`:c}
        </div>
        </div>
        ${this.active==="week"||this.active==="goals"?r`<button
              type="button"
              class="goals-fab goals-fab--${this.active}"
              aria-label=${this.active==="week"?"Add a task":"Add key result"}
              @click=${()=>si({kind:this.active==="week"?"new-commit":"new-kr"})}
            ><span aria-hidden="true">${V(Fo)}</span>${this.active==="week"?r`<span class="goals-fab-label" aria-hidden="true">Add a task</span>`:c}</button>`:c}
      </div>
    `}};oe([b({type:Boolean})],Z.prototype,"showMeetings",2);oe([h()],Z.prototype,"order",2);oe([h()],Z.prototype,"reorderKey",2);oe([h()],Z.prototype,"reorderOver",2);oe([h()],Z.prototype,"reorderAfter",2);oe([h()],Z.prototype,"orderError",2);oe([h()],Z.prototype,"active",2);oe([h()],Z.prototype,"taskSearchOpen",2);oe([h()],Z.prototype,"taskQuery",2);oe([h()],Z.prototype,"titles",2);oe([h()],Z.prototype,"ideasCount",2);oe([h()],Z.prototype,"goalsCount",2);oe([h()],Z.prototype,"weekCount",2);oe([h()],Z.prototype,"editing",2);oe([h()],Z.prototype,"dragKind",2);oe([h()],Z.prototype,"dragOverTab",2);oe([h()],Z.prototype,"note",2);oe([h()],Z.prototype,"noteKind",2);Z=oe([k("planner-tabs")],Z);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const fd="important",Pb=" !"+fd,Ib=rs(class extends vn{constructor(e){if(super(e),e.type!==tr.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const s=e[i];return s==null?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${s};`},"")}update(e,[t]){const{style:i}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const s of this.ft)t[s]==null&&(this.ft.delete(s),s.includes("-")?i.removeProperty(s):i[s]=null);for(const s in t){const n=t[s];if(n!=null){this.ft.add(s);const o=typeof n=="string"&&n.endsWith(Pb);s.includes("-")||o?i.setProperty(s,o?n.slice(0,-11):n,o?fd:""):i[s]=n}}return ir}}),Qe=100,_b=76,Ob=600,B=12,De=8,Nr=(e,t,i)=>({left:e.x,top:e.y,right:e.x+t,bottom:e.y+i});function Fr(e,t,i=0){return e.left<t.right+i&&e.right>t.left-i&&e.top<t.bottom+i&&e.bottom>t.top-i}const Lb=2*Qe,Rb=e=>e.bottom-e.top<=Lb,Je=(e,t,i)=>Math.max(t,Math.min(i,e));function xi(e){return e.width<Ob?_b:Qe}const jt=e=>e.height-(e.insetBottom??0);function yl(e,t,i=Qe){const s=e.width-B-i;let n=jt(e)-B-i;for(let o=0;o<8;o++){const a=t.find(l=>Fr(Nr({x:s,y:n},i,i),l,De));if(!a)break;n=a.top-De-i}return{x:s,y:Je(n,B,jt(e)-B-i)}}function Zo(e,t,i=Qe){return gd(e,t,{width:i,height:i})}function gd(e,t,i){return{x:Je(e.x,B,t.width-B-i.width),y:Je(e.y,B,jt(t)-B-i.height)}}const bd=(e,t)=>({w:Math.max(0,e.width-2*B-t),h:Math.max(0,jt(e)-2*B-t)});function Nb(e,t,i=Qe){const{w:s,h:n}=bd(t,i);return{xr:s?Je((e.x-B)/s,0,1):1,yr:n?Je((e.y-B)/n,0,1):1}}function Fb(e,t,i=Qe){const{w:s,h:n}=bd(t,i);return{x:Math.round(B+Je(e.xr,0,1)*s),y:Math.round(B+Je(e.yr,0,1)*n)}}const jb=32;function Bb(e,t){return Math.hypot(e.x-t.x,e.y-t.y)<=jb}function xl(e,t,i,s=Qe){let{x:n,y:o}=Zo(e,t,s);for(let a=0;a<8;a++){const l=i.find(u=>Fr(Nr({x:n,y:o},s,s),u,De));if(!l)break;const d=l.top-De-s;o=d>=B?d:l.bottom+De}return Zo({x:n,y:o},t,s)}function wl(e,t,i=Qe){const s=(e.top+e.bottom)/2-i/2;if(t.width-e.right>=i+2*De)return{x:e.right+De,y:Je(s,B,jt(t)-B-i),side:"right"};const n=Je(e.right-i-De,B,t.width-B-i);return e.bottom+De+i<=jt(t)-B?{x:n,y:e.bottom+De,side:"below"}:{x:n,y:Math.max(B,e.top-De-i),side:"above"}}function mo(e){return Math.min(340,e.width-2*B)}function Ub(e,t,i,s,n=Qe){const o=e.x+n/2<t.width/2,a=Je(o?e.x:e.x+n-i.width,B,t.width-B-i.width),l=e.y-De-i.height,d=e.y+n+De,u=l>=B,p=d+i.height<=jt(t)-B,m=[u?l:null,p?d:null].filter(w=>w!==null),v=m.find(w=>!s||!Fr(Nr({x:a,y:w},i.width,i.height),s,4))??m[0]??Je(l,B,jt(t)-B-i.height);return{x:a,y:v}}function kl(e){return`${e.kind==="commitment"?"commit":e.kind}:${e.id}`}const Hb=`
.mc-avatar {
  position: fixed; z-index: 60; width: var(--mc-size, ${Qe}px); height: var(--mc-size, ${Qe}px); padding: 0; border: 0; border-radius: 12px;
  background: transparent; box-shadow: none; cursor: pointer; color: var(--ink);
  transition: left 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; overflow: visible;
}
.mc-avatar[data-dragging] { transition: none; cursor: grabbing; }
.mc-avatar[data-flying] { transition: none; }
.mc-avatar mana-owl { width: 100%; height: 100%; display: block; }
.mc-avatar:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.mc-avatar[data-voice="listening"]::before, .mc-avatar[data-voice="opening"]::before {
  content: ""; position: absolute; inset: 4px; border-radius: 50%; pointer-events: none;
  box-shadow: 0 0 0 2px var(--accent), 0 0 0 calc(5px + var(--mc-level, 0) * 16px) color-mix(in srgb, var(--accent) 16%, transparent);
}
.mc-avatar[data-voice="opening"]::before { opacity: 0.4; }
.mc-bubble {
  position: fixed; z-index: 60; box-sizing: border-box; padding: 10px 12px 12px;
  background: var(--surface); color: var(--ink); border-radius: 14px;
  box-shadow: var(--card-shadow), 0 10px 30px rgb(0 0 0 / 0.16); font-size: 14px; line-height: 1.45;
  cursor: grab; touch-action: pan-y; overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable;
}
.mc-bubble[data-dragging] { cursor: grabbing; user-select: none; -webkit-user-select: none; }
.mc-mine { color: var(--muted); margin: 0 0 4px; overflow-wrap: anywhere; }
.mc-source { color: var(--ink); font-size: 13px; margin: 0 0 4px; overflow-wrap: anywhere; }
.mana-companion-focus { animation: mc-land 1.5s ease-out; border-radius: 8px; }
.mc-reply { margin: 0 0 6px; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 45vh; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; cursor: auto; }
.mc-line { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin: 0 0 4px; font-size: 13px; color: var(--muted); }
.mc-line[data-kind="action"] { color: var(--ink); }
.mc-line[data-kind="error"] { color: var(--warn); }
.mc-undo { flex: none; border: 0; background: none; color: var(--accent); font: inherit; padding: 2px 8px; border-radius: 6px; cursor: pointer; }
.mc-undo:hover, .mc-undo:focus-visible { background: var(--hover); outline: none; }
.mc-status { color: var(--muted); font-size: 13px; margin: 0 0 6px; }
.mc-draft { margin: 0 0 8px; }
.mc-draft-label { margin: 0 0 4px; font-size: 13px; color: var(--muted); }
.mc-diff { max-height: 40vh; overflow-y: auto; overscroll-behavior: contain; touch-action: pan-y; scrollbar-gutter: stable; cursor: auto; margin: 0 0 6px; font-size: 13px; line-height: 1.45; }
.mc-diff-line { margin: 0; padding: 2px 6px 2px 20px; position: relative; white-space: pre-wrap; overflow-wrap: anywhere; border-radius: 6px; }
.mc-diff-line::before { position: absolute; left: 6px; top: 2px; color: var(--muted); }
.mc-diff-line[data-kind="del"] { color: var(--muted); text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--muted) 60%, transparent); }
.mc-diff-line[data-kind="del"]::before { content: "−"; }
.mc-diff-line[data-kind="add"] { background: var(--accent-soft); }
.mc-diff-line[data-kind="add"]::before { content: "+"; color: var(--accent); }
.mc-diff-line[data-kind="same"] { color: var(--muted); }
.mc-diff-gap { margin: 0; padding: 0 6px 0 20px; color: var(--muted); }
.mc-picks { display: flex; flex-direction: column; align-items: stretch; gap: 1px; margin: 0 0 6px; }
.mc-pick { border: 0; background: none; color: var(--accent); font: inherit; font-size: 13px; text-align: left; padding: 3px 6px; border-radius: 6px; cursor: pointer; overflow-wrap: anywhere; }
.mc-pick:hover, .mc-pick:focus-visible { background: var(--hover); outline: none; }
.mc-pick:disabled { opacity: 0.5; cursor: default; }
.mc-confirm-text { margin: 0 0 6px; font-size: 13px; line-height: 1.45; color: var(--ink); }
.mc-link { color: var(--accent); white-space: nowrap; }
.mc-draft-actions { display: flex; align-items: center; gap: 4px; margin: 0; }
.mc-apply { flex: none; border: 0; background: var(--accent); color: #fff; font: inherit; font-size: 13px; font-weight: 600; padding: 3px 12px; border-radius: 8px; cursor: pointer; transition: opacity 0.12s; }
.mc-apply:hover, .mc-apply:focus-visible { opacity: 0.9; outline: none; }
.mc-apply:focus-visible { box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 40%, transparent); }
.mc-apply:disabled, .mc-undo:disabled { opacity: 0.5; cursor: default; }
.mc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.mc-dots::after { content: "..."; display: inline-block; width: 1.2em; animation: mc-dots 1.2s steps(4, end) infinite; overflow: hidden; vertical-align: bottom; }
/* The mic sits inside the field, bottom right, so it stays by the last line as the field grows. */
.mc-form { margin: 4px 0; position: relative; }
.mc-form[hidden] { display: none; }
.mc-input {
  box-sizing: border-box; width: 100%; min-height: 44px; display: block; padding: 10px 88px 10px 10px; border: 0.5px solid var(--line); border-radius: 10px;
  background: var(--bg); color: var(--ink); font: inherit; font-size: 16px; line-height: 1.4; outline: none; cursor: text;
  resize: none; overflow-y: hidden; max-height: 148px;
}
.mc-input:focus { border-color: color-mix(in srgb, var(--accent) 55%, var(--line)); }
.mc-tools, .mc-voice { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.mc-voice { min-height: 44px; }
.mc-voice [role="status"] { flex: 1; color: var(--ink); }
.mc-tool, .mc-send { min-width: 44px; height: 44px; padding: 0 8px; border: 0; border-radius: 10px; background: none; color: var(--ink); display: grid; place-items: center; cursor: pointer; }
.mc-tool:hover, .mc-send:hover { background: var(--hover); }
.mc-tool:focus-visible, .mc-send:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
/* Send and the mic sit inside the input, bottom right. */
.mc-field-actions { position: absolute; right: 2px; bottom: 2px; display: flex; }
.mc-field-actions .mc-tool, .mc-field-actions .mc-send { min-width: 40px; height: 40px; padding: 0; color: var(--muted, var(--ink)); }
.mc-send:disabled { opacity: 0.5; cursor: progress; }
.mc-tools .mc-undo, .mc-voice .mc-undo { min-height: 44px; }
.mc-heard-text { margin: 4px 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.mc-history { max-height: 35vh; overflow-y: auto; scrollbar-gutter: stable; touch-action: pan-y; cursor: auto; }
.mc-exchange { margin: 8px 0; }
.mc-exchange p { margin: 4px 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.mc-mic:hover, .mc-mic:focus-visible { background: var(--hover); color: var(--ink); outline: none; }
.mc-mic[data-state="listening"] { color: var(--warn); background: color-mix(in srgb, var(--warn) 12%, transparent); }
.mc-mic[data-state="listening"] svg { animation: mc-pulse 1.2s ease-in-out infinite; }
.mc-mic:disabled { opacity: 0.5; cursor: progress; }
.mana-companion-pointed.mana-companion-pointed, .mana-companion-pointed.mana-companion-pointed * { font-weight: 650; }
.mana-companion-pointed { outline: 2px solid color-mix(in srgb, var(--accent) 40%, transparent); outline-offset: 2px; border-radius: 8px; }
@keyframes mc-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes mc-land { from { outline: 2px solid color-mix(in srgb, var(--accent) 45%, transparent); outline-offset: 2px; } to { outline: 2px solid transparent; outline-offset: 2px; } }
@keyframes mc-flash { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--nsc-green) 55%, transparent); } 100% { box-shadow: 0 0 0 12px transparent; } }
@keyframes mc-dots { from { width: 0; } to { width: 1.2em; } }
@keyframes mc-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
@media (prefers-reduced-motion: reduce) {
  .mc-avatar[data-voice]::before { box-shadow: 0 0 0 2px var(--accent); }
  .mc-avatar[data-voice="off"]::before, .mc-avatar[data-voice="writing"]::before { display: none; }
  .mc-avatar { transition: none; }
  .mana-companion-focus { animation: none; }
  .mc-avatar[data-state="thinking"] img, .mc-avatar[data-state="done"], .mc-dots::after, .mc-mic[data-state="listening"] svg { animation: none; }
}
`;function qb(e=document){if(e.getElementById("mana-companion-styles"))return;const t=e.createElement("style");t.id="mana-companion-styles",t.textContent=Hb,e.head.appendChild(t)}const zb=["hop","nod","tilt","squint","ruffle","happy","surprised","sleepy","proud","confused","sad","fly","come"],Kb=["happy","calm","surprised","sleepy","proud","confused","sad"],ft="Can't reach Mana right now.";function Wb(e){let t="message";const i=[];for(const n of e.split(`
`))!n||n.startsWith(":")||(n.startsWith("event:")?t=n.slice(6).trim():n.startsWith("data:")&&i.push(n.slice(5).trimStart()));if(!i.length)return null;let s;try{s=JSON.parse(i.join(`
`))}catch{return null}switch(t){case"text":return{type:"text",text:String(s.text??"")};case"action":return{type:"action",action:s};case"draft":return typeof s.id=="string"&&Array.isArray(s.lines)?{type:"draft",draft:s}:null;case"notes":return typeof s.query=="string"&&Array.isArray(s.hits)&&s.hits.length?{type:"notes",found:s}:null;case"confirm":return typeof s.id=="string"&&typeof s.noteFile=="string"&&(s.kind==="publish"||s.kind==="unpublish")?{type:"confirm",confirm:s}:null;case"point":return s.ref?{type:"point",ref:s.ref,title:String(s.title??"")}:null;case"mood":return Kb.includes(s.mood)?{type:"mood",mood:s.mood}:null;case"move":return zb.includes(s.move)?{type:"move",move:s.move}:null;case"notice":return{type:"notice",text:String(s.text??"")};case"error":return{type:"error",error:String(s.error??ft)};case"done":return{type:"done",firstTokenMs:typeof s.firstTokenMs=="number"?s.firstTokenMs:null,ms:Number(s.ms)||0};default:return null}}async function*Gb(e,t){let i;try{i=await fetch("/api/companion/turn",{method:"POST",headers:{"content-type":"application/json",accept:"text/event-stream"},body:JSON.stringify(e),signal:t})}catch{t?.aborted||(yield{type:"error",error:ft});return}if(!i.ok||!i.body){yield{type:"error",error:ft};return}const s=i.body.getReader(),n=new TextDecoder;let o="";try{for(;;){const{done:a,value:l}=await s.read();if(a)break;o+=n.decode(l,{stream:!0});for(let d;(d=o.indexOf(`

`))!==-1;){const u=Wb(o.slice(0,d));o=o.slice(d+2),u&&(yield u)}}}catch{t?.aborted||(yield{type:"error",error:ft})}finally{try{s.releaseLock()}catch{}}}async function mt(e,t){try{const i=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});return i.ok?await i.json():null}catch{return null}}function Vb(e,t,i){const s=document.createElement("div");s.className="fixed z-[1000] rounded-xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",s.style.fontFamily=getComputedStyle(t).fontFamily,s.style.width=`${Math.min(200,window.innerWidth-16)}px`,s.setAttribute("role","menu"),s.setAttribute("aria-label","Owl options"),document.body.appendChild(s);const n=()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",a,!0),window.removeEventListener("resize",n),fe(c,s),s.remove()},o=d=>{d.composedPath().includes(s)||n()},a=d=>{(d.key==="Escape"||d.key==="Tab")&&(d.preventDefault(),d.stopPropagation(),n())};fe(r`${i.map(d=>r`<button type="button" role="menuitem" class="flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-hover focus-visible:bg-hover outline-none"
    @click=${()=>{n(),d.run()}}>${d.label}</button>`)}`,s);const l=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(e.x,window.innerWidth-l.width-8))}px`,s.style.top=`${Math.max(8,Math.min(e.y,window.innerHeight-l.height-8))}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",a,!0),window.addEventListener("resize",n),s.querySelector("button")?.focus({preventScroll:!0})}const Yb=200,Qb=[{names:["goals"],pane:"goals",tab:"goals",label:"Goals"},{names:["weekly","this week","week"],pane:"goals",tab:"week",label:"Weekly"},{names:["parked","parked ideas","ideas"],pane:"goals",tab:"ideas",label:"Parked"},{names:["shopping","shopping list","grocery","grocery list","groceries"],pane:"grocery",label:"Shopping"},{names:["finance","finances","money","budget"],pane:"finance",label:"Finance"},{names:["circles","circle","people"],pane:"circle",label:"Circles"},{names:["learn","learning"],pane:"learn",label:"Learn"},{names:["been to","travel","travels"],pane:"been-to",label:"Been to"},{names:["quran","the quran","qur'an","kuran","koran","mushaf"],pane:"quran",label:"Quran"},{names:["projects","my projects","project list","apps","app catalogue"],pane:"office",label:"Projects",ownerOnly:!0},{names:["publisher"],pane:"publisher",label:"Publisher",ownerOnly:!0},{names:["the office","office","office floor","the writers","newsroom","the newsroom","writers room"],pane:"newsroom",label:"The office",ownerOnly:!0},{names:["notes","note"],pane:"canvas",label:"Notes"},{names:["members","guests"],pane:"members",label:"Members",ownerOnly:!0},{names:["notifications","notification","notifs","bell"],pane:"notify",label:"Notifications"},{names:["tools"],pane:"tools",label:"Tools"}],vd=new Map(Qb.flatMap(e=>e.names.map(t=>[t,e]))),Jb=[...vd.keys()].sort((e,t)=>t.length-e.length).map(e=>e.replace(/ /g,"\\s+")).join("|"),Xb=[{words:["come here","come over","come","move to my cursor"],move:"come",note:"Came over."},{words:["go to sleep","sleep"],move:"sleepy",note:"Got sleepy."},{words:["hop"],move:"hop",note:"Hopped."},{words:["nod"],move:"nod",note:"Nodded."},{words:["fly"],move:"fly",note:"Flew."}],yd=new Map(Xb.flatMap(e=>e.words.map(t=>[t,e]))),Zb=[...yd.keys()].sort((e,t)=>t.length-e.length).map(e=>e.replace(/ /g,"\\s+")).join("|"),xd=String.raw`(?:(?:can|could|would|will) you\s+)?(?:please\s+)?`,wd=String.raw`(?:\s+for me)?(?:\s+please)?$`,ev=new RegExp(String.raw`^${xd}(?:open(?: up)?|show(?: me)?|go to|switch to|take me to|bring up|navigate to)\s+(?:(?:my|the)\s+)?(${Jb})(?:\s+(?:tool|app|pane|tab))?${wd}`,"i"),tv=new RegExp(String.raw`^${xd}(${Zb})${wd}`,"i"),Ks=String.raw`(?:(?:can|could|would|will) you[,\s]+)?(?:please[,\s]+)?`,er=String.raw`(?:\s*[:,]\s*|\s+)`,iv=[{re:new RegExp(String.raw`^${Ks}(?:add(?:\s+weekly)?\s+task|new\s+task|add\s+commitment)${er}(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${Ks}task\s*:\s*(.+)$`,"i"),target:"task"},{re:new RegExp(String.raw`^${Ks}(?:park|add\s+parked|add\s+idea|add\s+to\s+parked)${er}(.+)$`,"i"),target:"idea"}],sv=new RegExp(String.raw`^${Ks}add${er}(.+)$`,"i"),nv=/^(?:this|that|it|these|those|them)(?:\s+(?:one|ones|task|tasks|item|items|idea|ideas|thing|things|row))?(?:\s+(?:for now|for later|too|as well|please))?$/i,ov=/(?:\s(?:to|into|in|on|onto|for)\s+(?:(?:the|my|our|this|next|last|that)\s+)*(?:week|weekly|parked|ideas?|shopping(?:\s+list)?|grocer(?:y|ies)(?:\s+list)?|to[-\s]?buy(?:\s+list)?|list|goals?|tasks?|planner|pantry|backlog)|\s(?:next|last)\s+week)$|^to\s/i,rv=/^(?:the|this|that|these|those|my|our|it)\b|\b(?:one|ones|task|tasks|item|items)$/i,av=/^(?:(?:a|an|new|weekly|my|the)\s+)*(?:tasks?|commitments?|ideas?|parked|notes?|goals?|reminders?|key results?)\b/i,$l=e=>e.toLowerCase().replace(/[^\p{L}\p{N}\s]+/gu," ").replace(/\s+/g," ").trim();function Sl(e,t,i){const s=e.trim().replace(/[\s.!,;:]+$/,"");if(!s||s.length>Yb||nv.test(s)||ov.test(s)||t==="shopping"&&av.test(s)||t!=="task"&&rv.test(s))return null;if(t==="idea"){const n=` ${$l(s)} `;if((i.openTasks??[]).some(o=>{const a=$l(o);return!!a&&(` ${a} `.includes(n)||n.includes(` ${a} `))}))return null}return s}function lv(e){return e.replace(/,/g," ").replace(/\s+/g," ").trim().replace(/[.!?]+$/,"").trim()}function cv(e,t){const i=lv(e),s=ev.exec(i),n=s?vd.get(s[1].toLowerCase().replace(/\s+/g," ")):void 0;if(n&&(!n.ownerOnly||t.owner))return{kind:"nav",rule:`nav:${n.pane}${n.tab?`:${n.tab}`:""}`,note:`Opened ${n.label}.`,pane:n.pane,tab:n.tab??null,label:n.label};const o=tv.exec(i),a=o?yd.get(o[1].toLowerCase().replace(/\s+/g," ")):void 0;if(a)return{kind:"move",rule:`move:${a.move}`,note:a.note,move:a.move};const l=e.replace(/\s+/g," ").trim();if(l.includes("?"))return null;for(const p of iv){const m=p.re.exec(l);if(!m)continue;const g=Sl(m[1],p.target,t);return g?{kind:"add",rule:`add:${p.target}`,target:p.target,text:g}:null}const d=t.pane==="grocery"?sv.exec(l):null,u=d?Sl(d[1],"shopping",t):null;return u?{kind:"add",rule:"add:shopping",target:"shopping",text:u}:null}function dv(e){const t=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate()));t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));const i=Math.ceil(((t.getTime()-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7);return`${t.getUTCFullYear()}-W${String(i).padStart(2,"0")}`}function hv(e,t,i={}){if(e==="task"){const n=i.week&&i.current&&i.week!==i.current?`week ${Number(i.week.split("-W")[1])}${i.week.slice(0,4)===i.current.slice(0,4)?"":` of ${i.week.slice(0,4)}`}`:null;return n?{shown:`Added to ${n}: ${t}`,did:`Added task to ${n}: ${t}`}:{shown:`Added: ${t}`,did:`Added task: ${t}`}}const s=e==="idea"?"Parked":i.list==="buy"?"To buy":"Shopping";return{shown:`Added to ${s}: ${t}`,did:`Added to ${s}: ${t}`}}const uv=["idle","listening","curious","thinking","happy","surprised","sleepy","sleeping","waking","flying","proud","confused","sad"],Tl={happy:6800,surprised:4800,waking:6200,flying:8600,proud:5800,confused:5e3,sad:7200},pv=2e4,mv=3e4,fv=1e4,gv=2e4;function bn(e){return typeof e=="string"&&uv.includes(e)}function bv(e){return e>=23||e<5}function vv(e,t=!1){return e>=(t?gv:mv)?"sleeping":e>=(t?fv:pv)?"sleepy":"idle"}function yv(e){return bn(e.override)?e.override:e.dictation==="listening"?"listening":e.reaction==="surprised"?"surprised":e.sending||e.dictation==="writing"?"thinking":e.reaction?e.reaction:e.curious?"curious":e.open?"listening":e.rest}var xv=Object.defineProperty,wv=Object.getOwnPropertyDescriptor,fi=(e,t,i,s)=>{for(var n=s>1?void 0:s?wv(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&xv(t,i,n),n};let St=class extends Pe{constructor(){super(...arguments),this.state="idle",this.trigger=0,this.ready=!1,this.generation=0,this.canvases=0,this.restarts=0,this.startedAt=0,this.onLost=()=>{if(this.ready=!1,Date.now()-this.startedAt>6e4&&(this.restarts=0),this.restarts>=3)return;const e=[1e3,5e3,3e4][this.restarts++];clearTimeout(this.restartTimer),this.restartTimer=setTimeout(()=>{this.canvases++,this.updateComplete.then(()=>this.start())},e)}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.start()}firstUpdated(){this.start()}updated(e){(e.has("state")||e.has("trigger"))&&this.renderer?.setState(bn(this.state)?this.state:"idle",{restart:e.has("trigger")})}disconnectedCallback(){super.disconnectedCallback(),this.generation++,clearTimeout(this.preloadTimer),clearTimeout(this.restartTimer),this.abort?.abort(),this.renderer?.destroy(),this.renderer=void 0,this.ready=!1}async start(){const e=++this.generation;this.abort?.abort(),this.abort=new AbortController,this.renderer?.destroy(),this.renderer=void 0;try{const{createOwlRenderer:t}=await me(async()=>{const{createOwlRenderer:s}=await import("./owl-renderer-DPEf0jy5.js");return{createOwlRenderer:s}},[]);if(e!==this.generation||!this.isConnected)return;const i=await t(this.art,this.effects,{signal:this.abort.signal,onUnavailable:()=>{this.ready=!1},onLost:this.onLost});if(e!==this.generation||!this.isConnected){i.destroy();return}this.renderer=i,await i.setState(bn(this.state)?this.state:"idle"),this.ready=!0,this.startedAt=Date.now(),this.preloadTimer=setTimeout(()=>this.preload(),6e3)}catch(t){t.name!=="AbortError"&&(this.ready=!1)}}hold(e,t=!1){this.renderer?.hold(e,t)}canFly(){return this.renderer?.canFly()??!1}airborne(){return this.renderer?.airborne()??!1}carry(e,t){this.renderer?.carry(e,t)}preload(){this.renderer?.preload()}lookAt(e){this.renderer?.lookAt(e)}gesture(e,t=!1){return this.renderer?.gesture(e,t)??!1}talk(e){this.renderer?.talk(e)}render(){return r`<div class="sprite" data-renderer=${this.ready?"animated":"static"} aria-hidden="true">
      <img src=${new URL("/assets/original-DQyfsRdb.webp",import.meta.url).href} alt="" draggable="false" ?hidden=${this.ready}>
      ${nr(this.canvases,r`<canvas class="art" width="256" height="256" ?hidden=${!this.ready}></canvas>
      <canvas class="effects" width="256" height="256" ?hidden=${!this.ready}></canvas>`)}
    </div>`}};St.styles=Ne`
    :host{display:block;width:100%;height:100%;pointer-events:none;color:inherit}
    .sprite{position:relative;width:100%;height:100%}
    img,canvas{display:block;position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;user-select:none;-webkit-user-drag:none}
    canvas{inset:auto;left:-75%;top:-100%;width:250%;height:225%}
    img{object-fit:contain} [hidden]{display:none!important}
  `;fi([b()],St.prototype,"state",2);fi([b({type:Number})],St.prototype,"trigger",2);fi([h()],St.prototype,"ready",2);fi([W("canvas.art")],St.prototype,"art",2);fi([W("canvas.effects")],St.prototype,"effects",2);fi([h()],St.prototype,"canvases",2);St=fi([k("mana-owl")],St);var kv=Object.defineProperty,$v=Object.getOwnPropertyDescriptor,L=(e,t,i,s)=>{for(var n=s>1?void 0:s?$v(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&kv(t,i,n),n};const kd=1e4,fo=3e4,Sv=9e4,Tv=6,Cv=1500,Cl=450,El=320,Ev=900,Dv=.45,Av=450,Mv=4,Pv=1200,Iv=600,_v=1600,Ov=2e3,go=2400,Lv=90,Rv=700,Nv=700,Dl=[450,1100],Fv=1300,jv=8e3,Bv=1e4,bo=24,Uv=1100,Hv=6e3,Al=45,Ml=1200,qv=260,zv=110,Pl=5*6e4,Kv=2*6e4,Wv=150,Gv=4e3,vo=[5e3,9e3],Vv=1200,Yv=25e3,Qv=8e3,Jv=["hop","nod","tilt","squint","ruffle"],Xv=4*6e4,Il=["squint","hop","nod"],yo=[6e4,12e4],Zv=2e4,ey=4e4,ty=["preen","look","shift","stretch"],iy=["yawn","preen","yawn","shift"],sy="p, li, h1, h2, h3, h4, h5, h6, td, th, dt, dd, blockquote, pre, label, figcaption, [contenteditable='true']",ny=15e3,oy=250,_l=148,ry=r`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/></svg>`,ay=r`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,$d="slmai.cockpit.plannerTab",Sd="slmai.companion.spot";let I=class extends S{constructor(){super(...arguments),this.owner=!1,this.avatar="/office-avatars/mana.svg",this.animationState="auto",this.reaction=null,this.reactionTrigger=0,this.rest="idle",this.lastActivity=Date.now(),this.lastTouched=Date.now(),this.nextFidget=0,this.lastFidget=null,this.restTimer=null,this.reactionTimer=null,this.doneTimer=null,this.open=!1,this.sending=!1,this.mine="",this.spoken=!1,this.typing=!1,this.owlHidden=hf(),this.reviewTake="",this.historyOpen=!1,this.exchanges=[],this.reply="",this.lines=[],this.slow=!1,this.status="Thinking",this.pointing=null,this.pos={x:-100,y:-100},this.bubble={x:-1e3,y:-1e3},this.justActed=!1,this.spots=ly(),this.pane=f.getState().rightPaneMode,this.spot=Hl(this.spots,this.pane),this.unsubscribe=null,this.dragging=!1,this.visiting=null,this.sitting=null,this.focusView=null,this.returnSpot=null,this.typingTimer=null,this.lastConversationGesture=0,this.readingReply=!1,this.replyGestures=0,this.shown=0,this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.talking=!1,this.highlight=null,this.touched=null,this.abort=null,this.slowTimer=null,this.idleTimer=null,this.chipTimer=null,this.dictation="off",this.micOpening=!1,this.takeGeneration=0,this.sttAbort=null,this.recorder=new Mc,this.takeTimer=null,this.typeArmedUntil=0,this.frame=0,this.drag=null,this.lastTap=null,this.tapTimer=null,this.pointerType="mouse",this.stroke=null,this.lastPetBuzz=0,this.glanceTimer=null,this.dragged=!1,this.visitTimer=null,this.coming=null,this.comeTimer=null,this.cursor=null,this.trip=null,this.flyNext=!1,this.arrivedAt=0,this.watching=null,this.boredUntil=0,this.stareTimer=null,this.lingerTimer=null,this.lastTilt=0,this.lastGreeting=0,this.lastGreetingKind=null,this.lastReaction=null,this.onWatch=e=>{if(e.pointerType==="mouse"&&(this.cursor={x:e.clientX,y:e.clientY,at:Date.now()}),e.pointerType==="touch"||!this.owner||!this.owl||this.rest!=="idle"||this.typingTimer||this.sending)return;const t=Date.now();if(!(!this.dragging&&!this.pointing&&Math.hypot(e.clientX-(this.pos.x+this.size/2),e.clientY-(this.pos.y+this.size/2))<=Wv)){this.stopWatching();return}t<this.boredUntil||(this.watching===null&&(this.watching=t,this.stareTimer=setTimeout(this.loseInterest,Gv)),this.owl.lookAt({x:e.clientX,y:e.clientY}),this.lingerTimer&&clearTimeout(this.lingerTimer),this.lingerTimer=setTimeout(this.onLinger,Vv))},this.loseInterest=()=>{this.stopWatching(),this.boredUntil=Date.now()+vo[0]+Math.random()*(vo[1]-vo[0])},this.onLinger=()=>{this.lingerTimer=null,!(this.watching===null||Date.now()-this.lastTilt<Yv||Math.random()>.6)&&this.owl?.gesture("tilt")&&(this.lastTilt=Date.now())},this.onPointerOut=e=>{e.relatedTarget||this.stopWatching()},this.onHover=e=>{this.onActivity(),this.owl?.preload();const t=document.activeElement===this.input&&!!this.input?.value.trim();if(e.pointerType==="touch"||this.dragging||this.reaction||this.sending||this.typingTimer||t||this.rest!=="idle")return;const i=Date.now();if(i-this.lastGreeting<Qv)return;const s=Jv.filter(o=>o!==this.lastGreetingKind),n=s[Math.floor(Math.random()*s.length)];this.owl?.gesture(n)&&(this.lastGreeting=i,this.lastGreetingKind=n)},this.onActivity=e=>{if(e&&!e.composedPath().includes(this)||(this.lastActivity=this.lastTouched=Date.now(),this.rest==="idle"))return;const t=this.rest==="sleeping";this.rest="idle",t&&this.playAnimation("waking")},this.updateRest=()=>{if(!this.owner)return;const e=Date.now(),t=bv(new Date(e).getHours());if(this.open||this.sending||this.dictation!=="off"||this.dragging){this.lastActivity=e,this.rest="idle",this.maybeFidget(e,t);return}this.nextFidget=0,this.rest=vv(e-this.lastActivity,t),this.rest!=="idle"&&this.stopWatching()},this.onResize=()=>{this.obstacleCache=null,this.schedulePlace()},this.obstacleCache=null,this.schedulePlace=()=>{this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.place()}))},this.onStore=e=>{if(e.rightPaneMode===this.pane)return;this.pane=e.rightPaneMode;const t=Hl(this.spots,this.pane);if(this.sitting){this.returnSpot=t;return}this.spot=t,this.flyNext=!0,this.schedulePlace()},this.onPageHide=()=>{this.cancelDictation()},this.onVisibility=()=>{document.hidden&&this.onPageHide()},this.toggle=e=>{if(this.dragged){this.dragged=!1;return}const t=performance.now(),i=this.lastTap;if(this.lastTap=null,i&&e.detail&&t-i.at<El&&Math.hypot(e.clientX-i.x,e.clientY-i.y)<24){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.onActivity(),!we()&&this.owl?.gesture("hop",!0)&&this.pointerType!=="mouse"&&wi(10);return}if(this.lastTap={at:t,x:e.clientX,y:e.clientY},this.tapTimer&&clearTimeout(this.tapTimer),!e.detail){this.tapOwl();return}this.tapTimer=setTimeout(()=>{this.tapTimer=null,this.lastTap=null,this.tapOwl()},El)},this.onVisibilityChange=e=>{this.owlHidden=!!e.detail?.hidden,this.owlHidden&&this.collapse()},this.typeToMana=()=>{this.cancelDictation(),this.typing=!0,this.historyOpen=!1,this.show(),this.updateComplete.then(()=>{this.input?.focus(),this.grow()})},this.onOutside=e=>{if(e.composedPath().includes(this))return;const t=e.target?.closest?.("[data-row-key]");t?.dataset.rowKey&&(this.touched={key:t.dataset.rowKey,text:xo(t,200),at:Date.now(),...Number(t.dataset.manaThread)>0?{thread:Number(t.dataset.manaThread)}:{}}),(this.open||this.tapTimer)&&this.collapse(!1)},this.onSelection=()=>{const e=document.getSelection();if(!e||e.isCollapsed||!e.rangeCount)return;const t=e.anchorNode,i=t instanceof Element?t:t?.parentElement??null;if(!i||this.contains(i)||this.sitting&&!this.sitting.el?.contains(i))return;const s=e.toString().replace(/\s+/g," ").trim().slice(0,1e3);s.length<2||s===this.highlight?.text||(this.highlight={key:i.closest("[data-row-key]")?.dataset.rowKey??null,text:s,at:Date.now()})},this.onKey=e=>{const t=f.getState().settings,i=Ot(t?.[Vs])??Ot(Gs);if(!e.repeat&&ar(i,e)){e.preventDefault(),this.owlHidden&&Ra(!1),this.toggleDictation();return}if(e.key==="Escape"&&(this.dictation!=="off"||this.micOpening)){e.preventDefault(),this.cancelDictation();return}if(e.key==="Escape"&&(this.open||this.pointing||this.sitting||this.highlight)){e.preventDefault(),this.collapse();return}!this.open&&Date.now()<this.typeArmedUntil&&e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!Ul(document.activeElement)&&(e.preventDefault(),this.typeArmedUntil=0,this.typeToMana(),this.updateComplete.then(()=>{this.input&&(this.input.value+=e.key,this.grow())}))},this.onInputKey=e=>{e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&(e.preventDefault(),this.send(this.input?.value??""))},this.onInput=()=>{if(this.touch(),this.grow(),!this.input?.value.trim()||this.sending||this.dictation!=="off"){this.stopConversation();return}this.stopWatching(),this.lookAtInput(),this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=setTimeout(()=>{this.typingTimer=null,this.open&&this.input?.value.trim()&&document.activeElement===this.input&&!this.sending&&this.conversationGesture("tilt")},Uv)},this.revealStep=e=>{this.revealFrame=0;const t=this.reply,i=this.shown;if(i>=t.length){this.revealAt=0,this.setTalking(!1);return}const s=this.revealAt?Math.min(100,e-this.revealAt):16;this.revealAt=e;const n=t.length-i,o=n>Al*Ml/1e3;if(e<this.pauseUntil&&!o){this.setTalking(!1),this.revealFrame=requestAnimationFrame(this.revealStep);return}this.revealCarry+=Math.max(Al,n*1e3/Ml)*s/1e3;let a=i;for(;this.revealCarry>=1&&a<t.length;){this.revealCarry--;const l=t[a++],d=!/\S/.test(t[a]??" ");if(!(o||!d||!/[.!?,;:]/.test(l))){this.pauseUntil=e+(/[.!?]/.test(l)?qv:zv),this.revealCarry=0;break}}this.shown=a,this.setTalking(a<t.length&&e>=this.pauseUntil),this.sentenceBeat(t.slice(0,i),t.slice(0,a)),this.revealFrame=requestAnimationFrame(this.revealStep)},this.grow=()=>{const e=this.input;e&&(e.style.height="auto",e.style.height=`${Math.min(e.scrollHeight,_l)}px`,e.style.overflowY=e.scrollHeight>_l?"auto":"hidden",this.schedulePlace())},this.touch=()=>{this.onActivity(),this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{if(this.sending||this.dictation!=="off"||document.activeElement===this.input&&this.input?.value)return this.touch();this.collapse()},Sv)},this.onSubmit=e=>{e.preventDefault(),this.send(this.input?.value??"")},this.onPointerDown=e=>{if(this.pointerType=e.pointerType,e.button!==0)return;const t=!this.pointing&&!this.sending,i=e.pointerType!=="mouse"&&!we()&&this.onHead(e);(t||i)&&this.startDrag(e,!0,t,i)},this.onBubbleDown=e=>{this.touch(),!(e.button!==0||this.pointing||this.sending)&&(e.target?.closest("input, textarea, button, a, select, [contenteditable], .mc-diff, .mc-reply, .mc-history, .mc-take-review")||this.startDrag(e,!1,!0,!1))},this.onPointerMove=e=>{const t=this.drag;if(!t||e.pointerId!==t.id){!t&&e.pointerType==="mouse"&&this.petMove(e,!1);return}if(t.talk||!t.slid&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<Tv)return;if(t.slid=!0,t.long&&(clearTimeout(t.long),t.long=null),t.pet){if(this.petMove(e,!0))return;t.pet=!1,this.owl?.lookAt(null),t.dx=e.clientX-this.pos.x,t.dy=e.clientY-this.pos.y}if(!t.canMove)return;t.moved||window.getSelection()?.removeAllRanges(),!t.moved&&t.branch&&!t.flying&&(t.fly=setTimeout(()=>{this.drag===t&&(t.flying=!0,this.owl?.hold(!0))},Cv)),t.moved=!0,this.dragging=!0,this.endVisit(),this.endCome(!1);const i=this.viewport(),s=this.pos;this.pos=Zo({x:e.clientX-t.dx,y:e.clientY-t.dy},i,xi(i)),t.branch&&(this.owl?.carry(this.pos.x-s.x,this.pos.y-s.y),this.shakeStep(t,e)),t.bo&&(this.bubble=gd({x:this.pos.x+t.bo.x,y:this.pos.y+t.bo.y},i,{width:mo(i),height:this.bubbleEl?.offsetHeight??120}))},this.onGlance=e=>{e.pointerType!=="touch"||!this.owner||this.rest!=="idle"||this.drag||this.sending||we()||e.composedPath().includes(this)||(this.owl?.lookAt({x:e.clientX,y:e.clientY}),this.glanceTimer&&clearTimeout(this.glanceTimer),this.glanceTimer=setTimeout(()=>{this.glanceTimer=null,!this.typingTimer&&!this.drag&&this.owl?.lookAt(null)},_v))},this.onContextMenu=e=>{if(e.preventDefault(),this.pointerType!=="mouse"||!this.avatarEl)return;const t=e;Vb({x:t.clientX,y:t.clientY},this.avatarEl,[{label:"Type to Mana",run:()=>this.typeToMana()},{label:"Talk to Mana",run:()=>void this.toggleDictation()},...this.exchanges.length||this.mine?[{label:this.historyOpen&&this.open?"Hide chat history":"Chat history",run:()=>this.toggleHistory()}]:[],{label:"Hide owl",run:()=>Ra(!0)}])},this.onPointerUp=e=>{const t=this.drag;if(!t||e.pointerId!==t.id)return;if(this.drag=null,this.stroke=null,t.fly&&clearTimeout(t.fly),t.long&&clearTimeout(t.long),t.talk){this.dragged=!0,setTimeout(()=>{this.dragged=!1},0),this.dictation==="listening"?this.finishDictation(!0):this.micOpening&&this.cancelDictation();return}if(t.touch&&t.slid&&this.owl?.lookAt(null),!t.moved){t.picked&&(this.owl?.hold(!1),this.dragging=!1),(t.picked||t.slid)&&(this.dragged=!0,setTimeout(()=>{this.dragged=!1},0));return}t.flying&&this.owl?.hold(!1),t.shaken&&this.owl?.gesture("dizzy",!0),this.dragging=!1,this.dragged=!0,setTimeout(()=>{this.dragged=!1},0);const i=this.viewport(),s=this.spot,n=xi(i);this.spot=Bb(this.pos,yl(i,this.obstacles(),n))?null:Nb(this.pos,i,n);const o=this.spot?this.underAvatar():null;o&&this.highlight&&!o.text.includes(this.highlight.text)&&(this.highlight=null),o&&!this.sitting&&(this.returnSpot=s),this.setFocus(o),o?(this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=null,this.updateComplete.then(()=>{this.owl?.gesture("nod"),this.lookAtInput()})):(this.spots={...this.spots,[this.pane]:this.spot??"home"},cy(this.spots)),o&&!this.open?this.show():this.open||(this.typeArmedUntil=Date.now()+ny),this.schedulePlace()},this.endVisitLater=()=>{const e=this.trip?go:this.arrivedAt+Fv+go-performance.now();e>50?this.visitTimer=setTimeout(this.endVisitLater,e):this.endVisit()},this.endComeLater=()=>{if(this.trip){this.comeTimer=setTimeout(this.endComeLater,500);return}this.endCome()},this.tripStep=e=>{const t=this.trip;if(t){if(t.raf=0,e>=t.go){const i=Math.min(1,(e-t.go)/t.ms),s=.5-.5*Math.cos(Math.PI*i),n=t.off;if(t.off={x:t.from.x*(1-s),y:t.from.y*(1-s)-t.lift*Math.sin(Math.PI*s)},this.owl?.carry(t.off.x-n.x,t.off.y-n.y),this.applyTrip(),i>=1){this.endTrip();return}}t.raf=requestAnimationFrame(this.tripStep)}}}connectedCallback(){super.connectedCallback(),qb(),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.schedulePlace,!0),window.addEventListener(zo,this.onVisibilityChange),window.visualViewport?.addEventListener("resize",this.onResize),document.addEventListener("pointerdown",this.onOutside,!0),document.addEventListener("keydown",this.onKey),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("pagehide",this.onPageHide),document.addEventListener("selectionchange",this.onSelection),document.addEventListener("pointermove",this.onActivity,{passive:!0}),document.addEventListener("pointermove",this.onWatch,{passive:!0}),document.addEventListener("pointerout",this.onPointerOut,{passive:!0}),document.addEventListener("pointerdown",this.onActivity,!0),document.addEventListener("pointerdown",this.onGlance,{capture:!0,passive:!0}),document.addEventListener("keydown",this.onActivity,!0),this.restTimer=setInterval(this.updateRest,1e3);const e=f.subscribe(this.onStore);this.unsubscribe=typeof e=="function"?()=>{e()}:null,this.schedulePlace()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.schedulePlace,!0),window.removeEventListener(zo,this.onVisibilityChange),window.visualViewport?.removeEventListener("resize",this.onResize),document.removeEventListener("pointerdown",this.onOutside,!0),document.removeEventListener("keydown",this.onKey),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("pagehide",this.onPageHide),document.removeEventListener("selectionchange",this.onSelection),document.removeEventListener("pointermove",this.onActivity),document.removeEventListener("pointermove",this.onWatch),document.removeEventListener("pointerout",this.onPointerOut),document.removeEventListener("pointerdown",this.onActivity,!0),document.removeEventListener("pointerdown",this.onGlance,!0),document.removeEventListener("keydown",this.onActivity,!0),this.restTimer&&clearInterval(this.restTimer),this.unsubscribe?.(),this.unsubscribe=null,this.glanceTimer&&clearTimeout(this.glanceTimer),this.drag?.long&&clearTimeout(this.drag.long),this.drag?.fly&&clearTimeout(this.drag.fly),this.stopConversation();for(const e of[this.reactionTimer,this.doneTimer])e&&clearTimeout(e);this.frame&&cancelAnimationFrame(this.frame),this.trip?.raf&&cancelAnimationFrame(this.trip.raf),this.trip=null,this.stopReveal(),this.sitting?.el?.classList.remove("mana-companion-focus"),this.takeTimer&&clearTimeout(this.takeTimer),this.tapTimer&&clearTimeout(this.tapTimer),this.cancelDictation(),this.abort?.abort();for(const e of[this.slowTimer,this.idleTimer,this.chipTimer,this.visitTimer,this.comeTimer,this.stareTimer,this.lingerTimer])e&&clearTimeout(e);this.clearPointed()}playAnimation(e){if(!bn(e))return;this.reactionTimer&&clearTimeout(this.reactionTimer),this.reaction=e,this.reactionTrigger++;const t=e in Tl?Tl[e]:8e3;this.reactionTimer=setTimeout(()=>{this.reaction=null,this.reactionTimer=null},t)}react(e,t=Xv){const i=Date.now();if(this.lastReaction?.state===e&&i-this.lastReaction.at<t){e==="happy"&&this.owl?.gesture(Il[Math.floor(Math.random()*Il.length)]);return}this.lastReaction={state:e,at:i},this.playAnimation(e)}doMove(e){if(e==="hop"||e==="nod"||e==="tilt"||e==="squint"||e==="ruffle"){this.owl?.gesture(e);return}if(e==="come"){this.comeOver();return}const t=e==="fly"?"flying":e;this.lastReaction={state:t,at:Date.now()},this.playAnimation(t)}stopWatching(){for(const e of[this.stareTimer,this.lingerTimer])e&&clearTimeout(e);this.stareTimer=this.lingerTimer=null,this.watching!==null&&this.owl?.lookAt(null),this.watching=null}maybeFidget(e,t){if(!this.open||this.sending||this.dictation!=="off"||this.dragging||this.reaction||this.trip||this.pointing||this.visiting||this.typingTimer||this.talking||e-this.lastTouched<Zv){this.nextFidget=0;return}if(!this.nextFidget){this.nextFidget=e+Math.random()*ey;return}if(e<this.nextFidget||(this.nextFidget=e+yo[0]+Math.random()*(yo[1]-yo[0]),we()))return;const i=(t?iy:ty).filter(n=>n!==this.lastFidget),s=i[Math.floor(Math.random()*i.length)];this.owl?.gesture(s)&&(this.lastFidget=s)}viewport(){const e=window.visualViewport;return{width:document.documentElement.clientWidth||window.innerWidth,height:e?e.height+e.offsetTop:window.innerHeight}}obstacles(){const e=performance.now();if(this.obstacleCache&&e-this.obstacleCache.at<oy)return this.obstacleCache.rects;const t=[];for(const i of document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea, [contenteditable='true']")){if(this.contains(i))continue;const s=i.getBoundingClientRect();s.width>0&&s.height>0&&Rb(s)&&s.bottom>0&&s.top<window.innerHeight&&t.push(s)}return this.obstacleCache={at:e,rects:t},t}place(){if(this.dragging)return;const e=this.viewport();if(this.sitting?.key&&(!this.sitting.el?.isConnected||this.sitting.el.dataset.rowKey!==this.sitting.key)){this.sitting.el?.classList.remove("mana-companion-focus");const d=document.querySelector(`[data-row-key="${CSS.escape(this.sitting.key)}"]`);this.sitting.el=d,d?.classList.add("mana-companion-focus")}this.sitting&&this.focusView?.note&&f.getState().viewContext?.note!==this.focusView.note&&(this.sitting.el?.classList.remove("mana-companion-focus"),this.sitting.el=null);const t=this.coming?this.comeTarget(e):null,i=t?null:qi(this.pointing?.el,e)??qi(this.sitting?.el,e),s=i||t?null:qi(this.visiting,e),n=this.restingPlace(e),o=xi(e),a=t??(i?wl(i,e,o):s?wl(s,e,o):n),l=this.flyNext||!!this.trip;if(this.flyNext=!1,(a.x!==this.pos.x||a.y!==this.pos.y)&&!(l&&this.flyTo(a))&&(this.cancelTrip(),this.pos={x:a.x,y:a.y}),this.open){const d=s?n:this.pos,u=this.bubbleEl?.offsetHeight??120,p=Ub(d,e,{width:mo(e),height:u},i??void 0,o);(p.x!==this.bubble.x||p.y!==this.bubble.y)&&(this.bubble=p)}}comeTarget(e){const t=xi(e),i=this.coming?.near,s=window.visualViewport,n=i&&i.x+bo+t<=e.width-B,o=i?{x:n?i.x+bo:i.x-bo-t,y:i.y-t/2}:{x:(e.width-t)/2,y:(s?.offsetTop??0)+((s?.height??e.height)-t)/2},a=xl({x:Math.round(o.x),y:Math.round(o.y)},e,this.obstacles(),t);return{x:Math.round(a.x),y:Math.round(a.y)}}restingPlace(e){const t=this.obstacles(),i=xi(e),s=this.sitting&&!qi(this.sitting.el,e)?this.returnSpot:this.spot;return s?xl(Fb(s,e,i),e,t,i):yl(e,t,i)}updated(){!this.owner&&(this.micOpening||this.dictation!=="off")&&this.cancelDictation(),this.open&&this.place()}toggleHistory(){this.historyOpen=!(this.historyOpen&&this.open),this.historyOpen&&!this.open&&this.show()}tapOwl(){this.micOpening||this.dictation!=="off"||this.reviewTake?this.toggleDictation():this.open&&this.typing?this.collapse():this.typeToMana()}show(){this.open=!0,this.touch(),this.updateComplete.then(()=>(this.place(),this.updateComplete)).then(()=>this.springBubble())}springBubble(){const e=this.bubbleEl;!this.open||!e?.animate||we()||(e.style.transformOrigin=`${this.pos.x+this.size/2-this.bubble.x}px ${this.pos.y+this.size/2-this.bubble.y}px`,e.animate([{transform:"scale(0.4)",opacity:0},{transform:"scale(1.05)",opacity:1,offset:.6},{transform:"scale(0.98)",offset:.82},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(0.25, 0.8, 0.35, 1)"}))}openFromKeyboard(){!this.open||!this.typing||document.activeElement!==this.input?this.typeToMana():this.collapse()}collapse(e=!0){this.lastTap=null,this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.endCome(),this.pointing&&this.dismissPoint(),this.cancelDictation(),this.open=!1,this.typing=!1,this.historyOpen=!1,this.reviewTake="",this.input?.blur(),this.stopConversation(),this.revealAll(),e&&(this.highlight=null,this.touched=null,this.typeArmedUntil=0,document.getSelection()?.removeAllRanges()),e&&this.sitting&&(this.spot=this.returnSpot,this.setFocus(null),this.flyNext=!0,this.schedulePlace())}lookAtInput(){if(we())return;const e=this.input?.getBoundingClientRect();e&&this.owl?.lookAt({x:e.left+e.width/2,y:e.top+e.height/2})}conversationGesture(e){return we()||this.dragging||this.reaction||Date.now()-this.lastConversationGesture<Hv||!this.owl?.gesture(e)?!1:(this.lastConversationGesture=Date.now(),!0)}stopConversation(){this.typingTimer&&clearTimeout(this.typingTimer),this.typingTimer=null,this.readingReply=!1,this.owl?.lookAt(null)}onReplyText(){if(this.readingReply||(this.readingReply=!0,this.requestUpdate()),!we()){this.revealFrame||(this.revealFrame=requestAnimationFrame(this.revealStep));return}const e=this.reply.slice(0,this.shown);this.shown=this.reply.length,this.sentenceBeat(e,this.reply)}setTalking(e){e!==this.talking&&(this.talking=e,this.owl?.talk(e))}revealAll(){this.stopReveal(),this.shown=this.reply.length}stopReveal(){this.revealFrame&&cancelAnimationFrame(this.revealFrame),this.revealFrame=0,this.revealAt=0,this.revealCarry=0,this.pauseUntil=0,this.setTalking(!1)}clearReply(){this.stopReveal(),this.reply="",this.shown=0}sentenceBeat(e,t){const i=(t.match(/[.!?](?:\s|$)/g)??[]).length,s=(e.match(/[.!?](?:\s|$)/g)??[]).length;i>s&&this.replyGestures<2&&this.conversationGesture(this.replyGestures===0?"nod":"ruffle")&&this.replyGestures++}view(){const e=f.getState(),t=e.rightPaneMode,i=t==="goals"?Rl():null,s=Date.now(),n={pane:t,...t==="grocery"?{shoppingList:Nl()}:{},tab:i,week:e.currentWeek??null,summary:e.viewContext?.summary??null,note:e.viewContext?.note??null,focus:this.sitting?{key:this.sitting.key,text:this.sitting.text,...this.sitting.thread?{thread:this.sitting.thread}:{}}:null,highlight:this.highlight&&s-this.highlight.at<Pl?{key:this.highlight.key,text:this.highlight.text}:null,touched:this.touched&&s-this.touched.at<Kv?{key:this.touched.key,text:this.touched.text,...this.touched.thread?{thread:this.touched.thread}:{}}:null};return this.sitting&&this.focusView?{...n,...this.focusView,focus:n.focus,highlight:n.highlight,touched:null}:n}async send(e,t=!1){const i=performance.now(),s=e.replace(/\s+/g," ").trim();if(!s||this.sending)return;this.mine&&this.reply&&(this.exchanges=[...this.exchanges.slice(-19),{mine:this.mine,reply:this.reply}]),this.spoken=t,this.reviewTake="",this.historyOpen=!1,this.stopConversation(),this.replyGestures=0,this.input&&!t&&(this.input.value="",this.grow());const n=this.focusView?.note&&f.getState().viewContext?.note===this.focusView.note;(f.getState().rightPaneMode==="canvas"||n||this.lines.some(y=>y.kind==="draft"&&y.draft.noteFile))&&await Ns();const o=this.pointing;this.abort?.abort();const a=this.abort=new AbortController;this.mine=s,this.clearReply(),this.lines=[],this.slow=!1,this.status="Thinking",this.sending=!0,this.touch();const l=f.getState(),d=cv(s,{owner:this.owner,pane:l.rightPaneMode,openTasks:l.commitments.filter(y=>!y.done).map(y=>y.title)});if(d){await this.runFast(d,s,i);return}this.slowTimer=setTimeout(()=>{this.reply||(this.slow=!0)},kd);let u=!1,p=null,m=null,g=!1;const v=this.view();this.highlight=null;let w=!1;const x=()=>{if(w||this.abort!==a)return;w=!0,this.sending=!1,this.stopConversation(),this.abort=null,this.slowTimer&&clearTimeout(this.slowTimer),this.slowTimer=null,this.slow&&!this.reply&&!this.lines.length&&(this.lines=[{kind:"error",text:ft}]),this.slow=!1,this.lines.some(C=>C.kind==="error"||C.kind==="action"&&!C.action.ok)?this.react("surprised",2e4):!g&&m?this.doMove(m):!g&&p&&p!=="calm"&&!u&&this.react(p),o&&!u&&this.pointing===o&&this.endPointing(),this.touch()};try{for await(const y of Gb({message:s,view:v},a.signal)){if(a.signal.aborted)return;y.type==="text"?(this.reply+=y.text,this.slow=!1,this.onReplyText()):y.type==="action"?(this.lines=[...this.lines,{kind:"action",action:y.action,until:Date.now()+fo}],y.action.ok?(this.flashDone(),this.visit(y.action.refs),y.action.noteFile&&Fs(y.action.noteFile,y.action.noteChange),y.action.openNote&&Bl(y.action.openNote,this),y.action.shopping&&js(y.action.shopping,this)):this.playAnimation("surprised"),this.armChips()):y.type==="draft"?this.lines=[...this.lines,{kind:"draft",draft:y.draft}]:y.type==="notes"?this.lines=[...this.lines,{kind:"notes",found:y.found}]:y.type==="confirm"?this.lines=[...this.lines.filter(C=>!(C.kind==="confirm"&&C.confirm.id===y.confirm.id)),{kind:"confirm",confirm:y.confirm}]:y.type==="notice"?this.lines=[...this.lines,{kind:"notice",text:y.text}]:y.type==="error"?(this.lines=[...this.lines,{kind:"error",text:y.error||ft}],this.slow=!1,this.playAnimation("surprised")):y.type==="point"?(u=!0,this.startPointing(y.ref,y.title)):y.type==="mood"?(p=y.mood,!m&&p!=="calm"&&!this.pointing&&(this.react(p),g=!0,this.slow=!1)):y.type==="move"?(m=y.move,this.doMove(m),g=!0,this.slow=!1):y.type==="done"&&x()}}finally{x()}}async runFast(e,t,i){this.highlight=null;let s;e.kind==="nav"?(Td(this,e.pane,e.tab),this.reply=e.note,this.onReplyText(),s=e.note):e.kind==="move"?(this.doMove(e.move),s=we()&&e.move!=="sleepy"?"Stayed still: reduced motion is on.":e.note):s=await this.fastAdd(e),this.sending=!1,this.abort=null,this.touch(),s&&Fl({kind:e.kind,note:s,matched:e.rule,ms:performance.now()-i,message:t})}async fastAdd(e){this.status="Adding";const t=f.getState(),i=Nl(),s=e.target==="task"&&t.rightPaneMode==="goals"&&Rl()==="week"?t.currentWeek:null,[n,o]=e.target==="task"?["/api/commitments",{title:e.text,goalId:null,keyResultId:null,...s?{week:s}:{}}]:e.target==="idea"?["/api/ideas",{text:e.text}]:["/api/grocery",{name:e.text,list:i}],a=await jl("POST",n,o),l=typeof a?.id=="number"&&a.id>0?a.id:null;if(!l)return this.lines=[{kind:"error",text:"Couldn't add that: can't reach Mana right now."}],this.react("surprised",2e4),null;const d=hv(e.target,e.text,{week:s,current:dv(new Date),list:i}),u=e.target==="task"?[{kind:"commitment",id:l}]:e.target==="idea"?[{kind:"idea",id:l}]:[],p=`${n}/${l}`,m=async()=>{const g=performance.now();return await jl("DELETE",p)?(e.target==="shopping"&&js({list:i},this),Fl({kind:"undo",note:`Undone: ${d.did}`,matched:e.rule,ms:performance.now()-g}),`Undone: ${d.shown}`):"Couldn't undo: can't reach Mana right now."};return this.lines=[{kind:"action",action:{id:`fast-${e.target}-${l}`,ok:!0,note:d.shown,undoable:!0,refs:u},until:Date.now()+fo,undoFast:m}],this.flashDone(),this.visit(u),e.target==="shopping"&&js({list:i},this),this.armChips(),d.did}flashDone(){this.justActed=!0,this.react("happy"),this.doneTimer&&clearTimeout(this.doneTimer),this.doneTimer=setTimeout(()=>{this.justActed=!1,this.doneTimer=null},1200)}armChips(){this.chipTimer&&clearTimeout(this.chipTimer);const e=Math.min(...this.lines.filter(t=>t.kind==="action"&&t.until>Date.now()).map(t=>t.until));Number.isFinite(e)&&(this.chipTimer=setTimeout(()=>{this.lines=[...this.lines],this.armChips()},Math.max(50,e-Date.now()+20)))}async undo(e){if(this.touch(),e.undoFast){const s=e.undoFast,n=e.action.id;this.lines=this.lines.map(a=>a===e?{...e,undone:"Undoing…"}:a);const o=await s();this.lines=this.lines.map(a=>a.kind==="action"&&a.action.id===n?{...a,undone:o}:a);return}const t=e.action.noteFile;t&&await Ns();const i=await mt("/api/companion/undo",{id:e.action.id});this.lines=this.lines.map(s=>s===e?{...e,undone:i?.note??"Couldn't undo: can't reach Mana right now."}:s),i?.ok&&t&&Fs(t,i.noteChange),i?.ok&&i.shopping&&js(i.shopping,this)}async applyDraft(e){if(this.touch(),this.lines.some(n=>n.kind==="draft"&&n.draft.id===e&&n.busy))return;const t=this.lines.find(n=>n.kind==="draft"&&n.draft.id===e)?.draft.noteFile;this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===e?{...n,busy:!0}:n),t&&await Ns();const i=await mt("/api/companion/draft/apply",{id:e}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't apply: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="draft"&&n.draft.id===e?{kind:"action",action:s,until:Date.now()+fo}:n),s.ok&&this.flashDone(),s.ok&&s.noteFile&&Fs(s.noteFile),this.armChips()}async discardDraft(e){this.touch(),this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===e?{...i,busy:!0}:i);const t=await mt("/api/companion/draft/discard",{id:e});this.lines=this.lines.map(i=>i.kind==="draft"&&i.draft.id===e?{kind:"notice",text:t?.note??ft}:i)}async pickNote(e,t){if(this.touch(),this.lines.some(n=>n.kind==="notes"&&n.found===e&&n.busy))return;this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===e?{...n,busy:!0}:n);const i=await Bl(t.file,this),s={id:"",ok:i,note:i?`Opened: ${t.title}`:`Couldn't open ${t.title}: the notes pane didn't answer.`,undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="notes"&&n.found===e?{kind:"action",action:s,until:0}:n)}async confirmNote(e){this.touch();const t=this.lines.find(n=>n.kind==="confirm"&&n.confirm.id===e);if(!t||t.busy)return;this.lines=this.lines.map(n=>n===t?{...t,busy:!0}:n),await Ns();const i=await mt("/api/companion/confirm/apply",{id:e}),s=i?.action??{id:"",ok:!1,note:i?.note??"Couldn't do that: can't reach Mana right now.",undoable:!1,refs:[]};this.lines=this.lines.map(n=>n.kind==="confirm"&&n.confirm.id===e?{kind:"action",action:s,until:0}:n),s.ok?(this.flashDone(),Fs(t.confirm.noteFile)):this.react("surprised",2e4)}async discardConfirm(e){this.touch(),this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===e?{...i,busy:!0}:i);const t=await mt("/api/companion/confirm/discard",{id:e});this.lines=this.lines.map(i=>i.kind==="confirm"&&i.confirm.id===e?{kind:"notice",text:t?.note??ft}:i)}async startPointing(e,t){this.endVisit(),this.endCome(!1),this.clearPointed();const i=f.getState();i.rightPaneMode!=="goals"&&i.setRightPaneMode("goals");const s=await Ll(kl(e),2500);if(this.pointing={ref:e,title:t,el:s},!s)return;s.classList.add("mana-companion-pointed");const n=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;s.scrollIntoView({block:"center",behavior:n?"auto":"smooth"}),setTimeout(this.schedulePlace,n?0:350),this.flyNext=!0,this.schedulePlace()}clearPointed(){this.pointing?.el?.classList.remove("mana-companion-pointed")}endPointing(){this.clearPointed(),this.pointing=null,this.flyNext=!0,this.schedulePlace()}async dismissPoint(){const e=this.pointing;e&&(this.endPointing(),await mt("/api/companion/point/dismiss",e.ref))}startDrag(e,t,i,s){i&&this.cancelTrip();const n=this.open?{x:this.bubble.x-this.pos.x,y:this.bubble.y-this.pos.y}:null,o=this.drag={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:e.clientX-this.pos.x,dy:e.clientY-this.pos.y,bo:n,moved:!1,branch:t,fly:null,flying:!1,canMove:i,touch:e.pointerType!=="mouse",pet:s,slid:!1,long:null,picked:!1,shaken:!1,talk:!1,shake:{x:e.clientX,y:e.clientY,at:performance.now(),sign:0,turns:[]}};t&&this.owl?.preload(),t&&o.touch?o.long=setTimeout(()=>this.holdToTalk(o),Cl):t&&i&&!we()&&(o.long=setTimeout(()=>this.pickUp(o),Cl)),e.currentTarget.setPointerCapture?.(e.pointerId)}holdToTalk(e){e.long=null,!(this.drag!==e||e.moved||e.slid||this.sending||this.micOpening||this.dictation!=="off"||this.reviewTake)&&(e.talk=!0,e.pet=!1,wi(12),this.toggleDictation())}pickUp(e){e.long=null,!(this.drag!==e||e.moved||e.slid)&&(e.picked=e.flying=!0,e.pet=!1,this.dragging=!0,this.endVisit(),this.stopWatching(),this.owl?.hold(!0),e.touch&&wi(12))}shakeStep(e,t){const i=e.shake,s=performance.now(),n=t.clientX-i.x,o=t.clientY-i.y,a=Math.max(1,s-i.at);if(i.x=t.clientX,i.y=t.clientY,i.at=s,e.shaken||Math.hypot(n,o)/a*1e3<Iv)return;const l=Math.abs(n)>=Math.abs(o)?Math.sign(n):2*Math.sign(o);i.sign&&l===-i.sign&&i.turns.push(s),i.sign=l,i.turns=i.turns.filter(d=>s-d<Pv),!(i.turns.length<Mv||we())&&(e.shaken=!0,e.touch&&wi([18,40,18]))}petMove(e,t){if(!this.owl||we())return!1;const i=(e.clientX-this.pos.x)/this.size,s=(e.clientY-this.pos.y)/this.size;if(!this.onHead(e))return this.stroke=null,t&&i>-.05&&i<1.05&&s>-.05&&s<1.05;const n=performance.now(),o=this.stroke;if(t&&this.owl.lookAt({x:e.clientX,y:e.clientY}),!o||n-o.at>400)return this.stroke={x:e.clientX,y:e.clientY,at:n,path:0,turns:0,sign:0},!0;const a=e.clientX-o.x,l=e.clientY-o.y,d=Math.hypot(a,l);if(d<1)return!0;if(d/Math.max(1,n-o.at)*1e3>Ev)return this.stroke=null,!1;const u=Math.abs(a)>=Math.abs(l)?Math.sign(a):2*Math.sign(l);return o.sign&&u===-o.sign&&o.turns++,Object.assign(o,{x:e.clientX,y:e.clientY,at:n,path:o.path+d,sign:u}),o.path<this.size*Dv||!(t||o.turns>0)||(o.path=0,this.owl.gesture("pet",!0)&&(this.onActivity(),t&&n-this.lastPetBuzz>Av&&(this.lastPetBuzz=n,wi(8)))),!0}onHead(e){const t=(e.clientX-this.pos.x)/this.size,i=(e.clientY-this.pos.y)/this.size;return t>.15&&t<.85&&i>.04&&i<.52}get size(){return xi(this.viewport())}underAvatar(){const e=this.pos.x+this.size/2,t=this.pos.y+this.size/2;for(const i of document.elementsFromPoint(e,t)){if(!(i instanceof HTMLElement)||this.contains(i))continue;const s=i.closest("[data-row-key]");if(s)return{key:s.dataset.rowKey??null,text:xo(s,400),el:s,...Number(s.dataset.manaThread)>0?{thread:Number(s.dataset.manaThread)}:{}};const n=i.closest(sy),o=n?xo(n,Ov):"";return n&&o.length>=2?{key:null,text:o,el:n}:null}return null}setFocus(e){const t=i=>i?`${i.key??i.text}:${i.thread??""}`:"";if(e&&t(e)!==t(this.sitting)){for(const i of this.lines)i.kind==="draft"&&mt("/api/companion/draft/discard",{id:i.draft.id}),i.kind==="confirm"&&mt("/api/companion/confirm/discard",{id:i.confirm.id});this.mine="",this.clearReply(),this.lines=[],this.stopConversation()}if(this.sitting?.el?.classList.remove("mana-companion-focus"),this.focusView=null,e){const{pane:i,tab:s,week:n,summary:o,note:a}=this.view();this.focusView={pane:i,tab:s,week:n,summary:o,note:a},e.key?.startsWith("message:")&&(this.focusView={pane:"inbox",summary:"Inbox message",note:null}),e.key?.startsWith("chat:")&&(this.focusView={pane:"workshop",summary:"Workshop conversation",note:null})}this.sitting=e,e?.el.classList.add("mana-companion-focus")}async visit(e){const t=e?.[0];if(!t||this.pointing||this.dragging||we())return;const i=await Ll(kl(t),1500);!i||this.pointing||this.dragging||!qi(i,this.viewport())||(this.endCome(!1),this.visiting=i,this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=setTimeout(this.endVisitLater,go),this.flyNext=!0,this.schedulePlace())}endVisit(){this.visitTimer&&clearTimeout(this.visitTimer),this.visitTimer=null,this.visiting&&(this.visiting=null,this.flyNext=!0,this.schedulePlace())}comeOver(){if(we()||this.dragging||this.pointing)return;const e=this.cursor;this.endVisit(),this.coming={near:e&&Date.now()-e.at<Bv?{x:e.x,y:e.y}:null},this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=setTimeout(this.endComeLater,jv),this.owl?.preload(),this.flyNext=!0,this.schedulePlace()}endCome(e=!0){this.comeTimer&&clearTimeout(this.comeTimer),this.comeTimer=null,this.coming&&(this.coming=null,e&&(this.flyNext=!0,this.schedulePlace()))}flyTo(e){const t=this.owl,i=this.trip;if(we()||!t?.canFly())return!1;if(i&&i.to.x===e.x&&i.to.y===e.y)return!0;const s={x:this.pos.x+(i?.off.x??0),y:this.pos.y+(i?.off.y??0)},n=Math.hypot(e.x-s.x,e.y-s.y),o=performance.now();if(!i&&n<Lv)return!1;const a={x:s.x-e.x,y:s.y-e.y},l=i?Math.max(o,i.go):o+(t.airborne()?0:Rv);return this.trip={to:e,from:a,off:a,lift:Math.min(140,n*.35),go:l,ms:Math.max(Dl[0],Math.min(Dl[1],n/Nv*1e3)),raf:i?.raf??0},i||(t.hold(!0,!0),this.avatarEl?.setAttribute("data-flying","")),this.pos={x:e.x,y:e.y},this.applyTrip(),this.trip.raf||(this.trip.raf=requestAnimationFrame(this.tripStep)),!0}applyTrip(){const e=this.trip;e&&this.avatarEl&&(this.avatarEl.style.transform=`translate(${e.off.x}px, ${e.off.y}px)`)}endTrip(){const e=this.trip;e&&(e.raf&&cancelAnimationFrame(e.raf),this.trip=null,this.arrivedAt=performance.now(),this.avatarEl?.style.removeProperty("transform"),this.avatarEl?.removeAttribute("data-flying"),this.owl?.hold(!1))}cancelTrip(){const e=this.trip;e&&(this.pos={x:this.pos.x+e.off.x,y:this.pos.y+e.off.y},this.endTrip())}async toggleDictation(){if(this.reviewTake){await this.send(this.reviewTake,!0);return}if(this.dictation==="writing")return;if(this.dictation==="listening")return this.finishDictation(!0);if(this.micOpening)return this.cancelDictation();if(this.sending)return;const e=++this.takeGeneration;this.typing=!1,this.historyOpen=!1,this.input?.blur(),Ul(document.activeElement)&&document.activeElement.blur(),this.revealAll(),this.stopConversation(),this.lines=this.lines.filter(t=>t.kind!=="error"),this.micOpening=!0,this.open||this.show();try{await this.recorder.start({level:t=>this.avatarEl?.style.setProperty("--mc-level",String(t)),pause:()=>{e===this.takeGeneration&&this.finishDictation(!0)}})}catch{e===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"I can't hear you: the mic is blocked or unavailable. You can type instead."}],this.playAnimation("surprised"));return}finally{e===this.takeGeneration&&(this.micOpening=!1)}e!==this.takeGeneration||!this.recorder.active||(this.dictation="listening",this.pointerType!=="mouse"&&wi(10),this.touch(),this.takeTimer=setTimeout(()=>void this.finishDictation(),ic))}async finishDictation(e=!1){if(this.dictation!=="listening")return;const t=this.takeGeneration;this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.dictation="writing",this.avatarEl?.style.removeProperty("--mc-level");const i=this.sttAbort=new AbortController;let s="";try{const n=await this.recorder.stop();if(t!==this.takeGeneration)return;if(n&&"silent"in n){this.lines=[...this.lines,{kind:"error",text:nc(n.mic)}],this.playAnimation("surprised");return}if(s=n?await oc(n.wav,i.signal):"",t!==this.takeGeneration)return;s?e||(this.reviewTake=s):this.lines=[...this.lines,{kind:"notice",text:"I didn't catch that. Tap to try again."}]}catch{t===this.takeGeneration&&(this.lines=[...this.lines,{kind:"error",text:"Couldn't hear that clearly. Try again."}],this.playAnimation("surprised"))}finally{t===this.takeGeneration&&(this.sttAbort=null,this.dictation="off",this.touch())}t===this.takeGeneration&&e&&s&&this.send(s,!0)}async cancelDictation(){this.tapTimer&&clearTimeout(this.tapTimer),this.tapTimer=null,this.lastTap=null,this.takeGeneration++,this.takeTimer&&clearTimeout(this.takeTimer),this.takeTimer=null,this.sttAbort?.abort(),this.sttAbort=null,this.micOpening=!1,this.dictation="off",this.avatarEl?.style.removeProperty("--mc-level"),await this.recorder.cancel()}renderDraft(e){const t={del:"Removed: ",add:"Added: ",same:"",gap:""};return r`<div class="mc-draft">
      <p class="mc-draft-label">${e.draft.label}</p>
      <div class="mc-diff">${e.draft.lines.map(i=>i.kind==="gap"?r`<p class="mc-diff-gap" aria-hidden="true">…</p>`:r`<p class="mc-diff-line" data-kind=${i.kind}><span class="mc-sr">${t[i.kind]}</span>${i.text||" "}</p>`)}</div>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!e.busy} @click=${()=>void this.applyDraft(e.draft.id)}>Apply</button>
        <button type="button" class="mc-undo" ?disabled=${!!e.busy} @click=${()=>void this.discardDraft(e.draft.id)}>Not now</button>
      </p>
    </div>`}renderNotes(e){const t=e.found.query;return r`<div class="mc-draft" data-kind="notes">
      <p class="mc-draft-label">${e.found.partial?`Nothing has all of “${t}”. These come close:`:`Notes for “${t}”:`}</p>
      <div class="mc-picks">${e.found.hits.map(i=>r`<button type="button" class="mc-pick" ?disabled=${!!e.busy} @click=${()=>void this.pickNote(e.found,i)}>${i.title}</button>`)}</div>
    </div>`}renderConfirm(e){const t=e.confirm;return r`<div class="mc-draft" data-kind="confirm">
      <p class="mc-draft-label">${t.label}</p>
      <p class="mc-confirm-text">${t.text}</p>
      <p class="mc-draft-actions">
        <button type="button" class="mc-apply" ?disabled=${!!e.busy} @click=${()=>void this.confirmNote(t.id)}>${e.busy?t.kind==="publish"?"Publishing…":"Unpublishing…":t.button}</button>
        <button type="button" class="mc-undo" ?disabled=${!!e.busy} @click=${()=>void this.discardConfirm(t.id)}>Not now</button>
      </p>
    </div>`}renderLine(e){if(e.kind==="draft")return this.renderDraft(e);if(e.kind==="notes")return this.renderNotes(e);if(e.kind==="confirm")return this.renderConfirm(e);if(e.kind!=="action")return r`<p class="mc-line" data-kind=${e.kind}><span>${Ol(e.text)}</span></p>`;const t=e.action.ok&&e.action.undoable&&!e.undone&&e.until>Date.now(),i=e.action.ok&&!e.undone&&e.action.url&&/^https:\/\//.test(e.action.url)?e.action.url:null;return r`<p class="mc-line" data-kind=${e.action.ok?"action":"error"}>
      <span>${e.undone??e.action.note}${i?r` <a class="mc-link" href=${i} target="_blank" rel="noopener noreferrer">View post</a>`:c}</span>
      ${t?r`<button type="button" class="mc-undo" @click=${()=>void this.undo(e)}>Undo</button>`:c}
    </p>`}render(){if(!this.owner||this.owlHidden)return c;const e=this.sending?"thinking":this.justActed?"done":this.pointing?"pointing":"idle",t=this.highlight&&Date.now()-this.highlight.at<Pl?this.highlight:null,i=yv({override:this.animationState,dictation:this.dictation,sending:this.sending&&!this.readingReply,reaction:this.reaction,curious:this.rest==="idle"&&!!(this.pointing||this.visiting||this.sitting||t||this.dragging),open:this.open,rest:this.rest}),s=this.pointing&&!this.pointing.el?r`<p class="mc-source">${this.pointing.title}</p>`:c;return r`
      ${this.open||this.pointing?r`
        <div class="mc-bubble" role="dialog" aria-label="Mana" ?data-dragging=${this.dragging} style="left:${this.bubble.x}px;top:${this.bubble.y}px;width:${mo(this.viewport())}px;max-height:${Math.max(80,this.viewport().height-2*B)}px;${this.open?"":"display:none"}"
          @pointerdown=${this.onBubbleDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp} @keydown=${this.touch}>
          ${this.mine&&!this.spoken&&!this.historyOpen?r`<p class="mc-mine">${this.mine}</p>`:c}
          ${s}
          ${this.shown&&!this.historyOpen?r`<p class="mc-reply" aria-live="polite">${Ol(this.reply.slice(0,this.shown).trim(),this.shown<this.reply.length)}</p>`:c}
          ${this.sending&&!this.reply&&!this.slow?r`<p class="mc-status" role="status">${this.status}<span class="mc-dots"></span></p>`:c}
          ${this.slow?r`<p class="mc-line" data-kind="error"><span>${ft}</span></p>`:c}
          ${this.lines.map(n=>this.renderLine(n))}
          ${this.micOpening||this.dictation!=="off"||this.reviewTake?r`<div class="mc-voice">
            <span role="status">${this.micOpening?"Opening mic…":this.dictation==="listening"?"Listening…":this.reviewTake?"Ready to send":"Thinking…"}</span>
          </div>`:c}
          ${this.historyOpen?r`<section class="mc-history" aria-label="Chat history">
            ${[...this.exchanges,...this.mine?[{mine:this.mine,reply:this.reply}]:[]].map(n=>r`<div class="mc-exchange"><p class="mc-mine">${n.mine}</p><p>${n.reply}</p></div>`)}
          </section>`:c}
          <form class="mc-form" @submit=${this.onSubmit}>
            <textarea class="mc-input" rows="1" enterkeyhint="send" autocomplete="off" maxlength="2000" aria-label="Say something to Mana"
              placeholder="Say something to Mana"
              @input=${this.onInput} @keydown=${this.onInputKey}></textarea>
            <div class="mc-field-actions">
              <button type="submit" class="mc-send" aria-label="Send message" ?disabled=${this.sending}>${ry}</button>
              <button type="button" class="mc-tool mc-mic" data-state=${this.dictation} aria-label=${this.dictation==="listening"?"Stop and send":this.reviewTake?"Send recording":"Talk to Mana"}
              ?disabled=${this.dictation==="writing"||this.micOpening||this.sending} @click=${()=>void this.toggleDictation()}>${ay}</button>
            </div>
          </form>
        </div>`:c}
      <button type="button" class="mc-avatar" data-state=${e} data-animation=${i} data-voice=${this.micOpening?"opening":this.dictation} ?data-dragging=${this.dragging} aria-label=${this.dictation==="listening"?"Stop and send":this.micOpening?"Cancel recording":"Type to Mana"} aria-expanded=${this.open?"true":"false"}
        style=${Ib({left:`${this.pos.x}px`,top:`${this.pos.y}px`,"--mc-size":`${this.size}px`})} @click=${this.toggle} @contextmenu=${this.onContextMenu}
        @pointerdown=${this.onPointerDown} @pointermove=${this.onPointerMove} @pointerup=${this.onPointerUp} @pointercancel=${this.onPointerUp}
        @pointerenter=${this.onHover}>
        <mana-owl .state=${i} .trigger=${this.reactionTrigger}></mana-owl>
      </button>
    `}};L([b({type:Boolean})],I.prototype,"owner",2);L([b()],I.prototype,"avatar",2);L([b({attribute:"animation-state"})],I.prototype,"animationState",2);L([h()],I.prototype,"reaction",2);L([h()],I.prototype,"reactionTrigger",2);L([h()],I.prototype,"rest",2);L([h()],I.prototype,"open",2);L([h()],I.prototype,"sending",2);L([h()],I.prototype,"mine",2);L([h()],I.prototype,"spoken",2);L([h()],I.prototype,"typing",2);L([h()],I.prototype,"owlHidden",2);L([h()],I.prototype,"reviewTake",2);L([h()],I.prototype,"historyOpen",2);L([h()],I.prototype,"exchanges",2);L([h()],I.prototype,"reply",2);L([h()],I.prototype,"lines",2);L([h()],I.prototype,"slow",2);L([h()],I.prototype,"status",2);L([h()],I.prototype,"pointing",2);L([h()],I.prototype,"pos",2);L([h()],I.prototype,"bubble",2);L([h()],I.prototype,"justActed",2);L([h()],I.prototype,"spot",2);L([h()],I.prototype,"dragging",2);L([h()],I.prototype,"visiting",2);L([h()],I.prototype,"sitting",2);L([h()],I.prototype,"shown",2);L([h()],I.prototype,"highlight",2);L([W(".mc-input")],I.prototype,"input",2);L([W(".mc-bubble")],I.prototype,"bubbleEl",2);L([W("mana-owl")],I.prototype,"owl",2);L([h()],I.prototype,"dictation",2);L([h()],I.prototype,"micOpening",2);L([W(".mc-avatar")],I.prototype,"avatarEl",2);I=L([k("mana-companion")],I);function Ol(e,t=!1){return(t&&(e.match(/\*/g)?.length??0)%2?`${e}*`:e).split(/\*([^*\n]+)\*/g).map((s,n)=>n%2?r`<em>${s}</em>`:s)}function Ll(e,t){const i=()=>{const s=document.querySelector(`[data-row-key="${CSS.escape(e)}"]`);return s&&s.getClientRects().length?s:null};return new Promise(s=>{const n=performance.now(),o=()=>{const a=i();a||performance.now()-n>t?s(a):requestAnimationFrame(o)};o()})}function Rl(){try{const e=localStorage.getItem($d);return e==="ideas"||e==="goals"?e:"week"}catch{return"week"}}function Nl(){try{return localStorage.getItem("cockpit.shopping_tab")==="buy"?"buy":"grocery"}catch{return"grocery"}}function Fl(e){mt("/api/companion/fast",{...e,ms:Math.round(e.ms)})}async function jl(e,t,i){try{const s=await fetch(t,{method:e,...i===void 0?{}:{headers:{"content-type":"application/json"},body:JSON.stringify(i)},signal:AbortSignal.timeout?.(kd)});return s.ok?await s.json().catch(()=>({})):null}catch{return null}}async function Ns(){const e=[];window.dispatchEvent(new CustomEvent("mana:notes-settle",{detail:{wait:t=>{e.push(t)}}})),e.length&&await Promise.race([Promise.allSettled(e),new Promise(t=>setTimeout(t,3e3))])}function Td(e,t,i=null){if(i){try{localStorage.setItem($d,i)}catch{}document.querySelector(`planner-tabs [data-planner-tab="${i}"]`)?.click()}e.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:t},bubbles:!0,composed:!0}));const s=f.getState();s.rightPaneMode!==t&&s.setRightPaneMode(t)}async function Bl(e,t){const i=()=>{let n=!1;return window.dispatchEvent(new CustomEvent("mana:open-note",{detail:{file:e,ack:()=>{n=!0}}})),n};if(Td(t,"canvas"),i())return!0;const s=performance.now();return new Promise(n=>{const o=()=>{i()?n(!0):performance.now()-s>4e3?n(!1):setTimeout(o,100)};setTimeout(o,50)})}function Fs(e,t){window.dispatchEvent(new CustomEvent("mana:note-changed",{detail:{file:e,change:t}}))}function xo(e,t){return(e.innerText||e.textContent||"").replace(/\s+/g," ").trim().slice(0,t)}function Ul(e){return e?e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement?!0:e instanceof HTMLElement&&e.isContentEditable:!1}function qi(e,t){if(!e?.isConnected||!e.getClientRects().length)return null;const i=e.getBoundingClientRect();return i.bottom>0&&i.top<t.height?i:null}function we(){return!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}function wi(e){try{navigator.vibrate?.(e)}catch{}}function ly(){try{const e=JSON.parse(localStorage.getItem(Sd)||"null");if(!e||typeof e!="object")return{};const t=s=>!!s&&Number.isFinite(s.xr)&&Number.isFinite(s.yr);if(t(e))return{"*":{xr:e.xr,yr:e.yr}};const i={};for(const[s,n]of Object.entries(e))(n==="home"||t(n))&&(i[s]=n==="home"?n:{xr:n.xr,yr:n.yr});return i}catch{return{}}}function Hl(e,t){const i=e[t]??e["*"];return i&&i!=="home"?i:null}function cy(e){try{localStorage.setItem(Sd,JSON.stringify(e))}catch{}}async function js(e,t){t.dispatchEvent(new CustomEvent("notif-navigate",{detail:{mode:"grocery"},bubbles:!0,composed:!0}));const i=()=>{let o=!1;return window.dispatchEvent(new CustomEvent("mana:shopping-changed",{detail:{...e,ack:()=>{o=!0}}})),o};if(i())return;const s=f.getState();s.rightPaneMode!=="grocery"&&s.setRightPaneMode("grocery");const n=performance.now();await new Promise(o=>{const a=()=>{i()||performance.now()-n>4e3?o():setTimeout(a,100)};setTimeout(a,50)})}function dy(e){const{anchor:t}=e,i=document.createElement("div");i.className="fixed z-[1000] rounded-2xl border border-line bg-surface text-ink p-2 shadow-lg overflow-y-auto",i.style.fontFamily=getComputedStyle(t).fontFamily,i.style.width=`${Math.min(320,window.innerWidth-16)}px`,i.setAttribute("role","menu"),i.setAttribute("aria-label","Switch app"),document.body.appendChild(i);let s=!1;const n=(v=!1)=>{s||(s=!0,document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",u,!0),window.removeEventListener("scroll",a,!0),window.removeEventListener("resize",l),fe(c,i),i.remove(),e.onClose(),v&&t.isConnected&&t.focus({preventScroll:!0}))},o=v=>{!v.composedPath().includes(i)&&!v.composedPath().includes(t)&&n()},a=v=>{(!(v.target instanceof Node)||!i.contains(v.target))&&n()},l=()=>n(),d=()=>[...i.querySelectorAll("a")],u=v=>{if(v.key==="Escape")v.preventDefault(),v.stopPropagation(),n(!0);else if(v.key==="Tab")n(!0);else if(["ArrowDown","ArrowUp","Home","End"].includes(v.key)&&i.contains(document.activeElement)){v.preventDefault();const w=d(),x=w.indexOf(document.activeElement);w[v.key==="Home"?0:v.key==="End"?w.length-1:(x+(v.key==="ArrowUp"?-1:1)+w.length)%w.length]?.focus()}};fe(r`${e.entries.map(v=>r`
    <a role="menuitem" href=${v.href} target=${v.external?"_blank":c} rel=${v.external?"noopener":c}
      aria-current=${v.current?"page":c}
      class="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-hover focus-visible:bg-hover outline-none ${v.current?"text-ink font-semibold bg-active":""}"
      @click=${()=>{e.onSelect(v),n()}}>
      <sc-icon name="lucide-${v.icon}" class="w-5 h-5 shrink-0"></sc-icon>
      <span class="flex-1">${v.label}</span>
      ${v.current?r`<sc-icon name="lucide-check" class="w-4 h-4"></sc-icon>`:c}
    </a>`)} `,i);const p=t.getBoundingClientRect(),m=i.getBoundingClientRect();i.style.maxHeight=`${Math.max(48,window.innerHeight-p.bottom-16)}px`,i.style.left=`${Math.max(8,Math.min(p.left,window.innerWidth-m.width-8))}px`,i.style.top=`${Math.min(p.bottom+6,window.innerHeight-56)}px`,document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",u,!0),window.addEventListener("scroll",a,!0),window.addEventListener("resize",l);const g=i.querySelector('[aria-current="page"]')||d()[0];return g&&(i.scrollTop=Math.max(0,g.offsetTop-(i.clientHeight-g.offsetHeight)/2),g.focus({preventScroll:!0})),()=>n()}var hy=Object.defineProperty,uy=Object.getOwnPropertyDescriptor,te=(e,t,i,s)=>{for(var n=s>1?void 0:s?uy(t,i):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(n=(s?a(t,i,n):a(n))||n);return s&&n&&hy(t,i,n),n};const Bs=[{key:"about",label:"About Serdar",icon:"info"},{key:"goals",label:"Goals",icon:"target"},{key:"grocery",label:"Shopping",icon:"shopping-cart"},{key:"finance",label:"Finance",icon:"wallet"},{key:"circle",label:"Circles",icon:"circle"},{key:"learn",label:"Learn",icon:"graduation-cap"},{key:"been-to",label:"Been to",icon:"globe"},{key:"quran",label:"Quran",icon:"book"},{key:"office",label:"Projects",icon:"briefcase",ownerOnly:!0},{key:"publisher",label:"Publisher",icon:"megaphone",ownerOnly:!0},{key:"newsroom",label:"The office",icon:"newspaper",ownerOnly:!0},{key:"canvas",label:"Notes",icon:"file-text"},{key:"members",label:"Members",icon:"users",ownerOnly:!0},{key:"notify",label:"Notifications",icon:"bell"},{key:"tools",label:"Tools",icon:"layout-grid"}],Se={about:"personal","been-to":"personal",quran:"personal",goals:"personal",grocery:"personal",finance:"personal",circle:"personal",learn:"personal",office:"studio",publisher:"studio",newsroom:"studio",canvas:"studio",members:"workspace",notify:"workspace",tools:"workspace",inbox:"personal",settings:"workspace"},zi=[["auto","sunrise","Auto"],["light","sun","Light"],["dark","moon","Dark"]],ql=new Set(["members","notify","office","grocery"]),zl={about:"var(--nsc-orange)","been-to":"var(--nsc-teal)",quran:"var(--nsc-green)",goals:"#3b82f6",grocery:"#3b82f6",finance:"#3b82f6",circle:"#3b82f6",learn:"#3b82f6",office:"#f43f5e",publisher:"#f43f5e",newsroom:"#f43f5e",canvas:"#f43f5e",members:"#10b981",notify:"#10b981",inbox:"#3b82f6",tools:"var(--ink)",settings:"var(--ink)"};let R=class extends S{constructor(){super(...arguments),this.theme="light",this.themeMode="auto",this.themeTimer=null,this.menuOpen=!1,this.toolSwitcherOpen=!1,this.accountPortal=null,this.accountAnchor=null,this.accountUp=!1,this.navTooltip=null,this.navTooltipAnchor=null,this.showNavTooltip=e=>{if(e instanceof PointerEvent&&e.pointerType!=="mouse")return;const t=e.target.closest("button");if(!t?.closest(".mana-sidebar.is-collapsed")||this.menuOpen)return;const i=t.getAttribute("aria-label");if(!i||this.navTooltipAnchor===t)return;this.hideNavTooltip();const s=document.createElement("div");s.id="mana-nav-tooltip",s.className="mana-nav-tooltip",s.setAttribute("role","tooltip"),s.textContent=i,document.body.appendChild(s),this.navTooltip=s,this.navTooltipAnchor=t,t.setAttribute("aria-describedby",`${t.getAttribute("aria-describedby")||""} ${s.id}`.trim());const n=t.getBoundingClientRect(),o=s.getBoundingClientRect();s.style.left=`${Math.max(8,Math.min(n.right+8,window.innerWidth-o.width-8))}px`,s.style.top=`${Math.max(8,Math.min(n.top+(n.height-o.height)/2,window.innerHeight-o.height-8))}px`},this.leaveNavTooltip=e=>{e.relatedTarget instanceof Node&&this.navTooltipAnchor?.contains(e.relatedTarget)||this.hideNavTooltip()},this.hideNavTooltip=()=>{if(this.navTooltipAnchor){const e=(this.navTooltipAnchor.getAttribute("aria-describedby")||"").split(/\s+/).filter(t=>t&&t!=="mana-nav-tooltip");e.length?this.navTooltipAnchor.setAttribute("aria-describedby",e.join(" ")):this.navTooltipAnchor.removeAttribute("aria-describedby")}this.navTooltip?.remove(),this.navTooltip=null,this.navTooltipAnchor=null},this.closeAccount=()=>{this.menuOpen=!1,this.accountPortal&&(fe(c,this.accountPortal),this.accountPortal.remove(),this.accountPortal=null)},this.onShellKey=e=>{if((e.metaKey||e.ctrlKey)&&(e.key==="k"||e.key==="K")){e.preventDefault(),this.searchOpen=!this.searchOpen;return}const t=Ot(f.getState().settings?.[Co])??Ot(To);if(!e.repeat&&ar(t,e)){e.preventDefault(),this.toggleChat();return}if(e.key==="Escape"){if(this.hideNavTooltip(),this.drawerOpen){this.drawerOpen=!1;return}this.menuOpen&&(this.closeAccount(),this.accountAnchor?.focus())}},this.onAccountOutside=e=>{this.menuOpen&&!e.composedPath().includes(this.accountAnchor)&&!e.composedPath().includes(this.accountPortal)&&this.closeAccount()},this.railCollapsed=localStorage.getItem("cockpit.rail_collapsed")==="1",this.searchOpen=!1,this.drawerOpen=!1,this.sidebarWidth=R.loadSidebarWidth(),this.mobileTab="ops",this.navOrder=R.loadNavOrder(),this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.navDragAxis="y",this.navPress=null,this.navLive=null,this.justNavDragged=!1,this.pinHover=null,this.orderedNavKeys=[],this.me=null,this.toolRoute=Ri(location.hash),this.chatBox=lr(window.innerHeight),this.chatQuery="",this.boxDrag=null,this.seenMessages=0,this.openedPane=null,this.cacheOpenId=0,this.paneEpoch=0,this.onCacheStale=e=>{e.detail?.openId!==this.cacheOpenId||!this.openedPane||(this.cacheOpenId=jr(this.openedPane),this.paneEpoch++)},this.onAgentFollow=e=>{e.detail?.stay||this.standaloneTool&&this.standaloneTool!=="goals"||f.getState().rightPaneMode!=="goals"&&this.setRightPaneMode("goals")},this.onHashChange=()=>{if(this.dismissSwitcher?.(),this.toolRoute=Ri(location.hash),this.toolRoute){const e=f.getState();e.rightPaneMode!==this.toolRoute.mode&&e.setRightPaneMode(this.toolRoute.mode),this.mobileTab="ops"}},this.rowNav=new Kd(this,{selector:"[data-row-key]",getKey:()=>f.getState().focusedRowKey,setKey:e=>f.getState().setFocusedRowKey(e),onToggle:e=>{const[t,i]=e.split(":"),s=Number(i);if(!Number.isFinite(s))return;const n=f.getState();if(t==="kr"){const o=n.goals.flatMap(a=>a.keyResults??[]).find(a=>a.id===s);o&&n.updateKeyResult(s,{done:!o.done})}else if(t==="commit"){const o=n.commitments.find(a=>a.id===s);o&&n.updateCommitment(s,{done:!o.done})}}}),this.onVisible=()=>{if(document.visibilityState==="hidden")return;const e=f.getState();e.loadThreads(),e.currentThreadId!=null&&e.loadMessages(e.currentThreadId),e.loadGoals(),e.loadCommitments(),e.loadNotifications()},this.onWindowResize=()=>{this.requestUpdate()},this.toggleChatList=()=>{this.chatBox=vh(bt(this.chatBox,window.innerWidth,window.innerHeight),window.innerWidth,window.innerHeight),this.chatBox.list||(this.chatQuery=""),this.saveBox()},this.opsScroll={},this.opsEl=null,this.onOpsScroll=()=>{this.opsEl&&this.renderedOpsMode&&(this.opsScroll[this.renderedOpsMode]=this.opsEl.scrollTop)},this.onSettingsClose=()=>{if(f.getState().rightPaneMode==="settings"){if(history.state?.settingsFrom){history.back();return}this.setRightPaneMode(this.toolRoute?.fromTools?"tools":"goals")}},this.onOpenSettings=e=>{this.openSettings(e.detail?.fromTools??!1)},this.onBoxPointerDown=(e,t)=>{if(!(e.button!==0||this.chatBox.mode!=="open")&&!(!t&&e.composedPath().some(i=>i instanceof Element&&i.matches("button, a, input, textarea, select, [role=button], [contenteditable], [role=menu]")))){e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}this.boxDrag={x:e.clientX,y:e.clientY,start:bt(this.chatBox,window.innerWidth,window.innerHeight),edge:t},window.addEventListener("pointermove",this.onBoxPointerMove),window.addEventListener("pointerup",this.onBoxPointerUp),window.addEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.add("mana-dragging-chat"),document.body.style.userSelect="none"}},this.onBoxPointerMove=e=>{const t=this.boxDrag;if(!t)return;const i=e.clientX-t.x,s=e.clientY-t.y;this.chatBox=t.edge?gh(t.start,t.edge,i,s,window.innerWidth,window.innerHeight):fh(t.start,i,s,window.innerWidth,window.innerHeight)},this.onBoxPointerUp=()=>{this.boxDrag=null,window.removeEventListener("pointermove",this.onBoxPointerMove),window.removeEventListener("pointerup",this.onBoxPointerUp),window.removeEventListener("pointercancel",this.onBoxPointerUp),document.body.classList.remove("mana-dragging-chat"),document.body.style.userSelect="",this.saveBox()},this.onThreadOpen=async e=>{this.drawerOpen=!1;const{id:t}=e.detail;await this.revealChat(),await f.getState().selectThread(t)},this.onRevealChat=()=>{this.revealChat()},this.onSidebarResizeDown=e=>{e.preventDefault();const t=e.clientX,i=this.sidebarWidth,s=o=>{this.sidebarWidth=Math.max(R.SIDEBAR_MIN,Math.min(R.SIDEBAR_MAX,i+o.clientX-t))},n=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n),document.body.style.userSelect="",document.body.style.cursor="";try{localStorage.setItem("cockpit.sidebar_width",String(this.sidebarWidth))}catch{}};document.body.style.userSelect="none",document.body.style.cursor="col-resize",window.addEventListener("pointermove",s),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n)},this.toggleRail=()=>{this.railCollapsed=!this.railCollapsed;try{localStorage.setItem("cockpit.rail_collapsed",this.railCollapsed?"1":"0")}catch{}},this.showToolSwitcher=e=>{if(this.toolSwitcherOpen){this.dismissSwitcher?.();return}this.closeAccount();const t=f.getState().rightPaneMode;this.toolSwitcherOpen=!0,this.dismissSwitcher=dy({anchor:e.currentTarget,entries:f.getState().tools.filter(i=>i.type!=="view"||i.panel).map(i=>{const s=Jl(i);return{label:i.label||i.name,icon:i.icon||"layout-grid",href:s||i.target,external:!s,current:this.mobileTab!=="chat"&&i.name===t}}),onSelect:i=>{i.external||(this.mobileTab="ops")},onClose:()=>{this.toolSwitcherOpen=!1,this.dismissSwitcher=void 0}})},this.onNavPointerDown=(e,t,i)=>{e.pointerType==="mouse"&&e.button!==0||(this.navPress={key:t,axis:i,x:e.clientX,y:e.clientY,start:e},window.addEventListener("pointermove",this.onNavPointerMove),window.addEventListener("pointerup",this.onNavPointerUp))},this.onNavPointerMove=e=>{if(this.navPress){if(!this.navDragKey){const t=this.navPress.axis==="y"?Math.abs(e.clientY-this.navPress.y):Math.abs(e.clientX-this.navPress.x),i=this.navPress.axis==="y"?Math.abs(e.clientX-this.navPress.x):Math.abs(e.clientY-this.navPress.y);(t>6&&t>=i||e.pointerType==="mouse"&&Math.hypot(t,i)>6)&&this.startNavDrag(e);return}this.onNavDragMove(e)}},this.onNavPointerUp=()=>{window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null,this.navDragKey&&(this.justNavDragged=!0,this.endNavDrag(),setTimeout(()=>{this.justNavDragged=!1},50))},this.onPinHover=e=>{const t=e.detail;if(!t||!(t.name in Se)){this.pinHover&&(this.pinHover=null);return}const i=this.pinSlot(t.name,t.y);this.pinHover?.key===t.name&&this.pinHover.over===i.over&&this.pinHover.pos===i.pos||(this.pinHover={key:t.name,...i})},this.onPinDrop=e=>{const t=e.detail;if(this.pinHover=null,!t||!(t.name in Se))return;const{over:i,pos:s}=this.pinSlot(t.name,t.y),n=this.orderedNavKeys.filter(a=>a!==t.name),o=i?n.indexOf(i)+(s==="after"?1:0):n.length;n.splice(o<0?n.length:o,0,t.name),this.saveNavOrder(n),this.placeTool(t.name,"cockpit")}}static loadSidebarWidth(){const e=Number(localStorage.getItem("cockpit.sidebar_width"));return Number.isFinite(e)&&e>0?Math.max(R.SIDEBAR_MIN,Math.min(R.SIDEBAR_MAX,e)):240}static loadNavOrder(){try{const e=JSON.parse(localStorage.getItem("cockpit.nav_order")||"[]");return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}get standaloneTool(){return this.toolRoute?.standalone?this.toolRoute.mode:null}connectedCallback(){super.connectedCallback();const e=f.getState();this.toolRoute&&e.setRightPaneMode(this.toolRoute.mode),e.loadSettings().then(()=>this.applyTheme()),e.loadThreads(),e.loadTools(),e.loadNotifications(),this.notifTimer=setInterval(()=>void f.getState().loadNotifications(),6e4),this.fetchNavOrder(),fetch("/api/me").then(t=>t.ok?t.json():null).then(t=>{t&&(this.me=t),t?.env==="dev"&&me(()=>import("./dev-marker-JvOCqt4R.js"),[]).then(i=>i.showDevMarker())}).catch(()=>{}),this.unsubSettings=N(this,f,t=>t.settings),this.unsubRightPaneMode=f.subscribe((t,i)=>{if(t.rightPaneMode!==i.rightPaneMode){if(this.toolRoute?.mode!==t.rightPaneMode){const s=bs(t.rightPaneMode);location.hash!==s&&history.pushState(null,"",s),this.toolRoute=Ri(s)}this.requestUpdate()}}),this.unsubTools=N(this,f,t=>t.tools),this.unsubNotif=N(this,f,t=>t.notificationsUnread),this.unsubMessages=N(this,f,t=>t.messages.length),window.addEventListener("settings-close",this.onSettingsClose),window.addEventListener(Ws,this.onPinHover),window.addEventListener(So,this.onOpenSettings),window.addEventListener($o,this.onPinDrop),document.addEventListener("keydown",this.onShellKey),document.addEventListener("mana-reveal-chat",this.onRevealChat),document.addEventListener("pointerdown",this.onAccountOutside),document.addEventListener("scroll",this.closeAccount,!0),window.addEventListener("resize",this.closeAccount),document.addEventListener("scroll",this.hideNavTooltip,!0),window.addEventListener("resize",this.hideNavTooltip),this.chatBox=this.loadBox(),window.addEventListener("resize",this.onWindowResize),document.addEventListener("visibilitychange",this.onVisible),window.addEventListener("focus",this.onVisible),window.addEventListener("hashchange",this.onHashChange),document.addEventListener("mana-agent-follow",this.onAgentFollow),window.addEventListener("mana-cache-stale",this.onCacheStale)}canOpenPane(e){const t=this.me?.role==="owner";return ql.has(e)?!1:Gd(e,t)&&(!f.getState().tools.find(i=>i.name===e)?.ownerOnly||t)}disconnectedCallback(){super.disconnectedCallback(),this.themeTimer&&clearTimeout(this.themeTimer),this.unsubSettings?.(),this.unsubRightPaneMode?.(),this.unsubTools?.(),this.unsubNotif?.(),this.unsubMessages?.(),this.notifTimer&&clearInterval(this.notifTimer),Eb(),document.removeEventListener("mana-agent-follow",this.onAgentFollow),window.removeEventListener("mana-cache-stale",this.onCacheStale),window.removeEventListener("settings-close",this.onSettingsClose),window.removeEventListener(Ws,this.onPinHover),window.removeEventListener(So,this.onOpenSettings),window.removeEventListener($o,this.onPinDrop),document.removeEventListener("keydown",this.onShellKey),document.removeEventListener("mana-reveal-chat",this.onRevealChat),document.removeEventListener("pointerdown",this.onAccountOutside),document.removeEventListener("scroll",this.closeAccount,!0),window.removeEventListener("resize",this.closeAccount),document.removeEventListener("scroll",this.hideNavTooltip,!0),window.removeEventListener("resize",this.hideNavTooltip),window.removeEventListener("resize",this.onWindowResize),this.hideNavTooltip(),this.closeAccount(),this.dismissSwitcher?.(),document.removeEventListener("visibilitychange",this.onVisible),window.removeEventListener("focus",this.onVisible),window.removeEventListener("hashchange",this.onHashChange),this.boxDrag&&this.onBoxPointerUp(),this.opsEl?.removeEventListener("scroll",this.onOpsScroll)}updated(){this.applyTheme(),this.restoreOpsScroll(),this.menuOpen&&this.paintAccountMenu(),(!this.railCollapsed||!this.navTooltipAnchor?.isConnected)&&this.hideNavTooltip()}get chatMinimized(){return this.chatBox.mode==="min"}loadBox(){let e=null,t="min";try{e=localStorage.getItem(R.BOX_KEY),Number(localStorage.getItem(R.OLD_SPLIT_KEY)??"50")<=0&&(t="min")}catch{}return yh(e,window.innerHeight,t)}saveBox(){try{localStorage.setItem(R.BOX_KEY,JSON.stringify(this.chatBox))}catch{}}setChatMode(e){e==="min"&&(this.seenMessages=f.getState().messages.length),this.chatBox={...this.chatBox,mode:e},this.saveBox(),e!=="min"&&this.focusComposer()}async focusComposer(){await this.updateComplete,this.querySelector(".mana-chat-card chat-composer textarea")?.focus()}toggleChat(){if(f.getState().settings["cockpit.chat_hidden"]!=="1"){if(window.innerWidth<1024){this.mobileTab=this.mobileTab==="chat"?"ops":"chat",this.mobileTab==="chat"&&this.focusComposer();return}this.setChatMode(this.chatMinimized?"open":"min")}}ensureOpsListener(){const e=this.querySelector("#ops-scroll");return e===this.opsEl?!1:(this.opsEl?.removeEventListener("scroll",this.onOpsScroll),this.opsEl=e,this.opsEl?.addEventListener("scroll",this.onOpsScroll,{passive:!0}),!0)}restoreOpsScroll(){const e=this.ensureOpsListener(),t=f.getState().rightPaneMode;if(t===this.renderedOpsMode&&!e)return;this.renderedOpsMode=t;const i=this.opsEl;if(!i)return;const s=this.opsScroll[t]??0;i.scrollTop=s,requestAnimationFrame(()=>{this.opsEl===i&&(i.scrollTop=s)})}applyTheme(){const e=(()=>{try{return localStorage.getItem("cockpit.theme")}catch{return null}})(),t=f.getState().settings[gt]??e??kh(),i=t==="dark"?"dark":t==="light"?"light":"auto",s=Ih(i),n=s?"dark":"light";i!==this.themeMode&&(this.themeMode=i),n!==this.theme&&(this.theme=n),document.documentElement.dataset.theme=n;try{localStorage.setItem(gt,i),localStorage.setItem(xh,s?"1":"0")}catch{}if(this.themeTimer&&(clearTimeout(this.themeTimer),this.themeTimer=null),i==="auto"){const o=_h(),a=o?Math.min(Math.max(o.getTime()-Date.now()+1e3,1e3),360*60*1e3):3600*1e3;this.themeTimer=setTimeout(()=>this.applyTheme(),a)}}openSettings(e=!1){this.closeAccount(),this.dismissSwitcher?.(),this.mobileTab="ops";const t=f.getState().rightPaneMode;if(t==="settings")return;const i=e?"#/tools/settings":bs("settings");history.pushState({settingsFrom:t},"",i),this.toolRoute=Ri(i),f.getState().setRightPaneMode("settings")}onVoiceClick(){document.dispatchEvent(new CustomEvent("voice-toggle",{bubbles:!0,composed:!0}))}onChatDragOver(e){!e.dataTransfer||!Array.from(e.dataTransfer.items).some(i=>i.kind==="file")||(e.preventDefault(),e.dataTransfer.dropEffect="copy")}onChatDrop(e){const t=Array.from(e.dataTransfer?.files??[]).filter(i=>i.type.startsWith("image/")||i.type==="application/pdf"||/\.(xlsx|xls|csv|pdf|png|jpe?g|gif|webp|heic)$/i.test(i.name));t.length&&(e.preventDefault(),document.dispatchEvent(new CustomEvent("chat-attach",{detail:{files:t},bubbles:!0,composed:!0})))}setThemeMode(e){try{localStorage.setItem(gt,e)}catch{}f.getState().setSetting(gt,e),this.themeMode=e,this.applyTheme()}renderRightPaneContent(e){switch(e){case"goals":return r`
          <div class="w-full flex flex-col flex-1">
            <div class="goals-workspace mana-card overflow-clip flex-1 flex flex-col">
              <goals-metrics></goals-metrics>
              <planner-tabs .showMeetings=${this.me?.role==="owner"}></planner-tabs>
            </div>
          </div>
        `;case"canvas":return r`<companion-workspace class="flex flex-col flex-1 min-h-0"></companion-workspace>`;case"grocery":return r`<grocery-section class="flex flex-col flex-1 min-h-0"></grocery-section>`;case"office":return r`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"inbox":return r`<office-section class="flex flex-col flex-1 min-h-0"></office-section>`;case"finance":case"circle":return me(()=>import("./demo-example-gate-DkXp8Sjq.js"),__vite__mapDeps([21,6,7,22,0,1,5,23,8,9])),r`<demo-example-gate class="flex flex-col flex-1 min-h-0" tool=${e}></demo-example-gate>`;case"about":return r`<about-loader class="flex flex-col flex-1 min-h-0"></about-loader>`;case"been-to":return r`<been-to-loader class="flex flex-col flex-1 min-h-0"></been-to-loader>`;case"quran":return r`<quran-loader class="flex flex-col flex-1 min-h-0"></quran-loader>`;case"learn":return r`<learn-section class="flex flex-col flex-1 min-h-0"></learn-section>`;case"members":return r`<members-section class="flex flex-col flex-1 min-h-0"></members-section>`;case"publisher":return r`<publisher-section class="flex flex-col flex-1 min-h-0"
></publisher-section>`;case"newsroom":return r`<newsroom-loader class="flex flex-col flex-1 min-h-0"></newsroom-loader>`;case"tools":return r`<tools-launcher class="flex flex-col flex-1 min-h-0"></tools-launcher>`;case"notify":return r`<notifications-section class="flex flex-col flex-1 min-h-0"></notifications-section>`;case"settings":return r`<settings-page class="flex flex-col flex-1 min-h-0"></settings-page>`}}async revealChat(){this.mobileTab="chat",await this.updateComplete,this.chatMinimized&&this.setChatMode("open"),await this.updateComplete}onNavContextMenu(e,t){const i=f.getState().tools.find(s=>s.name===t);!i||t==="tools"||(e.preventDefault(),ec({label:i.label||i.name,pinned:!0,anchor:e.currentTarget,position:{x:e.clientX,y:e.clientY},onToggle:()=>f.getState().setToolPlacement(i.name,"standalone"),onClose:()=>{}}))}toggleAccount(e,t){if(this.menuOpen){this.closeAccount();return}this.accountAnchor=e.currentTarget,this.accountUp=t,this.menuOpen=!0,this.paintAccountMenu(),this.accountPortal?.querySelector("button")?.focus()}paintAccountMenu(){if(!this.accountAnchor)return;this.accountPortal||(this.accountPortal=document.createElement("div"),this.accountPortal.className="mana-account-menu",document.body.appendChild(this.accountPortal));const e=this.accountAnchor.getBoundingClientRect(),t=Math.min(224,window.innerWidth-16);fe(r`
      <button type="button" role="menuitem" class="mana-account-settings" @click=${()=>this.openSettings()}>
        <sc-icon name="lucide-settings"></sc-icon>Settings
      </button>
      <div class="mana-appearance-label">Appearance</div>
      ${this.renderAppearance()}`,this.accountPortal),this.accountPortal.setAttribute("role","menu"),this.accountPortal.setAttribute("aria-label","Account");const i=this.accountPortal.getBoundingClientRect().height;this.accountPortal.style.width=`${t}px`,this.accountPortal.style.left=`${Math.max(8,Math.min(e.left,window.innerWidth-t-8))}px`,this.accountPortal.style.top=`${Math.max(8,Math.min(this.accountUp?e.top-i-8:e.bottom+8,window.innerHeight-i-8))}px`}renderAppearance(e=""){return r`<div class="mana-appearance ${e}" role="radiogroup" aria-label="Appearance">
      ${zi.map(([t,i,s])=>r`
        <button type="button" role="radio" aria-checked=${this.themeMode===t} aria-label=${s}
          @click=${()=>this.setThemeMode(t)}>
          <sc-icon name="lucide-${i}"></sc-icon><span>${s}</span>
        </button>`)}
    </div>`}renderAccount(e=!1,t=!1){{if(t)return this.renderAppearance("is-sidebar");const i=zi.findIndex(([a])=>a===this.themeMode),[,s,n]=zi[i],o=zi[(i+1)%zi.length];return r`<button type="button" class="mana-appearance-cycle" aria-label=${`Appearance: ${n}. Switch to ${o[2]}`} title=${`Appearance: ${n}`}
        @click=${()=>this.setThemeMode(o[0])}><sc-icon name="lucide-${s}"></sc-icon></button>`}}renderRail(e,t){const i=this.railCollapsed&&!this.drawerOpen,s=f.getState().notificationsUnread,n=this.navLive,o=n?[...e].sort((l,d)=>n.order.indexOf(l.key)-n.order.indexOf(d.key)):e,a=n?e.find(l=>l.key===n.key):void 0;return r`
      ${this.drawerOpen?r`<div class="mana-drawer-backdrop" aria-hidden="true" @click=${()=>{this.drawerOpen=!1}}></div>`:c}
      <aside class="mana-sidebar ${i?"is-collapsed":""} ${this.drawerOpen?"is-drawer-open":""}" aria-label="Mana sidebar"
        style=${i?c:`width:${this.sidebarWidth}px`}
        @pointerover=${this.showNavTooltip} @pointerout=${this.leaveNavTooltip}
        @focusin=${this.showNavTooltip} @focusout=${this.leaveNavTooltip}
        @pointerdown=${this.hideNavTooltip} @click=${this.hideNavTooltip}>
        <div class="mana-sidebar-header">
          ${i?c:r`<button type="button" class="mana-sidebar-toggle mana-sidebar-search" aria-label="Search chats" title="Search chats (⌘K)" @click=${()=>{this.drawerOpen=!1,this.searchOpen=!0}}>
              <sc-icon name="lucide-search"></sc-icon>
            </button>
            <span class="flex-1"></span>`}
          ${this.drawerOpen?r`<button type="button" class="mana-sidebar-toggle" aria-label="Close menu" @click=${()=>{this.drawerOpen=!1}}>
                <sc-icon name="lucide-x"></sc-icon>
              </button>`:r`<button type="button" class="mana-sidebar-toggle mana-sidebar-collapse" aria-label=${i?"Expand sidebar":"Collapse sidebar"} aria-expanded=${!i} @click=${this.toggleRail}>
                <sc-icon name=${i?"lucide-chevron-right":"lucide-chevron-left"}></sc-icon>
              </button>`}
        </div>
        <div class="mana-sidebar-scroll">
        <nav class="mana-sidebar-nav ${this.pinHover?"is-pin-target":""}" aria-label="Tools">
          ${o.map((l,d)=>{const u=t===l.key,p=Se[l.key];return r`
              ${d>0&&p!==Se[o[d-1].key]?r`<div class="mana-sidebar-rule" aria-hidden="true"></div>`:c}
              <button type="button" data-nav-item=${l.key} class="mana-sidebar-item ${u?"is-active":""} ${this.navLive?.key===l.key?"is-gap":""} ${this.navDragKey===l.key?"opacity-40":""} ${this.navDropClass(l.key)}"
                style="--nav-hue:${zl[l.key]};touch-action:pan-y;" aria-label=${l.label} aria-current=${u?"page":c}
                @pointerdown=${m=>this.onNavPointerDown(m,l.key,"y")}
                @click=${()=>this.onNavClick(l.key)}
                @contextmenu=${m=>this.onNavContextMenu(m,l.key)}>
                ${At(l.key)?r`<img class="mana-sidebar-art" src=${At(l.key)} alt="" draggable="false" />`:r`<sc-icon name="lucide-${l.icon}"></sc-icon>`}
                ${i?c:r`<span class="mana-sidebar-label">${l.label}</span>`}
                ${l.key==="notify"&&s>0?r`<span class="mana-sidebar-dot" role="status" aria-label=${`${s} unread notifications`}></span>`:c}
              </button>`})}
        </nav>
        ${a?r`<div class="mana-sidebar-lifted ${i?"is-collapsed":""}" aria-hidden="true"
          style=${`left:${this.navLive.x}px;top:${this.navLive.y}px;width:${this.navLive.w}px;height:${this.navLive.h}px;--nav-hue:${zl[a.key]}`}>
          <span class="mana-sidebar-item is-active">${At(a.key)?r`<img class="mana-sidebar-art" src=${At(a.key)} alt="" />`:r`<sc-icon name="lucide-${a.icon}"></sc-icon>`}
          ${i?c:r`<span class="mana-sidebar-label">${a.label}</span>`}</span></div>`:c}
        ${i?c:r`<sidebar-threads class=${f.getState().settings["cockpit.chat_hidden"]==="1"?"":"mana-rail-chats"}></sidebar-threads>`}
        </div>
        <quran-now-playing ?compact=${i}></quran-now-playing>
        <div class="mana-sidebar-account">${this.renderAccount(!0,!i)}</div>
        ${i?c:r`<div class="mana-sidebar-resize" role="separator" aria-orientation="vertical"
          aria-label="Resize sidebar" title="Drag to resize" @pointerdown=${this.onSidebarResizeDown}></div>`}
      </aside>`}setRightPaneMode(e){const t=bs(e);location.hash!==t&&history.pushState(null,"",t),this.toolRoute=Ri(t),f.getState().setRightPaneMode(e)}renderBreadcrumb(e,t){const i=e==="settings"?"Settings":Bs.find(s=>s.key===e)?.label||"Projects";return r`<nav aria-label="Breadcrumb" class="min-w-0">
      <ol class="flex items-center gap-2 min-w-0 text-sm sm:text-base">
        ${t?r`<li class="shrink-0"><a href="#/tools" class="text-muted hover:text-ink rounded focus-visible:outline-accent">Tools</a></li>
          <li aria-hidden="true" class="shrink-0 text-muted"><sc-icon name="lucide-chevron-right" class="w-3.5 h-3.5"></sc-icon></li>`:c}
        <li class="min-w-0 truncate font-medium text-ink" aria-current="page">${i}</li>
      </ol>
    </nav>`}renderTabBar(e,t,i){const s=f.getState().messages.length>this.seenMessages,n=!e&&i==="about",o=!e&&!n;return r`<nav class="mana-tabbar" aria-label="Main">
      ${r`<a href=${bs("about")} class="mana-tab ${n?"is-active":""}" aria-current=${n?"page":c}
        @click=${()=>{this.mobileTab="ops"}}>
        <img src=${At("about")} alt="" /><span>About Serdar</span>
      </a>`}
      <a href="#/tools" class="mana-tab ${o?"is-active":""}" aria-current=${o?"page":c}
        @click=${()=>{this.mobileTab="ops"}}>
        <sc-icon name="lucide-layout-grid"></sc-icon><span>Tools</span>
      </a>
      ${t?c:r`<button type="button" class="mana-tab ${e?"is-active":""}" aria-pressed=${e?"true":"false"}
        @click=${()=>{this.mobileTab=e?"ops":"chat",e||(this.seenMessages=f.getState().messages.length,this.focusComposer())}}>
        <img src=${"/office-avatars/mana-owl.webp"} alt="" />${s&&!e?r`<i class="mana-tab-dot" aria-label="New reply"></i>`:c}<span>Chat</span>
      </button>`}
    </nav>`}renderMobileNavigation(e,t){const i=e==="tools"&&!t,s=t?"Chat":e==="settings"?"Settings":Bs.find(n=>n.key===e)?.label||"Tools";return r`<nav aria-label="App navigation" class="flex items-center min-w-0 text-sm">
      ${i?r`<span class="font-medium px-2">Tools</span>`:r`
        <button type="button" aria-label=${`Switch app, current: ${s}`} aria-haspopup="menu" aria-expanded=${this.toolSwitcherOpen}
          class="min-h-11 flex items-center gap-1 min-w-0 px-2 rounded-lg font-medium hover:bg-hover focus-visible:outline-accent" @click=${this.showToolSwitcher}>
          <span class="truncate">${s}</span><sc-icon name="lucide-chevron-down" class="w-3 h-3 shrink-0 text-muted"></sc-icon>
        </button>`}
    </nav>`}orderModes(e){const t=new Map(this.navOrder.map((s,n)=>[s,n])),i=["personal","studio","workspace"];return[...e].sort((s,n)=>{const o=i.indexOf(Se[s.key])-i.indexOf(Se[n.key]);if(o)return o;const a=t.get(s.key),l=t.get(n.key);return a!==void 0&&l!==void 0?a-l:a!==void 0?-1:l!==void 0?1:0})}startNavDrag(e){const t=this.navPress;window.removeEventListener("pointermove",this.onNavPointerMove),window.removeEventListener("pointerup",this.onNavPointerUp),this.navPress=null;const i=this.renderRoot.querySelector(`[data-nav-item="${t.key}"]`);if(!i)return;const s=()=>[...this.renderRoot.querySelectorAll("[data-nav-item]")];this.navStopDrag=Xl({start:t.start,key:t.key,order:[...this.orderedNavKeys],itemEl:i,items:s,keyOf:n=>n.dataset.navItem,canSwap:(n,o)=>Se[n]===Se[o],elsewhere:this.canUnpin(t.key)?(n,o)=>{const a=th(n,o);return Kr(a),a}:void 0,onDropElsewhere:()=>void this.placeTool(t.key,"standalone"),onChange:n=>{const o=n?.order.join()!==this.navLive?.order.join()?Zl(s(),a=>a.dataset.navItem):null;this.navLive=n,n||(Kr(!1),this.navStopDrag=void 0,this.justNavDragged=!0,setTimeout(()=>{this.justNavDragged=!1},50)),o&&this.updateComplete.then(()=>o(s()))},onDrop:n=>this.saveNavOrder(n)}),window.dispatchEvent(new PointerEvent("pointermove",e))}onNavDragMove(e){const t=this.renderRoot.querySelectorAll("[data-nav-item]");for(const i of t){const s=i.getBoundingClientRect();if(s.width===0&&s.height===0||!(this.navDragAxis==="y"?e.clientY>=s.top&&e.clientY<=s.bottom:e.clientX>=s.left&&e.clientX<=s.right))continue;const o=i.dataset.navItem;if(Se[o]!==Se[this.navDragKey])continue;const a=this.navDragAxis==="y"?e.clientY<s.top+s.height/2?"before":"after":e.clientX<s.left+s.width/2?"before":"after";(this.navDragOverKey!==o||this.navDragPos!==a)&&(this.navDragOverKey=o,this.navDragPos=a,this.requestUpdate());return}}endNavDrag(){const e=this.navDragKey,t=this.navDragOverKey,i=this.navDragPos;if(this.navDragKey=null,this.navDragOverKey=null,this.navDragPos=null,this.requestUpdate(),!e||!t||e===t||Se[e]!==Se[t])return;const s=[...this.orderedNavKeys],n=s.indexOf(e);if(n<0)return;s.splice(n,1);let o=s.indexOf(t);o<0||(i==="after"&&(o+=1),s.splice(o,0,e),this.saveNavOrder(s))}saveNavOrder(e){this.navOrder=e,localStorage.setItem("cockpit.nav_order",JSON.stringify(e)),fetch("/api/nav-order",{method:"PUT",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({order:e})}).catch(()=>{})}async fetchNavOrder(){try{const e=await fetch("/api/nav-order",{credentials:"include"});if(!e.ok)return;const t=await e.json();Array.isArray(t.order)&&t.order.length&&(this.navOrder=t.order,localStorage.setItem("cockpit.nav_order",JSON.stringify(t.order)))}catch{}}onNavClick(e){this.justNavDragged||(this.setRightPaneMode(e),this.drawerOpen=!1,this.mobileTab="ops")}canUnpin(e){return e!=="tools"&&f.getState().tools.some(t=>t.name===e)}async placeTool(e,t){if(f.getState().tools.find(i=>i.name===e)?.placement!==t)try{await f.getState().setToolPlacement(e,t)}catch{}}pinSlot(e,t){const i=[...this.renderRoot.querySelectorAll("[data-nav-item]")].filter(o=>o.dataset.navItem!==e&&Se[o.dataset.navItem]===Se[e]),s=i.find(o=>{const a=o.getBoundingClientRect();return t<a.top+a.height/2});return s?{over:s.dataset.navItem,pos:"before"}:{over:i.at(-1)?.dataset.navItem??null,pos:"after"}}navDropClass(e){return this.pinHover?.over===e?this.pinHover.pos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragOverKey!==e?"":this.navDragAxis==="y"?this.navDragPos==="before"?"border-t-2 border-t-accent":"border-b-2 border-b-accent":this.navDragPos==="before"?"border-l-2 border-l-accent":"border-r-2 border-r-accent"}onNotifNavigate(e){const t=e.detail,i={"goals-advisor":"goals","grocery-keeper":"grocery","office-keeper":"office","finance-keeper":"finance","circle-keeper":"circle","learn-coach":"learn",publisher:"publisher",mana:"canvas"},s=t?.mode,n=s??(t?.persona?i[t.persona]:void 0);n&&(!(n==="office"||n==="inbox"||n==="members"||n==="publisher")||this.me?.role==="owner")&&n!==f.getState().rightPaneMode&&this.setRightPaneMode(n),this.mobileTab=s?"ops":"chat"}render(){const e=f.getState().settings["cockpit.chat_hidden"]==="1",t=!e&&this.mobileTab==="chat",i=bt(this.chatBox,window.innerWidth,window.innerHeight),s=Vi(f.getState().settings?.[Co]??To),n=this.me?.role==="owner",o=f.getState().tools,a=M=>o.find(le=>le.name===M)?.placement==="standalone",l=this.orderModes(Bs.filter(M=>(!M.ownerOnly||n)&&!a(M.key)&&!ql.has(M.key)));this.orderedNavKeys=l.map(M=>M.key);const d=f.getState().rightPaneMode,u=this.toolRoute?.mode??d,p=this.canOpenPane(u),m=p?u:"tools";m!==this.openedPane&&(this.openedPane=m,this.cacheOpenId=jr());const g=p&&this.toolRoute?.standalone?m:null,v=m!=="tools"&&!!(this.toolRoute?.fromTools||a(m)),w=["about","been-to","quran","grocery","finance","office","circle","learn","members","publisher","newsroom","canvas","notify","tools","settings"].includes(m),y=["canvas","notify","newsroom","tools","grocery","circle","about","been-to","quran","office","settings","learn"].includes(m),C=y||m==="publisher"||m==="goals",K=y||m==="publisher",z=m==="canvas"||m==="goals"||m==="notify"||m==="about"||m==="been-to"||m==="quran"||m==="tools"||m==="settings"||m==="learn";return r`
      <div class="mana-shell h-[100dvh] overflow-hidden flex flex-col bg-bg text-ink font-sans" @notif-navigate=${this.onNotifNavigate}
        @thread-open=${this.onThreadOpen} @search-close=${()=>{this.searchOpen=!1}}>
        ${this.searchOpen?r`<thread-search .tools=${Bs}></thread-search>`:c}
        <div class="flex-1 flex flex-row min-h-0">
        ${g?c:this.renderRail(l,v?"tools":m)}
        <div class="flex-1 flex flex-col min-w-0 min-h-0">
        <header
          class="flex items-center gap-2 lg:gap-0 min-h-12 shrink-0 px-3 sm:px-4 lg:px-0 py-2 lg:py-0 ${C?"lg:hidden":""} ${g?"":"max-lg:hidden"}"
        >
          <!-- Desktop: the tool's breadcrumb spans the row; the chat floats in its own box. -->
          <div class="hidden lg:flex flex-1 min-w-0 self-stretch">
            <div class="min-w-0 flex items-center ${m==="publisher"?"px-0":"px-4"} flex-1" style=${w&&m!=="publisher"?"background:var(--main-card);":""}>
              ${m==="publisher"?r`<div class="w-full max-w-[80rem] mx-auto px-3">${this.renderBreadcrumb(m,v)}</div>`:this.renderBreadcrumb(m,v)}
            </div>
          </div>
          <div class="lg:hidden min-w-0">${this.renderMobileNavigation(m,!1)}</div>
          <!-- Spacer pushes Chat/Back and the account to the right edge (phones; on desktop the split title row fills). -->
          <div class="flex-1 lg:hidden"></div>
          <div class="${g?"flex":"hidden"} items-center gap-2 shrink-0">
            ${this.renderAccount()}
          </div>
        </header>

        <main
          class="mana-main-plane relative flex-1 min-h-0 min-w-0 flex flex-col lg:flex-row gap-3 lg:gap-0 overflow-hidden"
        >
          ${e?c:r`
          <section
            class="${t?"flex is-sheet":"hidden"} ${this.chatMinimized?"lg:hidden":"lg:flex"} ${this.chatBox.mode==="max"?"is-max":"is-float"} ${this.chatBox.mode==="open"&&i.bottom===0?"is-docked":""} mana-chat-card max-lg:flex-1 flex-col min-h-0 overflow-hidden"
            style=${`--cb-right: ${i.right}px; --cb-bottom: ${i.bottom}px; --cb-w: ${i.w}px; --cb-h: ${i.h}px;`}
            aria-label="Chat with Mana"
            @dragover=${this.onChatDragOver}
            @drop=${this.onChatDrop}
          >
            <div class="mana-chat-surface mana-card flex flex-1 flex-col min-h-0 overflow-hidden px-3 sm:px-4 pb-3 sm:pb-4 lg:p-0">
              <!-- Phone sheet header: the chat's name and a close button. -->
              <div class="mana-chat-sheetbar lg:hidden">
                <chat-title-bar class="min-w-0 flex flex-1" box></chat-title-bar>
                <button type="button" class="mana-chat-winbtn" aria-label="Close chat" @click=${()=>{this.mobileTab="ops"}}>
                  <sc-icon name="lucide-x"></sc-icon>
                </button>
              </div>
              <!-- Desktop title bar: drag to move (floating), double-click to maximize or restore. -->
              <div class="mana-chat-windowbar hidden lg:flex shrink-0 items-center gap-0.5"
                @pointerdown=${M=>this.onBoxPointerDown(M,null)}
                @dblclick=${M=>{M.composedPath().some(le=>le instanceof Element&&le.matches("button, a, input, textarea, [role=button], [contenteditable]"))||this.setChatMode(this.chatBox.mode==="max"?"open":"max")}}>
                <chat-title-bar class="min-w-0 flex flex-1" box></chat-title-bar>
                <button type="button" class="mana-chat-winbtn" aria-label=${this.chatBox.mode==="max"?"Restore chat window":"Maximize chat"}
                  title=${this.chatBox.mode==="max"?"Restore":"Maximize"}
                  @click=${()=>this.setChatMode(this.chatBox.mode==="max"?"open":"max")}>
                  <sc-icon name=${this.chatBox.mode==="max"?"lucide-minimize":"lucide-maximize"}></sc-icon>
                </button>
                <button type="button" class="mana-chat-winbtn" aria-label="Minimize chat" title=${`Minimize (${s})`}
                  @click=${()=>this.setChatMode("min")}>
                  <sc-icon name="lucide-minus"></sc-icon>
                </button>
              </div>
              <div class="flex flex-1 min-h-0">
                ${i.list?r`<aside class="mana-chat-list hidden lg:flex" aria-label="Chats">
                  <div class="mana-chat-list-search">
                    <label>
                      <sc-icon name="lucide-search"></sc-icon>
                      <input type="text" placeholder="Search chats" aria-label="Search chats" .value=${this.chatQuery}
                        @input=${M=>{this.chatQuery=M.target.value}}
                        @keydown=${M=>{M.key==="Escape"&&this.chatQuery&&(M.stopPropagation(),this.chatQuery="")}} />
                    </label>
                    <button type="button" class="mana-chat-winbtn" aria-label="Hide chats" title="Hide chats" @click=${this.toggleChatList}>
                      <sc-icon name="lucide-x"></sc-icon>
                    </button>
                  </div>
                  <sidebar-threads class="mana-chat-list-body" .query=${this.chatQuery}></sidebar-threads>
                </aside>`:c}
                <div class="relative flex flex-1 min-w-0 min-h-0 flex-col">
                  <!-- Bottom left, on the model row's line: the chat list, and reset once the box was moved or resized. -->
                  <div class="mana-chat-foot hidden lg:flex">
                    <button type="button" class="mana-chat-footbtn" aria-label=${i.list?"Hide chats":"Show chats"} aria-pressed=${i.list?"true":"false"}
                      title=${i.list?"Hide chats":"All chats"} @click=${this.toggleChatList}>
                      <sc-icon name="lucide-panel-left"></sc-icon>
                    </button>
                    ${this.chatBox.mode==="open"&&bh(this.chatBox,window.innerWidth,window.innerHeight)?r`<button type="button" class="mana-chat-footbtn" aria-label="Reset the chat's position" title="Reset position"
                          @click=${()=>{this.chatBox=rc(this.chatBox,window.innerWidth,window.innerHeight),this.saveBox()}}>
                          <sc-icon name="lucide-undo-2"></sc-icon>
                        </button>`:c}
                  </div>
                  <chat-pane class="flex-1 min-h-0 my-3 lg:my-0 lg:px-3"></chat-pane>
                  <chat-composer class="shrink-0 lg:px-3 lg:pb-2.5 lg:pt-2"></chat-composer>
                </div>
              </div>
            </div>
            ${this.chatBox.mode==="open"?["n","s","e","w","ne","nw","se","sw"].map(M=>r`<div class="mana-chat-rz is-${M}" aria-hidden="true"
                  @pointerdown=${le=>this.onBoxPointerDown(le,M)}></div>`):c}
          </section>`}

          <section
            id="ops-scroll"
            class="flex flex-col min-h-0 ${w?"overflow-hidden":"overflow-y-auto px-3 py-4 sm:p-5 is-page"} ${y?"mana-contained-host":""} ${m==="goals"?"is-goals":""} mana-main-card flex-1"
            style=${`scrollbar-gutter: ${w?"auto":"stable"};`}
          >
            <div
              class="w-full ${z?"max-w-[80rem] mx-auto":K?"":"max-w-5xl mx-auto"} ${y?"mana-contained-surface":""} ${w?"flex flex-col flex-1 min-h-0":m==="goals"?"flex flex-col flex-1":"space-y-6"}"
            >
              ${nr(this.paneEpoch,this.renderRightPaneContent(m))}
            </div>
          </section>
        </main>
        ${t?r`<div class="mana-chat-backdrop lg:hidden" aria-hidden="true" @click=${()=>{this.mobileTab="ops"}}></div>`:c}
        ${e||!this.chatMinimized?c:r`<button type="button" class="mana-chat-head hidden lg:grid"
          aria-label=${`Chat with Mana (${s})`} @click=${()=>this.setChatMode("open")}>
          <img src=${"/office-avatars/mana-owl.webp"} alt="" />
          ${f.getState().messages.length>this.seenMessages?r`<i class="mana-chat-head-dot" aria-label="New reply"></i>`:c}
          <span class="mana-chat-head-label">Mana <kbd>${s}</kbd></span>
        </button>`}

        <voice-controller></voice-controller>
        ${n?r`<mana-companion .owner=${!0} avatar=${"/office-avatars/mana.svg"}
          style=${m==="newsroom"?"display: none":""}></mana-companion>`:c}
        ${g?c:r`<quran-now-playing class="is-phone"></quran-now-playing>${this.renderTabBar(t,e,m)}`}
        </div>
        </div>
      </div>
    `}};R.SIDEBAR_MIN=184;R.SIDEBAR_MAX=420;R.BOX_KEY="mana.demo.chat_window";R.OLD_SPLIT_KEY="mana.demo.split_pct_global";te([h()],R.prototype,"theme",2);te([h()],R.prototype,"themeMode",2);te([h()],R.prototype,"menuOpen",2);te([h()],R.prototype,"toolSwitcherOpen",2);te([h()],R.prototype,"railCollapsed",2);te([h()],R.prototype,"searchOpen",2);te([h()],R.prototype,"drawerOpen",2);te([h()],R.prototype,"sidebarWidth",2);te([h()],R.prototype,"mobileTab",2);te([h()],R.prototype,"navOrder",2);te([h()],R.prototype,"navDragKey",2);te([h()],R.prototype,"navDragOverKey",2);te([h()],R.prototype,"navLive",2);te([h()],R.prototype,"pinHover",2);te([h()],R.prototype,"me",2);te([h()],R.prototype,"toolRoute",2);te([h()],R.prototype,"chatBox",2);te([h()],R.prototype,"chatQuery",2);te([h()],R.prototype,"paneEpoch",2);R=te([k("mana-app")],R);const wy=Object.freeze(Object.defineProperty({__proto__:null,get ManaApp(){return R}},Symbol.toStringTag,{value:"Module"}));export{Vh as D,Mc as R,S as T,Gh as a,Wh as b,xy as c,vy as d,W as e,gy as f,nr as i,by as l,wy as m,Ms as n,Ib as o,Yl as p,h as r,nc as s,yy as u};

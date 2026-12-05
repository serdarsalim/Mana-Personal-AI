import{b as a,A as p,n as m,f as d}from"./index-BzYW9wKE.js";import{T as h,r as f}from"./mana-app-uWZcS5wv.js";import{hasExampleData as x,setExampleData as u}from"./seed-JXy-E2Yd.js";import"./mana-store-hk3n9w_i.js";import"./models-wT6desCg.js";import"./tables-D2emgc0r.js";import"./db-DHWx8Fue.js";import"./been-to-bIB5Vt1F.js";import"./office-projects-Be-wPEtD.js";var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,c=(e,s,n,r)=>{for(var t=r>1?void 0:r?y(s,n):s,i=e.length-1,l;i>=0;i--)(l=e[i])&&(t=(r?l(s,n,t):l(t))||t);return r&&t&&b(s,n,t),t};const v={finance:{name:"Finance",why:"Serdar keeps his real money private, so Finance starts empty here.",what:"Budgets, recurring payments and net worth over time, with made-up numbers."},circle:{name:"Circles",why:"Serdar's real contacts stay private, so Circles starts empty here.",what:"A few made-up people with notes, follow-ups and the circles they're in."}};let o=class extends h{constructor(){super(...arguments),this.tool="finance",this.loaded=!1}connectedCallback(){super.connectedCallback(),this.loaded=x(this.tool)}set(e){u(this.tool,e),this.loaded=e}render(){const e=v[this.tool];if(!this.loaded)return a`<div class="flex flex-1 min-h-0 items-center justify-center p-6">
        <div class="max-w-sm text-center">
          <h2 class="text-lg font-semibold text-ink mb-2">${e.name}</h2>
          <p class="text-ink mb-1">${e.why}</p>
          <p class="text-muted text-sm mb-5">${e.what}</p>
          <button type="button" class="btn-primary" @click=${()=>this.set(!0)}>Show example data</button>
          <p class="text-muted text-xs mt-3">Saved only in your browser.</p>
        </div>
      </div>`;const s=this.tool==="finance"?a`<finance-section class="flex flex-col flex-1 min-h-0"></finance-section>`:a`<circle-section class="flex flex-col flex-1 min-h-0"></circle-section>`;return a`
      <div class="flex items-center justify-center gap-3 px-4 py-1.5 text-xs text-muted border-b border-line shrink-0">
        <span>Example data, not Serdar's</span>
        <button type="button" class="underline underline-offset-2 hover:text-ink" @click=${()=>this.set(!1)}>Clear</button>
      </div>
      ${this.loaded?s:p}
    `}};c([m()],o.prototype,"tool",2);c([f()],o.prototype,"loaded",2);o=c([d("demo-example-gate")],o);export{o as DemoExampleGate};

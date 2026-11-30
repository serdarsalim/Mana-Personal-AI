import{b as r,A as p,n as m,f as d}from"./index-DyfmWiLR.js";import{T as h,r as f}from"./mana-app-Bgnk-uNt.js";import{hasExampleData as x,setExampleData as u}from"./seed-BGzYBfxQ.js";import"./models-CLMVJSUQ.js";import"./tables-D2emgc0r.js";import"./db-DHWx8Fue.js";import"./been-to-Bstrh-oW.js";import"./office-projects-CU53ucY2.js";var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,c=(e,s,o,a)=>{for(var t=a>1?void 0:a?y(s,o):s,i=e.length-1,l;i>=0;i--)(l=e[i])&&(t=(a?l(s,o,t):l(t))||t);return a&&t&&b(s,o,t),t};const v={finance:{name:"Finance",why:"Serdar keeps his real money private, so Finance starts empty here.",what:"Budgets, recurring payments and net worth over time, with made-up numbers."},circle:{name:"Circles",why:"Serdar's real contacts stay private, so Circles starts empty here.",what:"A few made-up people with notes, follow-ups and the circles they're in."}};let n=class extends h{constructor(){super(...arguments),this.tool="finance",this.loaded=!1}connectedCallback(){super.connectedCallback(),this.loaded=x(this.tool)}set(e){u(this.tool,e),this.loaded=e}render(){const e=v[this.tool];if(!this.loaded)return r`<div class="flex flex-1 min-h-0 items-center justify-center p-6">
        <div class="max-w-sm text-center">
          <h2 class="text-lg font-semibold text-ink mb-2">${e.name}</h2>
          <p class="text-ink mb-1">${e.why}</p>
          <p class="text-muted text-sm mb-5">${e.what}</p>
          <button type="button" class="btn-primary" @click=${()=>this.set(!0)}>Show example data</button>
          <p class="text-muted text-xs mt-3">Saved only in your browser.</p>
        </div>
      </div>`;const s=this.tool==="finance"?r`<finance-section class="flex flex-col flex-1 min-h-0"></finance-section>`:r`<circle-section class="flex flex-col flex-1 min-h-0"></circle-section>`;return r`
      <div class="flex items-center justify-center gap-3 px-4 py-1.5 text-xs text-muted border-b border-line shrink-0">
        <span>Example data, not Serdar's</span>
        <button type="button" class="underline underline-offset-2 hover:text-ink" @click=${()=>this.set(!1)}>Clear</button>
      </div>
      ${this.loaded?s:p}
    `}};c([m()],n.prototype,"tool",2);c([f()],n.prototype,"loaded",2);n=c([d("demo-example-gate")],n);export{n as DemoExampleGate};

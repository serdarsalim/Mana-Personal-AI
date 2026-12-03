import{b as e,A as b,w as u,f}from"./index-D3HzotLA.js";import{T as y,r as c}from"./mana-app-VAV711YD.js";import{p as w}from"./public-api-Ce_Kcsxi.js";import{a as $,C as p,H as m,B as h,b as x,P as O,E,F as v}from"./about-content-D18HeNQS.js";import"./mana-store-hk3n9w_i.js";import"./models-Degngbrk.js";var j=Object.defineProperty,k=Object.getOwnPropertyDescriptor,r=(a,s,t,o)=>{for(var i=o>1?void 0:o?k(s,t):s,n=a.length-1,d;n>=0;n--)(d=a[n])&&(i=(o?d(s,t,i):d(i))||i);return o&&i&&j(s,t,i),i};function C(a){return a==="github"?u`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`:a==="linkedin"?u`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`:e`<sc-icon name=${`lucide-${a}`}></sc-icon>`}const S=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"});let l=class extends y{constructor(){super(...arguments),this.posts=null,this.postsFailed=!1,this.slide={},this.sending=!1,this.sent=!1,this.sendError="",this.bioOpen=!1}connectedCallback(){super.connectedCallback(),this.loadPosts()}async loadPosts(){try{const a=await fetch($.feed,{headers:{accept:"application/json"}});if(!a.ok)throw new Error(String(a.status));const s=await a.json();this.posts=(s.posts??[]).slice(0,3)}catch{this.postsFailed=!0}}step(a,s,t){t?.stopPropagation();const o=a.slides.length,i=this.slide[a.key]??(a.cover?-1:0),n=i<0?s>0?0:o-1:(i+s+o)%o;this.slide={...this.slide,[a.key]:n}}async send(a){a.preventDefault();const s=a.currentTarget,t=new FormData(s),o=String(t.get("message")??"").trim(),i=String(t.get("email")??"").trim();if(!o||!i){this.sendError="Add your email and a message.";return}this.sending=!0,this.sendError="";try{const n=String(t.get("name")??"").trim(),d=[...n?[{name:"firstname",value:n}]:[],{name:"email",value:i},{name:"message",value:o}],g=await fetch(p.endpoint,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fields:d,context:{pageUri:location.origin+location.pathname,pageName:"About Serdar"}})});if(!g.ok)throw new Error(String(g.status));this.sent=!0,s.reset()}catch{this.sendError="Something went wrong. Try again."}finally{this.sending=!1}}out(a,s){return e`<a class="ab-out" href=${a} target="_blank" rel="noopener">${s}<sc-icon name="lucide-external-link"></sc-icon></a>`}hero(){return e`<header class="ab-hero">
      <img class="ab-emblem" src=${m.emblem} alt="" width="112" height="112" />
      <h1 class="ab-name">${m.name}</h1>
      <p class="ab-tagline">${m.tagline}</p>
      ${e`<p class="ab-inside">You're reading this inside Mana, the app I built to run my day. <a href="#/tools">Look around</a></p>`}
    </header>`}bio(){return e`<section class="ab-bio" aria-labelledby="ab-bio-h">
      <h2 id="ab-bio-h">About me</h2>
      <div class="ab-bio-text">
        <img class="ab-photo" src=${h.photo} alt=${m.name} width="112" height="112" loading="lazy" />
        <p>${h.paragraphs[0]}</p>
        <div id="ab-bio-more" class="ab-bio-more" ?hidden=${!this.bioOpen}>
          ${h.paragraphs.slice(1).map(a=>e`<p>${a}</p>`)}
          <p>${h.caresHeading}</p>
          <ul class="ab-cares">
            ${h.cares.map(a=>e`<li><strong>${a.label}</strong>: ${a.text}</li>`)}
          </ul>
          <p>${h.closing}</p>
        </div>
        <button type="button" class="ab-more" aria-expanded=${this.bioOpen?"true":"false"} aria-controls="ab-bio-more"
          @click=${()=>{this.bioOpen=!this.bioOpen}}>
          ${this.bioOpen?"Show less":"Read more"}<sc-icon name=${this.bioOpen?"lucide-chevron-up":"lucide-chevron-down"}></sc-icon>
        </button>
      </div>
    </section>`}projects(){return e`<section aria-labelledby="ab-projects-h">
      <h2 id="ab-projects-h">Projects</h2>
      <div class="ab-projects">
        ${x.map(a=>e`<article class="ab-project">
          <div class="ab-project-head">
            <img class="ab-project-logo ${a.logoTile?"is-tile":""}" src=${a.logo} alt="" width="28" height="28" />
            <h3 class="ab-project-name">${a.name}</h3>
          </div>
          <p class="ab-project-sub">${a.subtitle}</p>
          <p class="ab-project-desc">${a.description} ${a.here?e`<span class="ab-here"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon>You're in it now.</span>`:this.out(a.url,a.linkLabel)}</p>
          ${a.here?e`<div class="ab-shot"><img src=${a.shotLight} alt=${`${a.name} screenshot`} loading="lazy" /></div>`:e`<a class="ab-shot" href=${a.url} target="_blank" rel="noopener" aria-label=${`Open ${a.name}`}>
                <img class="is-light-only" src=${a.shotLight} alt=${`${a.name} screenshot`} loading="lazy" />
                <img class="is-dark-only" src=${a.shotDark} alt=${`${a.name} screenshot`} loading="lazy" />
              </a>`}
        </article>`)}
      </div>
    </section>`}photoCard(a){const s=this.slide[a.key]??(a.cover?-1:0),t=s>=0?a.slides[s]:{image:a.cover},o=a.slides.length,i=s>=0&&a.slides.some(n=>n.text);return e`<div class="ab-card ${t.image?"":"is-night"}">
      <button type="button" class="ab-card-hit" aria-label=${`${a.label}. ${s>=0?`Photo ${s+1} of ${o}. `:""}Show the next one.`}
        @click=${()=>this.step(a,1)}>
        ${t.image?e`<img src=${t.image} alt="" loading="lazy" />`:b}
        ${t.text?e`<span class="ab-card-text">${t.text}</span>`:b}
        ${i?e`<span class="ab-card-count">${s+1}/${o}</span>`:b}
        <span class="ab-card-label">${a.label}</span>
      </button>
      ${s>=0&&o>1?e`
        <button type="button" class="ab-card-step is-prev" aria-label="Previous photo" @click=${n=>this.step(a,-1,n)}><sc-icon name="lucide-chevron-left"></sc-icon></button>
        <button type="button" class="ab-card-step is-next" aria-label="Next photo" @click=${n=>this.step(a,1,n)}><sc-icon name="lucide-chevron-right"></sc-icon></button>`:b}
    </div>`}aboutMe(){return e`<section aria-labelledby="ab-bit-h">
      <h2 id="ab-bit-h">A bit about me</h2>
      <div class="ab-cards">${O.map(a=>this.photoCard(a))}</div>
    </section>`}blog(){return e`<section aria-labelledby="ab-blog-h">
      <div class="ab-section-head"><h2 id="ab-blog-h">Latest writing</h2><a class="ab-out" href=${$.home}>All posts</a></div>
      ${this.posts?.length?e`<div class="ab-posts">${this.posts.map(a=>e`<a class="ab-post" href=${w(a.slug)}>
            ${a.featuredImage?e`<img src=${a.featuredImage} alt="" loading="lazy" />`:b}
            <div class="ab-post-body">
              <span class="ab-post-date">${S.format(new Date(a.date))}</span>
              <span class="ab-post-title">${a.title}</span>
              <span class="ab-post-excerpt">${a.excerpt}</span>
            </div>
          </a>`)}</div>`:e`<p class="ab-muted" role="status">${this.postsFailed?"The latest posts didn't load. They're all in Notes.":this.posts?"No posts yet.":"Loading posts…"}</p>`}
    </section>`}experience(){return e`<section aria-labelledby="ab-exp-h">
      <h2 id="ab-exp-h">Experience</h2>
      <div class="ab-jobs">${E.map(a=>e`<div class="ab-job">
        <img class="ab-job-logo" src=${a.logo} alt="" width="40" height="40" loading="lazy" />
        <div class="min-w-0">
          <div class="ab-job-top"><span class="ab-job-role">${a.role}</span><span class="ab-job-dates">${a.dates}</span></div>
          <div class="ab-job-org">${a.org}</div>
          <ul>${a.bullets.map(s=>e`<li>${s}</li>`)}</ul>
        </div>
      </div>`)}</div>
    </section>`}contact(){return e`<section aria-labelledby="ab-contact-h">
      <h2 id="ab-contact-h">${p.heading}</h2>
      <div class="ab-contact">
        <div class="ab-contact-text">
          <p><strong>${p.lead}</strong></p>
          <p>${p.body}</p>
          <div class="ab-links">${p.links.map(a=>e`<a href=${a.url} target="_blank" rel="noopener">${C(a.icon)}${a.label}</a>`)}</div>
        </div>
        ${this.sent?e`<p class="ab-form-note" role="status">Thanks, got it. I will reply within a day.</p>`:e`<form class="ab-form" @submit=${this.send}>
              <div class="ab-form-row">
                <input name="name" maxlength="120" placeholder="Name (optional)" autocomplete="name" aria-label="Name (optional)" />
                <input name="email" type="email" maxlength="160" placeholder="Email" autocomplete="email" aria-label="Email" required />
              </div>
              <textarea name="message" placeholder="Write a message..." maxlength="1000" aria-label="Message" required></textarea>
              ${this.sendError?e`<p class="ab-form-note is-error" role="alert">${this.sendError}</p>`:b}
              <button class="ab-send" type="submit" ?disabled=${this.sending}>${this.sending?"Sending…":"Send message"}</button>
            </form>`}
      </div>
    </section>`}render(){return e`<div class="ab-root"><div class="ab-page">
      ${this.hero()}
      ${this.bio()}
      ${this.projects()}
      ${this.aboutMe()}
      ${this.blog()}
      ${this.experience()}
      ${this.contact()}
      <footer class="ab-footer">
        <p class="ab-footer-ar" lang="ar">${v.arabic}</p>
        <p class="ab-footer-en">${v.english}</p>
      </footer>
    </div></div>`}};r([c()],l.prototype,"posts",2);r([c()],l.prototype,"postsFailed",2);r([c()],l.prototype,"slide",2);r([c()],l.prototype,"sending",2);r([c()],l.prototype,"sent",2);r([c()],l.prototype,"sendError",2);r([c()],l.prototype,"bioOpen",2);l=r([f("about-section")],l);export{l as AboutSection};

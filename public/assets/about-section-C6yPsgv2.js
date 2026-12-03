import{b as a,A as b,w as u,f}from"./index-wuOKU7qL.js";import{T as y,r as c}from"./mana-app-nsdItEaQ.js";import{a as $,C as p,H as m,B as h,b as w,P as x,E as O,F as v}from"./about-content-TPtbpYcq.js";import"./models-Degngbrk.js";var E=Object.defineProperty,j=Object.getOwnPropertyDescriptor,r=(e,s,t,o)=>{for(var i=o>1?void 0:o?j(s,t):s,n=e.length-1,d;n>=0;n--)(d=e[n])&&(i=(o?d(s,t,i):d(i))||i);return o&&i&&E(s,t,i),i};function k(e){return e==="github"?u`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`:e==="linkedin"?u`<svg class="ab-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`:a`<sc-icon name=${`lucide-${e}`}></sc-icon>`}const C=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",year:"numeric"});let l=class extends y{constructor(){super(...arguments),this.posts=null,this.postsFailed=!1,this.slide={},this.sending=!1,this.sent=!1,this.sendError="",this.bioOpen=!1}connectedCallback(){super.connectedCallback(),this.loadPosts()}async loadPosts(){try{const e=await fetch($.feed,{headers:{accept:"application/json"}});if(!e.ok)throw new Error(String(e.status));const s=await e.json();this.posts=(s.posts??[]).slice(0,3)}catch{this.postsFailed=!0}}step(e,s,t){t?.stopPropagation();const o=e.slides.length,i=this.slide[e.key]??(e.cover?-1:0),n=i<0?s>0?0:o-1:(i+s+o)%o;this.slide={...this.slide,[e.key]:n}}async send(e){e.preventDefault();const s=e.currentTarget,t=new FormData(s),o=String(t.get("message")??"").trim(),i=String(t.get("email")??"").trim();if(!o||!i){this.sendError="Add your email and a message.";return}this.sending=!0,this.sendError="";try{const n=String(t.get("name")??"").trim(),d=[...n?[{name:"firstname",value:n}]:[],{name:"email",value:i},{name:"message",value:o}],g=await fetch(p.endpoint,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fields:d,context:{pageUri:location.origin+location.pathname,pageName:"About Serdar"}})});if(!g.ok)throw new Error(String(g.status));this.sent=!0,s.reset()}catch{this.sendError="Something went wrong. Try again."}finally{this.sending=!1}}out(e,s){return a`<a class="ab-out" href=${e} target="_blank" rel="noopener">${s}<sc-icon name="lucide-external-link"></sc-icon></a>`}hero(){return a`<header class="ab-hero">
      <img class="ab-emblem" src=${m.emblem} alt="" width="112" height="112" />
      <h1 class="ab-name">${m.name}</h1>
      <p class="ab-tagline">${m.tagline}</p>
      ${a`<p class="ab-inside">You're reading this inside Mana, the app I built to run my day. <a href="#/tools">Look around</a></p>`}
    </header>`}bio(){return a`<section class="ab-bio" aria-labelledby="ab-bio-h">
      <h2 id="ab-bio-h">About me</h2>
      <div class="ab-bio-text">
        <img class="ab-photo" src=${h.photo} alt=${m.name} width="112" height="112" loading="lazy" />
        <p>${h.paragraphs[0]}</p>
        <div id="ab-bio-more" class="ab-bio-more" ?hidden=${!this.bioOpen}>
          ${h.paragraphs.slice(1).map(e=>a`<p>${e}</p>`)}
          <p>${h.caresHeading}</p>
          <ul class="ab-cares">
            ${h.cares.map(e=>a`<li><strong>${e.label}</strong>: ${e.text}</li>`)}
          </ul>
          <p>${h.closing}</p>
        </div>
        <button type="button" class="ab-more" aria-expanded=${this.bioOpen?"true":"false"} aria-controls="ab-bio-more"
          @click=${()=>{this.bioOpen=!this.bioOpen}}>
          ${this.bioOpen?"Show less":"Read more"}<sc-icon name=${this.bioOpen?"lucide-chevron-up":"lucide-chevron-down"}></sc-icon>
        </button>
      </div>
    </section>`}projects(){return a`<section aria-labelledby="ab-projects-h">
      <h2 id="ab-projects-h">Projects</h2>
      <div class="ab-projects">
        ${w.map(e=>a`<article class="ab-project">
          <div class="ab-project-head">
            <img class="ab-project-logo ${e.logoTile?"is-tile":""}" src=${e.logo} alt="" width="28" height="28" />
            <h3 class="ab-project-name">${e.name}</h3>
          </div>
          <p class="ab-project-sub">${e.subtitle}</p>
          <p class="ab-project-desc">${e.description} ${e.here?a`<span class="ab-here"><sc-icon name="lucide-sparkles" class="w-3.5 h-3.5"></sc-icon>You're in it now.</span>`:this.out(e.url,e.linkLabel)}</p>
          ${e.here?a`<div class="ab-shot"><img src=${e.shotLight} alt=${`${e.name} screenshot`} loading="lazy" /></div>`:a`<a class="ab-shot" href=${e.url} target="_blank" rel="noopener" aria-label=${`Open ${e.name}`}>
                <img class="is-light-only" src=${e.shotLight} alt=${`${e.name} screenshot`} loading="lazy" />
                <img class="is-dark-only" src=${e.shotDark} alt=${`${e.name} screenshot`} loading="lazy" />
              </a>`}
        </article>`)}
      </div>
    </section>`}photoCard(e){const s=this.slide[e.key]??(e.cover?-1:0),t=s>=0?e.slides[s]:{image:e.cover},o=e.slides.length,i=s>=0&&e.slides.some(n=>n.text);return a`<div class="ab-card ${t.image?"":"is-night"}">
      <button type="button" class="ab-card-hit" aria-label=${`${e.label}. ${s>=0?`Photo ${s+1} of ${o}. `:""}Show the next one.`}
        @click=${()=>this.step(e,1)}>
        ${t.image?a`<img src=${t.image} alt="" loading="lazy" />`:b}
        ${t.text?a`<span class="ab-card-text">${t.text}</span>`:b}
        ${i?a`<span class="ab-card-count">${s+1}/${o}</span>`:b}
        <span class="ab-card-label">${e.label}</span>
      </button>
      ${s>=0&&o>1?a`
        <button type="button" class="ab-card-step is-prev" aria-label="Previous photo" @click=${n=>this.step(e,-1,n)}><sc-icon name="lucide-chevron-left"></sc-icon></button>
        <button type="button" class="ab-card-step is-next" aria-label="Next photo" @click=${n=>this.step(e,1,n)}><sc-icon name="lucide-chevron-right"></sc-icon></button>`:b}
    </div>`}aboutMe(){return a`<section aria-labelledby="ab-bit-h">
      <h2 id="ab-bit-h">A bit about me</h2>
      <div class="ab-cards">${x.map(e=>this.photoCard(e))}</div>
    </section>`}blog(){return a`<section aria-labelledby="ab-blog-h">
      <div class="ab-section-head"><h2 id="ab-blog-h">Latest from my blog</h2>${this.out($.home,"All posts")}</div>
      ${this.posts?.length?a`<div class="ab-posts">${this.posts.map(e=>a`<a class="ab-post" href=${e.url} target="_blank" rel="noopener">
            ${e.featuredImage?a`<img src=${e.featuredImage} alt="" loading="lazy" />`:b}
            <div class="ab-post-body">
              <span class="ab-post-date">${C.format(new Date(e.date))}</span>
              <span class="ab-post-title">${e.title}</span>
              <span class="ab-post-excerpt">${e.excerpt}</span>
            </div>
          </a>`)}</div>`:a`<p class="ab-muted" role="status">${this.postsFailed?"The latest posts didn't load. They're all on the blog.":this.posts?"No posts yet.":"Loading posts…"}</p>`}
    </section>`}experience(){return a`<section aria-labelledby="ab-exp-h">
      <h2 id="ab-exp-h">Experience</h2>
      <div class="ab-jobs">${O.map(e=>a`<div class="ab-job">
        <img class="ab-job-logo" src=${e.logo} alt="" width="40" height="40" loading="lazy" />
        <div class="min-w-0">
          <div class="ab-job-top"><span class="ab-job-role">${e.role}</span><span class="ab-job-dates">${e.dates}</span></div>
          <div class="ab-job-org">${e.org}</div>
          <ul>${e.bullets.map(s=>a`<li>${s}</li>`)}</ul>
        </div>
      </div>`)}</div>
    </section>`}contact(){return a`<section aria-labelledby="ab-contact-h">
      <h2 id="ab-contact-h">${p.heading}</h2>
      <div class="ab-contact">
        <div class="ab-contact-text">
          <p><strong>${p.lead}</strong></p>
          <p>${p.body}</p>
          <div class="ab-links">${p.links.map(e=>a`<a href=${e.url} target="_blank" rel="noopener">${k(e.icon)}${e.label}</a>`)}</div>
        </div>
        ${this.sent?a`<p class="ab-form-note" role="status">Thanks, got it. I will reply within a day.</p>`:a`<form class="ab-form" @submit=${this.send}>
              <div class="ab-form-row">
                <input name="name" maxlength="120" placeholder="Name (optional)" autocomplete="name" aria-label="Name (optional)" />
                <input name="email" type="email" maxlength="160" placeholder="Email" autocomplete="email" aria-label="Email" required />
              </div>
              <textarea name="message" placeholder="Write a message..." maxlength="1000" aria-label="Message" required></textarea>
              ${this.sendError?a`<p class="ab-form-note is-error" role="alert">${this.sendError}</p>`:b}
              <button class="ab-send" type="submit" ?disabled=${this.sending}>${this.sending?"Sending…":"Send message"}</button>
            </form>`}
      </div>
    </section>`}render(){return a`<div class="ab-root"><div class="ab-page">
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

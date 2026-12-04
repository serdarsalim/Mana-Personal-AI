import{B as i,C as h,b as w}from"./about-content-D18HeNQS.js";import{t as l}from"./tables-D2emgc0r.js";import{now as g}from"./db-DHWx8Fue.js";import{k as b,l as y}from"./been-to-bIB5Vt1F.js";import{D as _,a as d,b as o}from"./mana-app-HS5ctqyg.js";import"./public-api-Ce_Kcsxi.js";import"./index-CrQzVqyX.js";import"./mana-store-hk3n9w_i.js";import"./models-wT6desCg.js";const n=e=>w.find(t=>t.name===e);function $(e){const a=(e.match(/\b(?:add|create|new)\s+(?:a\s+)?(?:task|to-?do)\s*:?\s*(?:to\s+)?(.+?)\s*[.!?]*$/i)??e.match(/\b(?:remind me to|i need to)\s+(.+?)\s*[.!?]*$/i))?.[1]?.replace(/\s+(?:to|for)\s+(?:this|the)\s+week$/i,"").trim();return a&&a.length<=80?a:null}const u=e=>e.charAt(0).toUpperCase()+e.slice(1);function f(){const e=b(),t=l.goals.where(r=>r.status==="active"),a=l.commitments.where(r=>r.week===e).sort((r,k)=>r.sort_order-k.sort_order),s=a.filter(r=>!r.done),c=a.length-s.length,p=t.map(r=>`- **${r.title}**`).join(`
`),m=s.slice(0,3).map(r=>r.title).join("; ");return{text:`Serdar's goals right now:

${p}

This week ${c} of ${a.length} tasks are done.${m?` Still open: ${m}.`:""} Open **Goals** to tick one off.

${o("Add a task: call the bank","What's he building?")}`}}function v(e){const t=b(),a=l.commitments.where(s=>s.week===t).reduce((s,c)=>Math.max(s,c.sort_order),-1);return l.commitments.insert({week:t,title:u(e),goal_id:null,key_result_id:null,done:0,created_at:g(),completed_at:null,sort_order:a+1,owner:"you",recurring:0,series_id:null}),{text:`Added "${u(e)}" to this week. You'll find it in **Goals**, under No goal.

${o("What are my goals this week?","What is Mana?")}`,ops:{action:"refresh",week:t}}}function x(){const e=y().filter(a=>a.visited),t=e.filter(a=>a.lived).length;return{text:`Serdar has been to ${e.length} countries and lived in ${t} of them. Open **Been to** for the map and what he thinks of each one.

${o("Where does he live?","Who's Serdar?")}`}}const W=[{id:"get-mana",match:/\b(get|use|buy|try|install|sign ?up|download|have|subscribe)\b.*\bmana\b|\bmana\b.*\b(available|price|cost|launch\w*|for me|my own)\b|\bmy own (mana|assistant)\b|\bwaitlist\b/i,reply:()=>({text:`Not yet, Serdar hasn't launched it. Leave your email under **Let's connect** on the About Serdar page and he'll tell you when it's ready.

${o("What is Mana?","How do I reach him?")}`})},{id:"task-add",match:/\b(add|create|new)\s+(a\s+)?(task|to-?do)\b|\bremind me to\b/i,reply:e=>{const t=$(e);return t?v(t):null}},{id:"goals",match:/\b(goals?|this week|tasks?|to-?dos?|working on|priorit\w*)\b/i,reply:()=>f()},{id:"steaksauce",match:/\bsteak ?sauce\b|social (media|network)/i,reply:()=>{const e=n("steaksauce");return{text:`steaksauce is Serdar's social media experiment. ${e.description}

[Visit steaksauce](${e.url})

${o("What's Autotakt?","What is Mana?")}`}}},{id:"autotakt",match:/\bauto ?takt\b|\bcrm\b|voice agents?|\bclients?\b|\bcustomers?\b/i,reply:()=>{const e=n("Autotakt");return{text:`${e.subtitle} ${e.description} Serdar built it solo, and it has handled more than 20,000 calls and messages so far.

[Visit Autotakt](${e.url})

${o("How do I reach him?","What is steaksauce?")}`}}},{id:"mana",match:/\bmana\b|what (is|are) (this|you)|who are you|are you (an? )?(ai|bot|real|human)|\bscripted\b/i,reply:()=>({text:`I'm Mana, Serdar's AI cockpit. ${n("Mana").description}

What you're looking at is the public copy of his workspace. Here I'm on a script with no model connected, so the tools work by hand and your changes stay in this browser.

${o("Can I get Mana?","What are my goals this week?","Who's Serdar?")}`})},{id:"building",match:/\b(build\w*|projects?|making|products?|side ?projects?)\b/i,reply:()=>({text:`Three things right now:

- **Autotakt**: ${n("Autotakt").subtitle.toLowerCase()}
- **steaksauce**: ${n("steaksauce").subtitle.toLowerCase()}
- **Mana**: me. ${n("Mana").subtitle}

${o("What's Autotakt?","What is steaksauce?","What is Mana?")}`})},{id:"work",match:/\b(work|job|career|twitter|experience|automation|engineer\w*|cv|resume|hire|consult\w*)\b/i,reply:()=>({text:`${i.paragraphs[0]} ${i.paragraphs[2]}

${o("What's he building?","How do I reach him?")}`})},{id:"travel",match:/\b(travel\w*|countr(y|ies)|been|visited|trips?)\b/i,reply:()=>x()},{id:"where",match:/\bwhere\b.*\b(live|based|from|is he)\b|\bmalaysia\b|\bputrajaya\b|\baustria\b|\bt(ü|u)rkiye\b|\bturkey\b/i,reply:()=>({text:`He's Turkish, grew up in Austria, spent almost a decade in Ireland with Twitter, and lives in Putrajaya, Malaysia now. ${h.lead}

${o("How do I reach him?","Where has he been?")}`})},{id:"faith",match:/\b(muslim|islam\w*|faith|religio\w*|god|allah|quran|qur'an|pray\w*)\b/i,reply:()=>({text:`${i.paragraphs[3]}

There's a **Quran** reader in the tools where he keeps notes on the ayahs he's reading.

${o("Who's Serdar?","What are his values?")}`})},{id:"values",match:/\bvalues?\b|\bbelieve\b|\bprinciples?\b/i,reply:()=>({text:`A few he lives by: build things that create real connection, not exploit it. Don't just make it work, make it beautiful. Seek knowledge from the cradle to the grave. Family comes first. Own less, live more.

The About Serdar page has the rest, with pictures.

${o("Who's Serdar?","How do I reach him?")}`})},{id:"contact",match:/\b(contact|reach|email|e-mail|message|talk to|meet|connect|linkedin|github|call him)\b/i,reply:()=>({text:`${h.body} The form is under **Let's connect** on the About Serdar page. You can also find him on [LinkedIn](${h.links[1].url}) and [GitHub](${h.links[0].url}).

${h.lead}

${o("What's he building?","Can I get Mana?")}`})},{id:"who",match:/\bwho\b|\bserdar\b|\babout (him|you)\b|\bbio\b|tell me about/i,reply:()=>({text:`${i.paragraphs[2]}

${i.paragraphs[0]} ${i.paragraphs[1]}

${o("What's he building?","Where does he live?","How do I reach him?")}`})},{id:"hello",match:/^(hi|hey|hello|yo|hiya|salam|selam|merhaba|assalamu?\s*alaikum|good (morning|afternoon|evening))\b/i,reply:()=>({text:`Hello! Ask me about Serdar, or try one of the tools from here.

${d}`})},{id:"thanks",match:/\b(thanks?|thank you|cheers|great|nice|cool|awesome)\b/i,reply:()=>({text:`You're welcome. Anything else?

${d}`})}];function E(e){const t=e.trim();for(const a of W){if(!a.match.test(t))continue;const s=a.reply(t);if(s)return s}return{text:`I'm on a script here, so I only understand a few things. These work:

${d}`}}export{_ as DEMO_GREETING,E as demoChatReply};

import{g as w}from"./grocery-emoji-Ca8ru5XQ.js";import{B as l,C as d,b as k}from"./about-content-D18HeNQS.js";import{t as n,OWNER_LOGIN as $}from"./tables-D2emgc0r.js";import{now as b}from"./db-DHWx8Fue.js";import{k as g,l as f}from"./been-to-bIB5Vt1F.js";import{D as H,a as m,b as o}from"./mana-app-VAV711YD.js";import"./public-api-Ce_Kcsxi.js";import"./index-D3HzotLA.js";import"./mana-store-hk3n9w_i.js";import"./models-Degngbrk.js";const h=e=>k.find(t=>t.name===e);function x(e){const a=e.match(/\b(?:add|put|buy|get)\s+(.+?)(?:\s+(?:to|on|onto|in)\s+(?:the\s+|my\s+)?(?:shopping|grocery|groceries)(?:\s+list)?)?\s*[.!?]*$/i)?.[1]?.replace(/^(?:some|a|an)\s+/i,"").trim();return a&&a.length<=40?a:null}function W(e){const a=(e.match(/\b(?:add|create|new)\s+(?:a\s+)?(?:task|to-?do)\s*:?\s*(?:to\s+)?(.+?)\s*[.!?]*$/i)??e.match(/\b(?:remind me to|i need to)\s+(.+?)\s*[.!?]*$/i))?.[1]?.replace(/\s+(?:to|for)\s+(?:this|the)\s+week$/i,"").trim();return a&&a.length<=80?a:null}const u=e=>e.charAt(0).toUpperCase()+e.slice(1);function v(e){const t=u(e);if(n.grocery.where(i=>i.list==="grocery"&&i.status==="shopping"&&i.name.toLowerCase()===t.toLowerCase()).length)return{text:`${t} is already on the shopping list. Open **Shopping** to see it.

${o("What's on my shopping list?","Who's Serdar?")}`};const s=n.grocery.all().reduce((i,c)=>Math.max(i,c.sort_order),-1);return n.grocery.insert({name:t,status:"shopping",quantity:null,category:null,notes:null,added_by:$,added_at:b(),bought_at:null,used_at:null,shelf_life_days:null,emoji:w(t,null),sort_order:s+1,list:"grocery"}),typeof window<"u"&&window.dispatchEvent(new CustomEvent("mana:shopping-changed",{detail:{list:"grocery"}})),{text:`Added ${t.toLowerCase()} to Shopping. Open **Shopping** in Tools and it's at the bottom of the list.

${o("What's on my shopping list?","Add a task: call the bank","Who's Serdar?")}`}}function S(){const e=n.grocery.where(t=>t.list==="grocery"&&t.status==="shopping").sort((t,a)=>t.sort_order-a.sort_order);return e.length?{text:`On the shopping list: ${e.map(t=>t.name.toLowerCase()).join(", ")}.

${o("Add coffee to my shopping list","What are my goals this week?")}`}:{text:`The shopping list is empty.

${o("Add lemons to my shopping list")}`}}function A(){const e=g(),t=n.goals.where(r=>r.status==="active"),a=n.commitments.where(r=>r.week===e).sort((r,y)=>r.sort_order-y.sort_order),s=a.filter(r=>!r.done),i=a.length-s.length,c=t.map(r=>`- **${r.title}**`).join(`
`),p=s.slice(0,3).map(r=>r.title).join("; ");return{text:`Serdar's goals right now:

${c}

This week ${i} of ${a.length} tasks are done.${p?` Still open: ${p}.`:""} Open **Goals** to tick one off.

${o("Add a task: call the bank","What's he building?")}`}}function _(e){const t=g(),a=n.commitments.where(s=>s.week===t).reduce((s,i)=>Math.max(s,i.sort_order),-1);return n.commitments.insert({week:t,title:u(e),goal_id:null,key_result_id:null,done:0,created_at:b(),completed_at:null,sort_order:a+1,owner:"you",recurring:0,series_id:null}),{text:`Added "${u(e)}" to this week. You'll find it in **Goals**, under No goal.

${o("What are my goals this week?","Add lemons to my shopping list")}`,ops:{action:"refresh",week:t}}}function T(){const e=f().filter(a=>a.visited),t=e.filter(a=>a.lived).length;return{text:`Serdar has been to ${e.length} countries and lived in ${t} of them. Open **Been to** for the map and what he thinks of each one.

${o("Where does he live?","Who's Serdar?")}`}}const I=[{id:"get-mana",match:/\b(get|use|buy|try|install|sign ?up|download|have|subscribe)\b.*\bmana\b|\bmana\b.*\b(available|price|cost|launch\w*|for me|my own)\b|\bmy own (mana|assistant)\b|\bwaitlist\b/i,reply:()=>({text:`Not yet, Serdar hasn't launched it. Leave your email under **Let's connect** on the About Serdar page and he'll tell you when it's ready.

${o("What is Mana?","How do I reach him?")}`})},{id:"task-add",match:/\b(add|create|new)\s+(a\s+)?(task|to-?do)\b|\bremind me to\b/i,reply:e=>{const t=W(e);return t?_(t):null}},{id:"shopping-add",match:/\b(add|put|buy|get)\b.+\b(shopping|grocer(y|ies))\b|^(add|buy)\s+\w+(\s+\w+)?\s*[.!?]*$/i,reply:e=>{const t=x(e);return t?v(t):null}},{id:"shopping-list",match:/\b(shopping|grocer(y|ies))\b/i,reply:()=>S()},{id:"goals",match:/\b(goals?|this week|tasks?|to-?dos?|working on|priorit\w*)\b/i,reply:()=>A()},{id:"steaksauce",match:/\bsteak ?sauce\b|social (media|network)/i,reply:()=>{const e=h("steaksauce");return{text:`steaksauce is Serdar's social media experiment. ${e.description}

[Visit steaksauce](${e.url})

${o("What's Autotakt?","What is Mana?")}`}}},{id:"autotakt",match:/\bauto ?takt\b|\bcrm\b|voice agents?|\bclients?\b|\bcustomers?\b/i,reply:()=>{const e=h("Autotakt");return{text:`${e.subtitle} ${e.description} Serdar built it solo, and it has handled more than 20,000 calls and messages so far.

[Visit Autotakt](${e.url})

${o("How do I reach him?","What is steaksauce?")}`}}},{id:"mana",match:/\bmana\b|what (is|are) (this|you)|who are you|are you (an? )?(ai|bot|real|human)|\bscripted\b/i,reply:()=>({text:`I'm Mana, Serdar's AI cockpit. ${h("Mana").description}

What you're looking at is the public copy of his workspace. Here I'm on a script with no model connected, so the tools work by hand and your changes stay in this browser.

${o("Can I get Mana?","What are my goals this week?","Who's Serdar?")}`})},{id:"building",match:/\b(build\w*|projects?|making|products?|side ?projects?)\b/i,reply:()=>({text:`Three things right now:

- **Autotakt**: ${h("Autotakt").subtitle.toLowerCase()}
- **steaksauce**: ${h("steaksauce").subtitle.toLowerCase()}
- **Mana**: me. ${h("Mana").subtitle}

${o("What's Autotakt?","What is steaksauce?","What is Mana?")}`})},{id:"work",match:/\b(work|job|career|twitter|experience|automation|engineer\w*|cv|resume|hire|consult\w*)\b/i,reply:()=>({text:`${l.paragraphs[0]} ${l.paragraphs[2]}

${o("What's he building?","How do I reach him?")}`})},{id:"travel",match:/\b(travel\w*|countr(y|ies)|been|visited|trips?)\b/i,reply:()=>T()},{id:"where",match:/\bwhere\b.*\b(live|based|from|is he)\b|\bmalaysia\b|\bputrajaya\b|\baustria\b|\bt(ü|u)rkiye\b|\bturkey\b/i,reply:()=>({text:`He's Turkish, grew up in Austria, spent almost a decade in Ireland with Twitter, and lives in Putrajaya, Malaysia now. ${d.lead}

${o("How do I reach him?","Where has he been?")}`})},{id:"faith",match:/\b(muslim|islam\w*|faith|religio\w*|god|allah|quran|qur'an|pray\w*)\b/i,reply:()=>({text:`${l.paragraphs[3]}

There's a **Quran** reader in the tools where he keeps notes on the ayahs he's reading.

${o("Who's Serdar?","What are his values?")}`})},{id:"values",match:/\bvalues?\b|\bbelieve\b|\bprinciples?\b/i,reply:()=>({text:`A few he lives by: build things that create real connection, not exploit it. Don't just make it work, make it beautiful. Seek knowledge from the cradle to the grave. Family comes first. Own less, live more.

The About Serdar page has the rest, with pictures.

${o("Who's Serdar?","How do I reach him?")}`})},{id:"contact",match:/\b(contact|reach|email|e-mail|message|talk to|meet|connect|linkedin|github|call him)\b/i,reply:()=>({text:`${d.body} The form is under **Let's connect** on the About Serdar page. You can also find him on [LinkedIn](${d.links[1].url}) and [GitHub](${d.links[0].url}).

${d.lead}

${o("What's he building?","Can I get Mana?")}`})},{id:"who",match:/\bwho\b|\bserdar\b|\babout (him|you)\b|\bbio\b|tell me about/i,reply:()=>({text:`${l.paragraphs[2]}

${l.paragraphs[0]} ${l.paragraphs[1]}

${o("What's he building?","Where does he live?","How do I reach him?")}`})},{id:"hello",match:/^(hi|hey|hello|yo|hiya|salam|selam|merhaba|assalamu?\s*alaikum|good (morning|afternoon|evening))\b/i,reply:()=>({text:`Hello! Ask me about Serdar, or try one of the tools from here.

${m}`})},{id:"thanks",match:/\b(thanks?|thank you|cheers|great|nice|cool|awesome)\b/i,reply:()=>({text:`You're welcome. Anything else?

${m}`})}];function q(e){const t=e.trim();for(const a of I){if(!a.match.test(t))continue;const s=a.reply(t);if(s)return s}return{text:`I'm on a script here, so I only understand a few things. These work:

${m}`}}export{H as DEMO_GREETING,q as demoChatReply};

{
// Shared by the English page (/) and the Hebrew page (/he/). The page's <html lang> picks the language,
// and data-root says how to reach the site's top folder from that page.
const D=document.documentElement,LANG=D.lang==="he"?"he":"en",ROOT=D.dataset.root||"";
const GH=/\.github\.io$/.test(location.hostname);

// Draft projects show only in the preview; the public site on github.io shows finished projects only
const P=(window.PROJECTS||[]).filter(p=>!GH||!p.draft);

const UI={
en:{more:"Read the case study →",back:"← All projects",status:"Status",context:"Context",when:"When",type:"Type",flows:"How it flows",
results:"Results",before:"The situation before",why:"Why I built it",what:"What I built",how:"How it works",ch:"Challenges and how I solved them",
learned:"What I learned",next:"What's next",tools:"Tools",skills:"Skills it shows",role:"My role",links:"Links",code:"Code on GitHub",demo:"Live demo",
shots:"Screenshots",open:"Open screenshot: ",prev:"Previous project",nextp:"Next project",morep:"More projects",diag:"Flow diagram of ",vnote:"",wip:"In progress: this page shows what works today and what comes next. A full write-up and a video will be added when the project is done.",
email:"Email",phone:"Phone",wa:"WhatsApp",waText:"Send a message",waMsg:"Hi Ahron, I found you through your website.",li:"LinkedIn",liName:"Ahron Ehrman",gh:"GitHub",other:"עברית",otherLang:"he",title:"Ahron Ehrman portfolio",
mon:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],st:{},cat:{}},
he:{more:"לסיפור המלא ←",back:"→ לכל הפרויקטים",status:"סטטוס",context:"הקשר",when:"מתי",type:"סוג",flows:"התהליך בקצרה",
results:"תוצאות",before:"המצב לפני",why:"למה בניתי את זה",what:"מה בניתי",how:"איך זה עובד",ch:"אתגרים ואיך פתרתי אותם",
learned:"מה למדתי",next:"מה הלאה",tools:"כלים",skills:"מיומנויות שהפרויקט מראה",role:"התפקיד שלי",links:"קישורים",code:"הקוד בגיטהאב",demo:"הדגמה חיה",
shots:"צילומי מסך",open:"פתיחת צילום המסך: ",prev:"הפרויקט הקודם",nextp:"הפרויקט הבא",morep:"פרויקטים נוספים",diag:"תרשים זרימה של ",vnote:"הסרטון באנגלית",wip:"בעבודה: העמוד מציג מה כבר עובד ומה הצעד הבא. כשהפרויקט יסתיים יתווספו כאן תיאור מלא וסרטון.",
email:"אימייל",phone:"טלפון",wa:"וואטסאפ",waText:"שליחת הודעה",waMsg:"היי אהרון, הגעתי אליך דרך האתר שלך",li:"לינקדאין",liName:"אהרון ארמן",gh:"גיטהאב",other:"English",otherLang:"en",title:"אהרון ארמן | תיק עבודות",
mon:["ינואר","פברואר","מרץ","אפריל","מאי","יוני","יולי","אוגוסט","ספטמבר","אוקטובר","נובמבר","דצמבר"],
st:{"In use":"בשימוש","Completed":"הושלם","In progress":"בעבודה","Lab rebuild":"שחזור במעבדה"},
cat:{Automation:"אוטומציה",Systems:"מערכות",Networking:"תקשורת",AI:"בינה מלאכותית",Security:"אבטחת מידע",Cloud:"ענן"}}
}[LANG];

// A project's text in this page's language; a field the project has no translation for shows in English
const T=(p,k)=>{const x=LANG!=="en"&&p[LANG];return x&&x[k]!=null?x[k]:p[k]};
const LED={"In use":"ok","Completed":"ok","In progress":"amb","Lab rebuild":"lab"};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const has=a=>Array.isArray(a)&&a.length>0;
const L=a=>(a||[]).map(x=>`<li>${esc(x)}</li>`).join("");
const chips=a=>`<span class="chips">${(a||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</span>`;
const when=d=>{const [y,m]=String(d||"").split("-");return m?`${UI.mon[+m-1]||""} ${y}`:(y||"")};
const src=(p,f)=>/^https?:\/\//.test(f)?f:`${ROOT}projects/${p.slug}/${f}`;
const status=p=>UI.st[p.status]||p.status,cat=p=>UI.cat[p.category]||p.category;
const svg=s=>`<svg viewBox="0 0 160 90" aria-hidden="true">${s}</svg>`;
const arrow=(x,y)=>`<path d="M${x} ${y}h13" stroke="#f5f3ea" stroke-width="2.5" stroke-linecap="round"/><path d="M${x+11} ${y-5}l6 5-6 5z" fill="#f5f3ea"/>`;

// The language switch opens the same view on the other page: same section or same project
const other=()=>(LANG==="he"?(GH?"../":"../index.html"):(GH?"he/":"he/index.html"))+location.hash;
const lsw=()=>`<a class="lsw" href="${esc(other())}" hreflang="${UI.otherLang}" lang="${UI.otherLang}"><i class="fa-solid fa-language" aria-hidden="true"></i>${UI.other}</a>`;

// Contact details are assembled here, so simple bots that read the raw HTML don't collect them
const PH=["052","830","9546"],phone=PH.join("-"),intl="972"+PH.join("").slice(1),mail=["ahronehrman","gmail.com"].join("@");
// WhatsApp opens with a first line already written, in the page's language
const wa="https://wa.me/"+intl+"?text="+encodeURIComponent(UI.waMsg);
const C=[
["fa-solid fa-envelope",UI.email,mail,"mailto:"+mail,1],
["fa-solid fa-phone",UI.phone,phone,"tel:+"+intl,1],
["fa-brands fa-whatsapp",UI.wa,UI.waText,wa],
["fa-brands fa-linkedin-in",UI.li,UI.liName,"https://www.linkedin.com/in/ahron-ehrman-53b4b92b9",LANG==="en"],
["fa-brands fa-github",UI.gh,"ahronoa","https://github.com/ahronoa",1]
];
document.getElementById("clist").innerHTML=C.map(([i,l,v,h,ltr])=>`<a href="${esc(h)}"><span class="ic"><i class="${i}" aria-hidden="true"></i></span><span><small>${l}</small><b>${ltr?`<bdi dir="ltr">${esc(v)}</bdi>`:esc(v)}</b></span></a>`).join("");
document.getElementById("wa").href=wa;

// Cover art for each card until a project's own thumbnail arrives
const G={
"ops-room-readiness-check":()=>{let s="";[[0,0,0,0,0,0],[0,0,0,1,0,0],[0,0,2,0,0,0]].forEach((c,ci)=>{const X=18+ci*42;s+=`<rect x="${X}" y="18" width="40" height="52" rx="5" fill="#ffffff12" stroke="#ffffff38"/>`;c.forEach((v,k)=>{const x=X+7+(k%2)*14,y=25+Math.floor(k/2)*15;s+=`<rect x="${x}" y="${y}" width="12" height="8" rx="1.5" fill="#14284a" stroke="${["#22c55e","#f5a524","#ff6b6b"][v]}" stroke-width="1.4"/><rect x="${x+4.5}" y="${y+9}" width="3" height="2.5" fill="#8fb4f0"/>`})});return svg(s)},
"it-support-ai-bot":()=>svg(`<rect x="66" y="18" width="74" height="16" rx="8" fill="#f5f3ea"/><rect x="74" y="24" width="44" height="4" rx="2" fill="#9aa8bc"/><rect x="22" y="40" width="84" height="24" rx="10" fill="#14284a" stroke="#ffffff2e"/><rect x="30" y="47" width="56" height="4" rx="2" fill="#dbe6f7"/><rect x="30" y="55" width="36" height="4" rx="2" fill="#8fb4f0"/><path d="M114 50l13-4v22l-13 4z" fill="#8fb4f0"/><path d="M127 46l13 4v22l-13-4z" fill="#dbe6f7"/><path d="M112 56h-4" stroke="#8fb4f0" stroke-width="2" stroke-dasharray="2 2.5"/>`),
"bills-auto-filing":()=>svg(`<rect x="22" y="27" width="46" height="34" rx="3" fill="#f5f3ea"/><path d="M23 29l22 16 22-16" fill="none" stroke="#9aa8bc" stroke-width="2"/>${arrow(76,44)}${[0,1,2].map(k=>`<path d="M${100+k*3} ${18+k*17}h12l3 3h23v13h-38z" fill="${["#8fb4f0","#b7cff5","#dbe6f7"][k]}"/>`).join("")}`),
_:p=>{const n=Math.max((p.flow||[]).length,2),w=124/n;let s=`<path d="M${18+w/2} 44H${142-w/2}" stroke="#8fb4f0" stroke-width="3"/>`;for(let i=0;i<n;i++)s+=`<rect x="${18+i*w+5}" y="32" width="${w-10}" height="24" rx="4" fill="#f5f3ea"/>`;return svg(s)}
};

if(!P.some(p=>p.draft))document.getElementById("draftnote").hidden=true;
document.getElementById("cards").innerHTML=P.map(p=>`<a class="card" href="#${esc(p.slug)}"><span class="thumb">${p.media&&p.media.thumbnail?`<img src="${esc(src(p,p.media.thumbnail))}" alt="">`:(G[p.slug]||G._)(p)}<span class="badge"><i class="led ${LED[p.status]||"amb"}"></i>${esc(status(p))}</span><span class="tape">${esc(T(p,"title"))}</span></span><span class="cbody"><span class="tag">${esc(T(p,"tagline"))}</span>${chips(p.tech)}<span class="more">${UI.more}</span></span></a>`).join("");

// Flow: station names along a line, or numbered station cards when each station has a short line and an icon
const route=(f,c="")=>`<div class="route ${c}"><span class="line"><i class="pkt"></i></span>${f.map(s=>`<span class="stn"><span class="tape">${esc(s)}</span></span>`).join("")}</div>`;
const cardsFlow=(f,c="")=>`<ol class="fd ${c}">${f.map((s,i)=>`<li><span class="tape">${String(i+1).padStart(2,"0")}</span>${s.i?`<i class="fa-solid fa-${esc(s.i)}" aria-hidden="true"></i>`:""}<span><b>${esc(s.t)}</b>${s.s?`<small>${esc(s.s)}</small>`:""}</span></li>`).join("")}</ol>`;
const flowOf=(f,c)=>!has(f)?"":(typeof f[0]==="object"?cardsFlow(f,c):route(f,c));

function page(p){
const i=P.indexOf(p),pr=P[(i+P.length-1)%P.length],nx=P[(i+1)%P.length],m=p.media||{},k=p.links||{},x=(LANG!=="en"&&p[LANG])||{};
const S=(t,b)=>b?`<h2>${t}</h2>${b}`:"";
const res=T(p,"results"),how=T(p,"how"),chs=T(p,"challenges"),lrn=T(p,"learned"),nxt=T(p,"next"),skl=T(p,"skills");
const story=[
has(res)&&S(UI.results,`<div class="res">${res.map(r=>`<div><b>${esc(r.value)}</b><span>${esc(r.label)}</span></div>`).join("")}</div>`),
S(UI.before,T(p,"before")&&`<p>${esc(T(p,"before"))}</p>`),
S(UI.why,T(p,"why")&&`<p>${esc(T(p,"why"))}</p>`),
S(UI.what,T(p,"solution")&&`<p>${esc(T(p,"solution"))}</p>`),
S(UI.how,has(how)&&`<ol>${L(how)}</ol>`),
S(UI.ch,has(chs)&&`<dl class="ch">${chs.map(c=>`<dt>${esc(c.challenge)}</dt><dd>${esc(c.solution)}</dd>`).join("")}</dl>`),
S(UI.learned,has(lrn)&&`<ul>${L(lrn)}</ul>`),
S(UI.next,has(nxt)&&`<ul>${L(nxt)}</ul>`)
].filter(Boolean).join("");
const links=[k.github&&`<a href="${esc(k.github)}">${UI.code}</a>`,k.demo&&`<a href="${esc(k.demo)}">${UI.demo}</a>`].filter(Boolean).join("<br>");
// A video or diagram in this page's language wins; until one exists, the English one shows
const video=x.video||m.video,diagram=LANG==="en"?m.diagram:x.diagram,flow=T(p,"flow"),title=T(p,"title");
const media=video?`<video class="vid" controls playsinline preload="metadata"${m.thumbnail?` poster="${esc(src(p,m.thumbnail))}"`:""} src="${esc(src(p,video))}"></video>`+(!x.video&&UI.vnote?`<p class="vnote"><i class="fa-solid fa-language" aria-hidden="true"></i>${UI.vnote}</p>`:""):"";
const caps=x.captions||[];
const shots=has(m.screenshots)?`<section class="band" style="padding-top:0"><div class="wrap"><h2 class="shh">${UI.shots}</h2><div class="shots">${m.screenshots.map((s,j)=>{const cap=caps[j]||s.caption;return `<figure><button class="shot" type="button" data-src="${esc(src(p,s.file))}" data-cap="${esc(cap)}" aria-label="${esc(UI.open+cap)}"><img src="${esc(src(p,s.file))}" alt="${esc(cap)}"></button><figcaption>${esc(cap)}</figcaption></figure>`}).join("")}</div></div></section>`:"";
return `<header class="band phead"><div class="wrap"><div class="ptop"><a class="back" href="#projects">${UI.back}</a>${lsw()}</div><h1>${esc(title)}</h1><p class="lede">${esc(T(p,"tagline"))}</p>${p.status==="In progress"?`<p class="wip"><i class="led amb"></i>${UI.wip}</p>`:""}<dl class="facts"><div><dt>${UI.status}</dt><dd><i class="led ${LED[p.status]||"amb"}"></i>${esc(status(p))}</dd></div><div><dt>${UI.context}</dt><dd>${esc(T(p,"context"))}</dd></div><div><dt>${UI.when}</dt><dd>${esc(when(p.date))}</dd></div><div><dt>${UI.type}</dt><dd>${esc(cat(p))}</dd></div></dl></div></header>`
+`<section class="band flowsec"><div class="wrap">${media}${has(flow)||diagram?`<h2>${UI.flows}</h2>`:""}${diagram?`<img class="diag" src="${esc(src(p,diagram))}" alt="${esc(UI.diag+title)}">`+flowOf(flow,"alt"):flowOf(flow,"")}</div></section>`
+`<section class="band" style="padding-top:0"><div class="wrap cols"><article class="story2">${story}</article><aside class="meta"><h3>${UI.tools}</h3>${chips(p.tech)}${has(skl)?`<h3>${UI.skills}</h3>${chips(skl)}`:""}${T(p,"my_role")?`<h3>${UI.role}</h3><p>${esc(T(p,"my_role"))}</p>`:""}${links?`<h3>${UI.links}</h3><p>${links}</p>`:""}</aside></div></section>`
+shots
+`<nav class="band pn" aria-label="${UI.morep}"><div class="wrap"><a href="#${esc(pr.slug)}"><span>${UI.prev}</span>${esc(T(pr,"title"))}</a><a href="#${esc(nx.slug)}"><span>${UI.nextp}</span>${esc(T(nx,"title"))}</a></div></nav>`;
}

const home=document.getElementById("home"),pv=document.getElementById("pv");

// Screenshot viewer: shapes each tile by the picture's proportions, opens the full picture on click
const lb=document.getElementById("lb"),lbi=document.getElementById("lbimg"),lbc=document.getElementById("lbcap");let lastFocus=null;
const closeLb=()=>{lb.hidden=true;lbi.removeAttribute("src");document.body.style.overflow="";if(lastFocus)lastFocus.focus()};
const shape=im=>{const r=im.naturalWidth/im.naturalHeight,fig=im.closest("figure");if(!fig||!r)return;fig.classList.add(r>3.5?"xwide":r>1.6?"wide":r<.8?"tall":"std")};
pv.addEventListener("click",e=>{const b=e.target.closest(".shot");if(!b)return;lastFocus=b;lbi.src=b.dataset.src;lbi.alt=b.dataset.cap||"";lbc.textContent=b.dataset.cap||"";lb.hidden=false;document.body.style.overflow="hidden";lb.querySelector(".lbx").focus()});
lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".lbx"))closeLb()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!lb.hidden)closeLb()});

function show(){
if(!lb.hidden)closeLb();
let h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
const p=P.find(x=>x.slug===h);
document.querySelectorAll("#home .lsw").forEach(a=>a.href=other());
if(p){pv.innerHTML=page(p);home.hidden=true;pv.hidden=false;document.title=T(p,"title")+" | "+UI.title;window.scrollTo(0,0);pv.querySelectorAll(".shot img").forEach(im=>{if(im.complete&&im.naturalWidth)shape(im);else im.addEventListener("load",()=>shape(im))})}
else{pv.hidden=true;pv.innerHTML="";home.hidden=false;document.title=UI.title;const el=h&&document.getElementById(h);if(el)el.scrollIntoView()}
}
addEventListener("hashchange",show);
show();
}

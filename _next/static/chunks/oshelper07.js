(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98549,e=>{e.v(t=>Promise.all(["static/chunks/37bba9_8pspz4.js"].map(t=>e.l(t))).then(()=>t(73517)))},11022,e=>{"use strict";var t=e.i(43476),r=e.i(71645),a=e.i(15508);e.s(["f",0,function({src:e,icon:n,alt:l="",className:s="",iconProps:o,priority:i=!1}){let[d,u]=(0,r.useState)(null);return e&&d!==e?(0,t.jsx)("img",{src:e,alt:l,loading:i?"eager":"lazy",decoding:"async",referrerPolicy:"no-referrer",onError:()=>u(e),className:`object-contain ${s}`}):(0,t.jsx)(a.f,{name:n,"aria-hidden":!0,...o})}])},84442,e=>{"use strict";var t=e.i(43476),r=e.i(89664),a=e.i(56420);let n={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};n.node;let l=(0,a.f)(n);var s=e.i(67927),o=e.i(68109);let i={name:"layout-grid",size:24,node:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]};i.node;let d=(0,a.f)(i),u={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};u.node;let c=(0,a.f)(u);var f=e.i(75387);let h={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};h.node;let p=(0,a.f)(h);var m=e.i(99738),x=e.i(1279),y=e.i(63676),b=e.i(22016),g=e.i(18566),v=e.i(71645),j=e.i(74721),k=e.i(68840),M=e.i(86844),P=e.i(66677),_=e.i(8133),N=e.i(15508),w=e.i(11022);function C({className:e=""}){return(0,t.jsxs)("span",{className:`flex items-center gap-2 ${e}`,children:[(0,t.jsxs)("svg",{viewBox:"0 0 32 32",className:"size-8","aria-hidden":!0,children:[(0,t.jsx)("rect",{width:"32",height:"32",rx:"9",className:"fill-brand"}),(0,t.jsx)("path",{d:"M7.5 16.2 16 8.5l8.5 7.7",fill:"none",stroke:"#fff",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"}),(0,t.jsx)("path",{d:"M11 17.5V23h10v-5.5",fill:"none",stroke:"#fff",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,t.jsx)("span",{className:"text-[22px] font-extrabold tracking-tight",children:"Оселя"})]})}function O(){let e=(0,g.useRouter)(),[r,a]=(0,v.useState)(""),[n,l]=(0,v.useState)(!1),s=(0,v.useRef)(null),o=r.trim().length>=2?(0,P.f)(r,5):[],i=n&&r.trim().length>=2;return(0,v.useEffect)(()=>{let e=e=>{s.current?.contains(e.target)||l(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]),(0,t.jsxs)("form",{ref:s,role:"search",onSubmit:t=>{let a;t.preventDefault(),(a=r.trim())&&(l(!1),e.push(`/search/?q=${encodeURIComponent(a)}`))},className:"relative order-4 flex h-11 min-w-0 grow basis-full items-center rounded-xl border border-line bg-paper pl-4 transition-colors focus-within:border-brand focus-within:bg-surface md:order-none md:basis-0",children:[(0,t.jsx)(p,{className:"size-5 shrink-0 text-muted","aria-hidden":!0}),(0,t.jsx)("input",{type:"search",name:"q",value:r,onChange:e=>a(e.target.value),onFocus:()=>l(!0),autoComplete:"off",placeholder:"Шукайте товар, бренд або артикул","aria-label":"Пошук товарів",className:"h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] outline-none placeholder:text-muted"}),(0,t.jsx)("button",{type:"submit",className:"mr-1 hidden h-9 rounded-lg bg-ink px-4 text-sm font-semibold text-white hover:bg-ink/85 sm:block",children:"Знайти"}),i&&(0,t.jsx)("div",{className:"absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-line bg-surface shadow-lg",children:0===o.length?(0,t.jsx)("p",{className:"px-4 py-3 text-sm text-muted",children:"Нічого не знайдено. Спробуйте інший запит або запитайте помічника."}):(0,t.jsxs)("ul",{children:[o.map(e=>(0,t.jsx)("li",{children:(0,t.jsxs)(b.default,{href:`/product/${e.id}/`,onClick:()=>l(!1),className:"flex items-center gap-3 px-4 py-2.5 hover:bg-sand",children:[(0,t.jsx)("span",{className:`grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg ${e.image?"bg-white ring-1 ring-line":"bg-sand"}`,children:(0,t.jsx)(w.f,{src:e.image,icon:e.icon,className:"size-full p-0.5",iconProps:{className:"size-5 text-ink/40"}})}),(0,t.jsx)("span",{className:"min-w-0 flex-1 truncate text-sm",children:e.name}),(0,t.jsxs)("span",{className:"shrink-0 text-sm font-bold",children:[(0,M.i)(e.price)," ₴"]})]})},e.id)),(0,t.jsx)("li",{className:"border-t border-line",children:(0,t.jsxs)("button",{type:"submit",className:"w-full px-4 py-2.5 text-left text-sm font-semibold text-brand hover:bg-sand",children:["Усі результати за запитом «",r.trim(),"»"]})})]})})]})}function T({href:e,label:r,icon:a,count:n=0}){return(0,t.jsxs)(b.default,{href:e,className:"flex min-w-11 flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:bg-sand hover:text-ink",children:[(0,t.jsxs)("span",{className:"relative text-ink",children:[a,n>0&&(0,t.jsx)("span",{className:"absolute -right-2 -top-2 grid min-w-4.5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold leading-4.5 text-white",children:n})]}),(0,t.jsx)("span",{className:"hidden sm:block",children:r}),(0,t.jsx)("span",{className:"sr-only sm:hidden",children:r})]})}e.s(["SiteHeader",0,function(){let{priceMode:e,setPriceMode:a,cartCount:n,favorites:i,city:u,setCity:h,profile:p}=(0,_.G)(),[M,P]=(0,v.useState)(!1),[w,z]=(0,v.useState)(!1),S=(0,g.usePathname)(),[R,F]=(0,v.useState)(S);return R!==S&&(F(S),P(!1),z(!1)),(0,v.useEffect)(()=>{if(!M&&!w)return;let e=e=>{"Escape"===e.key&&(P(!1),z(!1))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[M,w]),(0,t.jsxs)("header",{className:"sticky top-0 z-40 border-b border-line bg-surface",children:[(0,t.jsx)("div",{className:"border-b border-line bg-paper text-[13px] text-muted",children:(0,t.jsxs)("div",{className:"mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-5",children:[(0,t.jsxs)("div",{className:"relative",children:[(0,t.jsxs)("button",{type:"button","aria-expanded":w,onClick:()=>z(e=>!e),className:"flex items-center gap-1 text-ink hover:text-brand",children:[(0,t.jsx)(c,{className:"size-3.5","aria-hidden":!0}),u,(0,t.jsx)(l,{className:"size-3.5","aria-hidden":!0})]}),w&&(0,t.jsx)("ul",{className:"absolute left-0 top-full z-50 mt-2 w-52 rounded-xl border border-line bg-surface p-1.5 text-sm text-ink shadow-lg",children:k.f.map(e=>(0,t.jsx)("li",{children:(0,t.jsxs)("button",{type:"button",onClick:()=>{h(e),z(!1)},className:"flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left hover:bg-sand",children:[e,e===u&&(0,t.jsx)(r.f,{className:"size-4 text-brand","aria-hidden":!0})]})},e))})]}),(0,t.jsxs)("nav",{className:"hidden items-center gap-5 md:flex","aria-label":"Службове меню",children:[(0,t.jsx)(b.default,{href:"/#delivery",className:"hover:text-ink",children:"Доставка і оплата"}),(0,t.jsx)(b.default,{href:"/business/",className:"hover:text-ink",children:"Для бізнесу"}),(0,t.jsx)("span",{className:"rounded-md bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand",children:"Демо-версія"})]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("a",{href:"tel:0800000000",className:"hidden items-center gap-1.5 hover:text-ink lg:flex",children:[(0,t.jsx)(f.f,{className:"size-3.5","aria-hidden":!0}),"0 800 000 000"]}),(0,t.jsx)("div",{className:"flex rounded-full bg-sand p-0.5",ref:node=>{if(node){(() => {
  const price = document.querySelector('header [aria-label="Режим цін"]');
  if (!price || document.getElementById('oselia-themes')) return;
  const palettes = [
    ['clay','Теракота','#c2502f','#a3401f','#f8ebe4','#faf8f4','#f2ede5','#e6e0d6','#1d2126','#69707a','#c2502f'],
    ['blue','Синя','#17478c','#103669','#e3efff','#f5f7fa','#e9eff7','#d7e1ee','#102a43','#55697c','#ff8a00'],
    ['green','Зелена','#087f5b','#064e3b','#dcf4eb','#f6f8f7','#e5efe9','#d5e4dc','#12382e','#526961','#ff9500'],
    ['graphite','Графіт','#343a42','#15181c','#e6e9ed','#f5f5f5','#ebedef','#dcdfe3','#20252b','#606772','#ff7900']
  ];
  const style = document.createElement('style');
  style.textContent = `
    #oselia-themes{display:flex;align-items:center;gap:2px;color:var(--color-ink)}
    #oselia-themes span{font-size:12px;font-weight:600;margin-right:6px;min-width:64px;text-align:right}
    #oselia-themes button{width:26px;height:30px;display:grid;place-items:center;cursor:pointer;border-radius:50%;padding:0}
    #oselia-themes button::before{content:"";width:18px;height:18px;border-radius:50%;background:var(--swatch);display:grid;place-items:center;color:white;font:bold 12px/1 sans-serif}
    #oselia-themes button[aria-pressed=true]::before{content:"✓";box-shadow:0 0 0 2px white,0 0 0 3px var(--color-ink)}
    #oselia-themes button:hover::before{transform:scale(1.08)}
    @media(max-width:1199px){#oselia-themes span{display:none}header div:has(>#oselia-themes){gap:8px}}
    @media(max-width:1099px){header div:has(>#oselia-themes)>a[href^="tel:"]{display:none}}
    @media(max-width:900px){header nav[aria-label="Службове меню"]>span{display:none}}
    @media(max-width:600px){
      header>div:first-child>div:has(#oselia-themes){padding-inline:9px;gap:4px;height:40px}
      header div:has(>#oselia-themes){gap:5px}
      header [aria-label="Режим цін"] button{padding-inline:7px;font-size:12px}
      #oselia-themes{gap:0}
      header>div:first-child button[aria-expanded]{max-width:calc(100vw - 244px);overflow:hidden;white-space:nowrap}
    }
    @media(max-width:359px){#oselia-themes button{width:23px}#oselia-themes button::before{width:16px;height:16px}header [aria-label="Режим цін"] button{padding-inline:5px}}
    html[data-oselia-theme] :is(button,a).bg-brand:not(header *):not(.bg-ok){background-color:var(--oselia-accent);color:#17212c}
    html[data-oselia-theme] :is(button,a).bg-brand:not(header *):hover{filter:brightness(.94)}
    html[data-oselia-theme] main>section:first-child>div.bg-brand-soft:has(>h1){background:linear-gradient(100deg,var(--color-brand-soft) 35%,#fae7da 75%)}
    html[data-oselia-theme] main>section:first-child>div.bg-brand-soft>h1{color:var(--color-brand)}
    @media(max-width:699px){html[data-oselia-theme] main>section:first-child>div.bg-brand-soft:has(>h1){background:linear-gradient(var(--color-brand-soft) 36%,#fae7da 72%)}}
    html[data-oselia-corners="compact"] main {
      --radius-3xl:10px; --radius-2xl:6px; --radius-xl:5px; --radius-lg:4px; --radius-md:3px;
    }
    #oselia-corners{display:flex;gap:2px;padding:2px;border-radius:8px;background:var(--color-sand);color:var(--color-ink)}
    #oselia-corners button{display:grid;place-items:center;cursor:pointer;width:28px;height:26px;border-radius:6px}
    #oselia-corners button::before{content:"";width:15px;height:15px;border:2px solid currentColor;border-radius:2px}
    #oselia-corners button[value=round]::before{border-radius:6px}
    #oselia-corners button[aria-pressed=true]{color:white;background:var(--color-ink)}
    #oselia-corners button:hover{box-shadow:inset 0 0 0 1px var(--color-muted)}
    @media(max-width:1260px){#oselia-themes span{display:none}}
    @media(max-width:1170px){header div:has(>#oselia-themes)>a[href^="tel:"]{display:none}}
    @media(max-width:960px){header nav[aria-label="Службове меню"]>span{display:none}}
    @media(max-width:820px){header nav[aria-label="Службове меню"]{display:none}}
    @media(max-width:600px){
      header>div:first-child button[aria-expanded]{max-width:calc(100vw - 303px)}
      #oselia-corners button{width:24px}
      header div:has(>#oselia-themes){gap:4px}
    }
    @media(max-width:374px){
      header>div:first-child>div:has(#oselia-themes){padding-inline:5px}
      header>div:first-child button[aria-expanded]{max-width:calc(100vw - 270px)}
      header [aria-label="Режим цін"] button{padding-inline:4px}
      #oselia-themes button{width:22px}
      #oselia-themes button::before{width:15px;height:15px}
    }

    #ose-preview{display:flex;align-items:center;gap:5px;justify-content:center;height:28px;min-width:29px;padding:0 8px;border-radius:7px;font-size:12px;font-weight:600;background:var(--color-sand);color:var(--color-ink);cursor:pointer}
    #ose-preview[aria-pressed=true]{background:var(--color-ink);color:white}
    #ose-preview[aria-pressed=true] svg{color:#ff9a44}
    @media(max-width:1370px){#ose-preview span{display:none}#ose-preview{padding:0 5px}}
    @media(max-width:1280px){header div:has(>#ose-preview)>a[href^="tel:"]{display:none}}
    @media(max-width:1000px){header nav[aria-label="Службове меню"]>span{display:none}}
    @media(max-width:870px){header nav[aria-label="Службове меню"]{display:none}}
    @media(max-width:425px){header>div:first-child button[aria-expanded]{max-width:calc(100vw - 326px)}}
    @media(max-width:375px){header>div:first-child button[aria-expanded]{max-width:calc(100vw - 294px)}#oselia-themes button{width:21px}header div:has(>#ose-preview){gap:2px}header [aria-label="Режим цін"] button{padding-inline:4px}}
    .ose-specs{display:none;margin:0;font-size:12px;line-height:17px;color:var(--color-muted);background:var(--color-surface)}
    .ose-specs dt,.ose-specs dd{margin:0;overflow-wrap:anywhere}
    .ose-specs dd{text-align:right;color:var(--color-ink);font-weight:600}
    .ose-specs::before{content:'';grid-column:1/-1;border-top:1px solid var(--color-line);margin-bottom:5px}
    @media(hover:hover) and (pointer:fine) and (min-width:700px){
      html[data-preview] main article.group:has(>.ose-specs){transition:transform .18s,filter .18s}
      html[data-preview] main article.group:has(>.ose-specs):is(:hover,:has(:focus-visible)){
        transform:translateY(-3px) scale(1.014);z-index:23;box-shadow:none;filter:drop-shadow(0 6px 13px #16233930);border-bottom-left-radius:0;border-bottom-right-radius:0
      }
      html[data-preview] article.group:is(:hover,:has(:focus-visible))>.ose-specs{
        position:absolute;top:calc(100% - 2px);left:-1px;right:-1px;display:grid;grid-template-columns:auto 1fr;gap:5px 10px;padding:0 16px 14px;border:1px solid var(--color-line);border-top:0;border-radius:0 0 var(--radius-2xl) var(--radius-2xl);animation:ose-open .18s ease-out;transform-origin:top
      }
      html[data-preview] article.group>div:first-child::before,html[data-preview] article.group>div:first-child img,html[data-preview] article.group>div:first-child>span:first-child>span{transition:transform .32s ease}
      html[data-preview] article.group:is(:hover,:has(:focus-visible))>div:first-child::before,html[data-preview] article.group:is(:hover,:has(:focus-visible))>div:first-child img,html[data-preview] article.group:is(:hover,:has(:focus-visible))>div:first-child>span:first-child>span{transform:scale(1.075)}
      @keyframes ose-open{from{transform:scaleY(.85);opacity:.45}}
    }
    @media(hover:none),(pointer:coarse),(max-width:699px){
      html[data-preview] article.group>.ose-specs{display:grid;gap:3px;margin-top:10px}
      .ose-specs dd{text-align:left;margin-bottom:3px}
    }
    @media(prefers-reduced-motion:reduce){html[data-preview] article.group,html[data-preview] article.group *,html[data-preview] article.group>div:first-child::before{transition:none!important;animation:none!important}}
  `;
  document.head.append(style);
  const group = document.createElement('div');
  group.id='oselia-themes';
  group.setAttribute('role','group');
  group.setAttribute('aria-label','Тема демоверсії');
  const label = document.createElement('span');
  group.append(label);
  const key='oselia.demo.theme.v2';
  const fields=['brand','brand-dark','brand-soft','paper','sand','line','ink','muted'];
  function apply(p) {
    const root=document.documentElement;
    const original=p[0]==='clay';
    if(original) delete root.dataset.oseliaTheme;
    else root.dataset.oseliaTheme=p[0];
    fields.forEach((field,i)=>root.style.setProperty('--color-'+field,original?'':p[i+2]));
    root.style.setProperty('--oselia-accent',original?'':p[10]);
    label.textContent=p[1];
    for(const btn of group.querySelectorAll('button')) btn.setAttribute('aria-pressed',String(btn.value===p[0]));
  }
  for(const p of palettes){
    const btn=document.createElement('button');
    btn.type='button';
    btn.value=p[0];
    btn.title='Тема · '+p[1];
    btn.setAttribute('aria-label',btn.title);
    btn.style.setProperty('--swatch',p[2]);
    btn.onclick=()=>{apply(p);try{localStorage.setItem(key,p[0])}catch{}};
    group.append(btn);
  }
  let saved;
  try{saved=localStorage.getItem(key)}catch{}
  apply(palettes.find(p=>p[0]===saved)||palettes[3]);
  const corners=document.createElement('div');
  corners.id='oselia-corners';
  corners.setAttribute('role','group');
  corners.setAttribute('aria-label','Форма кутів');
  const cornersKey='oselia.demo.corners';
  function setCorners(value) {
    document.documentElement.dataset.oseliaCorners=value;
    for (const button of corners.children) button.setAttribute('aria-pressed',String(button.value===value));
  }
  for(const [value,title] of [['round','Заокруглені кути'],['compact','Більш прямі кути']]) {
    const button=document.createElement('button');
    button.type='button';
    button.value=value;
    button.title=title;
    button.setAttribute('aria-label',title);
    button.onclick=()=>{setCorners(value);try{localStorage.setItem(cornersKey,value)}catch{}};
    corners.append(button);
  }
  let shape;
  try{shape=localStorage.getItem(cornersKey)}catch{}
  setCorners(shape==='compact'?'compact':'round');
  const preview=document.createElement('button');
  preview.id='ose-preview';
  preview.type='button';
  preview.setAttribute('aria-label','Характеристики товарів');
  preview.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M7 12h6M7 16h9"/></svg><span>Деталі</span>';
  const previewKey='oselia.demo.preview';
  function updateCard(card){
    const href=card.querySelector('h3 a')?.getAttribute('href')||'';
    const id=Number(href.match(/\/product\/(\d+)\/?$/)?.[1]);
    const previous=card.querySelector(':scope > .ose-specs');
    if(previous && previous.dataset.sku===String(id))return;
    previous?.remove();
    const rows=j.q(String(id))?.specs?.slice(0,3);
    if(!rows?.length)return;
    const dl=document.createElement('dl');
    dl.className='ose-specs';
    dl.dataset.sku=String(id);
    for(const [name,value] of rows){
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=name;
      dd.textContent=value;
      dl.append(dt,dd);
    }
    card.append(dl);
  }
  const observer=new MutationObserver(records=>{
    for(const record of records)for(const node of record.addedNodes){
      if(node.nodeType!==1||node.matches('.ose-specs'))continue;
      if(node.matches('article.group'))updateCard(node);
      else node.querySelectorAll('main article.group').forEach(updateCard);
    }
  });
  function setPreview(enabled){
    document.documentElement.toggleAttribute('data-preview',enabled);
    preview.setAttribute('aria-pressed',String(enabled));
    preview.title=enabled?'Приховати характеристики':'Показати характеристики';
    observer.disconnect();
    if(enabled){
      document.querySelectorAll('main article.group').forEach(updateCard);
      observer.observe(document.body,{childList:true,subtree:true});
    }
  }
  preview.onclick=()=>{
    const enabled=preview.getAttribute('aria-pressed')!=='true';
    setPreview(enabled);
    try{localStorage.setItem(previewKey,String(enabled))}catch{}
  };
  let chosen;
  try{chosen=localStorage.getItem(previewKey)}catch{}
  setPreview(chosen==null?matchMedia('(hover:hover) and (pointer:fine) and (min-width:700px)').matches:chosen==='true');
  price.before(group,corners,preview);
  const photoModes=document.createElement('div');
  photoModes.id='ose-photo-modes';
  photoModes.setAttribute('role','group');
  photoModes.setAttribute('aria-label','Перегляд фото товару');
  preview.after(photoModes);
  const photoKey='oselia.photoMode';
  const photoCSS=document.createElement('style');
  photoCSS.textContent=`
  #ose-photo-modes{display:flex;gap:2px;padding:2px;background:var(--color-sand);border-radius:8px}
  #ose-photo-modes button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:28px;height:26px;padding:0 7px;border-radius:6px;color:var(--color-ink);font-size:12px;font-weight:600;cursor:pointer}
  #ose-photo-modes button[aria-pressed=true]{color:white;background:var(--color-ink)}
  #ose-photo-modes button[aria-pressed=true] svg{color:#ff9933}
  @media(max-width:1535px){#ose-photo-modes span{display:none}#ose-photo-modes button{padding:0 5px}}
  @media(max-width:1439px){header #oselia-themes span{display:none}}
  @media(max-width:1300px){header div:has(>#ose-photo-modes)>a[href^="tel:"]{display:none}}
  @media(max-width:1080px){header nav[aria-label="Службове меню"]>span{display:none}}
  @media(max-width:940px){header nav[aria-label="Службове меню"]{display:none}}
  @media(max-width:540px){
    #ose-photo-modes{display:none}
    body:has(.ose-viewer) #ose-photo-modes{display:flex;position:absolute;top:40px;left:50%;transform:translateX(-50%)}
    body:has(.ose-viewer) #ose-photo-modes span{display:inline}
    body:has(.ose-viewer) header>div:first-child{padding-bottom:34px}
  }
  .ose-layout>div{min-width:0}
  @media(min-width:1024px){main .ose-layout{grid-template-columns:minmax(0,44fr) minmax(0,56fr)}}
  .ose-layout .ose-viewer{width:100%;aspect-ratio:1;max-height:74dvh;grid-template: minmax(0,1fr)/minmax(0,1fr);cursor:zoom-in;touch-action:pan-y;background-color:white}
  .ose-viewer>img,.ose-viewer+div button>img{position:absolute;inset:0;height:100%;width:100%;object-fit:contain;object-position:center}
  .ose-viewer+div button{position:relative}
  .ose-viewer>img{padding:10px}
  .ose-viewer:after{content:"⤢";position:absolute;right:12px;bottom:12px;border-radius:50%;width:34px;height:34px;display:grid;place-items:center;background:#fff;color:#20252b;box-shadow:0 1px 8px #0002;font:22px/1 system-ui;pointer-events:none}
  html[data-photo=zoom] .ose-viewer:after{content:"+"}
  .ose-viewer>img,.ose-viewer[data-demo-photo]::before,.ose-viewer>span.absolute{transition:transform .18s ease;transform-origin:var(--ox,50%) var(--oy,50%)}
  .ose-viewer.ose-zoom{cursor:zoom-out}
  .ose-viewer.ose-zoom>img,.ose-viewer.ose-zoom[data-demo-photo]::before,.ose-viewer.ose-zoom>span.absolute{transform:scale(2.15)}
  .ose-viewer.ose-zoom:after{content:"−"!important}
  .ose-layout .ose-viewer[data-demo-photo]::before,.ose-stage>.ose-viewer[data-demo-photo]::before{position:absolute!important;inset:0!important;margin:auto!important;width:min(92%,68dvh)!important;height:auto!important;aspect-ratio:1!important;translate:none!important}
  html:has(dialog.ose-lightbox[open]){overflow:hidden}
  dialog.ose-lightbox{position:fixed;margin:auto;padding:0;border:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#15191f;color:white}
  dialog.ose-lightbox::backdrop{background:#15191f}
  @media(max-width:767.98px){.fixed>button[aria-expanded].rounded-full.bg-ink:has(>svg.lucide-sparkles){width:48px;height:48px;justify-content:center;gap:0;padding:0;font-size:0}}
  .ose-lightbox[open]{display:grid;grid-template-columns:minmax(0,1fr);overflow:hidden;grid-template-rows:56px minmax(0,1fr) 52px}
  .ose-lightbox>*,.ose-lightbox header strong{min-width:0}
  .ose-lightbox header button{flex:none}
  .ose-lightbox header{display:flex;align-items:center;padding:0 14px;gap:14px;background:#15191f;color:white}
  .ose-lightbox strong{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}
  .ose-lightbox button{border:0;border-radius:50%;width:40px;height:40px;background:#292f36;color:white;font-size:26px;cursor:pointer;line-height:1}
  .ose-lightbox button:hover{background:#454d57}
  .ose-lightbox .ose-stage{display:grid;place-items:center;grid-template:minmax(0,1fr)/minmax(0,1fr);background:white;overflow:hidden;touch-action:pan-y pinch-zoom}
  .ose-lightbox .ose-stage{position:relative;user-select:none;-webkit-user-select:none}
  .ose-stage[data-many]{cursor:grab}
  .ose-stage[data-many]:active{cursor:grabbing}
  .ose-lightbox .ose-stage button{
    position:absolute;top:calc(50% - 2px);transform:translateY(-50%);z-index:3;
    width:clamp(46px,4vw,56px);height:clamp(46px,4vw,56px);padding:0;display:grid;place-items:center;
    background:linear-gradient(145deg,rgba(255,255,255,.82),rgba(198,215,231,.54));color:#293a48;
    -webkit-backdrop-filter:blur(16px) saturate(135%);backdrop-filter:blur(16px) saturate(135%);
    border:1px solid #ffffffd9;box-shadow:inset 0 1px 1px #ffffffcc,0 0 0 1px #364c601c,0 4px 16px #19344a26;
    transition:background-color .18s,box-shadow .18s
  }
  .ose-stage button:first-of-type{left:clamp(12px,3vw,32px)}
  .ose-stage button:last-of-type{right:clamp(12px,3vw,32px)}
  .ose-stage button svg{display:block;pointer-events:none}
  .ose-lightbox .ose-stage button:is(:hover,:focus-visible){background-color:#fff9;box-shadow:0 0 0 1px #364c6030,0 5px 18px #19344a38}
  .ose-lightbox .ose-stage button:focus-visible{outline:2px solid #ff8000;outline-offset:3px}
  .ose-lightbox .ose-stage button[hidden]{display:none}
  .ose-stage>img{width:100%;height:100%;min-width:0;min-height:0;object-fit:contain;object-position:center}
  .ose-stage>.ose-viewer{width:min(96vw,calc(100dvh - 108px));aspect-ratio:1;max-height:none;cursor:default}
  .ose-stage>.ose-viewer:after{display:none}
  dialog.ose-lightbox .ose-stage>.ose-viewer[data-demo-photo]::before{width:96%!important}
  .ose-lightbox nav{display:flex;align-items:center;justify-content:center;gap:24px;font-size:14px}
  .ose-lightbox button[hidden]{display:none}
  @media(prefers-reduced-motion:reduce){.ose-viewer>*{transition:none}}
  `;
  document.head.append(photoCSS);
  let currentPhoto;
  function mode(value){
    currentPhoto?.classList.remove('ose-zoom');
    document.documentElement.dataset.photo=value;
    for(const b of photoModes.children)b.setAttribute('aria-pressed',String(b.value===value));
  }
  for(const [value,name,icon] of [['zoom','Зум','<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>'],['gallery','Галерея','<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>']]){
    const btn=document.createElement('button');
    btn.type='button';btn.value=value;btn.title=value==='zoom'?'Збільшення під курсором':'Галерея на весь екран';
    btn.setAttribute('aria-label',btn.title);
    btn.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" aria-hidden="true">'+icon+'</svg><span>'+name+'</span>';
    btn.onclick=()=>{mode(value);try{localStorage.setItem(photoKey,value)}catch{}};
    photoModes.append(btn);
  }
  let selected;
  try{selected=localStorage.getItem(photoKey)}catch{}
  mode(selected==='zoom'?'zoom':'gallery');
  function showGallery(frame){
    const thumbs=Array.from(frame.parentElement.querySelectorAll('button[aria-label^="Фото "]'));
    let index=Math.max(0,thumbs.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    const total=Math.max(1,thumbs.length);
    const dialog=document.createElement('dialog');
    dialog.className='ose-lightbox';
    dialog.setAttribute('aria-label','Галерея товару');
    dialog.innerHTML='<header><strong></strong><button aria-label="Закрити галерею">×</button></header><div class="ose-stage"></div><nav><button aria-label="Попереднє фото"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 5 8.5 12 15.5 19"/></svg></button><span aria-live="polite"></span><button aria-label="Наступне фото"><svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 5 15.5 12 8.5 19"/></svg></button></nav>';
    const title=document.querySelector('main h1')?.textContent||'Фото товару';
    dialog.querySelector('strong').textContent=title;
    const stage=dialog.querySelector('.ose-stage');
    const [close,prev,next]=dialog.querySelectorAll('button');
    prev.hidden=next.hidden=total===1;
    function draw(step){
      index=(index+total+step)%total;
      const src=thumbs[index]?.querySelector('img')?.src||frame.querySelector('img')?.src;
      const item=src?new Image():frame.cloneNode(true);
      if(src){item.alt=title;item.referrerPolicy='no-referrer';item.src=src}
      else{item.removeAttribute('role');item.removeAttribute('tabindex');item.querySelectorAll('button').forEach(b=>b.remove())}
      if(stage.firstElementChild)stage.firstElementChild.replaceWith(item);else stage.append(item,prev,next);
      dialog.querySelector('nav span').textContent=(index+1)+' / '+total;
    }
    close.onclick=()=>dialog.close();
    prev.onclick=()=>draw(-1);
    next.onclick=()=>draw(1);
    dialog.onkeydown=e=>{if(e.key==='ArrowRight')draw(1);if(e.key==='ArrowLeft')draw(-1)};
    let start;
    stage.toggleAttribute('data-many',total>1);
    stage.ondragstart=e=>e.preventDefault();
    let drag=null;
    stage.onpointerdown=e=>{
      if(total<2||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return;
      drag={x:e.clientX,y:e.clientY};
      stage.setPointerCapture(e.pointerId);
    };
    stage.onlostpointercapture=stage.onpointercancel=()=>{drag=null};
    stage.onpointerup=e=>{
      if(!drag||e.pointerType!=='mouse')return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag=null;
      if(Math.abs(dx)>=40&&Math.abs(dx)>Math.abs(dy))draw(dx<0?1:-1);
    };
    stage.ontouchstart=e=>{start=!e.target.closest("button")&&e.touches.length===1?e.touches[0].clientX:null};
    stage.ontouchend=e=>{if(start!=null){const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>50)draw(delta<0?1:-1)}start=null};
    const token=Date.now();
    const onBack=()=>{if(dialog.open)dialog.close()};
    dialog.onclose=()=>{
      window.removeEventListener('popstate',onBack);
      if(history.state?.oseGallery===token)history.back();
      dialog.remove();if(frame.isConnected){thumbs[index]?.click();frame.focus({preventScroll:true})}};
    document.body.append(dialog);draw(0);dialog.showModal();
    history.pushState({...history.state,oseGallery:token},'',location.href);
    window.addEventListener('popstate',onBack,{once:true});
  }
  function bindPhoto(){
    const layout=document.querySelector('main > div.grid.gap-6.mt-4');
    const frame=layout?.querySelector(':scope > div:first-child > div.relative.grid.overflow-hidden');
    if(!frame||frame===currentPhoto)return;
    currentPhoto=frame;
    layout.classList.add('ose-layout');
    frame.classList.add('ose-viewer');
    frame.tabIndex=0;
    frame.setAttribute('role','button');
    frame.setAttribute('aria-label','Переглянути фото товару');
    const zoom=()=>document.documentElement.dataset.photo==='zoom';
    function origin(e){
      const box=frame.getBoundingClientRect();
      frame.style.setProperty('--ox',((e.clientX-box.left)/box.width*100)+'%');
      frame.style.setProperty('--oy',((e.clientY-box.top)/box.height*100)+'%');
    }
    frame.onpointermove=e=>{if(zoom()&&e.pointerType==='mouse'){origin(e);frame.classList.add('ose-zoom')}};
    frame.onpointerleave=e=>{if(e.pointerType==='mouse')frame.classList.remove('ose-zoom')};
    frame.onblur=()=>frame.classList.remove('ose-zoom');
    frame.onclick=e=>{
      if(!zoom()){showGallery(frame);return}
      if(e.detail)origin(e);
      else{frame.style.setProperty('--ox','50%');frame.style.setProperty('--oy','50%')}
      frame.classList.toggle('ose-zoom');
    };
    frame.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();frame.click()}if(e.key==='Escape')frame.classList.remove('ose-zoom')};
  }
  bindPhoto();
  new MutationObserver(bindPhoto).observe(document.body,{childList:true,subtree:true});

})();}},role:"group","aria-label":"Режим цін",children:["retail","wholesale"].map(r=>(0,t.jsx)("button",{type:"button","aria-pressed":e===r,onClick:()=>a(r),className:`rounded-full px-3 py-0.5 font-semibold transition-colors ${e===r?"bg-ink text-white":"text-muted hover:text-ink"}`,children:"retail"===r?"Роздріб":"Опт"},r))})]})]})}),(0,t.jsxs)("div",{className:"mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 md:flex-nowrap md:gap-5",children:[(0,t.jsx)(b.default,{href:"/",className:"shrink-0","aria-label":"Оселя — на головну",children:(0,t.jsx)(C,{})}),(0,t.jsxs)("button",{type:"button","aria-expanded":M,"aria-controls":"catalog-panel",onClick:()=>P(e=>!e),className:"order-3 flex h-11 shrink-0 items-center gap-2 rounded-xl bg-brand px-4 font-semibold text-white transition-colors hover:bg-brand-dark md:order-none",children:[M?(0,t.jsx)(y.X,{className:"size-5","aria-hidden":!0}):(0,t.jsx)(d,{className:"size-5","aria-hidden":!0}),(0,t.jsx)("span",{className:"hidden sm:inline",children:"Каталог"})]}),(0,t.jsx)(O,{}),(0,t.jsxs)("nav",{className:"ml-auto flex shrink-0 items-center gap-1 md:ml-0","aria-label":"Особисте меню",children:[(0,t.jsx)(T,{href:"/favorites/",label:"Обране",count:i.length,icon:(0,t.jsx)(o.f,{className:"size-5.5","aria-hidden":!0})}),(0,t.jsx)(T,{href:"/account/",label:"guest"===p?"Увійти":"Кабінет",icon:(0,t.jsx)(x.f,{className:"size-5.5","aria-hidden":!0})}),(0,t.jsx)(T,{href:"/cart/",label:"Кошик",count:n,icon:(0,t.jsx)(m.f,{className:"size-5.5","aria-hidden":!0})})]})]}),M&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{type:"button","aria-label":"Закрити каталог",onClick:()=>P(!1),className:"absolute inset-x-0 top-full h-screen cursor-default bg-ink/30"}),(0,t.jsx)("div",{id:"catalog-panel",className:"absolute inset-x-0 top-full max-h-[75vh] overflow-y-auto border-b border-line bg-surface shadow-lg",children:(0,t.jsx)("div",{className:"mx-auto grid max-w-7xl gap-x-8 gap-y-6 px-4 py-6 sm:grid-cols-2 lg:grid-cols-4",children:j.o.map(e=>(0,t.jsxs)("div",{children:[(0,t.jsxs)(b.default,{href:`/catalog/${e.slug}/`,className:"group flex items-center gap-2.5 font-semibold hover:text-brand",children:[(0,t.jsx)(N.f,{name:e.icon,className:"size-5 text-brand","aria-hidden":!0}),e.name,(0,t.jsx)(s.f,{className:"size-4 text-muted transition-transform group-hover:translate-x-0.5","aria-hidden":!0})]}),(0,t.jsx)("ul",{className:"mt-2 space-y-1.5 pl-7.5 text-sm text-muted",children:e.children.map(r=>(0,t.jsx)("li",{children:(0,t.jsx)(b.default,{href:`/catalog/${e.slug}/`,className:"hover:text-ink",children:r})},r))})]},e.slug))})})]})]})}],84442)},89664,99738,15508,e=>{"use strict";var t=e.i(56420);let r={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};r.node;let a=(0,t.f)(r);e.s(["f",0,a],89664);let n={name:"shopping-cart",size:24,node:[["path",{d:"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",key:"uebgi3"}],["path",{d:"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",key:"1j7c9p"}],["circle",{cx:"18",cy:"20",r:"2",key:"t9985n"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};n.node;let l=(0,t.f)(n);e.s(["f",0,l],99738);let s={name:"bolt",size:24,node:[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",key:"yt0hxn"}],["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}]]};s.node;let o=(0,t.f)(s),i={name:"brick-wall",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 9v6",key:"199k2o"}],["path",{d:"M16 15v6",key:"8rj2es"}],["path",{d:"M16 3v6",key:"1j6rpj"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 15v6",key:"1stoo3"}],["path",{d:"M8 3v6",key:"vlvjmk"}]]};i.node;let d=(0,t.f)(i),u={name:"car",size:24,node:[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]]};u.node;let c=(0,t.f)(u),f={name:"cctv",size:24,node:[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97",key:"ir91b5"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z",key:"jlp8i1"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15",key:"19bib8"}],["path",{d:"M2 21v-4",key:"l40lih"}],["path",{d:"M7 9h.01",key:"19b3jx"}]]};f.node;let h=(0,t.f)(f),p={name:"drill",size:24,node:[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z",key:"ioqxb1"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8",key:"1rs59n"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3",key:"105ega"}],["path",{d:"M18 6h4",key:"66u95g"}],["path",{d:"m5 10-2 8",key:"xt2lic"}],["path",{d:"m7 18 2-8",key:"1bzku2"}]]};p.node;let m=(0,t.f)(p),x={name:"heater",size:24,node:[["path",{d:"M11 8c2-3-2-3 0-6",key:"1ldv5m"}],["path",{d:"M15.5 8c2-3-2-3 0-6",key:"1otqoz"}],["path",{d:"M6 10h.01",key:"1lbq93"}],["path",{d:"M6 14h.01",key:"zudwn7"}],["path",{d:"M10 16v-4",key:"1c25yv"}],["path",{d:"M14 16v-4",key:"1dkbt8"}],["path",{d:"M18 16v-4",key:"1yg9me"}],["path",{d:"M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3",key:"1ubg90"}],["path",{d:"M5 20v2",key:"1abpe8"}],["path",{d:"M19 20v2",key:"kqn6ft"}]]};x.node;let y=(0,t.f)(x),b={name:"lamp",size:24,node:[["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z",key:"1l7kg2"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z",key:"1mmzpi"}]]};b.node;let g=(0,t.f)(b),v={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};v.node;let j=(0,t.f)(v),k={name:"paint-roller",size:24,node:[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2",key:"jcyz7m"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2",key:"1b9h7c"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1",key:"d6e7yl"}]]};k.node;let M=(0,t.f)(k),P={name:"plug",size:24,node:[["path",{d:"M12 22v-5",key:"1ega77"}],["path",{d:"M15 8V2",key:"18g5xt"}],["path",{d:"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z",key:"1xoxul"}],["path",{d:"M9 8V2",key:"14iosj"}]]};P.node;let _=(0,t.f)(P),N={name:"shower-head",size:24,node:[["path",{d:"m4 4 2.5 2.5",key:"uv2vmf"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7",key:"frdkwv"}],["path",{d:"M15 5 5 15",key:"1ag8rq"}],["path",{d:"M14 17v.01",key:"eokfpp"}],["path",{d:"M10 16v.01",key:"14uyyl"}],["path",{d:"M13 13v.01",key:"1v1k97"}],["path",{d:"M16 10v.01",key:"5169yg"}],["path",{d:"M11 20v.01",key:"cj92p8"}],["path",{d:"M17 14v.01",key:"11cswd"}],["path",{d:"M20 11v.01",key:"19e0od"}]]};N.node;let w=(0,t.f)(N),C={name:"sprout",size:24,node:[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",key:"139s4v"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",key:"1dlkgp"}],["path",{d:"M5 21h14",key:"11awu3"}]]};C.node;let O=(0,t.f)(C),T={name:"washing-machine",size:24,node:[["path",{d:"M3 6h3",key:"155dbl"}],["path",{d:"M17 6h.01",key:"e2y6kg"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2",key:"od3kk9"}],["circle",{cx:"12",cy:"13",r:"5",key:"nlbqau"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5",key:"17lach"}]]};T.node;let z=(0,t.f)(T);var S=e.i(71645);let R={brick:d,drill:m,shower:w,washer:z,lamp:g,plug:_,cctv:h,heater:y,roller:M,sprout:O,car:c,bolt:o,layers:j};e.s(["f",0,function({name:e,...t}){return(0,S.createElement)(R[e]??j,t)}],15508)},68109,e=>{"use strict";var t=e.i(56420);let r={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};r.node;let a=(0,t.f)(r);e.s(["f",0,a],68109)},28298,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useRouterBFCache",{enumerable:!0,get:function(){return n}});let a=e.r(71645);function n(e,t,r){let[n,l]=(0,a.useState)(()=>({tree:e,renderTree:t,stateKey:r,next:null}));if(n.tree===e)return n;let s={tree:e,renderTree:t,stateKey:r,next:null},o=1,i=n,d=s;for(;null!==i&&o<1;){if(i.stateKey===r){d.next=i.next;break}{o++;let e={tree:i.tree,renderTree:i.renderTree,stateKey:i.stateKey,next:null};d.next=e,d=e}i=i.next}return l(s),s}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},15783,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var a={createClientParams:function(){return l.createRenderParamsFromClient},createClientSearchParams:function(){return s.createRenderSearchParamsFromClient}};for(var n in a)Object.defineProperty(r,n,{enumerable:!0,get:a[n]});let l=e.r(97689),s=e.r(66996);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},47257,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"ClientPageRoot",{enumerable:!0,get:function(){return d}});let a=e.r(43476),n=e.r(8372),l=e.r(71645),s=e.r(33906),o=e.r(61994),i=e.r(15783);function d({Component:e,serverProvidedParams:t}){let r,u;if(null!==t)r=t.searchParams,u=t.params;else{let e=(0,l.use)(n.LayoutRouterContext);u=null!==e?e.parentParams:{},r=(0,s.urlSearchParamsToParsedUrlQuery)((0,l.use)(o.SearchParamsContext))}let c=(0,i.createClientSearchParams)(r),f=(0,i.createClientParams)(u);return(0,a.jsx)(e,{params:f,searchParams:c})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},92825,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"ClientSegmentRoot",{enumerable:!0,get:function(){return o}});let a=e.r(43476),n=e.r(8372),l=e.r(71645),s=e.r(15783);function o({Component:e,slots:t,serverProvidedParams:r}){let i;if(null!==r)i=r.params;else{let e=(0,l.use)(n.LayoutRouterContext);i=null!==e?e.parentParams:{}}let d=(0,s.createClientParams)(i);return(0,a.jsx)(e,{...t,params:d})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},68017,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"HTTPAccessFallbackBoundary",{enumerable:!0,get:function(){return u}});let a=e.r(90809),n=e.r(43476),l=a._(e.r(71645)),s=e.r(90373),o=e.r(54394),i=e.r(8372);class d extends l.default.Component{constructor(e){super(e),this.state={triggeredStatus:void 0,previousPathname:e.pathname}}componentDidCatch(){}static getDerivedStateFromError(e){if((0,o.isHTTPAccessFallbackError)(e))return{triggeredStatus:(0,o.getAccessFallbackHTTPStatus)(e)};throw e}static getDerivedStateFromProps(e,t){return e.pathname!==t.previousPathname&&t.triggeredStatus?{triggeredStatus:void 0,previousPathname:e.pathname}:{triggeredStatus:t.triggeredStatus,previousPathname:e.pathname}}render(){let{notFound:e,forbidden:t,unauthorized:r,children:a}=this.props,{triggeredStatus:l}=this.state,s={[o.HTTPAccessErrorStatus.NOT_FOUND]:e,[o.HTTPAccessErrorStatus.FORBIDDEN]:t,[o.HTTPAccessErrorStatus.UNAUTHORIZED]:r};if(l){let i=l===o.HTTPAccessErrorStatus.NOT_FOUND&&e,d=l===o.HTTPAccessErrorStatus.FORBIDDEN&&t,u=l===o.HTTPAccessErrorStatus.UNAUTHORIZED&&r;return i||d||u?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("meta",{name:"robots",content:"noindex"}),!1,s[l]]}):a}return a}}function u({notFound:e,forbidden:t,unauthorized:r,children:a}){let o=(0,s.useUntrackedPathname)(),c=(0,l.useContext)(i.MissingSlotContext);return e||t||r?(0,n.jsx)(d,{pathname:o,notFound:e,forbidden:t,unauthorized:r,missingSlots:c,children:a}):(0,n.jsx)(n.Fragment,{children:a})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},77694,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var a={InstantValidationBoundaryContext:function(){return l.InstantValidationBoundaryContext},PlaceValidationBoundaryBelowThisLevel:function(){return l.PlaceValidationBoundaryBelowThisLevel},RenderValidationBoundaryAtThisLevel:function(){return l.RenderValidationBoundaryAtThisLevel},SlotMarker:function(){return l.SlotMarker}};for(var n in a)Object.defineProperty(r,n,{enumerable:!0,get:a[n]});let l=e.r(22976);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},22976,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var a={InstantValidationBoundaryContext:function(){return l},PlaceValidationBoundaryBelowThisLevel:function(){return s},RenderValidationBoundaryAtThisLevel:function(){return o},SlotMarker:function(){return i}};for(var n in a)Object.defineProperty(r,n,{enumerable:!0,get:a[n]});let l=null,s=null,o=null,i=null;("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},39756,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var a={LoadingBoundaryProvider:function(){return M},default:function(){return _}};for(var n in a)Object.defineProperty(r,n,{enumerable:!0,get:a[n]});let l=e.r(90809),s=e.r(43476),o=l._(e.r(71645)),i=e.r(8372),d=e.r(1244),u=e.r(72383),c=e.r(91915),f=e.r(58442),h=e.r(68017);e.r(77694);let p=e.r(27828),m=e.r(28298);e.r(18245);let x=e.r(61994),y=e.r(33906),b=e.r(24988);function g(e,t,r){let a=e.getClientRects();if(0===a.length)return 0;let n=1/0;for(let e=0;e<a.length;e++){let t=a[e];t.top<n&&(n=t.top)}return n>=r()&&n<=t?1:2}function v(e){let t=o.default.useRef(null);return(0,o.useLayoutEffect)(()=>{let{scrollRef:r,renderTree:a}=e,n=r.forceScroll?r.scrollRef:a.data.scrollRef;if(null===n||!n.current)return;let l=null,s=r.hashFragment;if(s){if(null===(l="top"===s?document.body:document.getElementById(s)??document.getElementsByName(s)[0]??null)){n.current=!1,r.onlyHashChange=!1,r.hashFragment=null;return}}else l=t.current;if(null===l)return;let o=!1;(0,c.disableSmoothScrollDuringRouteTransition)(()=>{let e=document.documentElement,t=null,r=null,a=null,i=()=>{var r;let n,l;return null===a&&(r=t,a=!Number.isFinite(l=Number.parseFloat(n=getComputedStyle(e).scrollPaddingTop))||l<0?0:n.endsWith("px")?l:n.endsWith("%")?l/100*r:0),a};(s||(t=e.clientHeight,0!==(r=g(l,t,i))))&&((o=!0,n.current=!1,s)?l.scrollIntoView():1!==r&&(e.scrollTop=0,2===g(l,t,i)&&l.scrollIntoView()))},{dontForceLayout:!0,onlyHashChange:r.onlyHashChange}),o&&(r.onlyHashChange=!1,r.hashFragment=null)},void 0),(0,s.jsx)(o.Fragment,{ref:t,children:e.children})}function j({children:e,renderTree:t}){let r=(0,o.useContext)(i.GlobalLayoutRouterContext);if(!r)throw Error("invariant global layout router not mounted");return(0,s.jsx)(v,{scrollRef:r.scrollRef,renderTree:t,children:e})}function k({tree:e,segmentPath:t,debugNameContext:r,renderTree:a,params:n,url:l,isActive:u}){let c,f=(0,o.useContext)(i.GlobalLayoutRouterContext);if((0,o.useContext)(x.NavigationPromisesContext),!f)throw Error("invariant global layout router not mounted");let h=null!==a.data.prefetchRsc?a.data.prefetchRsc:a.data.rsc,p=(0,o.useDeferredValue)(a.data.rsc,h);if((0,b.isDeferredRsc)(p)){let e=(0,o.use)(p);null===e&&(0,o.use)(d.unresolvedThenable),c=e}else null===p&&(0,o.use)(d.unresolvedThenable),c=p;let m=c;return(0,s.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:e,parentRenderTree:a,parentSegmentPath:t,parentParams:n,parentLoadingData:null,debugNameContext:r,url:l,isActive:u},children:m})}function M({loading:e,children:t}){let r=(0,o.use)(i.LayoutRouterContext);return null===r?t:(0,s.jsx)(i.LayoutRouterContext.Provider,{value:{parentTree:r.parentTree,parentRenderTree:r.parentRenderTree,parentSegmentPath:r.parentSegmentPath,parentParams:r.parentParams,parentLoadingData:e,debugNameContext:r.debugNameContext,url:r.url,isActive:r.isActive},children:t})}function P({name:e,loading:t,children:r}){if(null!==t){let a=t[0],n=t[1],l=t[2];return(0,s.jsx)(o.Suspense,{name:e,fallback:(0,s.jsxs)(s.Fragment,{children:[n,l,a]}),children:r})}return(0,s.jsx)(s.Fragment,{children:r})}function _({parallelRouterKey:e,error:t,errorStyles:r,errorScripts:a,templateStyles:n,templateScripts:l,template:c,notFound:x,forbidden:b,unauthorized:g,segmentViewBoundaries:v}){let M=(0,o.useContext)(i.LayoutRouterContext);if(!M)throw Error("invariant expected layout router to be mounted");let{parentTree:N,parentRenderTree:w,parentSegmentPath:C,parentParams:O,parentLoadingData:T,url:z,isActive:S,debugNameContext:R}=M,F=N[0],L=null===C?[e]:C.concat([F,e]),A=N[1][e],B=w.slots?.get(e);(void 0===A||void 0===B)&&(0,o.use)(d.unresolvedThenable);let E=A[0],H=(0,p.createSegmentKey)(E),V=(0,m.useRouterBFCache)(A,B,H),D=[];do{let e=V.tree,o=V.renderTree,d=V.stateKey,p=e[0],m=O;if(Array.isArray(p)){let e=p[0],t=p[1],r=p[2],a=(0,y.getParamValueFromCacheKey)(t,r);null!==a&&(m={...O,[e]:a})}let v=function(e){if("/"===e)return"/";if("string"==typeof e)if("(__SLOT__)"===e)return;else return e+"/";return e[1]+"/"}(p),M=v??R,_=void 0===v?void 0:R,N=(0,s.jsxs)(j,{renderTree:o,children:[(0,s.jsx)(u.ErrorBoundary,{errorComponent:t,errorStyles:r,errorScripts:a,children:(0,s.jsx)(P,{name:_,loading:T,children:(0,s.jsx)(h.HTTPAccessFallbackBoundary,{notFound:x,forbidden:b,unauthorized:g,children:(0,s.jsxs)(f.RedirectBoundary,{children:[(0,s.jsx)(k,{url:z,tree:e,params:m,renderTree:o,segmentPath:L,debugNameContext:M,isActive:S&&d===H}),null]})})})}),null]}),w=(0,s.jsxs)(i.TemplateContext.Provider,{value:N,children:[n,l,c]},d);D.push(w),V=V.next}while(null!==V)return D}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},37457,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"default",{enumerable:!0,get:function(){return o}});let a=e.r(90809),n=e.r(43476),l=a._(e.r(71645)),s=e.r(8372);function o(){let e=(0,l.useContext)(s.TemplateContext);return(0,n.jsx)(n.Fragment,{children:e})}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},97689,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"createRenderParamsFromClient",{enumerable:!0,get:function(){return a}});let a=e.r(6831).createRenderParamsFromClient;("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},6831,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"createRenderParamsFromClient",{enumerable:!0,get:function(){return n}});let a=new WeakMap;function n(e){let t=a.get(e);if(t)return t;let r=Promise.resolve(e);return r.status="fulfilled",r.value=e,a.set(e,r),r}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},66996,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return a}});let a=e.r(93504).createRenderSearchParamsFromClient;("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},93504,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"createRenderSearchParamsFromClient",{enumerable:!0,get:function(){return n}});let a=new WeakMap;function n(e){let t=a.get(e);if(t)return t;let r=Promise.resolve(e);return r.status="fulfilled",r.value=e,a.set(e,r),r}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},27201,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"IconMark",{enumerable:!0,get:function(){return n}});let a=e.r(43476),n=()=>"u">typeof window?null:(0,a.jsx)("meta",{name:"«nxt-icon»"})},91915,(e,t,r)=>{"use strict";function a(e,t={}){if(t.onlyHashChange)return void e();let r=document.documentElement;if("smooth"!==r.dataset.scrollBehavior)return void e();let n=r.style.scrollBehavior;r.style.scrollBehavior="auto",t.dontForceLayout||r.getClientRects(),e(),r.style.scrollBehavior=n}e.i(47167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"disableSmoothScrollDuringRouteTransition",{enumerable:!0,get:function(){return a}})},18566,(e,t,r)=>{t.exports=e.r(76562)}]);
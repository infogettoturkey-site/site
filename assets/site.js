'use strict';
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isLocal=location.protocol==='file:';
if(isLocal && document.body.dataset.page!=='index')location.replace('index.html#'+document.body.dataset.page+location.search);
const [localPage,localQuery]=location.hash.substring(1).split('?');
const page=isLocal&&localPage?localPage:document.body.dataset.page;
const qs=new URLSearchParams(isLocal&&localPage?localQuery:location.search);
if(isLocal){
  history.scrollRestoration='manual';
  window.addEventListener('hashchange',()=>{scrollTo(0,0);location.reload()});
}
const languages={tr:'Türkçe',en:'English',de:'Deutsch',ru:'Русский',ar:'العربية',fr:'Français',es:'Español'};
const languageKey='gtt-language';
function currentLanguage(){
 const requested=qs.get('lang')||new URLSearchParams(location.search).get('lang');
 if(Object.hasOwn(languages,requested))return requested;
 try{const saved=localStorage.getItem(languageKey);if(Object.hasOwn(languages,saved))return saved}catch{}
 return 'tr';
}

function mount(lang,state={}){
 const L=translations[lang], rtl=lang==='ar', locale=rtl?'ar-EG-u-nu-latn':lang==='en'?'en-GB':lang;
 const catalog=ITEMS.map(p=>({...p,...travelText[lang]?.[p.id]}));
 const optionKeys=['fromAirport','toAirport','returnTrip','oneWay','van','sedan','bus','ticket','guide','museum','bundle','airport'];
 const optionText=value=>L[optionKeys.find(k=>translations.tr[k]===value)]||value;
 const plurals=new Intl.PluralRules(locale);
 function quantity(n,key){
   const forms=L.units[key];
   const label=forms[plurals.select(n)]||forms.other;
   return rtl&&n===2?label:n+' '+label;
 }
 document.documentElement.lang=lang;
 document.documentElement.dir=rtl?'rtl':'ltr';
 const listeners=new AbortController();
 function chooseLanguage(){
   const options=Object.entries(languages).map(([code,label])=>
    `<button type="button" data-language="${code}" aria-pressed="${lang===code}">
       <span lang="${code}" dir="auto">${label}</span>${code===lang?icon('check',18):''}
     </button>`).join('');
   modal(L.language,`<div class="language-grid">${options}</div>`);
   $('#dialog [aria-pressed="true"]').focus();
 }
 function switchLanguage(code){
   if(!Object.hasOwn(languages,code))return;
   const dialog=$('#dialog');
   dialog.close();
   try{localStorage.setItem(languageKey,code)}catch{}
   if(code===lang)return;
   qs.set('lang',code);
   const dest=new URL(location.href);
   if(isLocal)dest.hash=page+'?'+qs;
   else dest.search=qs;
   // Some file viewers restrict URL changes. The picker still works in memory.
   try{history.replaceState(history.state,'',dest)}catch{}
   // Keep drafts in memory only, including details the visitor has not sent.
   const fields=$$('#main input,#main select,#main textarea,#main output').map(el=>({
     value:el.value,checked:el.checked,min:el.min
   }));
   const open=$$('#main details').map(el=>el.open);
   const snapshot={fields,open,search,searchTab,searchCat,pref,si,scroll:scrollY};
   clearTimeout(noticeTimer);
   listeners.abort();
   document.body.classList.remove('modal-open');
   mount(code,snapshot);
   $('.language-trigger').focus({preventScroll:true});
 }
 function restoreDraft(){
   if(!state.fields)return;
   $$('#main input,#main select,#main textarea,#main output').forEach((el,i)=>{
     const field=state.fields[i];
     if(!field)return;
     if(field.min)el.min=field.min;
     el.value=field.value;
     if(el.type==='checkbox')el.checked=field.checked;
     if(el.tagName==='OUTPUT'){
       el.previousElementSibling.disabled=+el.value<=+el.dataset.min;
       el.nextElementSibling.disabled=+el.value>=+el.dataset.max;
     }
   });
   $$('#main details').forEach((el,i)=>el.open=!!state.open[i]);
   if(isList)results();
   if($('#booking'))updatePrice();
   if($('#notes'))message();
   if(state.si)setSlide(state.si);
   scrollTo({top:state.scroll,behavior:'instant'});
 }

function url(slug,params={}){
  params={...params,lang};
  const q=new URLSearchParams(Object.entries(params).filter(([,v])=>v!==''&&v!=null)).toString();
  return (isLocal?'#'+slug:slug+'.html')+(q?'?'+q:'');
}
const wa=(s=L.hello)=>'https://wa.me/'+AGENCY.wa+'?text='+encodeURIComponent(s);
const newTab='target="_blank" rel="noopener noreferrer"';
const money=n=>n.toLocaleString(locale)+(lang==='tr'?' TL':' TRY');
const item=id=>catalog.find(p=>p.id===id);
const icon=(n,s=21)=>`<svg ${['chevron-right','chevron-left','arrow-up-right'].includes(n)?'class="directional"':''} width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||icons.info}</svg>`;
const whatsapp=(s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1a10.9 10.9 0 0 0-9.5 16.3L1 23l5.85-1.52A10.98 10.98 0 1 0 12 1Zm0 1.96a9 9 0 0 0-7.5 14.02l-.89 3.35 3.48-.9A9 9 0 1 0 12 2.96Z"/><path d="M8.35 6.9q.54-.04.76.5l1.02 2.38q.12.32-.18.67l-.73.89q-.2.22.01.56a7.95 7.95 0 0 0 3.8 3.23q.38.14.56-.1l1.04-1.27q.2-.26.6-.1l2.47 1.14q.32.14.28.46c-.15 1.65-1.24 2.55-2.78 2.58-2.44.04-5.72-2.33-7.58-4.89C5.8 10.45 6.04 8.58 7.14 7.4q.5-.6 1.21-.5Z"/></svg>`;
const brand=`<a class="brand" href="${url('index')}" aria-label="Get to Turkey Travel Agency, ${L.home}"><img width="44" height="53" src="assets/logo.svg" alt=""><span>Get to Turkey<small>TRAVEL AGENCY</small></span></a>`;
const photo=(name,alt='',cls='',lazy=true)=>`<img class="${cls}" src="assets/photos/${name}.jpg" alt="${esc(alt)}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const groups={
  tur:[L.trTours,'turkiye-turlari','map'],misir:[L.egTours,'misir-turlari','landmark'],
  otel:[L.hotels,'oteller','bed-double'],transfer:[L.transfer,'transfer','car-front'],aktivite:[L.activities,'aktiviteler','hot-air-balloon']
};
const tabs={turlar:[L.tour,'map',L.askWhere],oteller:[L.hotel,'bed-double',L.cityHotel],transfer:[L.transfer,'car-front',L.airportArea],aktiviteler:[L.activity,'hot-air-balloon',L.areaActivity]};
const keyFor=s=>Object.keys(groups).find(k=>groups[k][1]===s);
const products=s=>catalog.filter(p=>s==='turlar'?['tur','misir'].includes(p.cat):p.cat===keyFor(s));
const category=p=>groups[p.cat];
const titleOf=s=>s==='turlar'?L.allTours:groups[keyFor(s)]?.[0]||'';
function read(k){try{let a=JSON.parse(localStorage.getItem('gtt-'+k));return Array.isArray(a)?a:[]}catch{return []}}
function write(k,data){try{localStorage.setItem('gtt-'+k,JSON.stringify(data))}catch{toast(L.storage)}}
let favs=read('fav').filter(id=>item(id)), cart=read('cart').filter(a=>a&&item(a.id));
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date());
const addDays=(str,n)=>{let d=new Date(str+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const validDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&iso(new Date(s+'T12:00:00'))===s;
const fmt=(s,short=false)=>validDate(s)?new Date(s+'T12:00:00').toLocaleDateString(locale,{day:'numeric',month:'short',year:short?undefined:'numeric'}):L.pickDate;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,parseInt(v,10)||min));
const byQuery=Object.fromEntries(qs);
const pref={date:validDate(byQuery.date)&&byQuery.date>=today()?byQuery.date:'',adults:clamp(qs.get('adults')||2,1,24),kids:clamp(qs.get('kids'),0,12),end:validDate(byQuery.end)?byQuery.end:''};
let noticeTimer;
function toast(msg){let t=$('#notice'); t.textContent=msg;t.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>t.classList.remove('show'),3200)}
function pageLink(slug,text,cls=''){return `<a class="${cls}" href="${url(slug)}">${text}</a>`}
function counter(k,n){return `<span class="count ${n?'':'off'}" data-count="${k}">${n}</span>`}
function nav(){
  const navLinks=Object.entries(groups).map(([key,[label,link,i]])=>`<div class="navitem"><a class="${page===link||item(page)?.cat===key?'here':''}" href="${url(link)}">${label}${icon('chevron-down',15)}</a>
    <div class="dropdown"><strong>${icon(i)}${label}</strong>${products(link).map(p=>pageLink(p.id,p.title)).join('')}${pageLink(link,L.seeAll,'orange')}</div></div>`).join('');
  const bag=icon('shopping-bag',23)+counter('cart',cart.length),heart=icon('heart',23)+counter('fav',favs.length);
  return `<a class="skip" href="#main" data-skip>${L.skip}</a><header class="top"><div class="wrap bar">${brand}<nav class="desktop" aria-label="${L.mainMenu}">${navLinks}</nav>
    <div class="tools"><button type="button" data-do="language" aria-label="${L.language} · ${languages[lang]}" title="${L.language}" aria-haspopup="dialog" class="language-trigger">${icon('globe',18)}<span dir="ltr">${lang.toUpperCase()}</span>${icon('chevron-down',14)}</button><a class="tool d-heart" aria-label="${L.myFav}" href="${url('favoriler')}">${heart}</a><a class="tool" aria-label="${L.myCart}" href="${url('sepet')}">${bag}</a>
    <a class="chat" aria-label="${L.writeWA}" href="${wa()}" ${newTab}>${whatsapp()}WhatsApp</a><button class="tool hamburger" aria-label="${L.openMenu}" data-do="menu">${icon('menu',27)}</button></div></div></header>
    <nav class="bottom" aria-label="${L.shortcuts}">${[['index',L.home,'house'],['turlar',L.tours,'compass'],['favoriler',L.favourites,'heart'],['sepet',L.cart,'shopping-bag']].map(([slug,l,i])=>pageLink(slug,`<span>${i==='heart'?heart:i==='shopping-bag'?bag:icon(i,23)}</span>${l}`,page===slug?'here':'')).join('')}<a href="${wa()}" ${newTab}>${whatsapp(24)}WhatsApp</a></nav>`
}
const guidePages={hakkimizda:L.about,iletisim:L.contact,'sikca-sorulan-sorular':L.faq,kosullar:L.terms,gizlilik:L.privacy};
function footer(){return `<footer><div class="wrap"><div class="footgrid"><div>${brand}<p>${L.tagline}</p></div>
<div><b>${L.explore}</b>${Object.values(groups).map(([l,s])=>pageLink(s,l)).join('')}</div>
<div><b>${L.info}</b>${Object.entries(guidePages).map(([s,l])=>pageLink(s,l)).join('')}</div>
<div><b>${L.contact}</b><a href="${wa()}" ${newTab}>${whatsapp(19)} <bdi dir="ltr">+90 532 427 50 14</bdi></a><a href="mailto:${AGENCY.email}">${icon('mail',18)} ${AGENCY.email}</a><p>${L.weReceive}</p></div></div>
<div class="copyright"><span>© ${new Date().getFullYear()} Get to Turkey Travel Agency</span><span>${L.agencyFounder} Gökhan Gümüş &nbsp; · &nbsp; ${L.siteFounder} Yafes GÜMÜŞ</span></div></div></footer>`}
function crumb(list){return `<nav class="crumb" aria-label="${L.path}">${pageLink('index',L.home)}${list.map(([slug,label])=>icon('chevron-right',14)+(slug?pageLink(slug,label):'<span>'+esc(label)+'</span>')).join('')}</nav>`}
const favBtn=p=>`<button class="like ${favs.includes(p.id)?'loved':''}" data-fav="${p.id}" aria-label="${L.favToggle} · ${p.title}" aria-pressed="${favs.includes(p.id)}">${icon('heart',20)}</button>`;
const unit=p=>p.cat==='otel'?L.perNight:p.cat==='transfer'||p.id==='atv'?L.perCar:L.perPerson;
function card(p,params={}){
  return `<article class="card"><a href="${url(p.id,params)}"><div class="cover">${photo(p.img,p.title)}
  <span>${icon(p.cat==='otel'?'moon':p.cat==='transfer'?'car-front':'clock-3',16)}${p.duration}</span></div>
  <div class="cardtxt"><div class="place">${icon('map-pin',16)}${p.place}</div><h3>${p.title}</h3><p>${p.style}</p><div class="cost"><div><small>${unit(p)} · ${L.approx}</small><b>${money(p.price)}</b></div><span>${L.view} ${icon('chevron-right',16)}</span></div></div></a>${favBtn(p)}</article>`;
}
const arrows=(type='rail')=>['left','right'].map((side,i)=>`<button class="circle" data-do="${type}" data-dir="${i?1:-1}" aria-label="${type==='rail'?(i?L.nextOptions:L.prevOptions):(i?L.nextRoute:L.prevRoute)}">${icon('chevron-'+side,21)}</button>`).join('');
function heading(label,link,all,hasArrows=true){return `<div class="sectionhead"><h2>${label}</h2><div>${link?pageLink(link,all,'seeall'):''}${hasArrows?arrows():''}</div></div>`}
function shelf(label,link,all,items){return `<section class="wrap shelf">${heading(label,link,all,items.length>3)}<div class="rail ${items.length===3?'three':''}">${items.map(p=>card(p)).join('')}</div></section>`}
const slides=[
 ['kapadokya',L.cappadocia,L.nevsehir,L.heroBalloon,L.balloonAlt],
 ['cairo',L.cairo,L.giza,L.heroCairo,L.pyramids],
 ['fethiye',L.oludeniz,L.mugla,L.heroSea,L.seaAlt],
 ['karadeniz',L.blacksea,L.rize,L.heroRize,L.rizeAlt]
];
let si=0;
function slideCopy(){let [,t,l,d]=slides[si],pid=['kapadokya','kahire','fethiye','karadeniz'][si]; return `<div class="herocopy"><span>${icon('map-pin',19)} ${l}</span><h1>${t}</h1><p>${d}</p><a class="btn herocta" href="${url(pid)}">${L.viewTour} ${icon('chevron-right',18)}</a></div>`}
function hero(){return `<section class="hero" aria-label="${L.featured}"><div class="heroimgs">${slides.map(([src,t,l,d,alt],i)=>photo(src,alt,i?'':'active',i!==0)).join('')}</div>
<div class="wrap heroinner"><div id="heroWord" aria-live="polite">${slideCopy()}</div>
<div class="slidecontrol"><b id="curr">01</b><div class="progress"><i></i></div><span>04</span>${arrows('slide')}</div></div></section>`}
function setSlide(n){si=(si+n+4)%4;$$('.heroimgs img').forEach((im,i)=>im.classList.toggle('active',i===si));$('#heroWord').innerHTML=slideCopy();$('#curr').textContent='0'+(si+1);$('.progress i').style.width=25*(si+1)+'%'}
let startX,startY;
function swipe(){let h=$('.hero');if(!h)return;h.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});h.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-startY))setSlide((dx<0?1:-1)*(rtl?-1:1))},{passive:true})}
const isList=page==='turlar'||!!keyFor(page);
let searchTab=Object.keys(tabs).includes(page)?page:'turlar',searchCat=keyFor(page);
if(state.pref)Object.assign(pref,state.pref);
if(state.searchTab){searchTab=state.searchTab;searchCat=state.searchCat}
let search=state.search||{q:(qs.get('q')||'').slice(0,60),...pref};
function people(s){return quantity(s.adults,'adult')+(s.kids?(rtl?'، ':', ')+quantity(s.kids,'child'):'')}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replaceAll('ı','i').replaceAll('ё','е').replace(/[أإآ]/g,'ا').trim();
const searchIndex=new Map(ITEMS.map(p=>{
 const records=[p,...Object.values(travelText).map(pack=>pack[p.id]).filter(Boolean)];
 const terms=records.flatMap(x=>[x.title,x.place,x.style,x.desc,x.plan]);
 const categoryKey={tur:'trTours',misir:'egTours',otel:'hotels',transfer:'transfer',aktivite:'activities'}[p.cat];
 const aliases={kapadokya:'cappadocia',balon:'cappadocia',karadeniz:'blacksea',fethiye:'oludeniz',istanbul:'istanbul',kahire:'cairo'};
 for(const messages of Object.values(translations)){
   terms.push(messages[categoryKey]);
   if(aliases[p.id])terms.push(messages[aliases[p.id]]);
   if(p.cat==='misir')terms.push(messages.egypt);
 }
 if(p.cat==='tur')terms.push('Turkey Турция');
 return [p.id,normalize([p.id,p.cat,...terms].join(' '))];
}));
function matches(p,q){return normalize(q).split(/\s+/).every(w=>searchIndex.get(p.id).includes(w))}

function searchBlock(){
  return `<div class="wrap searchwrap"><div class="searchbox"><div class="tabs">${Object.entries(tabs).map(([k,[l,i]])=>`<button data-tab="${k}" aria-pressed="${k===searchTab}">${icon(i,23)}${l}</button>`).join('')}</div>
  <form id="searchform" autocomplete="off"><div class="where field">${icon('map-pin',25)}<div><label for="q">${searchTab==='transfer'?L.route:L.where}</label><input id="q" type="search" placeholder="${tabs[searchTab][2]}" value="${esc(search.q)}" maxlength="60"></div>
  <div id="suggest" hidden></div></div>
  <button type="button" class="field when" data-do="dates">${icon('calendar-days',24)}<span><b>${searchTab==='oteller'?L.dates:L.date}</b><span id="datelabel">${dateLabel()}</span></span>${icon('chevron-down',17)}</button>
  <button type="button" class="field who" data-do="people">${icon('users-round',24)}<span><b>${L.guests}</b><span id="who">${people(search)}</span></span>${icon('chevron-down',17)}</button>
  <button class="btn searchbtn">${icon('search',23)}${lang==='tr'?tabs[searchTab][0]+' ':''}${L.search}</button></form></div></div>`;
}
function dateLabel(){return search.date?(searchTab==='oteller'&&search.end?fmt(search.date,true)+' – '+fmt(search.end,true):fmt(search.date)):L.pickDate}
function suggest(){
 let v=$('#q').value, box=$('#suggest'), opts=products(searchTab).filter(p=>matches(p,v)).slice(0,6);
 box.innerHTML=`<b>${v?L.suggestions:L.popular}</b>${opts.map(p=>`<button type="button" data-suggestion="${p.id}">${photo(p.img)}<span>${p.title}<small>${p.place}</small></span></button>`).join('')||`<p>${L.noMatch}</p>`}`;box.hidden=false;
}
function bindSearch(){
 const form=$('#searchform');if(!form)return;
 $('#q').oninput=()=>{search.q=$('#q').value;suggest()};$('#q').onfocus=suggest;
 form.onsubmit=e=>{e.preventDefault();let route=searchTab;
 if(searchTab==='turlar'&&searchCat&&!search.q&&['tur','misir'].includes(searchCat))route=groups[searchCat][1];
 const target=url(route,{...search,q:$('#q').value.trim()});
 if(isLocal&&location.hash===target){$('#found').scrollIntoView({block:'start'});$('#suggest').hidden=true}else location.href=target};
}
function home(){return hero()+searchBlock()+shelf(L.popularTours,'turlar',L.allTours,products('turlar'))+
`<section class="wrap region"><div><span>${icon('landmark',20)} ${L.egypt}</span><h2>${L.redNile}</h2><p>${L.egyptBlurb}</p>${pageLink('misir-turlari',L.exploreEgypt,'btn light')}</div></section>`+
shelf(L.stay,'oteller',L.allHotels,products('oteller'))+shelf(L.activities,'aktiviteler',L.allActivities,products('aktiviteler'))+shelf(L.airportTransfers,'transfer',L.allTransfers,products('transfer'))+
`<section class="wrap allroutes">${heading(L.allTours,'turlar',L.showList,false)}<div>${products('turlar').map(p=>pageLink(p.id,photo(p.img)+'<span>'+p.title+'<small>'+p.duration+'</small></span>'+icon('chevron-right',18))).join('')}</div></section>`+custom()}
function custom(){return `<section class="wrap"><div class="custom"><span>${icon('map-pinned',34)}</span><div><h2>${L.customTitle}</h2><p>${L.customCopy}</p></div><a class="btn green" href="${wa(L.customMsg)}" ${newTab}>${whatsapp()} ${L.chat}</a></div></section>`}
function empty(i,t,d,link='turlar',label=L.browseTours){
 const heading=t===L.missing?'h1':'h2';
 return `<div class="empty">${icon(i,44)}<${heading}>${t}</${heading}><p>${d}</p>${pageLink(link,label,'btn')}</div>`
}
function listPage(){
 let name=titleOf(page);
 return `<section class="wrap listintro">${crumb([['',name]])}<h1>${name}</h1></section>${searchBlock()}
 <section class="wrap results"><div class="filters"><div>${['turlar','turkiye-turlari','misir-turlari'].includes(page)?['turlar','turkiye-turlari','misir-turlari'].map(k=>`<a class="chip ${k===page?'selected':''}" href="${url(k,search)}">${titleOf(k)}</a>`).join(''):''}</div>
 <label class="sort">${icon('sliders-horizontal',17)}<select id="order" aria-label="${L.sort}"><option value="">${L.recommended}</option><option value="low">${L.low}</option><option value="high">${L.high}</option><option value="name">${L.byName}</option></select>${icon('chevron-down',15)}</label></div>
 <div id="found"></div></section>${custom()}`;
}
function results(){
 const order=$('#order').value,q=(qs.get('q')||'').slice(0,60),opts=products(page).filter(p=>matches(p,q));
 if(order)opts.sort((a,b)=>order==='name'?a.title.localeCompare(b.title,lang):(a.price-b.price)*(order==='low'?1:-1));
 $('#found').innerHTML=`<p class="summary">${q?'“'+esc(q)+'” · ':''}<b>${L.results} · ${opts.length}</b>${q?' · '+pageLink(page,L.clearSearch,'orange'):''}${pref.date?' · '+fmt(pref.date)+' · '+L.checkDate:''}</p>`+(opts.length?`<div class="grid">${opts.map(p=>card(p,pref)).join('')}</div>`:empty('search',L.notFound,L.tryCity,page,L.showAll));
}
function favouritePage(){return `<section class="wrap standard">${crumb([['',L.myFav]])}<h1>${L.myFav}</h1><div id="favourites">${favourites()}</div></section>`}
function favourites(){return favs.length?`<div class="grid">${favs.map(id=>card(item(id))).join('')}</div>`:empty('heart',L.noFav,L.saveFav)}
function refreshBadges(){
 for(let [k,n] of [['cart',cart.length],['fav',favs.length]]) $$('[data-count="'+k+'"]').forEach(el=>{el.classList.toggle('off',!n);el.textContent=n})
}
function toggleFav(id){
 const active=!favs.includes(id);
 favs=active?[id,...favs]:favs.filter(f=>f!==id);write('fav',favs);
 $$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('loved',active);b.setAttribute('aria-pressed',String(active))});refreshBadges();
 if($('#favourites'))$('#favourites').innerHTML=favourites();toast(active?L.addedFav:L.removedFav)
}
const isHotel=p=>p.cat==='otel',isTransfer=p=>p.cat==='transfer';
function calc(p,c){
 let nights=isHotel(p)&&validDate(c.date)&&validDate(c.end)?Math.max(1,Math.round((Date.parse(c.end)-Date.parse(c.date))/86400000)):1;
 const count=c.adults+c.kids;
 if(isHotel(p)){let rooms=Math.ceil(count/2);return {sum:rooms*nights*p.price,basis:quantity(rooms,'room')+' × '+quantity(nights,'night')}}
 if(isTransfer(p)||p.id==='atv'){let cars=Math.ceil(count/(p.id==='atv'?2:6));return {sum:cars*p.price,basis:quantity(cars,'vehicle')}}
 return {sum:c.adults*p.price,basis:quantity(c.adults,'adult')}
}
function qty(key,label,min,max,n,sub=''){
 return `<div class="qty"><span>${label}${sub?'<small>'+sub+'</small>':''}</span><div class="stepper"><button type="button" aria-label="${L.less} · ${label}" data-step="-1" ${n<=min?'disabled':''}>${icon('minus',16)}</button><output data-key="${key}" data-min="${min}" data-max="${max}">${n}</output><button type="button" aria-label="${L.more} · ${label}" data-step="1" ${n>=max?'disabled':''}>${icon('plus',16)}</button></div></div>`
}
function persons(c){return qty('adults',L.adult,1,24,c.adults)+qty('kids',L.child,0,12,c.kids,L.age)}
function getPersons(el){return {adults:+$('[data-key="adults"]',el).value,kids:+$('[data-key="kids"]',el).value}}
function dateFields(c,hotel){
 return `<div class="datefields ${hotel?'pair':''}"><label>${hotel?L.checkin:L.requested}<input type="date" name="date" min="${today()}" value="${esc(c.date)}" required></label>${hotel?`<label>${L.checkout}<input type="date" name="end" value="${esc(c.end)}" min="${addDays(c.date||today(),1)}" required></label>`:''}</div>`
}
function adjustEnd(form){let d=form.elements.date,e=form.elements.end;if(e&&d.value){e.min=addDays(d.value,1);if(!e.value||e.value<=d.value)e.value=e.min}}
let product=item(page),idx=qs.has('edit')&&cart[Number(qs.get('edit'))]?.id===page?Number(qs.get('edit')):-1;
function bookingData(form){
 const f=Object.fromEntries(new FormData(form));
 return {id:page,...getPersons(form),date:f.date,end:f.end||'',direction:f.direction||'',time:f.time||''}
}
function booking(p){
 const c=idx>=0?cart[idx]:{...pref,end:pref.date&&isHotel(p)&&pref.end<=pref.date?addDays(pref.date,1):pref.end};
 return `<form class="panel booking" id="booking"><div class="headline"><div><small>${unit(p)} · ${L.approx}</small><strong>${money(p.price)}</strong></div>${icon(category(p)[2],32)}</div>
 ${dateFields(c,isHotel(p))}
 ${isTransfer(p)?`<div class="pair service"><label>${L.direction}<select name="direction"><option value="Havalimanından" ${c.direction==='Havalimanından'?'selected':''}>${L.fromAirport}</option><option value="Havalimanına" ${c.direction==='Havalimanına'?'selected':''}>${L.toAirport}</option></select></label><label>${L.pickupTime}<input type="time" name="time" required value="${esc(c.time)}"></label></div>`:''}
 ${persons(c)}
 <div id="calculated" aria-live="polite"></div>
 <button type="submit" class="btn wide">${icon('shopping-bag')}${idx>=0?L.updateCart:L.addToCart}</button>
 <a href="${wa(L.inquiry.replace('{title}',p.title))}" class="btn outline wide" id="quick" ${newTab}>${whatsapp()}${L.ask}</a>
 <p class="fine">${L.confirm}</p></form>`
}
function updatePrice(){
 const form=$('#booking');if(!form)return;
 const c=bookingData(form),p=product,{sum,basis}=calc(p,c);
 $('#calculated').innerHTML=`<small>${basis} × ${money(p.price)}</small><div class="line"><b>${L.total}</b><strong>${money(sum)}</strong></div>${c.kids&&!isHotel(p)&&!isTransfer(p)&&p.id!=='atv'?`<small>${L.kidsExcluded}</small>`:''}`;
 $('#quick').href=wa(L.inquiry.replace('{title}',p.title)+'\n'+describe(c,false));
}
function detail(p){
 let [l,s,i]=category(p),planTitle=isHotel(p)?L.stayDetails:isTransfer(p)?L.transferDetails:p.cat==='aktivite'?L.activityPlan:L.itinerary;
 return `<section class="wrap detail">${crumb([[s,l],['',p.title]])}<div class="detailsgrid"><div><div class="detailimg">${photo(p.img,p.title,'',false)}${favBtn(p)}</div>
 <div class="place">${icon('map-pin',18)}${p.place}</div><h1>${p.title}</h1><div class="meta"><span>${icon('clock',18)}${p.duration}</span><span>${icon(i,18)}${p.style}</span></div><p class="intro">${p.desc}</p></div>
 ${booking(p)}
 <div class="program"><h2>${planTitle}</h2>${p.plan.split('|').map((row,j)=>{let [head,txt]=row.split(' / ');return `<div class="stop"><i>${j+1}</i><div><h3>${head}</h3><p>${txt}</p></div></div>`}).join('')}
 <div class="terms"><h3>${icon('check',20)}${L.included}</h3><p>${p.inc}.</p><h3>${icon('plus',20)}${L.extras}</h3><p>${p.extra}.</p></div>
 <p class="fine">${L.disclaimer} ${isHotel(p)?L.hotelTerms:isTransfer(p)?L.carTerms:L.tourTerms}</p></div></div></section>
 ${shelf(L.related,s,l,[...products(s).filter(x=>x.id!==p.id),...catalog.filter(x=>x.cat!==p.cat)].slice(0,4))}`
}
function describe(c,price=true){
 const p=item(c.id),a=calc(p,c);
 return [c.date?fmt(c.date)+(c.end?' – '+fmt(c.end):''):'',optionText(c.direction),c.time,people(c),price?((isHotel(p)||isTransfer(p)||p.id==='atv')?a.basis+' · ':'')+L.approx+' '+money(a.sum):''].filter(Boolean).join(' | ')
}
function bindBooking(){
 const form=$('#booking');if(!form)return;
 form.oninput=e=>{if(e.target.name==='date')adjustEnd(form);updatePrice()};updatePrice();
 form.onsubmit=e=>{
 e.preventDefault();const line=bookingData(form);
 if(idx>=0)cart[idx]=line;else cart.push(line);
 write('cart',cart);refreshBadges();
 if(idx>=0){location.href=url('sepet');return}
 modal(L.added,`<div class="added">${photo(product.img)}<div><b>${product.title}</b><p>${fmt(line.date)} · ${people(line)}</p></div></div>${pageLink('sepet',L.viewCart+' ('+cart.length+')','btn wide')}${pageLink('index',L.keepBrowsing,'btn plain wide')}`)
 }
}
function basket(checkout=false){
 const name=checkout?L.request:L.myCart;
 if(!cart.length)return `<section class="wrap standard"><h1>${L.myCart}</h1>${empty('shopping-bag',L.emptyCart,L.start)}</section>`;
 let expired=cart.some(c=>!validDate(c.date)||c.date<today());
 if(checkout&&expired)return basket(false);
 const sum=cart.reduce((n,c)=>n+calc(item(c.id),c).sum,0);
 const notes=cart.some(c=>c.kids)?' '+L.kidsExtra:'';
 return `<section class="wrap standard">${crumb(checkout?[['sepet',L.myCart],['',name]]:[['',name]])}<h1>${name}</h1><div class="basket"><div>
 ${cart.map((c,j)=>{let p=item(c.id);return `<article class="basketline">${photo(p.img,p.title)}<div><a href="${url(c.id,{edit:j})}"><h3>${p.title}</h3></a><p>${esc(describe(c,false))}</p>${c.date<today()?`<strong class="orange">${L.updateDate}</strong>`:''}<div class="line"><div class="actions"><a class="edit" href="${url(c.id,{edit:j})}">${icon('pencil',15)} ${L.edit}</a>${checkout?'':`<button type="button" data-remove="${j}">${L.remove}</button>`}</div><b>${money(calc(p,c).sum)}</b></div></div></article>`}).join('')}
 ${checkout?`<div class="request"><h2>${L.notesTitle}</h2><label>${L.notesHint}<textarea id="notes" maxlength="450" placeholder="${L.example}"></textarea></label><p>${L.waPreview}</p><pre id="preview"></pre></div>`:pageLink('index',L.continue,'orange')} 
 </div><aside class="panel total"><h2>${L.summary}</h2><p>${L.selections} · ${cart.length}</p><div class="line"><b>${L.total}</b><strong>${money(sum)}</strong></div>
 <p class="fine">${L.finalPrice}${notes}</p>
 ${checkout?`<a class="btn green wide" id="send" ${newTab}>${whatsapp()}${L.openWA}</a><button class="btn plain wide" data-do="copy">${icon('copy',18)}${L.copy}</button><p class="fine">${L.sendText}</p>${pageLink('sepet',L.back,'orange')}`:expired?`<p class="orange">${L.expired}</p>`:pageLink('rezervasyon',L.create,'btn wide')}
 </aside></div></section>`;
}
function message(){
 const sum=cart.reduce((n,c)=>n+calc(item(c.id),c).sum,0),note=$('#notes').value.trim();
 const msg=[L.greeting,...cart.map((c,j)=>(j+1)+'. '+item(c.id).title+'\n'+describe(c)),L.total+' '+money(sum),note?L.note+': '+note:''].filter(Boolean).join('\n\n');
 $('#preview').textContent=msg;$('#send').href=wa(msg)
}
function qa(data){return `<div class="qa">${data.map(([h,t])=>`<details><summary>${h}${icon('chevron-down',18)}</summary><p>${t}</p></details>`).join('')}</div>`}
function information(){
 const faq=[
 [L.how,L.howAnswer],
 [L.fixed,L.fixedAnswer],
 [L.available,L.availableAnswer],
 [L.returnQ,L.returnA],
 [L.childQ,L.childA],
 [L.changesQ,L.changesA],
 [L.officeQ,L.officeA]
 ];
 const content={
 hakkimizda:`${photo('istanbul',L.bosphorus,'widepic',false)}<h2>Get to Turkey Travel Agency</h2><p>${L.aboutTrip}</p><p>${L.aboutOnline}</p><div class="founders"><div><small>${L.agencyFounder}</small><h3>Gökhan Gümüş</h3></div><div><small>${L.siteFounder}</small><h3>Yafes GÜMÜŞ</h3></div></div>`,
 iletisim:`<h2>${L.contactWA}</h2><p>${L.contactText}</p><a href="${wa()}" class="btn green" ${newTab}>${whatsapp()} <bdi dir="ltr">+90 532 427 50 14</bdi></a><h2>${L.email}</h2><a class="orange" href="mailto:${AGENCY.email}">${AGENCY.email}</a><p>${L.online}</p>`,
 'sikca-sorulan-sorular':qa(faq),
 kosullar:`<h2>${L.confirmation}</h2><p>${L.quote}</p><h2>${L.budget}</h2><p>${L.payment}</p><h2>${L.cancellation}</h2><p>${L.cancelText}</p>`,
 gizlilik:`<h2>${L.local}</h2><p>${L.localText} ${L.langSaved}</p><button class="btn plain" data-do="clear">${L.clearLocal}</button><h2>${L.waPrivacy}</h2><p>${L.waText}</p><p>${L.contact} · <a class="orange" href="mailto:${AGENCY.email}">${AGENCY.email}</a></p>`
 };
 return `<section class="wrap standard information">${crumb([['',guidePages[page]]])}<h1>${guidePages[page]}</h1>${content[page]}</section>${custom()}`;
}
function modal(title,body,drawer=false){
 const d=$('#dialog');d.className=drawer?'drawer':'';
 d.innerHTML=`<div class="modalhead"><h2 id="modalTitle">${title}</h2><button class="tool" data-do="close" aria-label="${L.close}">${icon('x',24)}</button></div>${body}`;
 d.showModal();document.body.classList.add('modal-open');d.onclose=()=>document.body.classList.remove('modal-open');
}
function datesModal(){
 const hotel=searchTab==='oteller';
 modal(L.datePicker,`<form id="pickdate">${dateFields(search,hotel)}<p class="fine">${L.dateHint}</p><button class="btn wide">${L.apply}</button><button type="button" class="btn plain wide" data-do="resetdates">${L.reset}</button></form>`);
 const form=$('#pickdate');form.oninput=e=>{if(e.target.name==='date')adjustEnd(form)};form.onsubmit=e=>{e.preventDefault();search.date=form.elements.date.value;search.end=form.elements.end?.value||'';$('#datelabel').textContent=dateLabel();$('#dialog').close()};
}
function menuModal(){
 modal(L.menu,`<div class="drawerlinks">${pageLink('index',icon('house')+L.home)}${pageLink('turlar',icon('compass')+L.allTours)}${Object.values(groups).map(([l,s,i])=>pageLink(s,icon(i)+l)).join('')}<hr>${pageLink('sepet',icon('shopping-bag')+L.myCart)}${pageLink('favoriler',icon('heart')+L.myFav)}${Object.entries(guidePages).slice(0,3).map(([s,l])=>pageLink(s,l)).join('')}</div><a class="btn green wide" href="${wa()}" ${newTab}>${whatsapp()} ${L.chat}</a>`,true)
}
function changeBtn(btn){
 const row=btn.parentElement,o=$('output',row),min=+o.dataset.min,max=+o.dataset.max;
 o.value=clamp(+o.value+Number(btn.dataset.step),min,max);row.firstElementChild.disabled=+o.value<=min;row.lastElementChild.disabled=+o.value>=max;updatePrice()
}
function moveRail(b){
 let rail=b.closest('section').querySelector('.rail'),dir=Number(b.dataset.dir),dx=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 const current=Math.abs(rail.scrollLeft);
 let to=rail.scrollLeft+dir*dx;if(dir>0&&current+rail.clientWidth>=rail.scrollWidth-3)to=0;if(dir<0&&current<3)to=(rtl?-1:1)*rail.scrollWidth;
 rail.scrollTo({left:to,behavior:'smooth'})
}
function bindAll(){
 const d=$('#dialog');
 d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#suggest'))$('#suggest').hidden=true},{signal:listeners.signal});
 document.addEventListener('click',async e=>{
 const anchor=e.target.closest('a');
 if(isLocal&&anchor&&anchor.hash&&anchor.hash===location.hash){e.preventDefault();if(d.open)d.close();scrollTo(0,0);return}
 const btn=e.target.closest('button,[data-skip]');
 if($('#suggest')&&!e.target.closest('.where'))$('#suggest').hidden=true;
 if(!btn)return;
 const a=btn.dataset;
 if(a.skip!=null){e.preventDefault();$('#main').focus();return}
 if(a.language){switchLanguage(a.language);return}
 if(a.fav){toggleFav(a.fav);return}
 if(a.step){changeBtn(btn);return}
 if(a.tab){
  if(searchTab===a.tab)return;
  searchTab=a.tab;search.q='';search.end='';searchCat=null;
  $('.searchwrap').outerHTML=searchBlock();bindSearch();return
 }
 if(a.suggestion){search.q=item(a.suggestion).title;$('#q').value=search.q;$('#suggest').hidden=true;return}
 if(a.remove!=null){cart.splice(+a.remove,1);write('cart',cart);refreshBadges();$('#main').innerHTML=basket();return}
 switch(a.do){
 case 'slide':setSlide(+a.dir);break;
 case 'rail':moveRail(btn);break;
 case 'language':chooseLanguage();break;
 case 'menu':menuModal();break;
 case 'close':d.close();break;
 case 'dates':datesModal();break;
 case 'resetdates':search.date='';search.end='';$('#datelabel').textContent=dateLabel();d.close();break;
 case 'people':modal(L.guests,persons(search)+`<button class="btn wide" data-do="applypeople">${L.apply}</button>`);break;
 case 'applypeople':Object.assign(search,getPersons(d));$('#who').textContent=people(search);d.close();break;
 case 'clear':modal(L.clearTitle,`<p>${L.clearMsg}</p><button class="btn wide" data-do="delete">${L.clear}</button><button class="btn plain wide" data-do="close">${L.cancel}</button>`);break;
 case 'delete':favs=[];cart=[];write('fav',[]);write('cart',[]);refreshBadges();d.close();toast(L.cleared);break;
 case 'copy':try{await navigator.clipboard.writeText($('#preview').textContent);toast(L.copied)}catch{const range=document.createRange();range.selectNodeContents($('#preview'));let sel=getSelection();sel.removeAllRanges();sel.addRange(range);toast(L.copyManual)}break;
 }
 },{signal:listeners.signal})
}
function render(){
 const main=page==='index'?home():product?detail(product):isList?listPage():page==='favoriler'?favouritePage():page==='sepet'||page==='rezervasyon'?basket(page==='rezervasyon'):Object.hasOwn(guidePages,page)?information():empty('compass',L.missing,L.other,'index',L.home);
 document.body.classList.toggle('homepage',page==='index');
 $('#app').innerHTML=nav()+'<main tabindex="-1" id="main">'+main+'</main>'+footer()+'<dialog id="dialog" aria-labelledby="modalTitle"></dialog><div id="notice" role="status"></div>';
 const title=page==='index'?L.homeTitle:product?.title||$('h1')?.textContent||L.home;
 document.title=title+' | '+AGENCY.name;
 const description=product?.desc|| (page==='index'?L.tagline:title+' · '+L.tagline);
 for(const selector of ['meta[name="description"]','meta[property="og:description"]']){
   const node=$(selector);if(node)node.content=description;
 }
 const og=$('meta[property="og:title"]');if(og)og.content=document.title;
 if(isLocal)scrollTo(0,0);
 bindAll();swipe();bindSearch();bindBooking();if(isList){results();$('#order').onchange=results}
 if($('#notes')){message();$('#notes').oninput=message}
}
render();
restoreDraft();
window.addEventListener('pageshow',e=>{if(e.persisted){favs=read('fav').filter(id=>item(id));cart=read('cart').filter(c=>item(c.id));refreshBadges();if($('#dialog').open)$('#dialog').close();if(['sepet','rezervasyon','favoriler'].includes(page))location.reload();$$('[data-fav]').forEach(b=>{b.classList.toggle('loved',favs.includes(b.dataset.fav));b.setAttribute('aria-pressed',String(favs.includes(b.dataset.fav)))})}},{signal:listeners.signal});
}
mount(currentLanguage());

window.addEventListener('load',function(){
 if(document.body.dataset.page!=='index'||document.getElementById('gt-force-rev'))return;
 var style=document.createElement('style');
 style.textContent=`
  #gt-force-rev{width:100%;max-width:1280px;margin:40px auto;padding:30px 16px;box-sizing:border-box;font-family:sans-serif;position:relative;z-index:999;background:#f8fafc;border-radius:12px}
  #gt-force-rev .gt-badges{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-bottom:24px}
  #gt-force-rev .gt-badges a{display:flex;align-items:center;gap:10px;padding:12px 20px;border:1px solid #cbd5e1;border-radius:10px;text-decoration:none;color:#0f172a;background:#fff;font-weight:bold}
  #gt-force-rev .gt-badges img{height:32px;width:auto}
  #gt-force-rev .gt-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
  #gt-force-rev .gt-cards article{padding:18px;border:1px solid #e2e8f0;border-radius:10px;background:#fff}
  #gt-force-rev .gt-cards b{color:#f5b301;display:block;margin-bottom:6px;font-size:18px}
  #gt-force-rev .gt-cards p{margin:0 0 10px;color:#334155;font-style:italic}
  #gt-force-rev .gt-cards span{font-size:13px;color:#64748b}
 `;
 document.head.appendChild(style);
 var sec=document.createElement('section');
 sec.id='gt-force-rev';
 sec.innerHTML=`
  <div class="gt-badges">
   <a href="https://www.tripadvisor.com/TRIPADVISOR_LINKINIZ" target="_blank" rel="noopener noreferrer">
    <img src="assets/photos/tripadvisor.png" alt="TripAdvisor">
    <span>5.0 / 5.0</span>
   </a>
   <a href="https://www.tursab.org.tr/ddsv/BELGE_NUMARANIZ" target="_blank" rel="noopener noreferrer">
    <img src="assets/photos/tursab.png" alt="TÜRSAB">
    <span>TÜRSAB · 00000</span>
   </a>
  </div>
  <div class="gt-cards">
   <article><b>★★★★★</b><p>"Mükemmel tur ve transfer."</p><span>Sarah M.</span></article>
   <article><b>★★★★★</b><p>"Her şey saatindeydi."</p><span>Ahmet Y.</span></article>
   <article><b>★★★★★</b><p>"Sorunsuz organizasyon."</p><span>Marco Rossi</span></article>
  </div>
 `;
 var footerEl=document.querySelector('footer');
 if(footerEl&&footerEl.parentNode)footerEl.parentNode.insertBefore(sec,footerEl);
 else document.body.appendChild(sec);
});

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
function url(slug,params={}){
  const q=new URLSearchParams(Object.entries(params).filter(([,v])=>v!==''&&v!=null)).toString();
  return (isLocal?'#'+slug:slug+'.html')+(q?'?'+q:'');
}
const wa=(s='Merhaba, seyahat planım için bilgi alabilir miyim?')=>'https://wa.me/'+AGENCY.wa+'?text='+encodeURIComponent(s);
const newTab='target="_blank" rel="noopener noreferrer"';
const money=n=>n.toLocaleString('tr-TR')+' TL';
const item=id=>ITEMS.find(p=>p.id===id);
const icon=(n,s=21)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||icons.info}</svg>`;
const whatsapp=(s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1a10.9 10.9 0 0 0-9.5 16.3L1 23l5.85-1.52A10.98 10.98 0 1 0 12 1Zm0 1.96a9 9 0 0 0-7.5 14.02l-.89 3.35 3.48-.9A9 9 0 1 0 12 2.96Z"/><path d="M8.35 6.9q.54-.04.76.5l1.02 2.38q.12.32-.18.67l-.73.89q-.2.22.01.56a7.95 7.95 0 0 0 3.8 3.23q.38.14.56-.1l1.04-1.27q.2-.26.6-.1l2.47 1.14q.32.14.28.46c-.15 1.65-1.24 2.55-2.78 2.58-2.44.04-5.72-2.33-7.58-4.89C5.8 10.45 6.04 8.58 7.14 7.4q.5-.6 1.21-.5Z"/></svg>`;
const brand=`<a class="brand" href="${url('index')}" aria-label="Get to Turkey Travel Agency, ana sayfa"><img width="44" height="53" src="assets/logo.svg" alt=""><span>Get to Turkey<small>TRAVEL AGENCY</small></span></a>`;
const photo=(name,alt='',cls='',lazy=true)=>`<img class="${cls}" src="assets/photos/${name}.jpg" alt="${esc(alt)}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const groups={
  tur:['Türkiye Turları','turkiye-turlari','map'],misir:['Mısır Turları','misir-turlari','landmark'],
  otel:['Oteller','oteller','bed-double'],transfer:['Transfer','transfer','car-front'],aktivite:['Aktiviteler','aktiviteler','hot-air-balloon']
};
const tabs={turlar:['Tur','map','Nereye gitmek istersiniz?'],oteller:['Otel','bed-double','Şehir veya otel arayın'],transfer:['Transfer','car-front','Havalimanı veya bölge'],aktiviteler:['Aktivite','hot-air-balloon','Bölge veya aktivite']};
const keyFor=s=>Object.keys(groups).find(k=>groups[k][1]===s);
const products=s=>ITEMS.filter(p=>s==='turlar'?['tur','misir'].includes(p.cat):p.cat===keyFor(s));
const category=p=>groups[p.cat];
const titleOf=s=>s==='turlar'?'Tüm Turlar':groups[keyFor(s)]?.[0]||'';
function read(k){try{let a=JSON.parse(localStorage.getItem('gtt-'+k));return Array.isArray(a)?a:[]}catch{return []}}
function write(k,data){try{localStorage.setItem('gtt-'+k,JSON.stringify(data))}catch{toast('Kaydetmek için tarayıcınızda site verilerine izin verin.')}}
let favs=read('fav').filter(id=>item(id)), cart=read('cart').filter(a=>a&&item(a.id));
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const today=()=>iso(new Date());
const addDays=(str,n)=>{let d=new Date(str+'T12:00:00');d.setDate(d.getDate()+n);return iso(d)};
const validDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&iso(new Date(s+'T12:00:00'))===s;
const fmt=s=>validDate(s)?new Date(s+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:'numeric'}):'Tarih seçin';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,parseInt(v,10)||min));
const byQuery=Object.fromEntries(qs);
const pref={date:validDate(byQuery.date)&&byQuery.date>=today()?byQuery.date:'',adults:clamp(qs.get('adults')||2,1,24),kids:clamp(qs.get('kids'),0,12),end:validDate(byQuery.end)?byQuery.end:''};
let noticeTimer;
function toast(msg){let t=$('#notice'); t.textContent=msg;t.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>t.classList.remove('show'),3200)}
function pageLink(slug,text,cls=''){return `<a class="${cls}" href="${url(slug)}">${text}</a>`}
function counter(k,n){return `<span class="count ${n?'':'off'}" data-count="${k}">${n}</span>`}
function nav(){
  const navLinks=Object.entries(groups).map(([key,[label,link,i]])=>`<div class="navitem"><a class="${page===link||item(page)?.cat===key?'here':''}" href="${url(link)}">${label}${icon('chevron-down',15)}</a>
    <div class="dropdown"><strong>${icon(i)}${label}</strong>${products(link).map(p=>pageLink(p.id,p.title)).join('')}${pageLink(link,'Tümünü gör','orange')}</div></div>`).join('');
  const bag=icon('shopping-bag',23)+counter('cart',cart.length),heart=icon('heart',23)+counter('fav',favs.length);
  return `<a class="skip" href="#main" data-skip>İçeriğe geç</a><header class="top"><div class="wrap bar">${brand}<nav class="desktop" aria-label="Ana menü">${navLinks}</nav>
    <div class="tools"><a class="tool d-heart" aria-label="Favorilerim" href="${url('favoriler')}">${heart}</a><a class="tool" aria-label="Sepetim" href="${url('sepet')}">${bag}</a>
    <a class="chat" aria-label="WhatsApp üzerinden yazın" href="${wa()}" ${newTab}>${whatsapp()}WhatsApp</a><button class="tool hamburger" aria-label="Menüyü aç" data-do="menu">${icon('menu',27)}</button></div></div></header>
    <nav class="bottom" aria-label="Kısayollar">${[['index','Ana Sayfa','house'],['turlar','Turlar','compass'],['favoriler','Favoriler','heart'],['sepet','Sepet','shopping-bag']].map(([slug,l,i])=>pageLink(slug,`<span>${i==='heart'?heart:i==='shopping-bag'?bag:icon(i,23)}</span>${l}`,page===slug?'here':'')).join('')}<a href="${wa()}" ${newTab}>${whatsapp(24)}WhatsApp</a></nav>`
}
const guidePages={hakkimizda:'Hakkımızda',iletisim:'İletişim','sikca-sorulan-sorular':'Sıkça Sorulan Sorular',kosullar:'Rezervasyon Koşulları',gizlilik:'Gizlilik ve Veriler'};
function footer(){return `<footer><div class="wrap"><div class="footgrid"><div>${brand}<p>Türkiye ve Mısır’da turlar, konaklama, özel transfer ve aktiviteler için online seyahat acenteniz.</p></div>
<div><b>Keşfet</b>${Object.values(groups).map(([l,s])=>pageLink(s,l)).join('')}</div>
<div><b>Bilgi</b>${Object.entries(guidePages).map(([s,l])=>pageLink(s,l)).join('')}</div>
<div><b>İletişim</b><a href="${wa()}" ${newTab}>${whatsapp(19)} +90 532 427 50 14</a><a href="mailto:${AGENCY.email}">${icon('mail',18)} ${AGENCY.email}</a><p>Rezervasyon taleplerini WhatsApp üzerinden alıyoruz.</p></div></div>
<div class="copyright"><span>© ${new Date().getFullYear()} Get to Turkey Travel Agency</span><span>Acente Kurucusu Gökhan Gümüş &nbsp; · &nbsp; Site Kurucusu Yafes GÜMÜŞ</span></div></div></footer>`}
function crumb(list){return `<nav class="crumb" aria-label="Sayfa yolu">${pageLink('index','Ana Sayfa')}${list.map(([slug,label])=>icon('chevron-right',14)+(slug?pageLink(slug,label):'<span>'+esc(label)+'</span>')).join('')}</nav>`}
const favBtn=p=>`<button class="like ${favs.includes(p.id)?'loved':''}" data-fav="${p.id}" aria-label="${p.title} favori seçimi" aria-pressed="${favs.includes(p.id)}">${icon('heart',20)}</button>`;
const unit=p=>p.cat==='otel'?'Oda / gece':p.cat==='transfer'||p.id==='atv'?'Araç başı':'Kişi başı';
function card(p,params={}){
  return `<article class="card"><a href="${url(p.id,params)}"><div class="cover">${photo(p.img,p.title)}
  <span>${icon(p.cat==='otel'?'moon':p.cat==='transfer'?'car-front':'clock-3',16)}${p.duration}</span></div>
  <div class="cardtxt"><div class="place">${icon('map-pin',16)}${p.place}</div><h3>${p.title}</h3><p>${p.style}</p><div class="cost"><div><small>${unit(p)} · Yaklaşık</small><b>${money(p.price)}</b></div><span>İncele ${icon('chevron-right',16)}</span></div></div></a>${favBtn(p)}</article>`;
}
const arrows=(type='rail')=>['left','right'].map((side,i)=>`<button class="circle" data-do="${type}" data-dir="${i?1:-1}" aria-label="${i?'Sonraki':'Önceki'} ${type==='rail'?'seçenekler':'rota'}">${icon('chevron-'+side,21)}</button>`).join('');
function heading(label,link,all,hasArrows=true){return `<div class="sectionhead"><h2>${label}</h2><div>${link?pageLink(link,all,'seeall'):''}${hasArrows?arrows():''}</div></div>`}
function shelf(label,link,all,items){return `<section class="wrap shelf">${heading(label,link,all,items.length>3)}<div class="rail ${items.length===3?'three':''}">${items.map(p=>card(p)).join('')}</div></section>`}
const slides=[
 ['kapadokya','Kapadokya','Nevşehir, Türkiye','Gün doğumunda balonlarla renklenen vadileri keşfet.','Kapadokya vadilerinde sıcak hava balonları'],
 ['cairo','Kahire','Gize, Mısır','Piramitlerin gölgesinde binlerce yıllık bir yolculuğa çık.','Gize Piramitleri'],
 ['fethiye','Ölüdeniz','Muğla, Türkiye','Kelebekler Vadisi’ne doğru turkuaz sularda yol al.','Ölüdeniz sahili'],
 ['karadeniz','Karadeniz','Rize, Türkiye','Bulutların üzerinde bir sabaha, yemyeşil yaylalara uyan.','Karadeniz yaylaları']
];
let si=0;
function slideCopy(){let [,t,l,d]=slides[si],pid=['kapadokya','kahire','fethiye','karadeniz'][si]; return `<div class="herocopy"><span>${icon('map-pin',19)} ${l}</span><h1>${t}</h1><p>${d}</p><a class="btn herocta" href="${url(pid)}">Turu İncele ${icon('chevron-right',18)}</a></div>`}
function hero(){return `<section class="hero" aria-label="Öne çıkan rotalar"><div class="heroimgs">${slides.map(([src,t,l,d,alt],i)=>photo(src,alt,i?'':'active',i!==0)).join('')}</div>
<div class="wrap heroinner"><div id="heroWord" aria-live="polite">${slideCopy()}</div>
<div class="slidecontrol"><b id="curr">01</b><div class="progress"><i></i></div><span>04</span>${arrows('slide')}</div></div></section>`}
function setSlide(n){si=(si+n+4)%4;$$('.heroimgs img').forEach((im,i)=>im.classList.toggle('active',i===si));$('#heroWord').innerHTML=slideCopy();$('#curr').textContent='0'+(si+1);$('.progress i').style.width=25*(si+1)+'%'}
let startX,startY;
function swipe(){let h=$('.hero');if(!h)return;h.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});h.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-startY))setSlide(dx<0?1:-1)},{passive:true})}
const isList=page==='turlar'||!!keyFor(page);
let searchTab=Object.keys(tabs).includes(page)?page:'turlar',searchCat=keyFor(page);
let search={q:(qs.get('q')||'').slice(0,60),...pref};
function people(s){return s.adults+' Yetişkin'+(s.kids?', '+s.kids+' Çocuk':'')}
const normalize=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function matches(p,q){const text=normalize([p.place,p.title,p.style,p.cat,category(p)[0],p.desc,p.plan,p.id==='sarm'?'sharm el sheikh':p.id==='kahire'?'cairo egypt':''].join(' '));return normalize(q).split(/\s+/).every(w=>text.includes(w))}
function searchBlock(){
  return `<div class="wrap searchwrap"><div class="searchbox"><div class="tabs">${Object.entries(tabs).map(([k,[l,i]])=>`<button data-tab="${k}" aria-pressed="${k===searchTab}">${icon(i,23)}${l}</button>`).join('')}</div>
  <form id="searchform" autocomplete="off"><div class="where field">${icon('map-pin',25)}<div><label for="q">${searchTab==='transfer'?'Güzergâh':'Nereye?'}</label><input id="q" type="search" placeholder="${tabs[searchTab][2]}" value="${esc(search.q)}" maxlength="60"></div>
  <div id="suggest" hidden></div></div>
  <button type="button" class="field when" data-do="dates">${icon('calendar-days',24)}<span><b>${searchTab==='oteller'?'Giriş – Çıkış':'Tarih'}</b><span id="datelabel">${dateLabel()}</span></span>${icon('chevron-down',17)}</button>
  <button type="button" class="field who" data-do="people">${icon('users-round',24)}<span><b>Misafirler</b><span id="who">${people(search)}</span></span>${icon('chevron-down',17)}</button>
  <button class="btn searchbtn">${icon('search',23)}${tabs[searchTab][0]} Ara</button></form></div></div>`;
}
function dateLabel(){return search.date?(searchTab==='oteller'&&search.end?fmt(search.date).slice(0,-5)+' – '+fmt(search.end).slice(0,-5):fmt(search.date)):'Tarih seçin'}
function suggest(){
 let v=$('#q').value, box=$('#suggest'), opts=products(searchTab).filter(p=>matches(p,v)).slice(0,6);
 box.innerHTML=`<b>${v?'Arama önerileri':'Popüler seçenekler'}</b>${opts.map(p=>`<button type="button" data-suggestion="${p.id}">${photo(p.img)}<span>${p.title}<small>${p.place}</small></span></button>`).join('')||'<p>Bu aramayla eşleşen seçenek bulunamadı.</p>'}`;box.hidden=false;
}
function bindSearch(){
 const form=$('#searchform');if(!form)return;
 $('#q').oninput=()=>{search.q=$('#q').value;suggest()};$('#q').onfocus=suggest;
 form.onsubmit=e=>{e.preventDefault();let route=searchTab;
 if(searchTab==='turlar'&&searchCat&&!search.q&&['tur','misir'].includes(searchCat))route=groups[searchCat][1];
 const target=url(route,{...search,q:$('#q').value.trim()});
 if(isLocal&&location.hash===target){$('#found').scrollIntoView({block:'start'});$('#suggest').hidden=true}else location.href=target};
}
function home(){return hero()+searchBlock()+shelf('Popüler Turlar','turlar','Tüm turlar',products('turlar'))+
`<section class="wrap region"><div><span>${icon('landmark',20)} Mısır</span><h2>Kızıldeniz’den Nil’e</h2><p>Piramitleri keşfet, Luksor’u gez ya da mercan resiflerine dal.</p>${pageLink('misir-turlari','Mısır Turlarını Keşfet','btn light')}</div></section>`+
shelf('Otel Seçenekleri','oteller','Tüm oteller',products('oteller'))+shelf('Aktiviteler','aktiviteler','Tüm aktiviteler',products('aktiviteler'))+shelf('Havalimanı Transferleri','transfer','Tüm transferler',products('transfer'))+
`<section class="wrap allroutes">${heading('Tüm Turlar','turlar','Listele',false)}<div>${products('turlar').map(p=>pageLink(p.id,photo(p.img)+'<span>'+p.title+'<small>'+p.duration+'</small></span>'+icon('chevron-right',18))).join('')}</div></section>`+custom()}
function custom(){return `<section class="wrap"><div class="custom"><span>${icon('map-pinned',34)}</span><div><h2>Rotanı birlikte çizelim</h2><p>İstediğin yeri, tarihleri ve kişi sayısını yaz. Sana özel bir plan hazırlayalım.</p></div><a class="btn green" href="${wa('Merhaba, bana özel bir seyahat planı oluşturmak istiyorum.')}" ${newTab}>${whatsapp()} WhatsApp’tan Yaz</a></div></section>`}
function empty(i,t,d,link='turlar',label='Turları Keşfet'){return `<div class="empty">${icon(i,44)}<h2>${t}</h2><p>${d}</p>${pageLink(link,label,'btn')}</div>`}
function listPage(){
 let name=titleOf(page);
 return `<section class="wrap listintro">${crumb([['',name]])}<h1>${name}</h1></section>${searchBlock()}
 <section class="wrap results"><div class="filters"><div>${['turlar','turkiye-turlari','misir-turlari'].includes(page)?['turlar','turkiye-turlari','misir-turlari'].map(k=>`<a class="chip ${k===page?'selected':''}" href="${url(k,search)}">${titleOf(k)}</a>`).join(''):''}</div>
 <label class="sort">${icon('sliders-horizontal',17)}<select id="order" aria-label="Sıralama"><option value="">Önerilen sıralama</option><option value="low">Önce düşük fiyat</option><option value="high">Önce yüksek fiyat</option><option value="name">İsme göre</option></select>${icon('chevron-down',15)}</label></div>
 <div id="found"></div></section>${custom()}`;
}
function results(){
 const order=$('#order').value,q=(qs.get('q')||'').slice(0,60),opts=products(page).filter(p=>matches(p,q));
 if(order)opts.sort((a,b)=>order==='name'?a.title.localeCompare(b.title,'tr'):(a.price-b.price)*(order==='low'?1:-1));
 $('#found').innerHTML=`<p class="summary">${q?'“'+esc(q)+'” için ':''}<b>${opts.length} seçenek</b>${q?' · '+pageLink(page,'Aramayı temizle','orange'):''}${pref.date?' · '+fmt(pref.date)+' için müsaitlik WhatsApp üzerinden teyit edilir.':''}</p>`+(opts.length?`<div class="grid">${opts.map(p=>card(p,pref)).join('')}</div>`:empty('search','Sonuç bulunamadı','Başka bir şehir veya hizmet arayabilirsin.',page,'Tüm seçenekleri gör'));
}
function favouritePage(){return `<section class="wrap standard">${crumb([['','Favorilerim']])}<h1>Favorilerim</h1><div id="favourites">${favourites()}</div></section>`}
function favourites(){return favs.length?`<div class="grid">${favs.map(id=>card(item(id))).join('')}</div>`:empty('heart','Henüz favorin yok','Beğendiğin seçenekleri kalp simgesiyle burada saklayabilirsin.')}
function refreshBadges(){
 for(let [k,n] of [['cart',cart.length],['fav',favs.length]]) $$('[data-count="'+k+'"]').forEach(el=>{el.classList.toggle('off',!n);el.textContent=n})
}
function toggleFav(id){
 const active=!favs.includes(id);
 favs=active?[id,...favs]:favs.filter(f=>f!==id);write('fav',favs);
 $$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('loved',active);b.setAttribute('aria-pressed',String(active))});refreshBadges();
 if($('#favourites'))$('#favourites').innerHTML=favourites();toast(active?'Favorilerine eklendi':'Favorilerinden çıkarıldı')
}
const isHotel=p=>p.cat==='otel',isTransfer=p=>p.cat==='transfer';
function calc(p,c){
 let nights=isHotel(p)&&validDate(c.date)&&validDate(c.end)?Math.max(1,Math.round((Date.parse(c.end)-Date.parse(c.date))/86400000)):1;
 const count=c.adults+c.kids;
 if(isHotel(p)){let rooms=Math.ceil(count/2);return {sum:rooms*nights*p.price,basis:rooms+' oda × '+nights+' gece'}}
 if(isTransfer(p)||p.id==='atv'){let cars=Math.ceil(count/(p.id==='atv'?2:6));return {sum:cars*p.price,basis:cars+' araç'}}
 return {sum:c.adults*p.price,basis:c.adults+' yetişkin'}
}
function qty(key,label,min,max,n,sub=''){
 return `<div class="qty"><span>${label}${sub?'<small>'+sub+'</small>':''}</span><div class="stepper"><button type="button" aria-label="${label} azalt" data-step="-1" ${n<=min?'disabled':''}>${icon('minus',16)}</button><output data-key="${key}" data-min="${min}" data-max="${max}">${n}</output><button type="button" aria-label="${label} artır" data-step="1" ${n>=max?'disabled':''}>${icon('plus',16)}</button></div></div>`
}
function persons(c){return qty('adults','Yetişkin',1,24,c.adults)+qty('kids','Çocuk',0,12,c.kids,'Yaşa göre fiyat alınır')}
function getPersons(el){return {adults:+$('[data-key="adults"]',el).value,kids:+$('[data-key="kids"]',el).value}}
function dateFields(c,hotel){
 return `<div class="datefields ${hotel?'pair':''}"><label>${hotel?'Giriş tarihi':'Talep edilen tarih'}<input type="date" name="date" min="${today()}" value="${esc(c.date)}" required></label>${hotel?`<label>Çıkış tarihi<input type="date" name="end" value="${esc(c.end)}" min="${addDays(c.date||today(),1)}" required></label>`:''}</div>`
}
function adjustEnd(form){let d=form.elements.date,e=form.elements.end;if(e&&d.value){e.min=addDays(d.value,1);if(!e.value||e.value<=d.value)e.value=e.min}}
let product=item(page),idx=qs.has('edit')&&cart[Number(qs.get('edit'))]?.id===page?Number(qs.get('edit')):-1;
function bookingData(form){
 const f=Object.fromEntries(new FormData(form));
 return {id:page,...getPersons(form),date:f.date,end:f.end||'',direction:f.direction||'',time:f.time||''}
}
function booking(p){
 const c=idx>=0?cart[idx]:{...pref,end:pref.date&&isHotel(p)&&pref.end<=pref.date?addDays(pref.date,1):pref.end};
 return `<form class="panel booking" id="booking"><div class="headline"><div><small>${unit(p)} · Yaklaşık</small><strong>${money(p.price)}</strong></div>${icon(category(p)[2],32)}</div>
 ${dateFields(c,isHotel(p))}
 ${isTransfer(p)?`<div class="pair service"><label>Yön<select name="direction"><option ${c.direction==='Havalimanından'?'selected':''}>Havalimanından</option><option ${c.direction==='Havalimanına'?'selected':''}>Havalimanına</option></select></label><label>Alış saati<input type="time" name="time" required value="${esc(c.time)}"></label></div>`:''}
 ${persons(c)}
 <div id="calculated" aria-live="polite"></div>
 <button type="submit" class="btn wide">${icon('shopping-bag')}${idx>=0?'Sepeti Güncelle':'Sepete Ekle'}</button>
 <a href="${wa('Merhaba, '+p.title+' hakkında bilgi alabilir miyim?')}" class="btn outline wide" id="quick" ${newTab}>${whatsapp()}WhatsApp’tan Sor</a>
 <p class="fine">Kesin fiyat ve müsaitlik için WhatsApp’tan onay alın. Bu aşamada ödeme alınmaz.</p></form>`
}
function updatePrice(){
 const form=$('#booking');if(!form)return;
 const c=bookingData(form),p=product,{sum,basis}=calc(p,c);
 $('#calculated').innerHTML=`<small>${basis} × ${money(p.price)}</small><div class="line"><b>Tahmini toplam</b><strong>${money(sum)}</strong></div>${c.kids&&!isHotel(p)&&!isTransfer(p)&&p.id!=='atv'?'<small>Çocuk ücreti bu tutara dahil değil.</small>':''}`;
 $('#quick').href=wa('Merhaba, '+p.title+' için fiyat ve müsaitlik bilgisi alabilir miyim?\n'+describe(c,false));
}
function detail(p){
 let [l,s,i]=category(p),planTitle=isHotel(p)?'Konaklama detayları':isTransfer(p)?'Transfer detayları':p.cat==='aktivite'?'Aktivite programı':'Tur programı';
 return `<section class="wrap detail">${crumb([[s,l],['',p.title]])}<div class="detailsgrid"><div><div class="detailimg">${photo(p.img,p.title,'',false)}${favBtn(p)}</div>
 <div class="place">${icon('map-pin',18)}${p.place}</div><h1>${p.title}</h1><div class="meta"><span>${icon('clock',18)}${p.duration}</span><span>${icon(i,18)}${p.style}</span></div><p class="intro">${p.desc}</p></div>
 ${booking(p)}
 <div class="program"><h2>${planTitle}</h2>${p.plan.split('|').map((row,j)=>{let [head,txt]=row.split(' / ');return `<div class="stop"><i>${j+1}</i><div><h3>${head}</h3><p>${txt}</p></div></div>`}).join('')}
 <div class="terms"><h3>${icon('check',20)}Önerilen kapsama dahil</h3><p>${p.inc}.</p><h3>${icon('plus',20)}Ek ücrete tabi</h3><p>${p.extra}.</p></div>
 <p class="fine">Bu bir seyahat önerisidir. Görseller temsilidir. ${isHotel(p)?'Tesis adı, oda tipi ve kesin fiyat teklif aşamasında paylaşılır. İki kişiye bir oda üzerinden hesaplanır.':isTransfer(p)?'Altı kişiye bir araç üzerinden tahmin yapılır. Bagaj sayısına göre araç değişebilir.':'Tarih, program ve ücretler rezervasyon öncesinde teyit edilir.'}</p></div></div></section>
 ${shelf('Bunlar da ilgini çekebilir',s,l,[...products(s).filter(x=>x.id!==p.id),...ITEMS.filter(x=>x.cat!==p.cat)].slice(0,4))}`
}
function describe(c,price=true){
 const p=item(c.id),a=calc(p,c);
 return [c.date?fmt(c.date)+(c.end?' – '+fmt(c.end):''):'',c.direction,c.time,people(c),price?((isHotel(p)||isTransfer(p)||p.id==='atv')?a.basis+' · ':'')+'Yaklaşık '+money(a.sum):''].filter(Boolean).join(' | ')
}
function bindBooking(){
 const form=$('#booking');if(!form)return;
 form.oninput=e=>{if(e.target.name==='date')adjustEnd(form);updatePrice()};updatePrice();
 form.onsubmit=e=>{
 e.preventDefault();const line=bookingData(form);
 if(idx>=0)cart[idx]=line;else cart.push(line);
 write('cart',cart);refreshBadges();
 if(idx>=0){location.href=url('sepet');return}
 modal('Sepetine eklendi',`<div class="added">${photo(product.img)}<div><b>${product.title}</b><p>${fmt(line.date)} · ${people(line)}</p></div></div>${pageLink('sepet','Sepeti Gör ('+cart.length+')','btn wide')}${pageLink('index','Keşfetmeye Devam Et','btn plain wide')}`)
 }
}
function basket(checkout=false){
 const name=checkout?'Rezervasyon Talebi':'Sepetim';
 if(!cart.length)return `<section class="wrap standard"><h1>Sepetim</h1>${empty('shopping-bag','Sepetin boş','Seyahatini planlamak için tarih ve kişi sayısını seçip sepete ekle.')}</section>`;
 let expired=cart.some(c=>!validDate(c.date)||c.date<today());
 if(checkout&&expired)return basket(false);
 const sum=cart.reduce((n,c)=>n+calc(item(c.id),c).sum,0);
 const notes=cart.some(c=>c.kids)?' Çocuklar için varsa ek ücret ayrıca hesaplanır.':'';
 return `<section class="wrap standard">${crumb(checkout?[['sepet','Sepetim'],['',name]]:[['',name]])}<h1>${name}</h1><div class="basket"><div>
 ${cart.map((c,j)=>{let p=item(c.id);return `<article class="basketline">${photo(p.img,p.title)}<div><a href="${url(c.id,{edit:j})}"><h3>${p.title}</h3></a><p>${esc(describe(c,false))}</p>${c.date<today()?'<strong class="orange">Lütfen tarihi güncelle.</strong>':''}<div class="line"><div class="actions"><a class="edit" href="${url(c.id,{edit:j})}">${icon('pencil',15)} Düzenle</a>${checkout?'':`<button type="button" data-remove="${j}">Kaldır</button>`}</div><b>${money(calc(p,c).sum)}</b></div></div></article>`}).join('')}
 ${checkout?`<div class="request"><h2>Acente için notun</h2><label>Özel istekler, çocuk yaşları veya buluşma noktası (isteğe bağlı)<textarea id="notes" maxlength="450" placeholder="Örneğin, otelde deniz manzaralı oda tercih ediyoruz."></textarea></label><p>WhatsApp’ta açılacak mesaj</p><pre id="preview"></pre></div>`:pageLink('index','Alışverişe devam et','orange')} 
 </div><aside class="panel total"><h2>Talep özeti</h2><p>${cart.length} seçim</p><div class="line"><b>Tahmini toplam</b><strong>${money(sum)}</strong></div>
 <p class="fine">Kesin ücret ve müsaitlik acente tarafından WhatsApp üzerinden teyit edilir.${notes}</p>
 ${checkout?`<a class="btn green wide" id="send" ${newTab}>${whatsapp()}WhatsApp’ta Aç</a><button class="btn plain wide" data-do="copy">${icon('copy',18)}Mesajı Kopyala</button><p class="fine">Talebin iletilmesi için WhatsApp’ta gönder tuşuna bas. Bu işlem ödeme veya kesin rezervasyon oluşturmaz.</p>${pageLink('sepet','Sepete dön','orange')}`:expired?'<p class="orange">Geçmiş tarihli seçimleri düzenle.</p>':pageLink('rezervasyon','Rezervasyon Talebi Oluştur','btn wide')}
 </aside></div></section>`;
}
function message(){
 const sum=cart.reduce((n,c)=>n+calc(item(c.id),c).sum,0),note=$('#notes').value.trim();
 const msg=['Merhaba Get to Turkey, aşağıdaki seçimler için müsaitlik ve kesin fiyat rica ediyorum.',...cart.map((c,j)=>(j+1)+'. '+item(c.id).title+'\n'+describe(c)),'Tahmini toplam '+money(sum),note?'Notum: '+note:''].filter(Boolean).join('\n\n');
 $('#preview').textContent=msg;$('#send').href=wa(msg)
}
function qa(data){return `<div class="qa">${data.map(([h,t])=>`<details><summary>${h}${icon('chevron-down',18)}</summary><p>${t}</p></details>`).join('')}</div>`}
function information(){
 const faq=[
 ['Nasıl rezervasyon yapabilirim?','Bir hizmet seç, tarih ve misafirleri belirleyip sepete ekle. Sepette talebini kontrol et. WhatsApp’ta açılan mesajı gönderdiğinde ekip sana kesin fiyatı ve uygun seçenekleri iletir.'],
 ['Fiyatlar kesin mi?','Tutarlar, benzer hizmetlerin ilan fiyatları baz alınarak hazırlanmış yaklaşık bütçelerdir. Tarih, oda tipi, kur, yaş ve müsaitlik tutarı değiştirir. Talep gönderirken ödeme alınmaz.'],
 ['Seçtiğim tarih uygun mu?','Takvimde seyahat etmek istediğin günü seçersin. Canlı kontenjan gösterilmez. Acente bu tarihe uygun seçenekleri kontrol edip WhatsApp üzerinden sana döner.'],
 ['Transferi dönüş yönünde seçebilir miyim?','Transfer detayında havalimanına veya havalimanından yönünü seçebilirsin. Gidiş ve dönüşü farklı tarihlerle sepete iki ayrı seçim olarak ekle.'],
 ['Çocuk fiyatını nasıl öğrenirim?','Kişi başı turlarda tahmine yalnızca yetişkin tutarları dahildir. Çocukların seyahat günündeki yaşlarını talep notuna eklersen ücret teyit edilir.'],
 ['Seyahatimi değiştirebilir miyim?','Göndermeden önce sepetinden her seçimi düzenleyebilirsin. Onaylı rezervasyonlarda değişiklik ve iptal şartları hizmet sağlayıcısına göre belirlenir. Bize WhatsApp üzerinden ulaş.'],
 ['Bir ofisiniz var mı?','Online çalışıyoruz. Fiziksel satış ofisimiz yok. Türkiye’den veya yurt dışından aynı WhatsApp numarasına yazabilirsin.']
 ];
 const content={
 hakkimizda:`${photo('istanbul','İstanbul Boğazı','widepic',false)}<h2>Get to Turkey Travel Agency</h2><p>İstanbul’da bir gün, Kapadokya’da bir hafta sonu ya da Nil Vadisi’nde bir yolculuk. Seyahatin için tur, otel, transfer ve aktiviteleri aynı planda bir araya getiriyoruz.</p><p>Fiziksel mağazamız yok. İlk sorundan rezervasyon teyidine kadar WhatsApp üzerinden iletişim kuruyoruz. Katalogdaki rotaları doğrudan seçebilir veya kendi tarihlerin ve ilgi alanların için özel bir plan isteyebilirsin.</p><div class="founders"><div><small>Acente Kurucusu</small><h3>Gökhan Gümüş</h3></div><div><small>Site Kurucusu</small><h3>Yafes GÜMÜŞ</h3></div></div>`,
 iletisim:`<h2>WhatsApp üzerinden bize yaz</h2><p>Türkiye’den ve yurt dışından rezervasyon talepleri için aynı numarayı kullanabilirsin. Gideceğin bölgeyi, tarih aralığını ve kaç kişi olacağınızı yazman yeterli.</p><a href="${wa()}" class="btn green" ${newTab}>${whatsapp()} +90 532 427 50 14</a><h2>E-posta</h2><a class="orange" href="mailto:${AGENCY.email}">${AGENCY.email}</a><p>Tüm hizmetlerimizi online sunuyoruz. Fiziksel satış ofisimiz bulunmuyor.</p>`,
 'sikca-sorulan-sorular':qa(faq),
 kosullar:`<h2>Talep ve onay</h2><p>Bu sayfalarda sunulan programlar seyahat önerileridir. Sepete eklemek veya mesaj göndermek yer ayırmaz. Kesin program, tarih, fiyat, nelerin dahil olduğu ve sağlayıcının koşulları teklifle birlikte teyit edilir.</p><h2>Bütçe ve ödeme</h2><p>Tutarlar Türk lirası cinsinden tahmini fiyatlardır. Otellerde iki kişilik bir oda, özel transferlerde altı kişilik araç esas alınır. Çocuk ücretleri, tek kişi oda farkları, ekstra turlar ve para birimi değişiklikleri fiyatı etkileyebilir. Site kart bilgisi istemez ve ödeme almaz.</p><h2>İptal ve değişiklik</h2><p>Teklifin iptal, iade ve değişiklik şartlarını onay vermeden önce yazılı olarak iste. Mevcut talebinle ilgili değişiklikler için acenteye WhatsApp üzerinden yaz.</p>`,
 gizlilik:`<h2>Bu cihazda saklananlar</h2><p>Favoriler ve sepet bilgileri tarayıcının yerel depolamasında tutulur. Tarihler ve kişi sayısı arama bağlantısında da yer alabilir. Özel notlar yerel sepete kaydedilmez. Tarayıcı verilerini temizlediğinde kayıtlı seçimler silinir.</p><button class="btn plain" data-do="clear">Favorileri ve sepeti temizle</button><h2>WhatsApp ve iletişim</h2><p>WhatsApp bağlantısını açtığında mesaj metni WhatsApp’a aktarılır. Acente mesajını sen gönderdiğinde görür. Mesajda kart, kimlik veya pasaport bilgisi paylaşma. WhatsApp ve e-posta uygulamalarının kendi gizlilik koşulları geçerlidir.</p><p>Bilgi talepleri için <a class="orange" href="mailto:${AGENCY.email}">${AGENCY.email}</a> adresine yazabilirsin.</p>`
 };
 return `<section class="wrap standard information">${crumb([['',guidePages[page]]])}<h1>${guidePages[page]}</h1>${content[page]}</section>${custom()}`;
}
function modal(title,body,drawer=false){
 const d=$('#dialog');d.className=drawer?'drawer':'';
 d.innerHTML=`<div class="modalhead"><h2 id="modalTitle">${title}</h2><button class="tool" data-do="close" aria-label="Kapat">${icon('x',24)}</button></div>${body}`;
 d.showModal();document.body.classList.add('modal-open');d.onclose=()=>document.body.classList.remove('modal-open');
}
function datesModal(){
 const hotel=searchTab==='oteller';
 modal('Tarih seçimi',`<form id="pickdate">${dateFields(search,hotel)}<p class="fine">Tercih ettiğin tarihi seç. Müsaitlik için acenteden teyit alınır.</p><button class="btn wide">Uygula</button><button type="button" class="btn plain wide" data-do="resetdates">Tarihi kaldır</button></form>`);
 const form=$('#pickdate');form.oninput=e=>{if(e.target.name==='date')adjustEnd(form)};form.onsubmit=e=>{e.preventDefault();search.date=form.elements.date.value;search.end=form.elements.end?.value||'';$('#datelabel').textContent=dateLabel();$('#dialog').close()};
}
function menuModal(){
 modal('Menü',`<div class="drawerlinks">${pageLink('index',icon('house')+'Ana Sayfa')}${pageLink('turlar',icon('compass')+'Tüm Turlar')}${Object.values(groups).map(([l,s,i])=>pageLink(s,icon(i)+l)).join('')}<hr>${pageLink('sepet',icon('shopping-bag')+'Sepetim')}${pageLink('favoriler',icon('heart')+'Favorilerim')}${Object.entries(guidePages).slice(0,3).map(([s,l])=>pageLink(s,l)).join('')}</div><a class="btn green wide" href="${wa()}" ${newTab}>${whatsapp()} WhatsApp’tan Yaz</a>`,true)
}
function changeBtn(btn){
 const row=btn.parentElement,o=$('output',row),min=+o.dataset.min,max=+o.dataset.max;
 o.value=clamp(+o.value+Number(btn.dataset.step),min,max);row.firstElementChild.disabled=+o.value<=min;row.lastElementChild.disabled=+o.value>=max;updatePrice()
}
function moveRail(b){
 let rail=b.closest('section').querySelector('.rail'),dir=Number(b.dataset.dir),dx=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
 let to=rail.scrollLeft+dir*dx;if(dir>0&&rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3)to=0;if(dir<0&&rail.scrollLeft<3)to=rail.scrollWidth;
 rail.scrollTo({left:to,behavior:'smooth'})
}
function bindAll(){
 const d=$('#dialog');
 d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#suggest'))$('#suggest').hidden=true});
 document.addEventListener('click',async e=>{
 const anchor=e.target.closest('a');
 if(isLocal&&anchor&&anchor.hash&&anchor.hash===location.hash){e.preventDefault();if(d.open)d.close();scrollTo(0,0);return}
 const btn=e.target.closest('button,[data-skip]');
 if($('#suggest')&&!e.target.closest('.where'))$('#suggest').hidden=true;
 if(!btn)return;
 const a=btn.dataset;
 if(a.skip!=null){e.preventDefault();$('#main').focus();return}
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
 case 'menu':menuModal();break;
 case 'close':d.close();break;
 case 'dates':datesModal();break;
 case 'resetdates':search.date='';search.end='';$('#datelabel').textContent=dateLabel();d.close();break;
 case 'people':modal('Misafirler',persons(search)+'<button class="btn wide" data-do="applypeople">Uygula</button>');break;
 case 'applypeople':Object.assign(search,getPersons(d));$('#who').textContent=people(search);d.close();break;
 case 'clear':modal('Seçimleri temizle','<p>Bu cihazdaki favorilerin ve sepetin silinecek.</p><button class="btn wide" data-do="delete">Temizle</button><button class="btn plain wide" data-do="close">Vazgeç</button>');break;
 case 'delete':favs=[];cart=[];write('fav',[]);write('cart',[]);refreshBadges();d.close();toast('Seçimler temizlendi');break;
 case 'copy':try{await navigator.clipboard.writeText($('#preview').textContent);toast('Mesaj panoya kopyalandı')}catch{const range=document.createRange();range.selectNodeContents($('#preview'));let sel=getSelection();sel.removeAllRanges();sel.addRange(range);toast('Mesaj seçildi. Cihazının kopyala komutunu kullan.')}break;
 }
 })
}
function render(){
 const main=page==='index'?home():product?detail(product):isList?listPage():page==='favoriler'?favouritePage():page==='sepet'||page==='rezervasyon'?basket(page==='rezervasyon'):Object.hasOwn(guidePages,page)?information():empty('compass','Sayfa bulunamadı','Diğer rotalarımıza göz at.','index','Ana Sayfa');
 document.body.classList.toggle('homepage',page==='index');
 $('#app').innerHTML=nav()+'<main tabindex="-1" id="main">'+main+'</main>'+footer()+'<dialog id="dialog" aria-labelledby="modalTitle"></dialog><div id="notice" role="status"></div>';
 if(isLocal&&page!=='index')document.title=($('h1')?.textContent||'Seyahat')+' | '+AGENCY.name;
 if(isLocal)scrollTo(0,0);
 bindAll();swipe();bindSearch();bindBooking();if(isList){results();$('#order').onchange=results}
 if($('#notes')){message();$('#notes').oninput=message}
}
render();
window.addEventListener('pageshow',e=>{if(e.persisted){favs=read('fav').filter(id=>item(id));cart=read('cart').filter(c=>item(c.id));refreshBadges();if($('#dialog').open)$('#dialog').close();if(['sepet','rezervasyon','favoriler'].includes(page))location.reload();$$('[data-fav]').forEach(b=>{b.classList.toggle('loved',favs.includes(b.dataset.fav));b.setAttribute('aria-pressed',String(favs.includes(b.dataset.fav)))})}});
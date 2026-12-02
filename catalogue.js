/* All catalogue amounts are planning estimates, not verified supplier prices.
   Confirm variants, availability, minimums and packaging before accepting an order. */
(function () {
'use strict';
const products = [
 {"id":"new-keychain-metal","name":"Black & chrome keychain","category":"Accessories","description":"Glossy black face with polished metal ring.","art":"key","variants":[["Black & chrome",49]],"photo":"black-keychain.png"},
 {"id":"new-keychain-wood","name":"Natural wood keychain","category":"Accessories","description":"Natural wood finish with a metal ring.","art":"key","variants":[["Wood finish",49]],"photo":"wood-keychain.png"},
 {"id":"new-pen-black-gold","name":"Black & gold signature pen","category":"Stationery","description":"Glossy black finish with gold-tone detailing.","art":"pen","variants":[["Black & gold",149]],"photo":"gold-black-pen.png"},
 {"id":"new-pen-black-chrome","name":"Black & chrome pen","category":"Stationery","description":"Sleek black barrel with chrome accents.","art":"pen","variants":[["Black & chrome",129]],"photo":"chrome-black-pen.png"},
 {"id":"new-pen-silver","name":"Silver-finish pen","category":"Stationery","description":"Slim silver-tone finish.","art":"pen","variants":[["Silver finish",99]],"photo":"silver-pen.png"},
 {"id":"new-pen-silver-gold","name":"Silver & gold pen","category":"Stationery","description":"Brushed silver look with gold-tone clip.","art":"pen","variants":[["Silver & gold",109]],"photo":"gold-silver-pen.png"},
 {"id":"new-pen-bamboo","name":"Bamboo-finish pen","category":"Stationery","description":"Wood-grain finish and silver-tone details.","art":"pen","variants":[["Bamboo finish",99]],"photo":"bamboo-pen.png"},
 {"id":"new-diary-tan","name":"Tan leather-finish diary","category":"Stationery","description":"Wrap-front design with a metal clasp. Premium collection option.","art":"book","variants":[["Tan finish",299]],"photo":"tan-flap-diary.png"},
 {"id":"new-diary-magnetic","name":"Black magnetic-closure diary","category":"Stationery","description":"Black cover with diagonal contrast panel and metallic closure. Premium collection option.","art":"book","variants":[["Black magnetic closure",299]],"photo":"black-magnetic-reference.png","reference":true},
 {"id":"new-diary-elastic","name":"Classic black diary","category":"Stationery","description":"Simple black cover and elastic closure. Premium collection option.","art":"book","variants":[["Black elastic closure",199]],"photo":"black-elastic-reference.png","reference":true},
 {"id":"new-diary-brown","name":"Classic brown leather-finish diary","category":"Stationery","description":"Brown stitched cover. Premium collection option.","art":"book","variants":[["Brown finish",199]],"photo":"brown-classic-reference.png","reference":true},
 {"id":"new-diary-pocket","name":"Executive pocket diary","category":"Stationery","description":"Textured brown cover with front pocket detail. Executive collection option.","art":"book","variants":[["Pocket finish",399]],"photo":"pocket-diary-reference.png","reference":true},
 {id:'mug',name:'The everyday cup',category:'Drinkware',description:'A considered companion for slow mornings.',art:'cup',variants:[['Cork sleeve · 450 ml',249],['Bamboo-finish tumbler · 500 ml',449]]},
 {id:'bottle',name:'Carry a little calm',category:'Drinkware',description:'Bamboo-finish steel bottle for daily rituals.',art:'bottle',variants:[['Natural finish · 500 ml',399],['Dark finish · 500 ml',429]]},
 {id:'diary',name:'Room for ideas',category:'Stationery',description:'A fresh page for plans, thoughts and possibilities.',art:'book',variants:[['Classic black · A5',199],['Black & cork · A5',299]]},
 {id:'pen',name:'A thoughtful signature',category:'Stationery',description:'An everyday pen with a considered finish.',art:'pen',variants:[['Metal · black',99],['Bamboo finish',99]]},
 {id:'keychain',name:'Something to keep',category:'Accessories',description:'A small gesture to take everywhere.',art:'key',variants:[['Wooden · round',79],['Wooden · oblong',89]]},
 {id:'organizer',name:'A calmer workspace',category:'Desk & living',description:'Bamboo desk organizer for everyday essentials.',art:'desk',variants:[['Compact',349],['Extended',449]]},
 {id:'grow',name:'A little room to grow',category:'Plantable gifts',description:'Growing-kit reference sourced from a supplier. Contents, seed variety and size to be confirmed.',art:'plant',variants:[['Mini seed-growing kit',149],['Kit with plantable insert',179]]},
 {id:'chocolate',name:'A little sweetness',category:'Chocolates',description:'A proposed chocolate selection. Brand, ingredients, allergens, pack size and shelf life confirmed before ordering.',art:'chocolate',variants:[['Four-piece selection',149],['Eight-piece selection',249]]},
 {id:'card',name:'Words worth keeping',category:'Elviston Originals',description:'Proposed plantable card concept, made personal after artwork approval.',art:'card',variants:[['Plantable thank-you card',49],['Greeting card & seed-paper insert',79]]}
];
const packaging = [{name:'Individual items · packaging quoted separately',price:0},{name:'Kraft gift box',price:80},{name:'Premium rigid gift box',price:150}];
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
function totals(lines,pack,wrap) {
 let items=0;
 for(const line of lines){const p=products.find(p=>p.id===line.id);if(!p||!p.variants[line.variant]||!Number.isInteger(line.qty)||line.qty<1||line.qty>99)throw new Error('Invalid item');items+=p.variants[line.variant][1]*line.qty;}
 if(!Number.isInteger(pack)||!packaging[pack])throw new Error('Invalid packaging');
 return {items,packaging:packaging[pack].price,wrapping:wrap?20:0,total:items+packaging[pack].price+(wrap?20:0)};
}
if(typeof module!=='undefined'&&module.exports){module.exports={products,packaging,totals};return;}
const root=document.getElementById('gift-catalogue');
if(!root)return;
root.innerHTML=`
<div class="wrap">
 <div class="gift-intro"><div><div class="kicker">Small gestures. Beautifully considered.</div><h2>For someone.<br><em>For a reason. Just because.</em></h2><a class="gift-jump" href="#gift-builder">Create Your Own Box <span aria-hidden="true">↗</span></a></div><p>Discover individual gifts or bring your favourites together in a box that feels like them. Choose the details; we’ll confirm the possibilities in your personal quotation.</p></div>
 <div class="gift-note"><strong>A little clarity before you begin.</strong> Listed individual prices are indicative selling prices; availability and final order terms require confirmation. Variants, single-item availability, minimum quantities and delivery are confirmed by quotation. Images are original product references or edited presentation concepts, not verified finished-stock photographs. Exact models, finishes and included accessories are confirmed in your quote. Elviston Originals are proposed concepts pending validation.</div>
 <div class="gift-toolbar"><div class="gift-search"><label for="gift-search">Find a thoughtful gift</label><input id="gift-search" type="search" placeholder="Try diary, bamboo or plantable…" maxlength="100"></div><div><label for="gift-budget">Indicative item budget</label><select id="gift-budget"><option value="0">Any budget</option><option value="100">Up to ₹100</option><option value="250">Up to ₹250</option><option value="500">Up to ₹500</option></select></div><div><label for="gift-sort">Sort by</label><select id="gift-sort"><option value="featured">Our edit</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
 <div class="gift-categories" role="group" aria-label="Gift categories"></div>
 <p id="gift-count" class="gift-status" role="status"></p>
 <div class="gift-layout"><div><div class="gift-grid" id="gift-grid"></div><p class="fine">Budget filters use each gift’s lowest indicative variant price. Final specifications and pricing require approval.</p><p id="gift-added" class="gift-status" role="status"></p></div>
 <aside class="gift-builder" id="gift-builder" aria-labelledby="gift-builder-title"><div class="kicker">Your thoughtful edit</div><h3 id="gift-builder-title">Create Your Own Box</h3><p>Select individual gifts above. Quantities below are for one proposed box or one individual-item selection.</p>
 <ul class="gift-lines" id="gift-lines"></ul>
 <form id="gift-form">
 <div class="field"><label for="gift-packaging">Packaging</label><select id="gift-packaging"></select></div>
 <label class="gift-check"><input type="checkbox" id="gift-wrap"><span>Request basic gift wrapping · ₹20 indicative per selection<br><small>Optional; price and suitability pending validation.</small></span></label>
 <div class="field"><label for="gift-personalization">Personalization</label><select id="gift-personalization"><option>None requested</option><option>Personal message card · quoted separately</option><option>Name or initials · quoted separately</option><option>Company logo · quoted separately</option></select></div>
 <div class="field"><label for="gift-message">Name, message or artwork brief (optional)</label><textarea id="gift-message" maxlength="300" placeholder="Tell us what would make it personal…"></textarea></div>
 <div class="gift-total" aria-live="polite" id="gift-total"></div>
 <details><summary>Details for your quotation</summary><div class="field"><label for="gift-name">Your name</label><input id="gift-name" autocomplete="name" maxlength="80" required></div><div class="field"><label for="gift-city">Delivery city</label><input id="gift-city" autocomplete="address-level2" maxlength="80" required></div><div class="field"><label for="gift-pin">Delivery PIN code</label><input id="gift-pin" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" maxlength="6" required></div></details>
 <button class="btn" type="submit" id="gift-prepare" disabled>Prepare my quotation enquiry →</button>
 <p class="fine">No payment or order is placed. Your details stay in this page until you choose to share them. Review your enquiry before sending.</p>
 </form>
 <div class="gift-result" id="gift-result" hidden><label for="gift-enquiry">Your quotation enquiry</label><textarea id="gift-enquiry" readonly></textarea><button class="btn" id="gift-whatsapp" type="button">Continue to WhatsApp ↗</button><button class="btn outline" id="gift-copy" type="button">Copy enquiry</button><button class="btn outline" id="gift-save" type="button">Save as text</button></div>
 <p class="gift-status" id="gift-status" role="status"></p>
 </aside></div>
</div>`;
const $=id=>document.getElementById(id);
let category='All gifts',lines=[];
const selectedVariants=new Map();

const imagery = {
 mug:[['mug','Cork-sleeve cup','https://www.printstop.co.in/personalized-eco-cork-eco-friendly-mug-%28450-ml%29/','PrintStop / Urban Gear'],['tumbler','Bamboo tumbler','#collections','Elviston hamper concept']],
 bottle:[['bottle','Natural bamboo bottle','https://dong-sun.en.made-in-china.com/product/gQRrSYGDIvcf/China-500ml-Eco-Friendly-Bamboo-Water-Bottle-Insulated-Stainless-Steel-Vacuum-Flask-with-Steel-Bottom.html','Dongsun / Made-in-China'],['bottle','Natural finish shown; dark-finish photo pending','https://dong-sun.en.made-in-china.com/product/gQRrSYGDIvcf/China-500ml-Eco-Friendly-Bamboo-Water-Bottle-Insulated-Stainless-Steel-Vacuum-Flask-with-Steel-Bottom.html','Dongsun / Made-in-China']],
 diary:[['diary','Classic black notebook','#collections','Elviston hamper concept'],['diary-cork','Black & cork notebook','#collections','Elviston hamper concept']],
 pen:[['pen-black','Black metal pen','#collections','Elviston hamper concept'],['pen','Bamboo pen','#collections','Elviston hamper concept']],
 keychain:[['keychain','Round wooden keychain','https://www.anbalippu.co.in/keychains.html','Anbalippu / IndiaMART'],['keychain-rect','Oblong wooden keychain','#collections','Elviston hamper concept']],
 organizer:[['organizer','Compact organizer','#collections','Elviston hamper concept'],['organizer','Compact reference shown; extended-size photo pending','#collections','Elviston hamper concept']],
 grow:[['grow','Coir pot, peat and seed reference; kit contents to confirm','https://www.ecobloomer.in/grow-kit.html','Eco Bloomer / IndiaMART'],['grow','Growing-kit reference; added insert not pictured','https://www.ecobloomer.in/grow-kit.html','Eco Bloomer / IndiaMART']],
 card:[['card','Elviston plantable-card concept','#collections','Elviston hamper concept'],['card','Card reference; additional insert not pictured','#collections','Elviston hamper concept']],
 chocolate:[['chocolate','Four-piece chocolate reference','#collections','Elviston hamper concept'],['chocolate','Four pieces shown; eight-piece pack quoted separately','#collections','Elviston hamper concept']]
};
function newImage(file,label,reference=false){
 return '<div class="gift-photo" style="position:relative;background:linear-gradient(145deg,#f4eee4,#e4d4bd);"><span style="display:block;position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:12px;color:#665c50;font-size:13px">Product photo being updated</span><img src="assets/new-collection/'+file+'" alt="'+label+'" loading="lazy" decoding="async" style="position:relative;width:100%;height:100%;object-fit:contain" onerror="this.style.display=\'none\'"></div><div class="gift-image-caption"><span>'+(reference?'Original supplier reference':'Presentation concept based on product reference')+'</span></div>';
}
function imageMarkup(p,index){
 if(p.photo)return newImage(p.photo,p.name,p.reference);
 if(p.id==='mug'&&index===1)return newImage('bamboo-tumbler.png','Bamboo-finish tumbler');
 if(p.id==='pen'&&index===1)return newImage('bamboo-pen.png','Bamboo-finish pen');
 const [file,label,url,source]=imagery[p.id][index];
 return `<div class="gift-photo"><img src="assets/cutouts/${file}.png" alt="${label} — illustrative product reference" loading="lazy" decoding="async"></div><div class="gift-image-caption"><span>${label}</span><a href="${url}" ${url.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>Image source: ${source} ↗</a></div>`;
}

const categories=['All gifts',...new Set(products.map(p=>p.category))];
root.querySelector('.gift-categories').innerHTML=categories.map(c=>'<button type="button" aria-pressed="'+(c===category)+'">'+c+'</button>').join('');
root.querySelector('.gift-categories').addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return;category=e.target.textContent;root.querySelectorAll('.gift-categories button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));renderProducts();});
$('gift-packaging').innerHTML=packaging.map((p,i)=>'<option value="'+i+'">'+p.name+(i?' · '+money(p.price)+' indicative':'')+'</option>').join('');
function renderProducts(){
 const query=$('gift-search').value.trim().toLowerCase(),budget=Number($('gift-budget').value);
 let shown=products.filter(p=>(category==='All gifts'||p.category===category)&&(!budget||Math.min(...p.variants.map(v=>v[1]))<=budget)&&(p.name+' '+p.category+' '+p.description+' '+p.variants.map(v=>v[0]).join(' ')).toLowerCase().includes(query));
 const sort=$('gift-sort').value;if(sort!=='featured')shown.sort((a,b)=>(a.variants[0][1]-b.variants[0][1])*(sort==='low'?1:-1));
 $('gift-count').textContent=shown.length+' gifts in this edit';
 $('gift-grid').innerHTML=shown.length?shown.map(p=>`<article class="gift-card"><div class="gift-art" id="image-${p.id}">${imageMarkup(p,selectedVariants.get(p.id)||0)}</div><div class="gift-card-body"><span class="gift-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><label for="variant-${p.id}">Choose a variant</label><select id="variant-${p.id}" data-variant="${p.id}">${p.variants.map((v,i)=>'<option value="'+i+'" '+(i===(selectedVariants.get(p.id)||0)?'selected':'')+'>'+v[0]+' · '+money(v[1])+'</option>').join('')}</select><div class="gift-price" id="price-${p.id}">${money(p.variants[selectedVariants.get(p.id)||0][1])} <small>indicative · availability unverified</small></div><button class="btn outline" data-add="${p.id}" type="button">Add to my selection +</button></div></article>`).join(''):'<div class="gift-empty">No gifts match these filters. Try another search or <button type="button" id="gift-reset">clear all filters</button>.</div>';
}
['gift-search','gift-budget','gift-sort'].forEach(id=>$(id).addEventListener('input',renderProducts));
$('gift-grid').addEventListener('change',e=>{const id=e.target.dataset.variant;if(!id)return;const i=Number(e.target.value);selectedVariants.set(id,i);$('image-'+id).innerHTML=imageMarkup(products.find(p=>p.id===id),i);$('price-'+id).innerHTML=money(products.find(p=>p.id===id).variants[i][1])+' <small>indicative · availability unverified</small>';});
$('gift-grid').addEventListener('click',e=>{
 if(e.target.id==='gift-reset'){category='All gifts';$('gift-search').value='';$('gift-budget').value='0';$('gift-sort').value='featured';root.querySelectorAll('.gift-categories button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));renderProducts();return;}
 const id=e.target.dataset.add;if(!id)return;const variant=selectedVariants.get(id)||0,existing=lines.find(l=>l.id===id&&l.variant===variant);
 if(existing&&existing.qty===99){$('gift-added').textContent='For more than 99 of one variant, please contact sales for a bulk quotation.';return;}
 if(existing)existing.qty++;else lines.push({id,variant,qty:1});
 updateBuilder();$('gift-added').textContent=products.find(p=>p.id===id).name+' added. Your selection now has '+lines.reduce((n,l)=>n+l.qty,0)+' items.';
});
function invalidate(){ $('gift-result').hidden=true;$('gift-enquiry').value='';$('gift-status').textContent='';}
function updateBuilder(){
 invalidate();
 $('gift-lines').innerHTML=lines.length?lines.map((l,i)=>{const p=products.find(p=>p.id===l.id);return `<li><strong>${p.name}</strong><br>${p.variants[l.variant][0]}<br>${money(p.variants[l.variant][1])} × ${l.qty} = ${money(p.variants[l.variant][1]*l.qty)}<div class="gift-line-controls"><button type="button" data-line="${i}" data-delta="-1" aria-label="Decrease ${p.name} ${p.variants[l.variant][0]}" ${l.qty===1?'disabled':''}>−</button><span aria-label="Quantity">${l.qty}</span><button type="button" data-line="${i}" data-delta="1" aria-label="Increase ${p.name} ${p.variants[l.variant][0]}" ${l.qty===99?'disabled':''}>+</button><button class="gift-remove" type="button" data-remove="${i}" aria-label="Remove ${p.name} ${p.variants[l.variant][0]}">Remove</button></div></li>`;}).join(''):'<li>Your box begins with a thoughtful choice. Add a gift to get started.</li>';
 const t=totals(lines,Number($('gift-packaging').value),$('gift-wrap').checked);
 $('gift-total').innerHTML='<span>Indicative selection subtotal</span><strong>'+money(t.total)+'</strong><p>Items '+money(t.items)+' · selected box '+(Number($('gift-packaging').value)?money(t.packaging):'quoted separately')+' · wrapping '+money(t.wrapping)+'</p><p>Not a final payable total. Delivery, taxes, personalization'+(Number($('gift-packaging').value)?'':', item packaging')+' and any size adjustments are quoted separately. Packaging fit and all prices require confirmation.</p>';
 $('gift-prepare').disabled=!lines.length;
}
$('gift-lines').addEventListener('click',e=>{
 const index=e.target.dataset.line,remove=e.target.dataset.remove;
 if(remove!==undefined)lines.splice(Number(remove),1);
 else if(index!==undefined){const l=lines[Number(index)];l.qty=Math.max(1,Math.min(99,l.qty+Number(e.target.dataset.delta)));}else return;
 updateBuilder();
});
['gift-packaging','gift-wrap'].forEach(id=>$(id).addEventListener('change',updateBuilder));
$('gift-form').addEventListener('input',()=>{invalidate();for(const id of ['gift-name','gift-city'])$(id).setCustomValidity($(id).value.trim()?'':'Please complete this field.');});
$('gift-form').addEventListener('change',invalidate);
$('gift-form').addEventListener('invalid',()=>{$('gift-form').querySelector('details').open=true;},true);
$('gift-form').addEventListener('submit',e=>{
 e.preventDefault();if(!lines.length)return;
 for(const id of ['gift-name','gift-city'])$(id).setCustomValidity($(id).value.trim()?'':'Please complete this field.');
 if(!$('gift-form').reportValidity())return;
 const t=totals(lines,Number($('gift-packaging').value),$('gift-wrap').checked);
 $('gift-enquiry').value=[
 'Hello Elviston, please prepare a quotation for my gift selection.',
 'Name: '+$('gift-name').value.trim(),'Delivery: '+$('gift-city').value.trim()+' · '+$('gift-pin').value,
 'Selection for one proposed box / individual-item order:',
 ...lines.map(l=>{const p=products.find(p=>p.id===l.id);return l.qty+' × '+p.name+' — '+p.variants[l.variant][0]+' @ '+money(p.variants[l.variant][1])+' indicative = '+money(l.qty*p.variants[l.variant][1]);}),
 'Packaging: '+packaging[Number($('gift-packaging').value)].name+(Number($('gift-packaging').value)?' · '+money(t.packaging)+' indicative':''),
 'Basic wrapping: '+($('gift-wrap').checked?'Requested · ₹20 indicative, pending validation':'Not requested'),
 'Personalization: '+$('gift-personalization').value,'Message / brief: '+($('gift-message').value.trim()||'None'),
 'Indicative subtotal: '+money(t.total)+' — NOT a final payable total.',
 'Please confirm all product variants, availability and final selling prices. Please confirm single-item availability, minimums, packaging fit, delivery, taxes, personalization costs and final price before any order.',
 'This is a quotation request, not an order or payment.'
 ].join('\n');
 $('gift-result').hidden=false;$('gift-status').textContent='Enquiry prepared. Nothing has been sent.';$('gift-enquiry').focus();
});
const wa=(window.ELVISTON_CONTACT||{}).whatsapp;
$('gift-whatsapp').disabled=!/^[1-9][0-9]{7,14}$/.test(wa||'');
if($('gift-whatsapp').disabled)$('gift-whatsapp').textContent='WhatsApp unavailable · copy or save below';
$('gift-whatsapp').addEventListener('click',()=>{if($('gift-result').hidden||!$('gift-form').reportValidity()||$('gift-whatsapp').disabled)return;window.open('https://wa.me/'+wa+'?text='+encodeURIComponent($('gift-enquiry').value),'_blank','noopener,noreferrer');$('gift-status').textContent='Review in WhatsApp and press Send. This website cannot confirm sending.';});
$('gift-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('gift-enquiry').value);$('gift-status').textContent='Enquiry copied.';}catch{$('gift-enquiry').focus();$('gift-enquiry').select();$('gift-status').textContent='Select and copy your enquiry text.';}});
$('gift-save').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([$ ('gift-enquiry').value],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='Elviston-gift-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});

function addNewCollections(){
 const hero=document.querySelector('.hero-copy');
 if(hero){
  const range=document.createElement('p');range.style.cssText='color:#e6c992;font-weight:700;font-size:clamp(18px,2.2vw,27px);margin:0 0 14px;';range.textContent='Gift boxes · ₹499–₹2,099 budget range';
  const actions=hero.querySelector('.actions');if(actions)hero.insertBefore(range,actions);
  const footer=hero.querySelector('.hero-footer');if(footer)footer.innerHTML='<span>Curated collections from ₹799</span><i></i> Custom gifting budgets ₹499–₹2,099 <i></i> Pune · Mumbai · Goa';
  if(actions){const build=document.createElement('a');build.className='btn lightoutline';build.href='#gift-builder';build.textContent='Build your own box';actions.append(build);}
 }
 const group=document.querySelector('#collections .collections');
 if(!group)return;
 const title=document.querySelector('#collections .sectionhead p');if(title)title.textContent='Explore our original collections and new ready-to-gift variants. Choose a collection or build a custom box within your budget.';
 const variants=[
 {name:'Premium · Noir',tier:'Premium',price:1299,photo:'black-premium.png',items:['Black clasp diary, grey pen and keychain','Chocolates and plantable seed insert','Company greeting card and Elviston thank-you card','Premium packaging'],choices:'Diary choices: tan leather-finish, black magnetic, classic black or classic brown; fit and substitution confirmed before production.'},
 {name:'Executive · Bamboo',tier:'Executive',price:1799,photo:'bamboo-executive.png',items:['Bamboo-finish diary, pen, keychain and travel tumbler','Mini seed-growing kit and premium chocolates','Company greeting card and Elviston thank-you card','Premium rigid gift packaging'],choices:'Executive diary option: textured pocket diary, subject to fit and quote.'},
 {name:'Executive · Terracotta',tier:'Executive',price:1799,photo:'terracotta-executive.png',items:['Brown pocket-detail diary, matching pen and temperature-display bottle','Premium chocolates and mini seed-growing kit','Company greeting card and Elviston thank-you card','Premium rigid gift packaging'],choices:'Executive diary option: textured pocket diary, subject to fit and quote.'}
 ];
 variants.forEach(v=>{
  const article=document.createElement('article');article.className='collection';
  article.innerHTML=newImage(v.photo,v.name)+'<div class="product-body"><div class="product-title"><h3>'+v.name+'</h3><div class="price">'+money(v.price)+'<small>per box · standard tier rate</small></div></div><ul class="items">'+v.items.map(x=>'<li>'+x+'</li>').join('')+'</ul><p>'+v.choices+'</p><p class="fine">Presentation concept; extras, tray layout and exact packaging confirmed by sample.</p>'+(v.tier==='Executive'&&v.photo==='terracotta-executive.png'?'<details><summary>Temperature-display detail</summary>'+newImage('temperature-cap.png','Temperature-display cap close-up; illustrative display')+'</details>':'')+'<button type="button" class="btn outline new-variant-enquire">Enquire about this box →</button></div>';
  article.querySelector('button').addEventListener('click',()=>{
   const box=document.getElementById('box'),notes=document.getElementById('notes');
   if(box&&notes){box.value=v.tier;const line='Requested variant: '+v.name;notes.value=[notes.value.trim(),line].filter(Boolean).join('\n');box.dispatchEvent(new Event('change',{bubbles:true}));document.getElementById('enquire').scrollIntoView({behavior:'smooth'});}
  });group.append(article);
 });
 const extra=document.createElement('section');extra.className='section';extra.id='additional-products';extra.innerHTML='<div class="wrap"><div class="sectionhead"><div><div class="kicker">Explore more gifting essentials</div><h2>Individual products on request.</h2></div><p>These designs are available for quotation. Standalone prices and minimum quantities are not yet finalized.</p></div><div class="gift-grid"></div></div>';
 const extraItems=[
 ['Bamboo-finish diary','bamboo-diary.png'],
 ['Black clasp diary','black-clasp-diary.png'],
 ['Terracotta temperature-display bottle','temperature-bottle.png','temperature-cap.png'],
 ['Bamboo travel tumbler','bamboo-tumbler.png'],
 ];
 extraItems.forEach(([name,photo,detail])=>{
  const card=document.createElement('article');card.className='gift-card';
  card.innerHTML=newImage(photo,name)+'<div class="gift-card-body"><h3>'+name+'</h3><p>Price on request</p>'+(detail?'<details><summary>View temperature display</summary>'+newImage(detail,'Temperature-display cap close-up')+'</details>':'')+'<button type="button" class="btn outline">Request a quotation →</button></div>';
  card.querySelector('button').addEventListener('click',()=>{const n=document.getElementById('notes');if(n){n.value=[n.value.trim(),'Individual product enquiry: '+name].filter(Boolean).join('\n');n.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('enquire').scrollIntoView({behavior:'smooth'});}});
  extra.querySelector('.gift-grid').append(card);
 });document.getElementById('gift-catalogue').after(extra);
}
addNewCollections();

renderProducts();updateBuilder();
})();

/* All catalogue amounts are planning estimates, not verified supplier prices.
   Confirm variants, availability, minimums and packaging before accepting an order. */
(function () {
'use strict';
const products = [
 {id:'mug',name:'The everyday cup',category:'Drinkware',description:'A considered companion for slow mornings.',art:'cup',variants:[['Cork sleeve · 450 ml',249],['Bamboo-finish tumbler · 500 ml',449]]},
 {id:'bottle',name:'Carry a little calm',category:'Drinkware',description:'Bamboo-finish steel bottle for daily rituals.',art:'bottle',variants:[['Natural finish · 500 ml',399],['Dark finish · 500 ml',429]]},
 {id:'diary',name:'Room for ideas',category:'Stationery',description:'A fresh page for plans, thoughts and possibilities.',art:'book',variants:[['Classic black · A5',199],['Black & cork · A5',299]]},
 {id:'pen',name:'A thoughtful signature',category:'Stationery',description:'An everyday pen with a considered finish.',art:'pen',variants:[['Metal · black',99],['Bamboo finish',129]]},
 {id:'keychain',name:'Something to keep',category:'Accessories',description:'A small gesture to take everywhere.',art:'key',variants:[['Wooden · round',79],['Wooden · rectangular',89]]},
 {id:'organizer',name:'A calmer workspace',category:'Desk & living',description:'Bamboo desk organizer for everyday essentials.',art:'desk',variants:[['Compact',349],['Extended',449]]},
 {id:'grow',name:'A little room to grow',category:'Elviston Originals',description:'Proposed growing-kit concept. Contents and seed variety to be confirmed.',art:'plant',variants:[['Mini seed-growing kit',149],['Kit with plantable insert',179]]},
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
 <div class="gift-note"><strong>A little clarity before you begin.</strong> All individual prices and availability are indicative and unverified. Variants, single-item availability, minimum quantities and delivery are confirmed by quotation. Illustrations show concepts, not actual stock. Elviston Originals are proposed concepts pending validation.</div>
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
const paths={
 cup:'<path d="M22 35h52v54q-26 17-52 0z" fill="#123a2d"/><path d="M74 42h8q22 18 0 35h-8" fill="none" stroke="#123a2d" stroke-width="7"/><path d="M22 58h52v21H22z" fill="#c7a46a"/><path d="M37 24q-8-9 0-17m19 17q-8-9 0-17" fill="none" stroke="#c7a46a" stroke-width="2"/>',
 bottle:'<rect x="35" y="8" width="30" height="14" rx="3" fill="#123a2d"/><path d="M35 24h30l7 18v59q-22 12-44 0V42z" fill="#c7a46a"/><path d="M35 44v48m9-50v54m14-54v54" stroke="#ac8652" opacity=".5"/><path d="M28 72h44v18H28z" fill="#123a2d"/>',
 book:'<rect x="20" y="18" width="64" height="88" rx="4" fill="#123a2d"/><path d="M28 18v88m45-88v88" stroke="#c7a46a" stroke-width="3"/><path d="M39 47h22m-22 7h22" stroke="#c7a46a"/>',
 pen:'<path d="M48 12h12v82l-6 15-6-15z" fill="#c7a46a"/><path d="M48 12h12v34H48z" fill="#123a2d"/><path d="M63 18v30" stroke="#123a2d" stroke-width="3"/>',
 key:'<circle cx="50" cy="28" r="18" fill="none" stroke="#ac8652" stroke-width="5"/><path d="M50 42v12" stroke="#ac8652" stroke-width="5"/><rect x="25" y="53" width="50" height="49" rx="12" fill="#c7a46a"/><path d="M41 72h18m-18 8h18" stroke="#123a2d"/>',
 desk:'<path d="M16 55h72v48H16z" fill="#c7a46a"/><path d="M16 55l12-10h48l12 10z" fill="#d9bd8b"/><path d="M53 55v48" stroke="#ac8652" stroke-width="3"/><path d="M30 53V22m10 31V16" stroke="#123a2d" stroke-width="7"/>',
 plant:'<path d="M27 65h48l-8 38H35z" fill="#c7a46a"/><path d="M51 65V29" stroke="#123a2d" stroke-width="3"/><path d="M51 45Q19 42 26 18q27 0 25 27M51 56q32-3 27-29-27 0-27 29" fill="#123a2d"/>',
 card:'<path d="M17 28h70v68H17z" fill="#fcf8ef" stroke="#c7a46a" stroke-width="2"/><path d="M25 36h54v52H25z" fill="none" stroke="#c7a46a"/><path d="M42 67h20m-17 6h14" stroke="#123a2d"/><path d="M52 57V43m0 8q-12-1-10-10 11 0 10 10m0 6q12-1 10-10-11 0-10 10" fill="#123a2d"/>'};
const categories=['All gifts',...new Set(products.map(p=>p.category))];
root.querySelector('.gift-categories').innerHTML=categories.map(c=>'<button type="button" aria-pressed="'+(c===category)+'">'+c+'</button>').join('');
root.querySelector('.gift-categories').addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return;category=e.target.textContent;root.querySelectorAll('.gift-categories button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===category)));renderProducts();});
$('gift-packaging').innerHTML=packaging.map((p,i)=>'<option value="'+i+'">'+p.name+(i?' · '+money(p.price)+' indicative':'')+'</option>').join('');
function renderProducts(){
 const query=$('gift-search').value.trim().toLowerCase(),budget=Number($('gift-budget').value);
 let shown=products.filter(p=>(category==='All gifts'||p.category===category)&&(!budget||Math.min(...p.variants.map(v=>v[1]))<=budget)&&(p.name+' '+p.category+' '+p.description+' '+p.variants.map(v=>v[0]).join(' ')).toLowerCase().includes(query));
 const sort=$('gift-sort').value;if(sort!=='featured')shown.sort((a,b)=>(a.variants[0][1]-b.variants[0][1])*(sort==='low'?1:-1));
 $('gift-count').textContent=shown.length+' gifts in this edit';
 $('gift-grid').innerHTML=shown.length?shown.map(p=>`<article class="gift-card"><div class="gift-art" aria-hidden="true"><svg viewBox="0 0 104 120">${paths[p.art]}</svg><small>CONCEPT ILLUSTRATION</small></div><div class="gift-card-body"><span class="gift-category">${p.category}</span><h3>${p.name}</h3><p>${p.description}</p><label for="variant-${p.id}">Choose a variant</label><select id="variant-${p.id}" data-variant="${p.id}">${p.variants.map((v,i)=>'<option value="'+i+'" '+(i===(selectedVariants.get(p.id)||0)?'selected':'')+'>'+v[0]+' · '+money(v[1])+'</option>').join('')}</select><div class="gift-price" id="price-${p.id}">${money(p.variants[selectedVariants.get(p.id)||0][1])} <small>indicative · availability unverified</small></div><button class="btn outline" data-add="${p.id}" type="button">Add to my selection +</button></div></article>`).join(''):'<div class="gift-empty">No gifts match these filters. Try another search or <button type="button" id="gift-reset">clear all filters</button>.</div>';
}
['gift-search','gift-budget','gift-sort'].forEach(id=>$(id).addEventListener('input',renderProducts));
$('gift-grid').addEventListener('change',e=>{const id=e.target.dataset.variant;if(!id)return;const i=Number(e.target.value);selectedVariants.set(id,i);$('price-'+id).innerHTML=money(products.find(p=>p.id===id).variants[i][1])+' <small>indicative · availability unverified</small>';});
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
 'All new product prices, variants and availability are unverified. Please confirm single-item availability, minimums, packaging fit, delivery, taxes, personalization costs and final price before any order.',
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
renderProducts();updateBuilder();
})();

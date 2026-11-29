const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const {products,totals}=require('./catalogue.js');
const {chromium}=require('playwright');
assert.equal(totals([{id:'mug',variant:0,qty:2},{id:'diary',variant:1,qty:1}],1,true).total,897);
assert.equal(totals([],0,false).total,0);
for(const qty of [0,-1,1.5,100,NaN])assert.throws(()=>totals([{id:'mug',variant:0,qty}],0,false));
assert.throws(()=>totals([{id:'mug',variant:5,qty:1}],0,false));
const server=http.createServer((req,res)=>{const name=decodeURIComponent(req.url.split('?')[0]);const file=path.join(__dirname,name==='/'?'index.html':name);if(!file.startsWith(__dirname)){res.writeHead(403).end();return;}fs.readFile(file,(e,data)=>{if(e){res.writeHead(404).end();return;}res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.png')?'image/png':'text/html');res.end(data);});});
(async()=>{await new Promise(r=>server.listen(8765,'127.0.0.1',r));const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});try{
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:8765');
assert.equal(await page.locator('.gift-card').count(),9);
await page.locator('#gift-grid').scrollIntoViewIfNeeded();
await page.locator('#variant-diary').selectOption('1');assert.match(await page.locator('#image-diary img').getAttribute('src'),/diary-cork/);
await page.locator('#variant-pen').selectOption('1');assert.match(await page.locator('#image-pen img').getAttribute('src'),/\/pen.png/);
await page.locator('#variant-bottle').selectOption('1');assert.match(await page.locator('#image-bottle').innerText(),/photo pending/);
for(const img of await page.locator('#gift-grid img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert.ok(await img.evaluate(el=>el.naturalWidth>0));}
await page.locator('#gift-search').fill('plantable');assert.equal(await page.locator('.gift-card').count(),2);
await page.locator('#gift-search').fill('nothing matches');assert.equal(await page.locator('.gift-card').count(),0);await page.locator('#gift-reset').click();
await page.getByRole('button',{name:'Stationery',exact:true}).click();assert.equal(await page.locator('.gift-card').count(),2);
await page.getByRole('button',{name:'All gifts',exact:true}).click();
await page.locator('#gift-budget').selectOption('100');assert.equal(await page.locator('.gift-card').count(),3);
await page.locator('#gift-budget').selectOption('0');await page.locator('#variant-mug').selectOption('1');await page.locator('[data-add=mug]').click();
await page.locator('#variant-mug').selectOption('0');await page.locator('[data-add=mug]').click();await page.locator('[data-add=mug]').click();
assert.equal(await page.locator('#gift-lines li').count(),2);
await page.locator('#gift-packaging').selectOption('1');await page.locator('#gift-wrap').check();
assert.match(await page.locator('#gift-total').innerText(),/1,047/);
await page.locator('[data-line="1"][data-delta="-1"]').click();assert.match(await page.locator('#gift-total').innerText(),/798/);
await page.locator('[data-remove="0"]').click();assert.match(await page.locator('#gift-total').innerText(),/349/);
await page.locator('#gift-prepare').click();assert.equal(await page.locator('#gift-form details').getAttribute('open'),'');
await page.locator('#gift-name').fill('Test Customer');await page.locator('#gift-city').fill('Pune');await page.locator('#gift-pin').fill('411001');
await page.locator('#gift-message').fill('<script>alert(1)</script> & a thoughtful note');await page.locator('#gift-personalization').selectOption({label:'Personal message card · quoted separately'});
await page.locator('#gift-prepare').click();assert.equal(await page.locator('#gift-result').isVisible(),true);
const enquiry=await page.locator('#gift-enquiry').inputValue();assert.match(enquiry,/₹349/);assert.match(enquiry,/pending validation/);assert.match(enquiry,/NOT a final payable total/);
await page.evaluate(()=>{window.open=(...args)=>{window.testOpen=args;};});await page.locator('#gift-whatsapp').click();
const opened=await page.evaluate(()=>window.testOpen);assert.equal(new URL(opened[0]).hostname,'wa.me');assert.equal(new URL(opened[0]).searchParams.get('text'),enquiry);assert.equal(new URL(opened[0]).pathname,'/917004020840');
await page.locator('#gift-message').fill('Changed');assert.equal(await page.locator('#gift-result').isVisible(),false);
// Corporate regression: base and discount boundary prices, MOQ, custom quote.
for(const [collection,prices] of Object.entries({Essential:[799,789,769],Premium:[1299,1249,1199],Executive:[1799,1749,1699]})){
await page.locator('#box').selectOption(collection);for(const [qty,rate] of [[10,prices[0]],[49,prices[0]],[50,prices[1]],[99,prices[1]],[100,prices[2]],[249,prices[2]]]){await page.locator('#qty').fill(String(qty));const c=await page.evaluate(()=>calc());assert.equal(c.unit,rate);assert.equal(c.total,qty*rate);}}
await page.locator('#qty').fill('250');assert.match(await page.locator('#estimate').innerText(),/Custom quotation/);
await page.locator('#city').selectOption('Mumbai');await page.locator('#qty').fill('10');assert.equal(await page.evaluate(()=>calc().valid),false);
await page.locator('#city').selectOption('Pune');await page.locator('#qty').fill('25');
await page.locator('#name').fill('Test');await page.locator('#company').fill('Test Company');await page.locator('#phone').fill('9876543210');await page.locator('#pin').fill('411001');await page.locator('#quote-form button[type=submit]').click();assert.match(await page.locator('#enquiry-text').inputValue(),/corporate gifting quotation/);
assert.equal(await page.locator('#whatsapp').isDisabled(),false);assert.equal(await page.locator('#call-sales-alternate').getAttribute('href'),'tel:+917666966514');
for(const width of [320,375,768,1024,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Overflow at '+width);}
await page.setViewportSize({width:375,height:850});await page.locator('.menu').click();await page.locator('#navlinks a[href="#gift-catalogue"]').click();assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'false');
await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,document.getElementById('gift-catalogue').offsetTop-80);});await page.screenshot({path:path.join(__dirname,'mobile.png')});await page.setViewportSize({width:1440,height:1000});await page.locator('#gift-catalogue').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(__dirname,'desktop.png')});
assert.deepEqual(errors,[]);console.log('PASS: model, variants, search/categories/budgets, quantities/removal, wrapping/subtotal, validation, safe quote text, WhatsApp URL, stale preview, corporate tiers/MOQ/form, contact links, mobile nav and overflow at five widths.');
}finally{await browser.close();server.close();}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});

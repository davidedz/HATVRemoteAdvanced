// Timeline card: fixed channel, and channel chosen by touching the main card.
// All HA calls are simulated. The pop-up mimics Bubble Card: it matches the
// location hash exactly and keeps its content detached while closed.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL});
 try{
 const page=await browser.newPage({viewport:{width:420,height:900},timezoneId:'Europe/Rome',locale:'it-IT'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"><rect width="80" height="60" fill="#465ac5"/></svg>'}));
 await page.route('http://card.test/**',r=>r.fulfill({contentType:'text/html',body:`<html><head><style>
 body{margin:0;padding:20px;background:#111316;font-family:Arial,sans-serif;--primary-text-color:#e8e9eb;--secondary-text-color:#92979e;--primary-color:#6eb6b0;--divider-color:#41454a;--card-background-color:#1b1e22;--error-color:#e55}ha-card{display:block;background:var(--card-background-color);border-radius:16px}body.light{background:#f3f4f6;--primary-text-color:#202630;--secondary-text-color:#737b86;--primary-color:#378c85;--divider-color:#cdd2d8;--card-background-color:#fff}
 </style></head><body></body></html>`}));
 const bundle=fs.readFileSync(path.join(__dirname,'../custom_components/advanced_tv_remote/www/advanced-tv-remote-card.js'),'utf8');
 const setup=async()=>{
  await page.addScriptTag({type:'module',content:bundle});
  await page.waitForFunction(()=>customElements.get('advanced-tv-timeline-card'));
  await page.evaluate(()=>{
   window.requests=[];window.delays={};window.fail=false;window.sources=[{entry_id:'s1',title:'TV'}];
   const at=minutes=>new Date(new Date('2026-01-01T21:30:00+01:00').getTime()+minutes*60000).toISOString();
   const item=(title,from,to,extra={})=>({title,start:at(from),stop:at(to),...extra});
   window.schedules={
    rai1:[item('Il commissario Montalbano',-60,60,{subtitle:'La gita a Tindari',description:'Una trama di prova.'}),item('Porta a Porta',60,180,{description:'Attualità e approfondimento con ospiti in studio.'}),item('TG1 Notte',180,210),item('Un titolo molto lungo che deve andare a capo senza uscire dalla card anche su schermi stretti',210,300)],
    rai2:[item('Tutto è possibile',-30,30),item('TG2',30,60)],
    empty:[],
   };
   const names={rai1:'Rai 1 HD  101',rai2:'Rai 2 HD  102',empty:'Vuoto'};
   window.hass={locale:{language:'it'},callService:async()=>{},callWS:async m=>{
    requests.push(m);const kind=m.type.split('/')[1];
    if(kind==='sources')return sources;
    if(kind==='channels')return Object.entries(names).map(([id,name])=>({id,name}));
    if(kind==='programs')return {};
    if(delays[m.channel_id])await new Promise(r=>setTimeout(r,delays[m.channel_id]));
    if(fail)throw Error('unknown_command');
    return {channel:names[m.channel_id]?{id:m.channel_id,name:names[m.channel_id]}:null,programmes:schedules[m.channel_id]??[]};
   }};
   window.create=(tag,config)=>{const card=document.createElement(tag);card.setConfig({type:'custom:'+tag,...config});card.hass=hass;return card;};
   window.titles=card=>[...card.shadowRoot.querySelectorAll('.title')].map(e=>e.textContent);
   window.heading=card=>card.shadowRoot.querySelector('h2')?.textContent;
  });
 };
 await page.goto('http://card.test/');
 await page.clock.install({time:new Date('2026-01-01T21:30:00+01:00')});
 await setup();
 const shot=name=>process.env.EDITOR_SCREENSHOTS&&page.screenshot({path:path.join(process.env.EDITOR_SCREENSHOTS,name)});

 // Fixed channel.
 await page.evaluate(()=>{window.fixed=create('advanced-tv-timeline-card',{channel_id:'rai1'});document.body.append(fixed);});
 await page.waitForFunction(()=>titles(fixed).length===4);
 const card=page.locator('advanced-tv-timeline-card');
 assert.equal((await page.evaluate(()=>requests.find(r=>r.type.endsWith('/schedule')))).hours,24);
 assert.match(await card.locator('.current').innerText(),/In onda\s+fino alle 22:30/);
 assert.equal(await card.locator('.current').count(),1);
 assert.equal(await card.locator('.progress-fill').evaluate(e=>Math.round(parseFloat(e.style.width))),50);
 assert.deepEqual(await card.locator('.day').allInnerTexts(),['Domani']);
 assert.equal(await card.locator('details p').nth(1).isVisible(),false);
 await card.locator('summary').nth(1).click();
 assert.equal(await card.locator('details p').nth(1).isVisible(),true);
 await shot('timeline-dark.png');
 await page.evaluate(()=>document.body.classList.add('light'));await shot('timeline-light.png');
 for(const width of [280,360,768]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
 // State changes in HA replace hass: they must not download the schedule again.
 const before=await page.evaluate(()=>requests.length);
 await page.evaluate(async()=>{fixed.hass={...hass};await fixed.updateComplete;});
 assert.equal(await page.evaluate(()=>requests.length),before);
 // The next programme takes over, and the opened description stays with it.
 await page.clock.fastForward('01:01:00');
 await page.waitForFunction(()=>titles(fixed)[0]==='Porta a Porta');
 assert.match(await card.locator('.current').innerText(),/Porta a Porta/);
 assert.equal(await card.locator('details').first().evaluate(e=>e.open),true);
 // A failed refresh keeps the schedule already shown.
 await page.evaluate(()=>{fail=true;});await page.clock.runFor(61000);
 assert.equal(await page.evaluate(()=>titles(fixed)[0]),'Porta a Porta');
 await page.evaluate(()=>{window.broken=create('advanced-tv-timeline-card',{channel_id:'rai2'});document.body.append(broken);});
 await page.waitForFunction(()=>/Impossibile caricare/.test(broken.shadowRoot.textContent));
 await page.evaluate(()=>{fail=false;broken.setConfig({channel_id:'empty'});});
 await page.waitForFunction(()=>/Programmazione non disponibile/.test(broken.shadowRoot.textContent));
 await page.evaluate(()=>{sources.push({entry_id:'s2',title:'Altra'});broken.setConfig({channel_id:'rai1'});});
 await page.waitForFunction(()=>/Seleziona una sorgente/.test(broken.shadowRoot.textContent));
 console.log('PASS: fixed channel, progress, days, descriptions, widths, live rollover, errors, empty schedule and source choice');

 // Pop-up driven by the main card.
 await page.clock.setSystemTime(new Date('2026-01-01T21:30:00+01:00'));
 await page.evaluate(()=>{
  sources.length=1;document.body.replaceChildren();document.body.classList.remove('light');
  const open=path=>({action:'navigate',navigation_path:path});
  window.main=create('advanced-tv-remote-card',{channels:[
   {channel_id:'rai1',tap_action:open('#guida')},
   {channel_id:'rai2',name:'La mia Rai 2',tap_action:{action:'none'},hold_action:open('#guida')},
  ]});
  window.popup=document.createElement('div');window.timeline=create('advanced-tv-timeline-card',{});
  window.side=create('advanced-tv-timeline-card',{});
  window.addEventListener('location-changed',()=>{if(location.hash==='#guida')popup.append(timeline);else timeline.remove();});
  window.closePopup=()=>{history.pushState(null,'','/');window.dispatchEvent(new Event('location-changed'));};
  document.body.append(main,side,popup);
 });
 await page.waitForFunction(()=>/Tocca un canale/.test(side.shadowRoot.textContent));
 const row=index=>page.locator('advanced-tv-remote-card').locator('button').nth(index);
 await row(0).click();
 await page.waitForFunction(()=>timeline.isConnected&&heading(timeline)==='Rai 1 HD  101'&&titles(timeline)[0]==='Il commissario Montalbano');
 await page.waitForFunction(()=>titles(side)[0]==='Il commissario Montalbano');
 await page.evaluate(()=>closePopup());
 assert.equal(await page.evaluate(()=>timeline.isConnected),false);
 const box=await row(1).boundingBox();await page.mouse.move(box.x+30,box.y+20);await page.mouse.down();await page.clock.runFor(600);await page.mouse.up();
 await page.waitForFunction(()=>timeline.isConnected&&heading(timeline)==='La mia Rai 2'&&titles(timeline)[0]==='Tutto è possibile');
 assert.equal(await page.evaluate(()=>popup.children.length),1);
 // A slow answer for the previous channel must not overwrite the new one.
 await page.evaluate(()=>{closePopup();delays.rai1=500;});
 await row(0).click();await row(1).click();await page.clock.runFor(1000);
 assert.equal(await page.evaluate(()=>titles(side)[0]),'Tutto è possibile');
 // The channel survives a reload with the pop-up open.
 await page.reload();await setup();
 await page.evaluate(()=>{window.timeline=create('advanced-tv-timeline-card',{});document.body.append(timeline);});
 await page.waitForFunction(()=>heading(timeline)==='La mia Rai 2'&&titles(timeline)[0]==='Tutto è possibile');
 assert.deepEqual(errors,[]);
 console.log('PASS: one pop-up follows tap and hold, detached content, custom name, slow answers and page reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// Channel logo tests. The logo CDN is simulated: no Internet access is needed.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('fs'), path = require('path'), assert = require('node:assert/strict');
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="red"/></svg>';
(async () => {
  const browser = await chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL});
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url === 'http://card.test/') return route.fulfill({contentType:'text/html',body:'<html><body style="--primary-text-color:#eee"></body></html>'});
      if (url.includes('real-time') || url.includes('broken')) return route.fulfill({status:404,body:''});
      return route.fulfill({contentType:'image/svg+xml',body:svg});
    });
    await page.goto('http://card.test/');
    await page.addScriptTag({type:'module',content:fs.readFileSync(path.join(__dirname,'../custom_components/advanced_tv_remote/www/advanced-tv-remote-card.js'),'utf8')});
    await page.waitForFunction(() => customElements.get('advanced-tv-remote-card'));
    await page.evaluate(() => {
      const names = {r1:'Rai 1 HD  101',r2:'Rai2',r3:'IT - Rai 3',c5:'Canale 5',i1:'Italia 1',t8:'TV8 HD',n:'NOVE HD  149',rt:'Real Time HD  160',d:'DMAX HD  170',x:'Canale Ignoto',p:'DMAX +1'};
      const channels = Object.entries(names).map(([id,name]) => ({id,name,icon:`http://guide.test/${id}.png`}));
      window.mount = async configs => {
        window.card?.remove();
        window.card = document.createElement('advanced-tv-remote-card');
        card.hass = {callWS:async m => m.type.endsWith('/channels') ? channels : {}, callService:async()=>{}};
        card.setConfig({type:'custom:advanced-tv-remote-card',config_entry_id:'e',channels:configs});
        document.body.append(card);
      };
    });
    // Waits until every row settles on the expected address (or fallback text).
    const expect = async (configs, expected) => {
      await page.evaluate(c => mount(c), configs);
      const read = () => page.evaluate(() => [...card.shadowRoot.querySelectorAll('.channel-logo')].map(e => e.querySelector('img')?.src.replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/tv-logo\/tv-logos@[0-9a-f]{40}\/countries\//,'cdn:') ?? e.textContent.trim()));
      let got;
      for (let i = 0; i < 40; i++) {
        got = await read();
        if (JSON.stringify(got) === JSON.stringify(expected)) return;
        await page.waitForTimeout(50);
      }
      assert.deepEqual(got, expected);
    };
    const auto = ['r1','r2','r3','c5','i1','t8','n','rt','d','x','p'].map(channel_id => ({channel_id}));
    const logos = ['cdn:italy/rai-1-it.png','cdn:italy/rai-2-it.png','cdn:italy/rai-3-it.png','cdn:italy/canale5-it.png','cdn:italy/italia1-it.png','cdn:italy/tv8-it.png','cdn:italy/nove-it.png',
      'http://guide.test/rt.png', // 404 on the CDN: falls back to the guide
      'cdn:germany/dmax-de.png','http://guide.test/x.png','http://guide.test/p.png'];
    await expect(auto, logos);
    // On a light theme the white TV8 logo is replaced by the guide's one.
    await page.evaluate(() => document.body.style.setProperty('--primary-text-color','#212121'));
    await expect(auto, logos.map(l => l.includes('tv8') ? 'http://guide.test/t8.png' : l));
    await expect([
      {channel_id:'r1',logo:'guide'},{channel_id:'r2',logo:'rai-5'},{channel_id:'r3',logo:'/local/tv.png'},
      {channel_id:'t8',logo:'tv8'},{channel_id:'c5',logo:'/broken.png'},{channel_id:'gone',name:'Mio',logo:'/broken.png'},
    ], ['http://guide.test/r1.png','cdn:italy/rai-5-it.png','http://card.test/local/tv.png','cdn:italy/tv8-it.png','http://guide.test/c5.png','Mio']);
    console.log('PASS: automatic matching, light/dark theme, guide, catalogue and custom logos, fallbacks');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });

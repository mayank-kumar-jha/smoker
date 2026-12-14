const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:process.env.CI?undefined:'chrome',headless:true});
 for(const [lang,route] of [['en','professionals'],['es','profesionales'],['ca','professionals']]){
  for(const width of [320,390,768,1024,1440]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',error=>errors.push(error.message));
   await page.goto(`http://127.0.0.1:4173/${lang}/${route}/`);
   await page.locator('#ss-signatures').scrollIntoViewIfNeeded();
   const layout=await page.locator('#ss-signatures').evaluate(section=>{
    const composition=section.querySelector('.ss-chicken-composition');
    const bounds=section.getBoundingClientRect();
    return {scroll:composition.scrollWidth,client:composition.clientWidth,viewportOverflow:document.documentElement.scrollWidth>innerWidth,cards:[...composition.querySelectorAll('.ss-chicken-dish')].map(card=>{const r=card.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,sectionLeft:bounds.left,sectionRight:bounds.right,sectionBottom:bounds.bottom}})};
   });
   assert.equal(layout.cards.length,2);
   assert.ok(layout.scroll<=layout.client+1,`${lang} ${width}: panel overflows`);
   assert.equal(layout.viewportOverflow,false,`${lang} ${width}: page overflows`);
   assert.ok(Math.abs(layout.cards[0].top-layout.cards[1].top)<1,`${lang} ${width}: cards not on the same row`);
   for(const card of layout.cards)assert.ok(card.left>=card.sectionLeft-1&&card.right<=card.sectionRight+1&&card.bottom<=card.sectionBottom+1,`${lang} ${width}: card is clipped`);
   if(lang==='en'&&[320,390,1440].includes(width))await page.locator('#ss-signatures').screenshot({path:`output/qa/pro-two-cards-${width}.png`});
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }
 await browser.close();console.log('PASS: two visible cards without horizontal scrolling in three languages at five widths');
})().catch(error=>{console.error(error);process.exit(1)});

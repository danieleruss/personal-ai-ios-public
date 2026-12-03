'use strict';
const assert=require('node:assert/strict');const fs=require('fs');const path=require('path');const {pathToFileURL}=require('url');const playwright=require('playwright');
(async()=>{
 const engine=process.env.PERSONAL_AI_TEST_BROWSER||'chrome';
 const browser=await (engine==='webkit'?playwright.webkit:playwright.chromium).launch({headless:true,...(engine==='chrome'?{channel:'chrome'}:{})});
 try {
  const page=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(() => {
    const viewport = Object.assign(new EventTarget(), { height: innerHeight, offsetTop: 0 });
    Object.defineProperty(window, 'visualViewport', { value: viewport, configurable: true });
  });
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  await page.evaluate(()=>{state.messages=Array.from({length:18},(_,index)=>({role:index%2?'ai':'user',html:'<p>Messaggio precedente '+index+'</p>',time:'Prima'}));});
  await page.locator('#setup-name').fill('Daniel');await page.locator('#setup-form button[type=submit]').click();
  await page.waitForTimeout(250);
  const initialBottom=await page.locator('#chat-history').evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop);assert.ok(initialBottom<4,'Home did not open at the latest saved message');
  await page.evaluate(()=>{state.messages=Array.from({length:18},(_,index)=>({role:index%2?'ai':'user',html:'<p>Messaggio precedente '+index+'</p>',time:'Prima'}));render('bottom');});
  await page.locator('#ask-form textarea').fill('domani devo ritirare il pacco revisione731 alle 17');const sentAt=Date.now();await page.locator('#ask-form button[type=submit]').click();
  await page.locator('.typing-bubble').waitFor();
  await page.locator('#ask-form textarea').fill('Questa bozza non deve sparire');await page.locator('#ask-form textarea').focus();
  await page.evaluate(()=>{visualViewport.height=528;visualViewport.offsetTop=16;visualViewport.dispatchEvent(new Event('resize'));});
  await page.waitForFunction(()=>document.body.classList.contains('keyboard-open'));
  const composerBottom=await page.locator('.chat-dock').evaluate(el=>el.getBoundingClientRect().bottom);assert.ok(Math.abs(composerBottom-(844-300))<2,'Composer is not anchored above the simulated iOS keyboard');
  assert.equal(await page.locator('.chat-dock').evaluate(el=>getComputedStyle(el).position),'static');
  await page.evaluate(()=>{visualViewport.height=844;visualViewport.offsetTop=0;visualViewport.dispatchEvent(new Event('resize'));});
  await page.waitForFunction(()=>!document.body.classList.contains('keyboard-open'));
  await page.waitForFunction(()=>state.tasks.some(task=>task.title.toLowerCase().includes('revisione731')));const responseMs=Date.now()-sentAt;assert.ok(responseMs>=1450,'Response arrived too soon');
  assert.equal(await page.locator('#ask-form textarea').inputValue(),'Questa bozza non deve sparire');
  assert.equal(await page.evaluate(()=>document.activeElement===document.querySelector('#ask-form textarea')),true,'Reply moved the input focus');
  await page.waitForTimeout(850);
  const bottom=await page.locator('#chat-history').evaluate(el=>el.scrollHeight-el.clientHeight-el.scrollTop);assert.ok(bottom<4,'Reply did not scroll to bottom');
  const topBefore=await page.locator('#chat-history').evaluate(el=>el.scrollTop);
  await page.locator('[data-action=notify-choice][data-channel=none]').last().click();await page.waitForTimeout(150);
  const topAfter=await page.locator('#chat-history').evaluate(el=>el.scrollTop);assert.ok(Math.abs(topBefore-topAfter)<4,'Alert button jumped the chat');
  await page.locator('[data-action=reminder-details][data-mode=date]').last().click();await page.locator('form[data-form=reminder-details] input[name=time]').fill('18:30');await page.locator('form[data-form=reminder-details] button[type=submit]').click();
  assert.equal(await page.evaluate(()=>state.tasks[0].notificationActive),false);
  assert.equal(await page.locator('#ask-form textarea').inputValue(),'Questa bozza non deve sparire');
  for(const screen of ['archive','tasks','calendar','profile','home']) {await page.locator('.bottom-nav [data-go='+screen+']').click();assert.equal(await page.evaluate(()=>state.screen),screen);}
  await page.locator('[data-go=external-search]').first().click();await page.locator('#external-search-form textarea').fill('Come organizzare la settimana?');await page.locator('#external-search-form button[type=submit]').click();
  await page.waitForFunction(()=>state.externalMessages.some(message=>message.role==='assistant'||message.role==='ai'));
  const briefButton=page.locator('[data-action=download-external-brief]').last();
  const download=page.waitForEvent('download');await briefButton.click();const file=await download;assert.match(file.suggestedFilename(),/\.md$/);
  assert.deepEqual(errors,[]);
  fs.mkdirSync('.tools/qa-ui',{recursive:true});const result={engine,status:'passed',responseMs,checks:['draft and focus preserved','composer anchored above the simulated mobile keyboard','auto scroll','no button jump','manual date respects no alert','five tabs','external search']};fs.writeFileSync('.tools/qa-ui/chat-interaction-'+engine+'.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});

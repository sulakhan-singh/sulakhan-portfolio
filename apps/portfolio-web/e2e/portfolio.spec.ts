import { test, expect } from '@playwright/test';
test('home and project filtering',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{name:/Sulakhan\s+Singh/})).toBeVisible();
 await page.getByRole('link',{name:'Explore my work'}).click();
 await page.getByRole('button',{name:'MCP',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Playwright MCP Assistant'})).toBeVisible();
 await expect(page.locator('article')).toHaveCount(1);
});
test('demo API returns a real validation result',async({page})=>{
 await page.goto('/demos');await page.getByLabel('Quantity').fill('101');await page.getByRole('button',{name:'Run demonstration'}).click();
 await expect(page.getByText('HTTP 400',{exact:false})).toBeVisible();
});
test('mobile navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('link',{name:'Skills',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Skills & tools'})).toBeVisible();
});


test('testing toolbox and Java focus',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:/Java testing/}).click();
 await expect(page.getByText('TestNG',{exact:true}).first()).toBeVisible();
 await expect(page.getByText('Selenium Grid',{exact:true})).toBeAttached();
});

test('welcome attempts autoplay and can be stopped',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'Microsoft Guy Natural',lang:'en-US',voiceURI:'guy'}],speak:(s:{onstart?:()=>void})=>queueMicrotask(()=>s.onstart?.()),cancel:()=>{}},configurable:true});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {},configurable:true});
 });
 await page.goto('/');
 await expect(page.getByRole('button',{name:'Stop introduction'})).toBeVisible();
 await page.getByRole('button',{name:'Stop introduction'}).click();
 await expect(page.getByRole('button',{name:'Hear my introduction'})).toBeVisible();
});

test('blocked autoplay retries on the first interaction without a warning',async({page})=>{
 await page.addInitScript(()=>{
  let attempts=0;
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'Microsoft Guy Natural',lang:'en-US',voiceURI:'guy'}],speak:(s:{onstart?:()=>void;onerror?:(e:{error:string})=>void})=>{attempts++;queueMicrotask(()=>attempts===1?s.onerror?.({error:'not-allowed'}):s.onstart?.())},cancel:()=>{}},configurable:true});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {},configurable:true});
 });
 await page.goto('/');
 await expect(page.getByRole('button',{name:'Hear my introduction'})).toBeVisible();
 await page.waitForTimeout(500);
 await expect(page.getByText('Autoplay was paused by your browser.')).toHaveCount(0);
 await page.getByRole('heading',{name:/Sulakhan Singh/}).click();
 await expect(page.getByRole('button',{name:'Stop introduction'})).toBeVisible();
});

test('spoken welcome uses one continuous professional introduction and a male voice',async({page})=>{
 await page.addInitScript(()=>{
  class Speech {
   text:string;
   onstart?:()=>void;
   onend?:()=>void;
   constructor(text:string){this.text=text}
  }
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:Speech,configurable:true});
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{name:'Microsoft Jenny Natural',lang:'en-US',voiceURI:'jenny',default:true},{name:'Microsoft Guy Natural',lang:'en-US',voiceURI:'guy'}],cancel:()=>{},speak:(s:Speech & {voice:SpeechSynthesisVoice})=>{
   document.documentElement.dataset.spoken=(document.documentElement.dataset.spoken||'')+s.text;
   document.documentElement.dataset.voice=s.voice.name;
   document.documentElement.dataset.calls=String(Number(document.documentElement.dataset.calls||0)+1);
   s.onstart?.();setTimeout(()=>s.onend?.(),15);
  }},configurable:true});
 });
 await page.goto('/');
 await expect(page.locator('html')).toHaveAttribute('data-spoken',/Welcome to my portfolio/);
 await expect(page.locator('html')).toHaveAttribute('data-voice','Microsoft Guy Natural');
 await expect(page.locator('html')).toHaveAttribute('data-calls','1');
 await expect(page.getByText('Welcome to my portfolio')).toHaveCount(0);
});

test('reference avatar respects reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 const avatar=page.getByRole('img',{name:'Sulakhan Singh’s animated full-body avatar'});
 await expect(avatar).toBeVisible();
 await page.waitForTimeout(150);
 const first=await avatar.evaluate((element:HTMLCanvasElement)=>element.toDataURL());
 await page.waitForTimeout(250);
 expect(await avatar.evaluate((element:HTMLCanvasElement)=>element.toDataURL())).toBe(first);
});

test('voice settings allows a manual choice when names are unrecognized',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class {},configurable:true});
  Object.defineProperty(window,'speechSynthesis',{value:{
   getVoices:()=>[{name:'English voice 1',lang:'en-US',voiceURI:'voice-1'}],
   cancel:()=>{},
   speak:(s:{voice:SpeechSynthesisVoice;onstart?:()=>void})=>{
    document.documentElement.dataset.voice=s.voice.voiceURI;
    queueMicrotask(()=>s.onstart?.());
   }
  },configurable:true});
 });
 await page.goto('/');
 await expect(page.getByRole('status')).toContainText('Choose a voice');
 await page.getByText('Voice settings',{exact:true}).click();
 await page.getByLabel('Welcome voice').selectOption('voice-1');
 await page.getByRole('button',{name:'Hear my introduction'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-voice','voice-1');
});

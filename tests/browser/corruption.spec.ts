import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const evidence='docs/verification/phase-7';
const stages=[['omen',.36],['entry',.61],['growth',.67],['peak',.76],['release',.84],['silence',.96]] as const;
for(const low of [false,true])test(`ritual corruption reverses and fades into silence (${low?'low reduced':'standard'})`,async({browser})=>{
  test.setTimeout(240_000);await mkdir(evidence,{recursive:true});
  const context=await browser.newContext({viewport:low?{width:390,height:844}:{width:1100,height:800},reducedMotion:low?'reduce':'no-preference',recordVideo:low?undefined:{dir:`${evidence}/video`,size:{ width: 480, height: 340 }}});
  const page=await context.newPage();const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  await page.goto(`/?diagnostics=1${low?'&quality=low':''}`);const canvas=page.locator('canvas');await expect(canvas).toHaveAttribute('data-positioned','true');
  const id=await canvas.getAttribute('data-renderer-id');await expect(canvas).toHaveAttribute('data-corruption-tier',low?'low':'standard');
  async function go(p:number){
    await page.evaluate(p=>window.scrollTo({top:(1-p)*(document.documentElement.scrollHeight-document.documentElement.clientHeight),behavior:'instant'}),p);
    await expect.poll(async()=>Math.abs(Number(await canvas.getAttribute('data-progress'))-p)).toBeLessThan(.0001);
    await expect.poll(async()=>Math.abs(Number(await canvas.getAttribute('data-progress'))-Number(await canvas.getAttribute('data-target')))).toBeLessThan(.00001);
    await expect(canvas).toHaveAttribute('data-renderer-id',id!);
    return {state:JSON.parse((await canvas.getAttribute('data-corruption'))!) as Record<string,number>,pose:JSON.parse((await canvas.getAttribute('data-corruption-pose'))!) as number[]};
  }
  const samples:Record<string,Awaited<ReturnType<typeof go>>>={};
  for(const [name,p] of stages){samples[name]=await go(p);await page.screenshot({path:`${evidence}/${low?'low-':''}corruption-${name}.png`,style:'.diagnostics{visibility:hidden}'});}
  expect(samples.silence.state.leakage).toBe(0);expect(samples.silence.state.oppression).toBe(0);
  await expect(page.locator('.final-line')).toHaveText('Heaven was never a place. It was a promise someone broke.');
  for(const [name,p] of [...stages].reverse()){const value=await go(p);for(const key of Object.keys(value.state))expect(value.state[key]).toBeCloseTo(samples[name].state[key],3);value.pose.forEach((v,i)=>expect(v).toBeCloseTo(samples[name].pose[i],3));}
  await go(1);const direct=await go(.76);expect(direct.state.fragmentation).toBeGreaterThan(.8);
  await page.getByRole('button',{name:'Skip intense transition'}).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-progress'))).toBeGreaterThan(.82);
  await expect(canvas).toHaveAttribute('data-ritual-shards','32');expect(errors).toEqual([]);
  await writeFile(`${evidence}/${low?'low-':''}corruption-samples.json`,JSON.stringify({samples,errors,metrics:await page.getByLabel('Renderer diagnostics').innerText(),renderer:'SwiftShader software WebGL'},null,2));
  await context.close();if(!low)await page.video()!.saveAs(`${evidence}/corruption-bidirectional.webm`);
});

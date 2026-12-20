import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await p.goto('http://localhost:3000/',{waitUntil:'networkidle'})
 await p.waitForFunction(()=>localStorage.language==='en')
 await p.waitForTimeout(900)
 await p.screenshot({path:'../scratch/cover.jpg',quality:94})
 for(const target of ['.services','.eyewear','.focus','.gallery','.contact']){
  await p.locator(target).scrollIntoViewIfNeeded()
  await p.waitForFunction(target=>!document.querySelector(target).classList.contains('waiting'),target)
  await p.waitForTimeout(750)
  console.log(target,await p.locator(target+' .wrap').evaluate(n=>getComputedStyle(n).opacity))
  if(target==='.gallery')await p.screenshot({path:'../scratch/artwork.jpg',quality:92})
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}

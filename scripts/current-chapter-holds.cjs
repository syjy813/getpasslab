const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const manifest=path.join(__dirname,'../src/config/chapterPublicationHolds.json');
const holds=new Set(fs.existsSync(manifest)?JSON.parse(fs.readFileSync(manifest,'utf8')):[]);
const held=route=>holds.has(route.endsWith('/')?route:route+'/');
async function checkHeld(page,base,route){
 assert(held(route),route+' not in approved holds');
 const response=await page.request.get(base+route,{maxRedirects:0});
 assert.equal(response.status(),404,route+' held route must return 404');
}
module.exports={held,checkHeld};

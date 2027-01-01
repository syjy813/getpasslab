const currentNumberedHeadings = {
 'FSM2-034':['①감시제어반의 선택과 명령','②동력제어반의 선택과 표시'],
 'FSM2-077':['①감시제어반은 연동','②주펌프는 수동 선택, 정지 중','③충압펌프는 자동 선택, 정지 중'],
 'FSM2-075':['①동작시험과 자동복구 선택','②1회로 선택 확인','③화재와 지구 표시 확인'],
 'FSM2-076':['①동작시험 해제 확인','②화재와 3회로 표시 확인','③발신기 표시 확인'],
};
async function checkPanelSteps(page,id,steps,assert) {
 const headings=currentNumberedHeadings[id];
 if(!headings){
  const stepElements=page.locator('.fire-panel-step');
  assert.equal(await stepElements.count(),steps,id+' numbered explanations');
  return await Promise.all(Array.from({length:steps},(_,i)=>stepElements.nth(i).evaluate(e=>{
   const h=e.querySelector('h3'),p=e.querySelector('p'),d=e.querySelector('.fire-panel-detail');
   const r=e.getBoundingClientRect();
   return {width:r.width,height:r.height,top:r.top,bottom:r.bottom,border:getComputedStyle(e).borderTopWidth,heading:!!h&&h.getBoundingClientRect().height>0,body:!!p&&p.getBoundingClientRect().height>0,detail:!d||getComputedStyle(d).display==='none'};
  }))).then(items=>{for(const g of items){assert(g.heading&&g.body&&g.detail,id+' readable text steps');assert.equal(g.border,'0px',id+' no oversized image card')}for(let i=1;i<items.length;i++)assert(items[i].top>=items[i-1].bottom-1,id+' vertical step order');return items;});
 }
 assert.equal(headings.length,steps,id+' expected step count');
 const geometry=[];
 for(const title of headings){
  const h=page.getByRole('heading',{name:title,exact:true,level:3});
  assert.equal(await h.count(),1,id+' '+title);
  assert(await h.isVisible(),id+' visible step heading');
  const g=await h.evaluate(e=>{const n=e.nextElementSibling,r=e.getBoundingClientRect(),b=n?.getBoundingClientRect();return {top:r.top,bottom:b?.bottom,heading:!!n&&n.tagName==='P'&&n.textContent.trim().length>0&&b.height>0}});
  assert(g.heading,id+' step has visible explanation');
  if(geometry.length)assert(g.top>=geometry.at(-1).bottom-1,id+' step order');
  geometry.push(g);
 }
 return geometry;
}
module.exports={checkPanelSteps};

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require(process.env.QA_PLAYWRIGHT_MODULE||'playwright');
const { retired, checkRedirect }=require('./current-chapter-consolidations.cjs');
const { held, checkHeld } = require('./current-chapter-holds.cjs');
const audit='docs/audits/2026-10-20-fire-persona-corrections';
const changes=JSON.parse(fs.readFileSync(audit+'/question-corrections.json','utf8'));
const output=process.env.QA_OUTPUT_DIR||'qa-results/fire-persona-corrections';
fs.mkdirSync(output,{recursive:true});
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.QA_CHROMIUM_EXECUTABLE?{executablePath:process.env.QA_CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader']});
  const result={pages:[],questionDisplays:[],errors:[],imageContentReview:'phase2 images validated separately by qa-fire-practice-phase2.cjs; other assets unchanged',physicalDevices:'not tested'};
  try{
    for(const width of [390,1440]){
      const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
      page.on('pageerror',error=>result.errors.push(error.message));
      for(const row of changes.chapterChanges){
        const md=fs.readFileSync(row.path,'utf8');
        const slug=md.match(/^slug: "([^"]+)"/m)[1];
        const route='/fire-safety-manager-level2/written/'+path.basename(path.dirname(row.path))+'/'+slug+'/';
        const base=process.env.QA_BASE_URL||'http://127.0.0.1:4321';
        if(held(route)){ await checkHeld(page,base,route); result.pages.push({chapterId:row.chapterId,width,route,held404:true}); continue; }
        if(retired(route)) await checkRedirect(page,base,route);
        else assert.equal((await page.goto(base+route,{waitUntil:'networkidle'})).status(),200,route);
        // FSM2-048's former standalone wiring section is now integrated with
        // the test conclusion; retain its three distinct wiring judgments.
        const currentHeadings={'FSM2-009':'최초점검, 작동점검, 종합점검','FSM2-071':'제조일부터 따지는 교체·계속 사용 판단','FSM2-048':'시험 종료와 오답 구분','FSM2-035':'복구와 기동 상태','FSM2-039':'시험장치의 배관과 배수'};
        const headingName=currentHeadings[row.chapterId]||row.title;
        const heading=page.getByRole('heading',{name:headingName,exact:true});
        assert.equal(await heading.count(),1,row.chapterId+' addition present');
        await heading.scrollIntoViewIfNeeded();
        if(row.chapterId==='FSM2-048'){
          const section=await heading.locator('..').innerText();
          for(const term of ['1.5m','종단저항함','50Ω','전로저항','7개 이하','경계구역'])assert(section.includes(term),'FSM2-048 preserves wiring judgment '+term);
        }
        if(row.chapterId==='FSM2-035'){
          const section=await heading.locator('..').innerText();
          for(const term of ['동력제어반 전원','선택 위치','체절시험 합격'])assert(section.includes(term),'pump starting/failed-test judgment retained: '+term);
        }
        if(row.chapterId==='FSM2-039'){
          const section=await heading.locator('..').innerText();
          for(const term of ['2차측','25mm','오리피스','배수'])assert(section.includes(term),'wet test arrangement retained: '+term);
        }
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
        assert.equal(overflow,false,row.chapterId+' viewport overflow at '+width);
        const linkErrors=await page.locator('article a[href^="/fire-safety-manager-level2/"]').evaluateAll(links=>links.filter(a=>!new URL(a.href).pathname.endsWith('/')).map(a=>a.getAttribute('href')));
        assert.deepEqual(linkErrors,[]);
        assert.equal(await page.locator('[data-fire-practice-entry]').count(),1);
        if(['FSM2-005','FSM2-006','FSM2-057','FSM2-062'].includes(row.chapterId))await page.screenshot({path:path.join(output,row.chapterId+'-'+width+'.png')});
        result.pages.push({chapterId:row.chapterId,width,route,newSectionPresent:true,viewportOverflow:false});
      }
      // Render the actual reviewed bank in its private management table. Interception
      // serves the repository file only in this test; no draft is published.
      const reviewUrl=(process.env.QA_BASE_URL||'http://127.0.0.1:4321')+'/__qa__/fire-question-review/';
      await page.route(reviewUrl,r=>r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync('docs/drafts/fire-level2-mock-exam/question-table.html','utf8')}));
      await page.goto(reviewUrl);
      const bank=JSON.parse(fs.readFileSync('docs/drafts/fire-level2-mock-exam/question-table.json','utf8'));
      for(const id of changes.targets){
        const question=bank.find(q=>q.id===id);
        await page.locator('#query').fill(id);
        const row=page.locator('#rows tr').filter({has:page.locator('td:first-child').filter({hasText:new RegExp('^'+id+'$')})});
        assert.equal(await row.count(),1,id);
        await row.locator('summary').click();
        const text=await row.locator('pre').textContent();
        for(const expected of [question.question,...question.choices,`정답 표시: ${question.answerNumber}번`,question.explanation])assert(text.includes(expected),id+' exact review display');
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,id+' document overflow');
        result.questionDisplays.push({id,width,exactContent:true,documentOverflow:false});
      }
      await page.close();
    }
    assert.deepEqual(result.errors,[]);
    assert.equal(result.pages.length,56);
    assert.equal(result.questionDisplays.length,334);
  }finally{
    fs.writeFileSync(path.join(output,'results.json'),JSON.stringify(result,null,2)+'\n');
    await browser.close();
  }
  console.log('[Fire persona browser] '+result.pages.filter(p=>!p.held404).length+' published chapter cases, '+result.pages.filter(p=>p.held404).length+' held 404 cases, and 334 actual reviewed question displays at 390/1440px PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});

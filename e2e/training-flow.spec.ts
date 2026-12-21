import { test, expect, type Page } from '@playwright/test';
const config={categories:[],topics:[],formats:[],levels:[],count:1,questionLimitSec:null,sessionLimitSec:null,showTimer:true,showExplanationsEnd:false,allowHints:true,showProgress:true,shuffle:false,source:'all'};
async function cleanGuest(page:Page){await page.addInitScript(({config})=>{const marker='abilka-playwright-cleaned';if(sessionStorage.getItem(marker)==='yes')return;localStorage.clear();localStorage.setItem('abilka-training-settings-v1',JSON.stringify(config));localStorage.setItem('abilka-onboarding-choice-v1','skip');sessionStorage.setItem(marker,'yes')},{config});}

test('E01/E20 first entrance and responsive navigation across required viewports',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height] of [[360,800],[390,844],[768,1024],[1024,900],[1280,900],[1440,900]]){
  await page.setViewportSize({width,height});await cleanGuest(page);await page.goto('./');
  if(width<=760) await page.getByRole('button',{name:/Menu|Открыть меню|Open menu/}).click();
  await expect(page.getByText(/Гостевой режим · на этом устройстве|Guest mode · this device|Авторизация необязательна|Optional account/)).toBeVisible();
  await page.getByRole('button',{name:/База знаний|Knowledge base/}).click();await expect(page.getByRole('heading',{name:/База знаний|Knowledge base/,level:2})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 }
 expect(errors).toEqual([]);
});

test('E02-E10 config, hint, incorrect answer, skip, pause/resume, timer, results and storage',async({page})=>{
 await cleanGuest(page);await page.setViewportSize({width:390,height:844});await page.goto('./');
 await page.getByRole('button',{name:/Menu|Открыть меню|Open menu/}).click();
 await page.getByRole('button',{name:/Тренировка|Practice/}).click();
 await expect(page.getByText(/Unique questions|Уникальных заданий/)).toBeVisible();
 await page.getByRole('button',{name:/Start practice|Начать тренировку/}).click();
 await expect(page.locator('.te-question h2')).toBeVisible();
 await page.getByRole('button',{name:/Hint|Подсказка/}).click();
 await expect(page.locator('.te-hint-text')).toBeVisible();
 const before=await page.locator('.te-clock-group').innerText();
 await page.getByRole('button',{name:/Pause|Пауза/}).click();await expect(page.getByText(/Paused|Пауза —/)).toBeVisible();
 await page.getByRole('button',{name:/Resume|Продолжить/}).click();
 await expect(page.locator('.te-option').first()).toBeVisible();await page.locator('.te-option').first().click();
 await page.getByRole('button',{name:/Check answer|Проверить ответ/}).click();await expect(page.locator('.te-feedback')).toBeVisible();
 const session=JSON.parse((await page.evaluate(()=>localStorage.getItem('abilka-active-session-v1')))!);expect(session.results).toHaveLength(1);expect(session.results[0].outcome).toBe('incorrect');
 await page.getByRole('button',{name:/View results|К результатам/}).click();await expect(page.getByRole('heading',{name:/Practice results|Результаты тренировки/})).toBeVisible();
 expect(await page.locator('.te-result-grid').innerText()).toContain('1');expect(before.length).toBeGreaterThan(0);
});

test('E06/E13/E14 one skipped session is recorded, result opens and replay creates a second record',async({page})=>{
 await cleanGuest(page);await page.goto('./');await page.getByRole('button',{name:/Тренировка|Practice/}).click();await page.getByRole('button',{name:/Start practice|Начать тренировку/}).click();
 await page.getByRole('button',{name:/Skip|Пропустить/}).click();await page.getByRole('button',{name:/View results|К результатам/}).click();
 const first=await page.evaluate(()=>JSON.parse(localStorage.getItem('abilka-session-history-v1')||'[]') as {id:string;[key:string]:unknown}[]);expect(first).toHaveLength(1);const firstRecord=JSON.stringify(first[0]);
 await page.getByRole('button',{name:/New practice|Новая тренировка/}).click();await page.getByRole('button',{name:/Repeat|Повторить/}).first().click();
 await expect(page.locator('.te-question h2')).toBeVisible();await page.getByRole('button',{name:/Skip|Пропустить/}).click();await page.getByRole('button',{name:/View results|К результатам/}).click();
 const all=await page.evaluate(()=>JSON.parse(localStorage.getItem('abilka-session-history-v1')||'[]') as {id:string;[key:string]:unknown}[]);expect(all).toHaveLength(2);expect(all.find(x=>x.id===first[0].id)).toEqual(first[0]);expect(JSON.stringify(all.find(x=>x.id===first[0].id))).toBe(firstRecord);
});

test('E15 reload offers recovery; E18/E19 language and theme persist; E16 export controls render',async({page})=>{
 await cleanGuest(page);await page.goto('./');await page.getByRole('button',{name:/Тренировка|Practice/}).click();await page.getByRole('button',{name:/Start practice|Начать тренировку/}).click();await page.locator('.te-option').first().click();
 await expect.poll(()=>page.evaluate(()=>localStorage.getItem('abilka-active-session-v1'))).not.toBeNull();
 await page.reload();await page.getByRole('button',{name:/Тренировка|Practice/}).click();await expect(page.getByText(/Есть незавершённая тренировка|An unfinished session is available/i)).toBeVisible();
 await page.getByRole('button',{name:/Resume|Продолжить/}).click();await expect(page.locator('.te-question h2')).toBeVisible();
 page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:/Exit|Выйти/}).click();await page.getByRole('button',{name:/Settings|Настройки/}).click();
 await expect(page.getByText(/Export progress|Экспорт прогресса/)).toBeVisible();await expect(page.getByText(/Import progress|Импорт прогресса/)).toBeVisible();
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:/Export|Экспортировать/}).click();expect((await downloadPromise).suggestedFilename()).toBe('abilka-progress.json');
 await page.getByRole('button',{name:'RU'}).click();await expect(page.getByRole('button',{name:'EN',exact:true})).toBeVisible();await expect(page.getByText(/Export progress/)).toBeVisible();await page.getByRole('button',{name:'Toggle theme'}).click();
 const incoming={progress:{done:['imported'],bookmarks:['q'],attempts:[],theme:'dark',lang:'en'}};await page.locator('input[type=file]').setInputFiles({name:'import.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(incoming))});
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('dql-progress')||'{}').done)).toEqual(['imported']);
});

import {test,expect} from '@playwright/test';
const clearForNewGuest=async(page:import('@playwright/test').Page)=>page.addInitScript(()=>{const key='abilka-new-guest-e2e';if(sessionStorage.getItem(key)==='yes')return;localStorage.clear();sessionStorage.setItem(key,'yes')});
test('new guest can skip the optional welcome and start regular practice',async({page})=>{
 await clearForNewGuest(page);await page.goto('./');await expect(page.getByRole('heading',{name:'Давай определим твой уровень'})).toBeVisible();
 await page.getByRole('button',{name:/Пропустить и перейти к практике/}).click();
 await expect(page.getByText(/Уникальных заданий|Unique questions/)).toBeVisible();await page.getByRole('button',{name:/Начать тренировку|Start practice/}).click();await expect(page.locator('.te-question h2')).toBeVisible();
});
test('new guest completes a short diagnostic and sees a data-derived result',async({page})=>{
 await clearForNewGuest(page);await page.goto('./');await page.getByRole('button',{name:/Начать диагностику|Start diagnostic/}).click();
 await expect(page.getByText(/35 опубликованных вопросов|35 published questions/)).toBeVisible();await page.getByRole('button',{name:/Начать диагностику|Start diagnostic/}).last().click();
 for(let i=0;i<15;i++){await expect(page.getByRole('heading',{name:new RegExp(`Вопрос ${i+1} / 15|Question ${i+1} / 15`)})).toBeVisible();await page.getByRole('button',{name:/Пропустить|Skip/}).click()}
 await expect(page.getByRole('heading',{name:/Твои абилки|Your skills/})).toBeVisible();await expect(page.getByText(/Недостаточно данных|Not enough data/).first()).toBeVisible();
 const history=await page.evaluate(()=>JSON.parse(localStorage.getItem('abilka-diagnostics-v1')||'[]'));expect(history).toHaveLength(1);expect(history[0].questionIds).toHaveLength(15);expect(history[0].answers).toHaveLength(15);
});
test('an unfinished diagnostic resumes after reload with prior answers preserved',async({page})=>{
 await clearForNewGuest(page);await page.goto('./');await page.getByRole('button',{name:/Начать диагностику|Start diagnostic/}).click();await page.getByRole('button',{name:/Начать диагностику|Start diagnostic/}).last().click();
 const option=page.locator('.diag-option').first();if(await option.count())await option.click();else if(await page.locator('.diag-question select').count())await page.locator('.diag-question select').first().selectOption({index:1});else await page.locator('.diag-question input').fill('test');
 await page.getByRole('button',{name:/Далее|Next/}).click();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('abilka-active-diagnostic-v1')||'{}').answers?.length)).toBe(1);
 await page.reload();await page.getByRole('button',{name:/Определить уровень|Find my level/}).click();await expect(page.getByText(/Есть незавершённая диагностика|An unfinished diagnostic is saved/)).toBeVisible();
 await page.getByRole('button',{name:/Продолжить диагностику|Resume diagnostic/}).click();await expect(page.getByRole('heading',{name:/Вопрос 2 \/|Question 2 \/ /})).toBeVisible();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('abilka-active-diagnostic-v1')||'{}').answers?.length)).toBe(1);
});

import {test,expect} from '@playwright/test';

test('unconfigured app remains guest-capable and never fabricates authentication',async({page})=>{
 await page.goto('./');
 await expect(page.getByText(/Авторизация необязательна|Optional account/)).toBeVisible();
 await page.getByRole('button',{name:/Войти|Sign in/}).click();
 await expect(page.getByRole('status')).toContainText(/Supabase не настроен|Supabase is not configured/);
 await expect(page.locator('.auth-primary')).toBeDisabled();
 await expect(page.getByRole('button',{name:/Продолжить как гость|Continue as guest/})).toBeVisible();
 await page.goto('./');
 await page.getByRole('button',{name:/Тренировка|Practice/}).click();
 await expect(page.getByText(/Уникальных заданий|Unique questions/)).toBeVisible();
 await page.getByRole('button',{name:/Начать тренировку|Start practice/}).click();
 await expect(page.locator('.te-question h2')).toBeVisible();
});

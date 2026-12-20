import { test, expect } from '@playwright/test';

test('guest reaches training, answers, reviews results; layout fits narrow viewport', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem('abilka-training-settings-v1', JSON.stringify({categories:[],topics:[],formats:[],levels:[],count:1,questionLimitSec:null,sessionLimitSec:null,showTimer:true,showExplanationsEnd:false,allowHints:true,showProgress:true,shuffle:false,source:'all'})));
  await page.goto('/');
  await expect(page.getByText(/Гостевой профиль|Guest profile/)).toBeVisible();
  await page.getByRole('button', { name: /Тренировка|Practice/ }).first().click();
  await expect(page.getByRole('heading', { name: /Собери свою тренировку|Build your practice/ })).toBeVisible();
  await page.getByRole('button', { name: /Начать тренировку|Start practice/ }).click();
  await expect(page.locator('.te-question h2')).toBeVisible();
  const choice = page.locator('.te-option').first();
  await choice.click();
  await page.getByRole('button', { name: /Проверить ответ|Check answer/ }).click();
  await expect(page.locator('.te-feedback')).toBeVisible();
  await page.getByRole('button', { name: /К результатам|View results/ }).click();
  await expect(page.getByRole('heading', { name: /Результаты тренировки|Practice results/ })).toBeVisible();
  const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(horizontalOverflow).toBe(false);
  expect(errors).toEqual([]);
});

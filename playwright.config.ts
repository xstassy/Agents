import { defineConfig, devices } from '@playwright/test';
const appOrigin = 'http://127.0.0.1:4173';
const appBase = process.env.GITHUB_ACTIONS ? `${appOrigin}/Agents/` : `${appOrigin}/`;
const guestBase = process.env.GITHUB_ACTIONS ? 'http://127.0.0.1:4174/Agents/' : 'http://127.0.0.1:4174/';
export default defineConfig({
  testDir: './e2e', fullyParallel: false, retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ...(process.env.GITHUB_ACTIONS ? [['github'] as const] : []), ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: appBase, trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [
    { name: 'chromium', testIgnore: '**/guest-no-supabase.spec.ts', use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-guest-no-supabase', testMatch: '**/guest-no-supabase.spec.ts', use: { ...devices['Desktop Chrome'], baseURL: guestBase } },
  ],
  webServer: [
    { command: 'npm run dev -- --host 0.0.0.0 --port 4173', url: appBase, reuseExistingServer: false, timeout: 30_000, env:{VITE_SUPABASE_URL:'https://mock.supabase.test',VITE_SUPABASE_PUBLISHABLE_KEY:'test-only-publishable-key'} },
    { command: 'env -u VITE_SUPABASE_URL -u VITE_SUPABASE_PUBLISHABLE_KEY npm run dev -- --mode e2e-guest --host 0.0.0.0 --port 4174 --bypass-lock', url: guestBase, reuseExistingServer: false, timeout: 30_000 },
  ],
});

import { defineConfig, devices } from '@playwright/test';
const appOrigin = 'http://127.0.0.1:4173';
const appBase = process.env.GITHUB_ACTIONS ? `${appOrigin}/Agents/` : `${appOrigin}/`;
export default defineConfig({
  testDir: './e2e', fullyParallel: false, retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ...(process.env.GITHUB_ACTIONS ? [['github'] as const] : []), ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: appBase, trace: 'retain-on-failure', screenshot: 'only-on-failure', video: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run dev -- --host 0.0.0.0 --port 4173', url: appBase, reuseExistingServer: !process.env.CI, timeout: 30_000, env:{VITE_SUPABASE_URL:'https://mock.supabase.test',VITE_SUPABASE_PUBLISHABLE_KEY:'test-only-publishable-key'} },
});

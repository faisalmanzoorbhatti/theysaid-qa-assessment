import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Interactive session bootstrap for SSO / AuthKit environments.
 * Run once locally via: npm run auth:setup
 * Saves authenticated browser state to .auth/user.json (gitignored).
 */
test('authenticate and save local browser storageState', async ({ page }) => {
  test.setTimeout(180_000);
  const authPath = path.resolve(process.env.AUTH_STATE_PATH || '.auth/user.json');

  await page.goto('/projects', { waitUntil: 'domcontentloaded' });

  // Wait for either an active session or manual OAuth/SSO login completion in headed mode
  await expect(page.getByText(/AI Projects|Teach AI/i).first()).toBeVisible({ timeout: 150_000 });

  fs.mkdirSync(path.dirname(authPath), { recursive: true });
  await page.context().storageState({ path: authPath });
});

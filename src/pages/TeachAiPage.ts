import { expect, type Locator, type Page } from '@playwright/test';
import path from 'path';

export class TeachAiPage {
  readonly page: Page;
  readonly addFileButton: Locator;
  readonly fileInput: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addFileButton = page.getByRole('button', { name: /add file/i });
    this.fileInput = page.locator('input[type="file"]').first();
    this.confirmButton = page.getByRole('button', { name: /confirm/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/home/teach-ai', { waitUntil: 'domcontentloaded' });
    await expect(this.page.getByText(/Contextualize Your AI|Teach AI/i).first()).toBeVisible({
      timeout: 30_000,
    });
  }

  async uploadDocument(relativeOrAbsolutePath: string): Promise<string> {
    const resolvedPath = path.resolve(relativeOrAbsolutePath);
    const filename = path.basename(resolvedPath);

    await this.addFileButton.click();
    await this.fileInput.setInputFiles(resolvedPath);

    if (await this.confirmButton.isVisible().catch(() => false)) {
      await this.confirmButton.click();
    }

    const escapedName = filename.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await expect(this.page.getByText(new RegExp(escapedName, 'i')).first()).toBeVisible({
      timeout: 60_000,
    });

    return filename;
  }
}

import { expect, type Locator, type Page } from '@playwright/test';

export class ProjectEditorPage {
  readonly page: Page;
  readonly publishButton: Locator;
  readonly publishedConfirmation: Locator;
  readonly copyLinkButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.publishButton = page.getByRole('button', { name: /publish/i });
    this.publishedConfirmation = page.getByText(/project has been published|published/i).first();
    this.copyLinkButton = page.getByRole('button', { name: /copy link/i });
  }

  async waitUntilReady(): Promise<void> {
    await expect(this.publishButton).toBeVisible({ timeout: 60_000 });
  }

  async publishProject(): Promise<void> {
    await this.waitUntilReady();
    await this.publishButton.click();
    await expect(this.publishedConfirmation).toBeVisible({ timeout: 30_000 });
  }

  async copyPublishedLinkIfPresent(): Promise<void> {
    if (await this.copyLinkButton.isVisible().catch(() => false)) {
      await this.copyLinkButton.click();
    }
  }
}

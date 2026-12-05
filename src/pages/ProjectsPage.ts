import { expect, type Locator, type Page } from '@playwright/test';

export class ProjectsPage {
  readonly page: Page;
  readonly addProjectButton: Locator;
  readonly aiUserTestOption: Locator;
  readonly createAiUserTestButton: Locator;
  readonly goalTextarea: Locator;
  readonly draftProjectButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addProjectButton = page.getByRole('button', { name: /add project/i });
    this.aiUserTestOption = page.getByText(/AI User Test/i).first();
    this.createAiUserTestButton = page.getByRole('button', { name: /create ai user test/i });
    this.goalTextarea = page.locator('textarea').first();
    this.draftProjectButton = page.getByRole('button', { name: /draft project/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/projects', { waitUntil: 'domcontentloaded' });
    await expect(this.page.getByText(/AI Projects|Teach AI/i).first()).toBeVisible({ timeout: 30_000 });
  }

  async createAiUserTestProject(goalPrompt: string): Promise<void> {
    await this.addProjectButton.click();
    await this.aiUserTestOption.click();

    if (await this.createAiUserTestButton.isVisible().catch(() => false)) {
      await this.createAiUserTestButton.click();
    }

    await expect(this.goalTextarea).toBeVisible({ timeout: 20_000 });
    await this.goalTextarea.fill(goalPrompt);

    await expect(this.draftProjectButton).toBeEnabled({ timeout: 15_000 });
    await this.draftProjectButton.click();
  }

  async openFirstProject(): Promise<void> {
    const firstRow = this.page.locator('table tbody tr').first();
    await expect(firstRow).toBeVisible({ timeout: 30_000 });
    await firstRow.click();
  }
}

import { test } from '@playwright/test';
import { ProjectsPage } from '../src/pages/ProjectsPage';
import { ProjectEditorPage } from '../src/pages/ProjectEditorPage';

test.describe('AI Projects — Creation Flow', () => {
  test('creates a new AI User Test draft project and opens the editor', async ({ page }) => {
    const projects = new ProjectsPage(page);
    const editor = new ProjectEditorPage(page);

    await projects.goto();
    await projects.createAiUserTestProject('Evaluate onboarding and checkout usability for web SaaS users');
    await editor.waitUntilReady();
  });
});

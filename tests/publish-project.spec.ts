import { test } from '@playwright/test';
import { ProjectsPage } from '../src/pages/ProjectsPage';
import { ProjectEditorPage } from '../src/pages/ProjectEditorPage';

test.describe('AI Projects — Publish Flow', () => {
  test('opens an existing project, publishes it, and verifies publish confirmation', async ({ page }) => {
    const projects = new ProjectsPage(page);
    const editor = new ProjectEditorPage(page);

    await projects.goto();
    await projects.openFirstProject();
    await editor.publishProject();
    await editor.copyPublishedLinkIfPresent();
  });
});

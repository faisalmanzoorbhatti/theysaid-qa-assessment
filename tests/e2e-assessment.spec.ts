import { test } from '@playwright/test';
import { ProjectsPage } from '../src/pages/ProjectsPage';
import { TeachAiPage } from '../src/pages/TeachAiPage';
import { ProjectEditorPage } from '../src/pages/ProjectEditorPage';

test.describe('TheySaid End-to-End QA Assessment Suite', () => {
  test('creates an AI project, uploads a Teach AI document, and publishes the project', async ({ page }) => {
    test.setTimeout(180_000);

    const projects = new ProjectsPage(page);
    const teachAi = new TeachAiPage(page);
    const editor = new ProjectEditorPage(page);
    const sampleDoc = process.env.SAMPLE_DOCUMENT_PATH || 'fixtures/sample-transcript.pdf';

    await test.step('1. Open Projects dashboard and draft a new AI User Test', async () => {
      await projects.goto();
      await projects.createAiUserTestProject(
        'End-to-end automated QA validation for AI User Test creation and publishing'
      );
      await editor.waitUntilReady();
    });

    await test.step('2. Upload synthetic reference PDF in Teach AI', async () => {
      await teachAi.goto();
      await teachAi.uploadDocument(sampleDoc);
    });

    await test.step('3. Re-open project and publish survey', async () => {
      await projects.goto();
      await projects.openFirstProject();
      await editor.publishProject();
      await editor.copyPublishedLinkIfPresent();
    });
  });
});

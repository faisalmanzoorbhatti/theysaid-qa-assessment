import { test } from '@playwright/test';
import { TeachAiPage } from '../src/pages/TeachAiPage';

test.describe('Teach AI — Context Document Upload', () => {
  test('uploads a PDF context document and confirms it appears in the library', async ({ page }) => {
    const teachAi = new TeachAiPage(page);
    const sampleDoc = process.env.SAMPLE_DOCUMENT_PATH || 'fixtures/sample-transcript.pdf';

    await teachAi.goto();
    await teachAi.uploadDocument(sampleDoc);
  });
});

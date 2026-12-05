# TheySaid QA Automation Assessment

Clean **Playwright + TypeScript** end-to-end test suite built with a modular **Page Object Model (POM)** architecture covering the core TheySaid AI workflow.

## Covered User Journeys
1. **Authentication Bootstrap** — Secure local `storageState` persistence (`.auth/user.json`, gitignored; no credentials or session tokens stored in version control).
2. **Create AI Project** — Launches a new AI User Test draft from the Projects dashboard and verifies editor readiness.
3. **Teach AI Document Upload** — Uploads a synthetic PDF fixture (`fixtures/sample-transcript.pdf`) and verifies processing/visibility in the Teach AI library.
4. **Publish Project** — Publishes an active project and asserts publication confirmation & share link controls.

## Project Structure

```text
├── src/pages/
│   ├── ProjectsPage.ts          # Dashboard & AI User Test creation POM
│   ├── TeachAiPage.ts           # Teach AI context document upload POM
│   └── ProjectEditorPage.ts     # Project editor & publishing POM
├── tests/
│   ├── auth.setup.ts            # One-time local SSO/AuthKit session capture
│   ├── create-project.spec.ts   # Standalone project creation spec
│   ├── teach-ai-upload.spec.ts  # Standalone Teach AI file upload spec
│   ├── publish-project.spec.ts  # Standalone project publishing spec
│   └── e2e-assessment.spec.ts   # Full multi-step E2E assessment flow
├── fixtures/
│   └── sample-transcript.pdf    # Synthetic PDF test fixture
├── ci/playwright.yml            # GitHub Actions CI template
├── playwright.config.ts
└── .env.example
```

## Setup & Execution

```bash
# 1. Install dependencies & Chromium
npm install
npx playwright install chromium

# 2. Configure environment variables
cp .env.example .env

# 3. Capture authenticated session once locally (saved to .auth/user.json)
npm run auth:setup

# 4. Run full end-to-end assessment suite
npm run test:e2e

# 5. Open HTML test report
npm run report
```

## Security & Engineering Hygiene
- Session state files (`.auth/`, `auth.json`) and `.env` are strictly gitignored.
- Zero hardcoded credentials, tokens, or arbitrary `waitForTimeout` sleeps.
- Strict TypeScript (`npm run typecheck`) with deterministic role-based locators and `test.step()` reporting.

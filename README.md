# Demoblaze E2E (Playwright)

## Overview
- Includes TC-02 happy path (purchase Samsung Galaxy S6) and TC-03 validation failure (missing first name).
- Creates fresh credentials per run to avoid account reuse conflicts.

## Setup
- Node.js 20+
- `npm install`
- `npx playwright install --with-deps`

## Run
- `npm run test` (CLI batch)
- `npm run ui` (headed test explorer)
- `npm run report` then `npx playwright show-report`

## CI
- Workflow `.github/workflows/e2e.yml` runs on push and pull requests using Node 20 and Chromium.

## Notes
- Accept the alert after "Add to cart" or the flow will hang.
- Partial assertions on "Id:" and "Amount:" reduce SweetAlert flakiness.
- Specs rely on Demoblaze UI only; update selectors if the modal markup changes.
- If alerts behave unexpectedly, re-run with `npx playwright test --trace on` for diagnostics.

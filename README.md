# QA Assignment — Part 2: Playwright Automation

## Setup

```bash
npm install
npx playwright install --with-deps chromium
```

## Run

```bash
npx playwright test
```

HTML report:

```bash
npx playwright show-report
```

## Structure

```
tests/
  delayed-button.spec.ts     # Test 1: Delayed Button Flow
  lazy-list.spec.ts          # Test 2: Load and Verify List Items
  dynamic-ids.spec.ts        # Test 3: Dynamic ID Handling
  conditional-render.spec.ts # Test 4: Conditional Login Flow
  modal-flow.spec.ts         # Test 5: Modal Confirmation Flow
  utils/helpers.ts           # Shared tab-navigation / loading-wait helpers
playwright.config.ts
package.json
tsconfig.json
```


# leadConsultTask

Lead Consult Playwright UI Automation
Automated UI tests for https://www.leadconsult.eu
Built with Playwright and TypeScript.

How to get started:

Clone the repository and enter the directory.
Run npm install to install dependencies.

How to run the tests:

To run on all browsers: npx playwright test
To run on Chromium only: npx playwright test --project=chromium
To run on Firefox only: npx playwright test --project=firefox
To run on WebKit only: npx playwright test --project=webkit
To run a specific test file: npx playwright test tests/home-page.spec.ts

How to view test reports:
After running tests, run npx playwright show-report to see the HTML report.

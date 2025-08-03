import {
  test as base,
  chromium,
  firefox,
  webkit,
  Browser,
  BrowserContext,
  Page,
} from '@playwright/test';
import { logger } from '../utils/logger';

type TestFixtures = {
  browser: Browser;
  context: BrowserContext;
  page: Page;
};

// Extend the built-in test with fixtures
export const test = base.extend<TestFixtures>({
  browser: async ({ browserName, headless }, use) => {
    let browser: Browser;
    switch (browserName) {
      case 'firefox':
        browser = await firefox.launch({ headless });
        logger.info('Firefox browser launched.');
        break;
      case 'webkit':
        browser = await webkit.launch({ headless });
        logger.info('WebKit browser launched.');
        break;
      default:
        browser = await chromium.launch({ headless });
        logger.info('Chromium browser launched.');
    }
    await use(browser);
    await browser.close();
    logger.info('Browser closed.');
  },

  context: async ({ browser }, use) => {
    const context = await browser.newContext();
    logger.info('New browser context created.');
    await use(context);
    await context.close();
    logger.info('Browser context closed.');
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    logger.info('New page created.');
    await use(page);
    await page.close();
    logger.info('Page closed.');
  },
});

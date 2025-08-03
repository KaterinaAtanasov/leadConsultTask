import { Page, Locator } from '@playwright/test';
import { config } from '../config';
import { logger } from '../utils/logger';

export class BasePage {
  readonly page: Page;
  readonly headerText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerText = this.page.locator('h1.heading_title, h2.heading_title');
    logger.info('BasePage initialized');
  }

  /**
   * Navigates to a path relative to baseUrl.
   * @param path Path after the base URL (e.g., '/about-us')
   */
  async navigate(path: string = ''): Promise<void> {
    const url = `${config.baseUrl}${path}`;
    logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Returns the current page title.
   */
  async getTitle(): Promise<string> {
    const title = await this.page.title();
    logger.info(`Page title is: ${title}`);
    return title;
  }

  /**
   * Returns the text content of the first visible main heading
   */
  async getHeaderText(): Promise<string> {
    const selectors = [
      'h1.heading_title',
      'h2.heading_title',
      'h1.page-title',
      'h2.page-title',
      'h1',
      'h2',
    ];
    for (const sel of selectors) {
      const header = this.page.locator(sel).first();
      if (await header.isVisible()) {
        const text = await header.textContent();
        if (text) return text.trim();
      }
    }
    throw new Error(
      'Heading (h1/h2 with heading_title or page-title) not found or not visible on the page',
    );
  }
}

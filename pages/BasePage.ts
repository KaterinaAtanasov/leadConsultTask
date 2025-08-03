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
   * Waits for a loading element to disappear (if it exists).
   * @param selector The loading element selector
   */
  async waitForLoading(selector: string = '#loading'): Promise<void> {
    const loading = await this.page.$(selector);
    if (loading) {
      await this.page.waitForSelector(selector, { state: 'detached' });
      logger.info('Loading finished.');
    }
  }

  /**
   * Checks if a text is present on the page.
   */
  async isTextVisible(text: string): Promise<boolean> {
    const locator = this.page.locator(`text=${text}`);
    const visible = await locator.isVisible();
    logger.info(`Text "${text}" visible: ${visible}`);
    return visible;
  }

  /**
   * Checks if an element by selector exists and is visible.
   */
  async isElementVisible(selector: string): Promise<boolean> {
    const element = this.page.locator(selector);
    const visible = await element.isVisible();
    logger.info(`Element "${selector}" visible: ${visible}`);
    return visible;
  }

  /**
   * Clicks the nth visible element (default: first) matching the given text, within an optional selector scope.
   * @param text The link or button text to match
   * @param options Optional: { scope?: string, visibleIndex?: number }
   *   - scope: CSS or XPath selector to scope the search
   *   - visibleIndex: 0-based index if multiple visible elements match (default 0)
   */
  /**
   * Clicks the nth visible element matching the given text, within an optional selector scope.
   */
  async clickByText(
    text: string,
    options?: { scope?: string; visibleIndex?: number },
  ): Promise<void> {
    const { scope = '', visibleIndex = 0 } = options || {};
    let locator;
    if (scope) {
      locator = this.page.locator(`${scope} >> text="${text}"`);
    } else {
      locator = this.page.locator(`text="${text}"`);
    }
    await locator.nth(visibleIndex).click();
    logger.info(
      `Clicked ${visibleIndex + 1}-th visible element with text "${text}" in scope "${scope}"`,
    );
  }

  /**
   * Clicks a chain of menu/submenu items by visible text (for dropdowns).
   */
  async clickMenuPath(
    menuPath: string[],
    options?: { scope?: string; visibleIndex?: number },
  ): Promise<void> {
    const { scope = '', visibleIndex = 0 } = options || {};
    let context = scope ? this.page.locator(scope) : this.page;
    for (let i = 0; i < menuPath.length; i++) {
      const locator = context.locator(`text="${menuPath[i]}"`);
      if (i < menuPath.length - 1) {
        await locator.nth(visibleIndex).hover();
        context = locator.nth(visibleIndex).locator('..');
      } else {
        await locator.nth(visibleIndex).click();
        logger.info(
          `Clicked menu path: ${menuPath.join(' > ')} (index ${visibleIndex})`,
        );
      }
    }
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

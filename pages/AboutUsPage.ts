import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AboutUsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async containsTeamOrConsulting(): Promise<boolean> {
    const content = await this.page.textContent('body');
    return /team|consulting/i.test(content ?? '');
  }
}

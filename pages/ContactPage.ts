import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly nameInput: Locator = this.page.locator('input[name="your-name"]').first();
  readonly emailInput: Locator = this.page.locator('input[name="your-email"]');
  readonly telInput: Locator = this.page.locator('input[name="tel-760"]');
  readonly messageTextarea: Locator = this.page.locator('textarea[name="your-message"]');
  readonly sendButton: Locator = this.page.locator('input[type="submit"][value="Send"]');

  constructor(page: Page) {
    super(page);
  }

  async getAllHeaderTexts(): Promise<string[]> {
    const count = await this.headerText.count();
    const headings: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await this.headerText.nth(i).textContent();
      if (text) headings.push(text.trim());
    }
    return headings;
  }
}

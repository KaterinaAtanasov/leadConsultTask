import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly nameInput: Locator = this.page
    .locator('input[name="your-name"]')
    .first();
  readonly emailInput: Locator = this.page.locator('input[name="your-email"]');
  readonly telInput: Locator = this.page.locator('input[name="tel-760"]');
  readonly messageTextarea: Locator = this.page.locator(
    'textarea[name="your-message"]',
  );
  readonly acceptTermsCheckbox: Locator = this.page
    .locator('input[type="checkbox"][name="accept-terms[]"]')
    .first();
  readonly sendButton: Locator = this.page.locator(
    'input[type="submit"][value="Send"]',
  );
  readonly recaptchaError: Locator = this.page.locator(
    'span.wpcf7-not-valid-tip',
    { hasText: 'not a robot' },
  );
  readonly generalError: Locator = this.page.locator('.wpcf7-response-output', {
    hasText: 'One or more fields have an error',
  });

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

  async fillContactForm(
    name: string,
    email: string,
    message: string,
    tel?: string,
  ) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    if (tel) await this.telInput.fill(tel);
    await this.messageTextarea.fill(message);
  }

  async acceptTerms() {
    await this.acceptTermsCheckbox.check();
  }

  async submitForm() {
    await this.sendButton.click();
  }
}

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ServicesPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}

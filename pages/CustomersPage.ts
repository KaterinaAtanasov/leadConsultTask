import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CustomersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}

import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BasePage } from '../pages/BasePage';

test.describe('Home Page Navigation', () => {
  test('should have title and show the main heading', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigate();

    const title = await homePage.getTitle();
    expect(await page.title()).toBe(
      'LEAD Consult - ETRM | Energy Digitalisation| Energy IT Consulting',
    );

    const headerText = await homePage.getHeaderText();
    expect(headerText).toBe('LEAD BY EXAMPLE');
  });
});

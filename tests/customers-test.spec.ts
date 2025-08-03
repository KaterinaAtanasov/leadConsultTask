import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CustomersPage } from '../pages/CustomersPage';

test.describe('Services Page Navigation', () => {
  let homePage: HomePage;
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    customersPage = new CustomersPage(page);
    await homePage.navigate();
  });
  test('should navigate to Cusromers and verify title and heading', async ({
    page,
  }) => {
    await homePage.gotoCusromers();

    await expect(page).toHaveURL(/customers/);

    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await customersPage.getTitle();
    expect(title).toMatch(/customers|lead consult/i);

    const headerText = await customersPage.getHeaderText();
    expect(headerText?.toLowerCase()).toContain('our customers');
  });
});

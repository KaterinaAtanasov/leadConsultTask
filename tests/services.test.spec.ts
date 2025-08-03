import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ServicesPage } from '../pages/ServicesPage';

test.describe('Services Page Navigation', () => {
  let homePage: HomePage;
  let servicesPage: ServicesPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    servicesPage = new ServicesPage(page);
    await homePage.navigate();
  });

  test('should navigate to Services and verify title and heading', async ({
    page,
  }) => {
    // Click "Services" menu item
    await homePage.gotoServices();

    // Wait for the URL to be correct
    await expect(page).toHaveURL(/services/);

    // Wait for the heading to be visible
    await expect(page.locator('h1.heading_title')).toBeVisible();

    // Assert title
    const title = await servicesPage.getTitle();
    expect(title).toMatch(/services|lead consult/i);

    // Assert heading text
    const headerText = await servicesPage.getHeaderText();
    expect(headerText?.toLowerCase()).toContain('our services');
  });
});

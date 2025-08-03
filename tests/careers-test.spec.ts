import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CareersPage } from '../pages/CareersPage';

test.describe('Careers Page Navigation', () => {
  let homePage: HomePage;
  let careersPage: CareersPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    careersPage = new CareersPage(page);
    await homePage.navigate();
  });

  test('should navigate to Careers and verify title and heading', async ({
    page,
  }) => {
    await homePage.gotoCareers();

    await expect(page).toHaveURL(/careers/);

    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await careersPage.getTitle();
    expect(title).toMatch(/careers|lead consult/i);

    const headerText = await careersPage.getHeaderText();
    expect(headerText).toContain('Careers');
  });
});

import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { OurPartnersPage } from '../pages/OurPartnersPage';

test.describe('Our Partners Page Navigation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('should navigate to Business Partners and verify title and heading', async ({
    page,
  }) => {
    const ourPartnersPage = new OurPartnersPage(page);

    await homePage.gotoOurPartners();
    await homePage.businessPartnersOption.click();

    await expect(page).toHaveURL(/business-partners/);
    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await ourPartnersPage.getTitle();
    expect(title).toMatch(/business partners|lead consult/i);

    const headerText = await ourPartnersPage.getHeaderText();
    expect(headerText).toContain('Business Partners');
  });

  test('should navigate to Technical Partners and verify title and heading', async ({
    page,
  }) => {
    const ourPartnersPage = new OurPartnersPage(page);

    await homePage.gotoOurPartners();
    await homePage.technicalPartnersOption.click();

    await expect(page).toHaveURL(/technical-partners/);
    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await ourPartnersPage.getTitle();
    expect(title).toMatch(/technical partners|lead consult/i);

    const headerText = await ourPartnersPage.getHeaderText();
    expect(headerText).toContain('Technical Partners');
  });
});

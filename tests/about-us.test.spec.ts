import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AboutUsPage } from '../pages/AboutUsPage';

test.describe('About Us Navigation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    const aboutUs = new AboutUsPage(page);
    await homePage.navigate();
  });

  test('should navigate to Our Company and verify title, heading, and required words', async ({
    page,
  }) => {
    const aboutUs = new AboutUsPage(page);

    await homePage.gotoAboutUs();
    await homePage.ourCompanyOption.click();

    await expect(page).toHaveURL(/about-us/);

    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await aboutUs.getTitle();
    expect(title).toMatch(/our company|about us|lead consult/i);

    const headerText = await aboutUs.getHeaderText();
    expect(headerText?.toLowerCase()).toContain('about us');

    const hasTeamOrConsulting = await aboutUs.containsTeamOrConsulting();
    expect(hasTeamOrConsulting).toBeTruthy();
  });

  test('should navigate to Core Values and Vision and verify title and heading', async ({
    page,
  }) => {
    const aboutUs = new AboutUsPage(page);

    await homePage.gotoAboutUs();
    await homePage.coreValuesAndVisionOption.click();

    await expect(page).toHaveURL(/core-values-and-vision/);
    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await aboutUs.getTitle();
    expect(title).toMatch(/core values|vision|lead consult/i);

    const headerText = await aboutUs.getHeaderText();
    expect(headerText?.toLowerCase()).toContain(
      'lead core values, vision and mission statement',
    );
  });
});

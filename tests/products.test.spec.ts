import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Products Page Navigation', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test('should navigate to Universal Loader and verify title and heading', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await homePage.productsBtn.hover();
    await expect(homePage.universalloaderOption).toBeVisible();
    await homePage.universalloaderOption.click();

    await expect(page).toHaveURL(/universal-loader/);

    await expect(page.locator('h1.heading_title')).toBeVisible();

    const title = await productsPage.getTitle();
    expect(title).toMatch(/universal loader|lead consult|etrm/i);

    const headerText = await productsPage.getHeaderText();
    expect(headerText).toContain(
      'Universal Loader: Streamlined Data Integration for ETRM Systems',
    );
  });

  test('should navigate to ETSA and verify title and heading', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await homePage.productsBtn.hover();
    await expect(homePage.etsaOption).toBeVisible();
    await homePage.etsaOption.click();

    await expect(page).toHaveURL(/etsa/);

    await expect(
      page.locator('h2.heading_title', {
        hasText: 'ETSA - External Trade Submission App',
      }),
    ).toBeVisible();

    const title = await productsPage.getTitle();
    expect(title).toMatch(/etsa|lead consult|external trade/i);

    const headerText = await productsPage.getHeaderText();
    expect(headerText).toContain('ETSA - External Trade Submission App');
  });
});

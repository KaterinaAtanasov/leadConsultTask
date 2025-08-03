import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { NewsRoomPage } from '../pages/NewsRoomPage';

test.describe('NewsRoom Navigation', () => {
  let homePage: HomePage;
  let newsRoom: NewsRoomPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    newsRoom = new NewsRoomPage(page);
    await homePage.navigate();
    await homePage.gotoNewsRoom();
  });

  test('should navigate to News Articles and verify title and heading', async ({
    page,
  }) => {
    await homePage.newsOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/articles/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/news articles|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('News Articles');
  });

  test('should navigate to Blog and verify title and heading', async ({
    page,
  }) => {
    await homePage.leadBlockOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/blog/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/blog|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Blog');
  });

  test('should navigate to Success Stories and verify title and heading', async ({
    page,
  }) => {
    await homePage.successStoriesOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/success/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/success stories|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Success Stories');
  });

  test('should navigate to Whitepapers and verify title and heading', async ({
    page,
  }) => {
    await homePage.whitePapersOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/whitepapers/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/whitepapers|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Whitepapers');
  });

  test('should navigate to Case Studies and verify title and heading', async ({
    page,
  }) => {
    await homePage.caseStudiesOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/case-studies/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/case studies|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Case Studies');
  });

  test('should navigate to Webinars and verify title and heading', async ({
    page,
  }) => {
    await homePage.webinarsOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/webinars/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/webinars|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Webinars');
  });

  test('should navigate to Events and verify title and heading', async ({
    page,
  }) => {
    await homePage.eventsOption.click();

    await expect(page).toHaveURL(/newsroom\/category\/events/);
    await expect(page.locator('h1.page-title')).toBeVisible();

    const title = await newsRoom.getTitle();
    expect(title).toMatch(/events|lead consult/i);

    const heading = await newsRoom.getHeaderText();
    expect(heading).toContain('Events');
  });
});

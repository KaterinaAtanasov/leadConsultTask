import { test } from './baseTest';
import { expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';

test.describe('Contact Page Navigation', () => {
  let homePage: HomePage;
  let contactPage: ContactPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    contactPage = new ContactPage(page);
    await homePage.navigate();
  });

  test('should navigate to Contact and verify both headings and all form elements', async ({ page }) => {

    await homePage.gotoContactUs();

    await expect(page).toHaveURL(/contact/);

    await expect(contactPage.headerText.nth(0)).toBeVisible();
    await expect(contactPage.headerText.nth(1)).toBeVisible();

    const headings = await contactPage.getAllHeaderTexts();
    expect(headings[0]).toBe('Contact us');
    expect(headings[1]).toBe('Feel free to ask');

    await expect(contactPage.nameInput).toBeVisible();
    await expect(contactPage.emailInput).toBeVisible();
    await expect(contactPage.telInput).toBeVisible();
    await expect(contactPage.messageTextarea).toBeVisible();
    await expect(contactPage.sendButton).toBeVisible();

    expect(await contactPage.nameInput.getAttribute('type')).toBe('text');
    expect(await contactPage.emailInput.getAttribute('type')).toBe('email');
    expect(await contactPage.telInput.getAttribute('type')).toBe('tel');
    expect(await contactPage.sendButton.inputValue()).toBe('Send');
  });
});

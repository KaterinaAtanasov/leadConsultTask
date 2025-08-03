import { test } from './baseTest';
import { expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';

test.describe('Contact Page: Navigation and Form Submission', () => {
  let homePage: HomePage;
  let contactPage: ContactPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    contactPage = new ContactPage(page);
    await homePage.navigate();
  });

  test('should navigate to Contact and verify both headings and all form elements', async ({
    page,
  }) => {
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

  test('should show reCAPTCHA error if not checked, even after acceptance of terms', async ({
    page,
  }) => {
    await homePage.gotoContactUs();

    const name = faker.person.fullName();
    const email = faker.internet.email();
    const tel = '+359 8' + faker.number.int({ min: 70000000, max: 99999999 });

    const message = faker.lorem.sentence();

    await contactPage.fillContactForm(name, email, message, tel);

    await contactPage.acceptTerms();

    await contactPage.submitForm();

    await expect(
      contactPage.recaptchaError.or(contactPage.generalError),
    ).toBeVisible();

    if (await contactPage.recaptchaError.isVisible()) {
      const text = await contactPage.recaptchaError.textContent();
      expect(text?.toLowerCase()).toContain('not a robot');
    } else if (await contactPage.generalError.isVisible()) {
      const text = await contactPage.generalError.textContent();
      expect(text).toContain('One or more fields have an error');
    }
  });
});

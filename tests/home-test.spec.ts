import { test } from './baseTest';         
import { expect } from '@playwright/test';   
import { Header } from '../pages/HomePage';

test.describe('Home/Header Page', () => {
  test('should have title and show the main heading', async ({ page }) => {
    const header = new Header(page);

    // Navigate to the home page
    await header.navigate();

    // Verify the title
    const title = await header.getTitle();
    expect(await page.title()).toBe('LEAD Consult - ETRM | Energy Digitalisation| Energy IT Consulting');

    // Verify that the main heading text is visible
    const isTextVisible = await header.isTextVisible('LEAD BY EXAMPLE');
    expect(isTextVisible).toBeTruthy();
  });
});


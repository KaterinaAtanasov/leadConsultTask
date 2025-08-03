import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class NewsRoomPage extends BasePage{
    constructor(page: Page) {
    super(page);
   }
}
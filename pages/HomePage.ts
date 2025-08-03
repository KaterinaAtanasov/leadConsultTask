import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly homeBtn: Locator = this.page.locator('#menu-item-6360 > a');
  readonly aboutUsBtn: Locator = this.page.locator('#menu-item-5815 > a');
  readonly servicesBtn: Locator = this.page.locator('#menu-item-6363 > a');
  readonly productsBtn: Locator = this.page.locator('#menu-item-7437 > a');
  readonly customersBtn: Locator = this.page.locator('#menu-item-6620 > a');
  readonly ourPartnersBtn: Locator = this.page.locator('#menu-item-8088 > a');
  readonly careersBtn: Locator = this.page.locator('#menu-item-6153 > a');
  readonly newsRoomBtn: Locator = this.page.locator('#menu-item-7959 > a');
  readonly contactUsBtn: Locator = this.page.locator('#menu-item-5819 > a');
  readonly ourCompanyOption: Locator = this.page.locator('#menu-item-7956 > a');
  readonly coreValuesAndVisionOption: Locator = this.page.locator(
    '#menu-item-7957 > a',
  );
  readonly universalloaderOption: Locator = this.page.locator(
    '#menu-item-9255 > a',
  );
  readonly etsaOption: Locator = this.page.locator('#menu-item-8802 > a');
  readonly businessPartnersOption: Locator = this.page.locator(
    '#menu-item-8087 > a',
  );
  readonly technicalPartnersOption: Locator = this.page.locator(
    '#menu-item-8083 > a',
  );
  readonly newsOption: Locator = this.page.locator('#menu-item-7958 > a');
  readonly leadBlockOption: Locator = this.page.locator('#menu-item-7960 > a');
  readonly successStoriesOption: Locator = this.page.locator(
    '#menu-item-8064 > a',
  );
  readonly whitePapersOption: Locator = this.page.locator(
    '#menu-item-8065 > a',
  );
  readonly caseStudiesOption: Locator = this.page.locator(
    '#menu-item-8066 > a',
  );
  readonly webinarsOption: Locator = this.page.locator('#menu-item-8067 > a');
  readonly eventsOption: Locator = this.page.locator('#menu-item-8068 > a');

  constructor(page: Page) {
    super(page);
  }

  async gotoHome() {
    await this.homeBtn.click();
  }

  async gotoAboutUs() {
    await this.aboutUsBtn.waitFor({ state: 'visible' });
    await this.aboutUsBtn.click();
  }

  async gotoServices() {
    await this.servicesBtn.click();
  }

  async gotoProducts() {
    await this.productsBtn.click();
  }

  async gotoCusromers() {
    await this.customersBtn.click();
  }

  async gotoOurPartners() {
    await this.ourPartnersBtn.click();
  }

  async gotoCareers() {
    await this.careersBtn.click();
  }

  async gotoNewsRoom() {
    await this.newsRoomBtn.click();
  }

  async gotoContactUs() {
    await this.contactUsBtn.click();
  }
}

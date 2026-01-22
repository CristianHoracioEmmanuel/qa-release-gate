import { Page, expect, Locator } from '@playwright/test';

export class ExamplePage {
  private readonly page: Page;
  private readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async goTo() {
    await this.page.goto('https://example.com');
  }

  async validateHeading() {
    await expect(this.heading).toHaveText('Example Domain');
  }
}

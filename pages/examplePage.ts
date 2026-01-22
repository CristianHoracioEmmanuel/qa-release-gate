import { Page, expect } from '@playwright/test';

export class ExamplePage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goTo() {
    await this.page.goto('https://example.com');
  }

  async validateTitle() {
    await expect(this.page).toHaveTitle(/Example/);
  }
}

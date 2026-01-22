import { test } from '@playwright/test';
import { ExamplePage } from '../pages/examplePage';

test('example page loads using page object pattern', async ({ page }) => {
  const examplePage = new ExamplePage(page);

  await examplePage.goTo();
  await examplePage.validateTitle();
});

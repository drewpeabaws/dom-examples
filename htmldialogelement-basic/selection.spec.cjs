const { test, expect } = require('@playwright/test');
const { join } = require('path');
const { pathToFileURL } = require('url');

const url = pathToFileURL(join(__dirname, "index.html")).href;

test('should show selected animal after confirmation', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Red panda');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.locator('#selection')).toHaveText('Red panda');
});

test('should retain previous selection after canceling new choice', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Red panda');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Spider monkey');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.locator('#selection')).toHaveText('Red panda');
});

test('should close dialog on Escape and retain selection', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Red panda');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Spider monkey');
  await page.keyboard.press('Escape');
  await expect(page.locator('#selection')).toHaveText('Red panda');
  await expect(page.locator('dialog')).not.toBeVisible();
});

test('should close dialog on Cancel and retain selection', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Red panda');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('button', { name: 'Update details' }).click();
  await page.getByLabel('Favorite animal:').selectOption('Spider monkey');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.locator('#selection')).toHaveText('Red panda');
  await expect(page.locator('dialog')).not.toBeVisible();
});

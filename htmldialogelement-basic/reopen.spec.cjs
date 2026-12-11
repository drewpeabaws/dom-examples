const { test, expect } = require('@playwright/test');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

for (const dismiss of ['Cancel', 'Escape']) {
  test(`reopening after ${dismiss} restores the last confirmed choice`, async ({ page }) => {
    await page.goto(pathToFileURL(join(__dirname, 'index.html')).href);
    const open = page.getByRole('button', { name: 'Update details' });
    const animal = page.getByLabel('Favorite animal:');
    await open.click();
    await animal.selectOption('Red panda');
    await page.getByRole('button', { name: 'Confirm' }).click();
    await open.click();
    await animal.selectOption('Spider monkey');
    if (dismiss === 'Cancel') {
      await page.getByRole('button', { name: 'Cancel' }).click();
    } else {
      await page.keyboard.press('Escape');
    }
    await expect(page.locator('dialog')).toBeHidden();
    await open.click();
    await expect(animal).toHaveValue('Red panda');
  });
}

test('confirming an empty choice clears the previous selection', async ({ page }) => {
  await page.goto(pathToFileURL(join(__dirname, 'index.html')).href);
  const open = page.getByRole('button', { name: 'Update details' });
  const confirm = page.getByRole('button', { name: 'Confirm' });
  const animal = page.getByLabel('Favorite animal:');
  await open.click();
  await animal.selectOption('Red panda');
  await confirm.click();
  await open.click();
  await animal.selectOption('');
  await confirm.click();
  await open.click();
  await expect(animal).toHaveValue('');
});

test('a fresh page starts without a confirmed animal', async ({ page }) => {
  await page.goto(pathToFileURL(join(__dirname, 'index.html')).href);
  const open = page.getByRole('button', { name: 'Update details' });
  const animal = page.getByLabel('Favorite animal:');
  await open.click();
  await animal.selectOption('Red panda');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.reload();
  await open.click();
  await expect(animal).toHaveValue('');
});

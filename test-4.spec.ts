import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ramonki.by/');
  await page.getByRole('button', { name: 'Каталог' }).click();
  await page.getByRole('link', { name: 'Одежда' }).nth(1).click();
  await page.getByText('Платья и сарафаны 14451').click();
  await page.getByRole('link', { name: '1 / 5 2 / 5 3 / 5 4 / 5 5 / 5 New -12% 8МАРТА flowers 239.3 BYN 271.94 Платье Mubliz 348 зеленый 46, 48, 50, 52, 54, 56 icon    15 марта', exact: true }).click();
  await page.getByText('48', { exact: true }).click();
  await page.getByRole('button', { name: 'Добавить в корзину' }).click();
  await page.getByRole('button', { name: 'Оформить заказ' }).click();
});
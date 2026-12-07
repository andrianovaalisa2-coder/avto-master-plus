const { test, expect } = require('@playwright/test');

test('Проверка добавления товара в корзину на сайте Авто-Мастер+', async ({ page }) => {
  // Открываем сайт по вашей ссылке из Шага 3
  await page.goto('https://andrianovaalisa2-coder.github.io/avto-master-plus/');
  
  // Проверяем заголовок
  await expect(page).toHaveTitle('Авто-Мастер+');
  
  // Кликаем по кнопке "Добавить в корзину" на первой карточке
  await page.locator('.btn-buy').first().click();
  
  // Проверяем, что счетчик корзины изменился на 1
  await expect(page.locator('#tovar')).toHaveText('1');
});

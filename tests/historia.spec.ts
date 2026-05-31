import { test, expect } from '@playwright/test';

test('dodawanie produktu do koszyka i weryfikacja licznika', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  // NOWOŚĆ: Czekamy, aż na pierwszym kafelku pojawi się tytuł produktu (zniknie szary szkielet)
  await page.locator('.card-title').first().waitFor({ state: 'visible' });

  // Dopiero teraz bezpiecznie klikamy w pierwszy produkt
  await page.locator('.card').first().click();
  
  // Czekamy aż przycisk "Add to cart" na stronie produktu będzie gotowy i klikamy go
  const addToCartButton = page.getByRole('button', { name: 'Add to cart' });
  await addToCartButton.waitFor({ state: 'visible' });
  await addToCartButton.click();
  
  // Znajdź ikonkę koszyka w górnym menu i sprawdź, czy licznik zmienił się na "1"
  const cartBadge = page.locator('[data-test="nav-cart"]');
  
  // Playwright sam będzie cierpliwie "obserwował" ten licznik, aż zmieni się w "1" (ma na to domyślnie kilka sekund)
  await expect(cartBadge).toContainText('1');
});
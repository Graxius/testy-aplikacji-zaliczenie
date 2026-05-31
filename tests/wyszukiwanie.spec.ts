import { test, expect } from '@playwright/test';

test('wyniki wyszukiwania są poprawnie wyświetlane', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');

  // Wpisz zapytanie i kliknij szukaj (Klucz francuski)
  await page.getByPlaceholder('Search').fill('Wrench');
  await page.getByRole('button', { name: 'Search' }).click();

  // Pobierz tytuły kart produktów
  const productCards = page.locator('.card-title');

  // Oczekujemy, że wyświetli się wynik i będzie zawierał słowo "Wrench"
  await expect(productCards.first()).toBeVisible();
  await expect(productCards.first()).toContainText(/Wrench/i);
});
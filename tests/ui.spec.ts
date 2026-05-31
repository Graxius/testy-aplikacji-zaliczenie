import { test, expect } from '@playwright/test';

test('sprawdzenie widoczności podstawowego UI sklepu', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  
  // Sprawdzanie widoczności głównych elementów paska wyszukiwania
  await expect(page.getByPlaceholder('Search')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
});

test('użytkownik może zmienić wyszukiwaną frazę', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  
  // Pierwsze wyszukiwanie (Kombinerki)
  await page.getByPlaceholder('Search').fill('Pliers');
  await page.getByRole('button', { name: 'Search' }).click();
  
  // Sprawdzamy czy pierwszy produkt ma w tytule szukane słowo
  const firstProduct = page.locator('.card-title').first();
  await expect(firstProduct).toContainText(/Pliers/i);

  // Zmiana wyszukiwania (Młotek)
  await page.getByPlaceholder('Search').fill('Hammer');
  await page.getByRole('button', { name: 'Search' }).click();

  // Sprawdzamy czy lista zaktualizowała się o nowy przedmiot
  await expect(firstProduct).toContainText(/Hammer/i);
});
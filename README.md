# E-commerce App Tests

Projekt testów **End-to-End (E2E)** w Playwright dla demonstracyjnej aplikacji sklepu internetowego (Practice Software Testing).

## 📌 Funkcje testowane

* widoczność podstawowych elementów interfejsu (UI)
* wyszukiwanie produktów po nazwie
* zmiana wyszukiwanej frazy i aktualizacja wyników
* poprawne wyświetlanie produktów na liście
* dodawanie produktów do koszyka i weryfikacja licznika

---

## Testy E2E

Projekt zawiera 4 testy podzielone na 3 pliki:

* **ui.spec.ts**
  * sprawdzenie widoczności podstawowego UI sklepu
  * zmiana wyszukiwanej frazy i weryfikacja wyników
* **wyszukiwanie.spec.ts**
  * poprawne wyświetlanie wyników dla konkretnego zapytania
* **koszyk.spec.ts**
  * dodawanie produktu do koszyka i weryfikacja licznika w menu

---

## Uruchomienie projektu

Instalacja zależności:
```bash
npm install

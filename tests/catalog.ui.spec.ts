import { test, expect } from '@playwright/test';
import { CatalogPage } from '../pages/CatalogPage';
import { BookDetailPage } from '../pages/BookDetailPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('UI — catalog happy path', () => {
  test('member can find a book and see availability', async ({ page }) => {
    const login = new LoginPage(page);
    const catalog = new CatalogPage(page);
    const detail = new BookDetailPage(page);

    await login.loginAsMember();
    await catalog.goto();
    await catalog.search('Dune');
    await expect(catalog.resultCards().first()).toBeVisible();
    await catalog.openBook('Dune');
    await detail.expectLoaded('Dune');
    await expect(detail.statusBadge()).toContainText(/available|waitlist/i);
  });
});

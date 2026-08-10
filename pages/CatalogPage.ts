import { Page, expect } from '@playwright/test';

/** Catalog landing — search + results grid. */
export class CatalogPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/catalog');
    await expect(this.page.getByRole('heading', { name: /catalog/i })).toBeVisible();
  }

  async search(term: string) {
    await this.page.getByPlaceholder('Search books').fill(term);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  resultCards() {
    return this.page.locator('[data-testid="book-card"]');
  }

  async openBook(title: string) {
    await this.page.getByRole('link', { name: title }).click();
  }
}

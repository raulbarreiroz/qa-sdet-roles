import { Page, expect } from '@playwright/test';

export class BookDetailPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(title: string) {
    await expect(this.page.getByRole('heading', { level: 1 })).toHaveText(title);
  }

  async borrow() {
    await this.page.getByRole('button', { name: /borrow/i }).click();
  }

  statusBadge() {
    return this.page.locator('[data-testid="availability"]');
  }
}

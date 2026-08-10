import { test, expect } from '@playwright/test';

const api = process.env.API_URL ?? 'http://localhost:4000';

test.describe('API — books + loans', () => {
  test('GET /books returns a non-empty list', async ({ request }) => {
    const res = await request.get(`${api}/books`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(Array.isArray(body.items)).toBeTruthy();
    expect(body.items.length).toBeGreaterThan(0);
    expect(body.items[0]).toHaveProperty('isbn');
  });

  test('POST /loans rejects anonymous callers', async ({ request }) => {
    const res = await request.post(`${api}/loans`, {
      data: { bookId: 'book_dune', memberId: 'mem_1' },
    });
    expect(res.status()).toBe(401);
  });

  test('search endpoint filters by title fragment', async ({ request }) => {
    const res = await request.get(`${api}/books`, { params: { q: 'Dune' } });
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    for (const item of body.items) {
      expect(item.title.toLowerCase()).toContain('dune');
    }
  });
});

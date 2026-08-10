import path from 'node:path';
import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const { string, integer, like } = MatchersV3;

const pact = new PactV3({
  consumer: 'checkout-api',
  provider: 'inventory-api',
  dir: path.resolve(process.cwd(), 'contracts/pacts'),
  logLevel: 'warn',
});

describe('checkout-api → inventory-api', () => {
  it('reserves stock for a SKU', async () => {
    pact
      .given('SKU BOOK-DUNE has stock')
      .uponReceiving('a reservation request')
      .withRequest({
        method: 'POST',
        path: '/reservations',
        headers: { 'Content-Type': 'application/json' },
        body: {
          sku: 'BOOK-DUNE',
          qty: 1,
          cartId: like('cart_123'),
        },
      })
      .willRespondWith({
        status: 201,
        headers: { 'Content-Type': 'application/json' },
        body: {
          reservationId: string('rsv_1'),
          sku: string('BOOK-DUNE'),
          qty: integer(1),
          expiresInSeconds: integer(900),
        },
      });

    await pact.executeTest(async (mock) => {
      const res = await fetch(`${mock.url}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sku: 'BOOK-DUNE', qty: 1, cartId: 'cart_123' }),
      });
      expect(res.status).toBe(201);
    });
  });
});

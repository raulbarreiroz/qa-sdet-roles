import path from 'node:path';
import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const { string, decimal, like } = MatchersV3;

const pact = new PactV3({
  consumer: 'checkout-api',
  provider: 'payments-api',
  dir: path.resolve(process.cwd(), 'contracts/pacts'),
  logLevel: 'warn',
});

describe('checkout-api → payments-api', () => {
  it('authorizes a card payment', async () => {
    pact
      .given('payments provider is healthy')
      .uponReceiving('an authorize request')
      .withRequest({
        method: 'POST',
        path: '/authorize',
        headers: { 'Content-Type': 'application/json' },
        body: {
          amount: like(42.5),
          currency: 'USD',
          orderId: string('ord_9'),
        },
      })
      .willRespondWith({
        status: 200,
        body: {
          status: string('approved'),
          authCode: string('AUTHOK'),
          amount: decimal(42.5),
        },
      });

    await pact.executeTest(async (mock) => {
      const res = await fetch(`${mock.url}/authorize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 42.5, currency: 'USD', orderId: 'ord_9' }),
      });
      expect(res.status).toBe(200);
    });
  });
});

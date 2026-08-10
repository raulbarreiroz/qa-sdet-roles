import path from 'node:path';
import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const { like, eachLike, string, integer } = MatchersV3;

const pact = new PactV3({
  consumer: 'storefront-web',
  provider: 'catalog-api',
  dir: path.resolve(process.cwd(), 'contracts/pacts'),
  logLevel: 'warn',
});

describe('storefront-web → catalog-api',
  () => {
    it('lists books for home shelf',
      async () => {
        pact
          .given('catalog has published books')
          .uponReceiving('a request for featured books')
          .withRequest({
            method: 'GET',
            path: '/books',
            query: { featured: 'true' },
            headers: { Accept: 'application/json' },
          })
          .willRespondWith({
            status: 200,
            headers: { 'Content-Type': 'application/json' },
            body: {
              items: eachLike({
                id: string('book_dune'),
                title: string('Dune'),
                isbn: like('9780441172719'),
              }),
            },
          });

        await pact.executeTest(async (mock) => {
          const res = await fetch(`${mock.url}/books?featured=true`, {
            headers: { Accept: 'application/json' },
          });
          expect(res.status).toBe(200);
          const body = await res.json();
          expect(body.items[0].title).toBeTruthy();
        });
      });
  });

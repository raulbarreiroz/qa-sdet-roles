import path from 'node:path';
import { PactV3, MatchersV3 } from '@pact-foundation/pact';

const { string, eachLike } = MatchersV3;

const pact = new PactV3({
  consumer: 'notification-worker',
  provider: 'members-api',
  dir: path.resolve(process.cwd(), 'contracts/pacts'),
  logLevel: 'warn',
});

describe('notification-worker → members-api', () => {
  it('fetches member contact channels', async () => {
    pact
      .given('member mem_1 exists')
      .uponReceiving('a request for notification preferences')
      .withRequest({
        method: 'GET',
        path: '/members/mem_1/channels',
        headers: { Accept: 'application/json' },
      })
      .willRespondWith({
        status: 200,
        body: {
          memberId: string('mem_1'),
          channels: eachLike({ type: string('email'), target: string('a@b.test') }),
        },
      });

    await pact.executeTest(async (mock) => {
      const res = await fetch(`${mock.url}/members/mem_1/channels`);
      expect(res.status).toBe(200);
    });
  });
});

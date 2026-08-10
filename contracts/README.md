# Contract tests

Five services in the library commerce mesh:

| Consumer | Provider |
|----------|----------|
| storefront-web | catalog-api |
| checkout-api | inventory-api |
| checkout-api | payments-api |
| notification-worker | members-api |
| (catalog-api may also consume members later) | |

Consumer specs generate JSON under `contracts/pacts/` when dependencies are installed and tests run. Provider verification is stubbed for local/CI wiring (`verify.stub.spec.ts`).

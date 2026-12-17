# FindEmailAPI for Node.js

Check mail records and disposable domains without a key. Find work addresses and verify batches with an API key. Requires Node.js 18+ with no runtime dependencies.

## Run a free check

```sh
npm install git+https://github.com/findemailapi/findemailapi-node.git
```

Save as `check.mjs` and run `node check.mjs`.

```js
import { FindEmailAPI } from 'findemailapi'

const client = new FindEmailAPI()
const { data } = await client.domainHealth('findemailapi.com')
console.log(data.has_mx, data.has_spf, data.has_dmarc)
```

Use `client.disposable('example.org')` to check a domain locally in your application via the free endpoint.

## Authenticated methods

Set `FINDEMAILAPI_API_KEY` from the [dashboard](https://findemailapi.com/dashboard/) in your server environment. Never expose it in browser code.

| Method | Input |
| --- | --- |
| `findEmail(firstName, lastName, domain)` | Name and company domain |
| `verifyEmail(email)` | One address |
| `bulkVerify(emails)` | 1–100 addresses |
| `bulkFind(leads)` | 1–50 objects with first_name, last_name and domain |
| `account()` | No arguments |

Methods return the full JSON response. Inspect `meta.billing` for credits used. HTTP failures throw `FindEmailAPIError` with a status and payload. Avoid automatically repeating paid requests after timeouts.

Run `npm test` from the repository for offline tests.

[FindEmailAPI](https://findemailapi.com) · [API reference](https://findemailapi.com/docs/) · [Bulk verifier](https://findemailapi.com/bulk-email-verifier/) · [Remote MCP](https://findemailapi.com/mcp?ch=directory) · [Support](mailto:support@findemailapi.com)

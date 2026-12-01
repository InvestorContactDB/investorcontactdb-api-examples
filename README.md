# InvestorContactDB API examples

Examples use Node.js 20+, Python 3.8+, or curl. A server-side `INVESTORS_API_KEY` from an active Pro account is required for data endpoints. To inspect the public contract, use `curl --fail https://investorcontactdb.com/api/v1/openapi.json`.

- `node examples/search.mjs US` reads a page of published investment firms.
- `python3 examples/search.py US` performs the same search using the Python standard library.
- `sh examples/account.sh` reads account access and usage.

Each search prints JSON with published records, source attribution, and a continuation cursor when available. Passing the same idempotency key, filters and cursor retries the same request. Contact delivery and new paid subscriptions are unavailable at launch.

[API documentation](https://investorcontactdb.com/docs)

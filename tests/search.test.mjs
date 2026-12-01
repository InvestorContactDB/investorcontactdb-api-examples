import test from 'node:test';
import assert from 'node:assert/strict';
import { searchFirms } from '../examples/search.mjs';

test('sends a bounded GET and keeps the credential out of the URL', async () => {
  const items = { items: [], has_more: false, next_cursor: null };
  const data = await searchFirms('US', {
    key: 'example-only', cursor: 'opaque', idempotencyKey: 'same-operation',
    fetchImpl: async (url, options) => {
      assert.equal(url.href, 'https://investorcontactdb.com/api/v1/firms?country=US&limit=5&cursor=opaque');
      assert.equal(options.headers.Authorization, 'Bearer example-only');
      assert.equal(options.headers['Idempotency-Key'], 'same-operation');
      assert.equal(options.redirect, 'error');
      return Response.json({ data: items, request_id: 'example' });
    },
  });
  assert.deepEqual(data, items);
});
test('rejects unsupported input before making a request', async () => {
  await assert.rejects(searchFirms('https://example.test'), /country code/);
  await assert.rejects(searchFirms('US', { key: '' }), /INVESTORS_API_KEY/);
});

import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export async function searchFirms(country, {
  key = process.env.INVESTORS_API_KEY, cursor, idempotencyKey = randomUUID(), fetchImpl = fetch,
} = {}) {
  if (!/^[A-Z]{2}$/.test(country)) throw new Error('Provide a two-letter country code.');
  if (!key?.trim() || /[\r\n]/.test(key)) throw new Error('Set INVESTORS_API_KEY.');
  const url = new URL('https://investorcontactdb.com/api/v1/firms');
  url.searchParams.set('country', country);
  url.searchParams.set('limit', '5');
  if (cursor) url.searchParams.set('cursor', cursor);
  const response = await fetchImpl(url, {
    headers: { Authorization: `Bearer ${key}`, 'Idempotency-Key': idempotencyKey },
    redirect: 'error', signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error(`InvestorContactDB returned HTTP ${response.status}.`);
  return (await response.json()).data;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const data = await searchFirms(process.argv[2] || 'US', { cursor: process.argv[3] });
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

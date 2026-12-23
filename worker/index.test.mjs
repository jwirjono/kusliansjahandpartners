import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './index.ts';

const enquiry = { name: 'A', email: 'a@example.com', phone: '', preference: 'Email', message: 'Hi' };
const env = (success = true) => ({
  ASSETS: { fetch: async () => new Response('page') },
  CONTACT_LIMIT: { limit: async () => ({ success }) }
});
const post = (body, e = env()) =>
  worker.fetch(new Request('https://x.test/api/contact', { method: 'POST', body: JSON.stringify(body) }), e);

test('other paths are served as static files', async () => {
  assert.equal(await (await worker.fetch(new Request('https://x.test/contact'), env())).text(), 'page');
});

test('only POST is accepted, within the rate limit', async () => {
  assert.equal((await worker.fetch(new Request('https://x.test/api/contact'), env())).status, 405);
  assert.equal((await post(enquiry, env(false))).status, 429);
});

test('bad enquiries are refused before any email is sent', async () => {
  for (const bad of [
    null, [], 'x', {},
    { ...enquiry, name: ' ' },
    { ...enquiry, message: '' },
    { ...enquiry, email: 'nope' },
    { ...enquiry, email: 'a@example.com\r\nBcc: b@example.com' },
    { ...enquiry, phone: 1 },
    { ...enquiry, message: 'x'.repeat(5001) },
    { ...enquiry, botcheck: true }
  ]) assert.equal((await post(bad)).status, 400, JSON.stringify(bad)?.slice(0, 80));
});

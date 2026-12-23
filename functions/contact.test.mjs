import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from './api/contact.js';

const payload = { name: 'Test visitor', email: 'visitor@example.com', message: 'A project enquiry', website: '' };
const env = { RESEND_API_KEY: 'test-only', CONTACT_FROM: 'site@example.com', CONTACT_TO: 'owner@example.com' };
const request = (data = payload, origin = 'https://portfolio.example') => new Request('https://portfolio.example/api/contact', {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(data),
});

test('rejects other origins, invalid email, honeypots and oversized bodies before delivery', async () => {
  for (const [req, status] of [
    [request(payload, 'https://other.example'), 403],
    [request({ ...payload, email: 'bad' }), 400],
    [request({ ...payload, website: 'spam' }), 400],
    [request({ ...payload, message: 'a'.repeat(25000) }), 413],
    [request(null), 400],
  ]) assert.equal((await onRequest({ request: req, env })).status, status);
});

test('missing configuration never reports success', async () => {
  assert.equal((await onRequest({ request: request(), env: {} })).status, 503);
});

test('only confirmed provider acceptance returns success; failures remain failures', async (t) => {
  let sent;
  const mock = t.mock.method(globalThis, 'fetch', async (_url, options) => {
    sent = JSON.parse(options.body);
    return Response.json({ id: 'test-message' });
  });
  const result = await onRequest({ request: request(), env });
  assert.deepEqual(await result.json(), { ok: true });
  assert.deepEqual(sent.to, ['owner@example.com']);
  assert.equal(sent.reply_to, payload.email);
  assert.ok(sent.text.includes(payload.message));
  assert.ok(!sent.text.includes("Budget"));
  mock.mock.mockImplementation(async () => Response.json({ error: 'private provider detail' }, { status: 429 }));
  const failure = await onRequest({ request: request(), env });
  assert.equal(failure.status, 502);
  assert.ok(!(await failure.text()).includes('private provider detail'));
  mock.mock.mockImplementation(async () => { throw new Error('network'); });
  assert.equal((await onRequest({ request: request(), env })).status, 502);
});

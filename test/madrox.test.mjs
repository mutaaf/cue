import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validate } from '../src/contracts.mjs';

const lead = (data, src = 'madrox') => validate({ type: 'madrox.lead.created', data: { site: 'baths.digitalcraftai.com', channel: 'meta', project: 'Walk-in shower', ...data } }, src);

test('a madrox lead pages a human', () => assert.deepEqual(lead({}), { ok: true, priority: 'critical' }));
test('only madrox may publish it', () => assert.match(lead({}, 'cold-gas').why, /may not publish/));
test('it carries no personal data', () => assert.match(lead({ phone: '2145550100' }).why, /looks personal/));
test('free text cannot ride in project', () => assert.match(lead({ project: 'call 214 555 0100' }).why, /must match/));

test('an accepted quote pages a human, amount only', () => {
  assert.deepEqual(validate({ type: 'madrox.quote.accepted', data: { site: 'baths.digitalcraftai.com', cents: 1850000 } }, 'madrox'), { ok: true, priority: 'critical' });
  assert.match(validate({ type: 'madrox.quote.accepted', data: { site: 'baths.digitalcraftai.com', cents: 1, name: 'Pat' } }, 'madrox').why, /personal|not in the/);
});

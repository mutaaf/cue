import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validate } from '../src/contracts.mjs';

const lead = (data, src = 'madrox') => validate({ type: 'madrox.lead.created', data: { site: 'baths.digitalcraftai.com', channel: 'meta', project: 'Walk-in shower', ...data } }, src);

test('a madrox lead pages a human', () => assert.deepEqual(lead({}), { ok: true, priority: 'critical' }));
test('only madrox may publish it', () => assert.match(lead({}, 'cold-gas').why, /may not publish/));
test('it carries no personal data', () => assert.match(lead({ phone: '2145550100' }).why, /looks personal/));
test('free text cannot ride in project', () => assert.match(lead({ project: 'call 214 555 0100' }).why, /must match/));

import test from 'node:test';
import assert from 'node:assert/strict';
import { anniversaryGreeting, defaults, validDate } from '../src/data/anniversary.js';

test('confirmed anniversary and content', () => {
  assert.equal(defaults.startDate, '2025-10-07');
  assert.equal(defaults.messages.length, 12);
  assert.ok(defaults.letter.includes('Elizabeth'));
  assert.ok(defaults.letter.includes('Eduardo'));
});
test('Guatemala midnight changes tomorrow into anniversary day', () => {
  assert.match(anniversaryGreeting(new Date('2026-10-07T05:59:59Z')), /^Mañana/);
  assert.match(anniversaryGreeting(new Date('2026-10-07T06:00:00Z')), /^Hoy/);
  assert.match(anniversaryGreeting(new Date('2026-10-08T05:59:59Z')), /^Hoy/);
  assert.match(anniversaryGreeting(new Date('2026-10-08T06:00:00Z')), /^Un año/);
});
test('no premature anniversary greeting', () => {
  assert.match(anniversaryGreeting(new Date('2026-09-23T12:00:00Z')), /^Un año/);
  assert.equal(validDate('2026-02-30'), false);
  assert.equal(validDate('2025-10-07'), true);
});

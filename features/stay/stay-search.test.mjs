import assert from 'node:assert/strict';
import { test } from 'node:test';
import { arrivalBounds, localDateString, validateStaySearch } from './stay-search.ts';

const today = new Date(2026, 10, 27, 23, 30);
const valid = { arrival: '2026-11-27', nights: 1, adults: 1 };

test('arrival window includes today and day 365, but excludes the adjacent dates', () => {
  assert.deepEqual(arrivalBounds(today), { min: '2026-11-27', max: '2027-11-27' });
  assert.deepEqual(validateStaySearch(valid, today), {});
  assert.deepEqual(validateStaySearch({ ...valid, arrival: '2027-11-27', nights: 30, adults: 2 }, today), {});
  for (const arrival of ['2026-11-26', '2027-11-28']) {
    assert.ok(validateStaySearch({ ...valid, arrival }, today).arrival);
  }
});

test('rejects missing, malformed and impossible calendar dates', () => {
  for (const arrival of ['', '2026-2-28', '2026-02-30', '2026-13-01', '2026-11-27T00:00:00Z', 'not-a-date']) {
    assert.ok(validateStaySearch({ ...valid, arrival }, today).arrival, arrival);
  }
  assert.deepEqual(validateStaySearch({ ...valid, arrival: '2028-02-29' }, new Date(2028, 0, 1)), {});
  assert.ok(validateStaySearch({ ...valid, arrival: '2027-02-29' }, today).arrival);
});

test('counts must be finite integers inside their independent ranges', () => {
  for (const nights of [0, 31, -1, 1.5, NaN, Infinity]) {
    assert.ok(validateStaySearch({ ...valid, nights }, today).nights);
  }
  for (const adults of [0, 3, -1, 1.5, NaN, Infinity]) {
    assert.ok(validateStaySearch({ ...valid, adults }, today).adults);
  }
});

test('calendar bounds span leap day and preserve local dates', () => {
  assert.deepEqual(arrivalBounds(new Date(2028, 0, 1)), { min: '2028-01-01', max: '2028-12-31' });
  const local = new Date(2026, 2, 8, 0, 15);
  assert.equal(localDateString(local), '2026-03-08');
  assert.deepEqual(arrivalBounds(local), { min: '2026-03-08', max: '2027-03-08' });
});

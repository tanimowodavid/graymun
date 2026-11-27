import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculatePrice } from './pricing.ts';
import { departureDate, parseStaySearch, parseStaySelection, readCategory, stayUrl } from './selection.ts';

const today = new Date(2026, 10, 27);
const values = { arrival: '2026-11-27', nights: 7, adults: 2, category: 'executive' };
const query = text => new URLSearchParams(text);

test('discounts apply once at the 7 and 14 night boundaries', () => {
  for (const [nights, discountPercent] of [[1,0],[6,0],[7,10],[13,10],[14,15],[30,15]]) {
    const price = calculatePrice(28000, nights);
    assert.equal(price.discountPercent, discountPercent);
    assert.equal(price.totalCents, 28000 * nights - Math.round(28000 * nights * discountPercent / 100));
    assert.ok(Number.isInteger(price.totalCents));
  }
  assert.equal(calculatePrice(28000, 7).totalCents, 176400);
  assert.equal(calculatePrice(45000, 14).totalCents, 535500);
  assert.equal(calculatePrice(18000, 30).totalCents, 459000);
  assert.equal(calculatePrice(101, 7).totalCents, 636);
});

test('pricing rejects invalid counts, rates and unsafe products', () => {
  for (const nights of [0,31,-1,1.5,NaN,Infinity]) assert.throws(() => calculatePrice(18000, nights), RangeError);
  for (const rate of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER]) assert.throws(() => calculatePrice(rate, 30), RangeError);
});

test('selection URLs round-trip only the allowed nonpersonal fields', () => {
  const url = stayUrl('/checkout', { ...values, total: 1, email: 'not-included' });
  assert.equal(url, '/checkout?arrival=2026-11-27&nights=7&adults=2&category=executive');
  assert.deepEqual(parseStaySelection(query(url.split('?')[1]), today), values);
  assert.deepEqual(parseStaySearch(query('arrival=2026-11-27&nights=7&adults=2&total=1'), today), { arrival: values.arrival, nights: 7, adults: 2 });
});

test('missing, ambiguous, malformed and out-of-range URL selections are rejected', () => {
  const base = 'arrival=2026-11-27&nights=7&adults=2&category=executive';
  for (const text of ['', 'category=essential', base+'&nights=1', base+'&category=signature', base+'&arrival=2026-11-28', base.replace('nights=7','nights=1e1'), base.replace('nights=7','nights=7.0'), base.replace('adults=2','adults=3'), base.replace('executive','unknown'), base.replace('2026-11-27','2026-11-26')]) {
    assert.equal(parseStaySelection(query(text), today), null, text);
  }
  assert.equal(readCategory(query('category=signature')), 'signature');
  assert.equal(readCategory(query('category=SIGNATURE')), null);
});

test('illustrative departure dates cross month/year/leap boundaries by calendar day', () => {
  assert.equal(departureDate({ ...values, arrival: '2026-12-30', nights: 3 }), '2027-01-02');
  assert.equal(departureDate({ ...values, arrival: '2028-02-28', nights: 2 }), '2028-03-01');
  assert.equal(departureDate({ ...values, arrival: '2026-03-07', nights: 3 }), '2026-03-10');
});

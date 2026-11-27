export function calculatePrice(nightlyRateCents: number, nights: number) {
  if (!Number.isSafeInteger(nightlyRateCents) || nightlyRateCents <= 0 || !Number.isInteger(nights) || nights < 1 || nights > 30) {
    throw new RangeError("Pricing requires a positive integer-cent rate and 1–30 nights.");
  }
  const subtotalCents = nightlyRateCents * nights;
  if (!Number.isSafeInteger(subtotalCents)) throw new RangeError("Price exceeds safe integer limits.");
  const discountPercent = nights >= 14 ? 15 : nights >= 7 ? 10 : 0;
  const discountCents = Math.round(subtotalCents * discountPercent / 100);
  return { nightlyRateCents, nights, subtotalCents, discountPercent, discountCents, totalCents: subtotalCents - discountCents };
}

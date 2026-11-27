export type StaySearchValues = { arrival: string; nights: number; adults: number };
export type StaySearchErrors = Partial<Record<keyof StaySearchValues, string>>;

export function localDateString(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function arrivalBounds(today = new Date()) {
  const latest = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // Calendar arithmetic preserves the local date across daylight-saving changes.
  latest.setDate(latest.getDate() + 365);
  return { min: localDateString(today), max: localDateString(latest) };
}

export function validateStaySearch(values: StaySearchValues, today = new Date()): StaySearchErrors {
  const errors: StaySearchErrors = {};
  const { min, max } = arrivalBounds(today);
  const calendarDate = /^\d{4}-\d{2}-\d{2}$/.test(values.arrival)
    ? new Date(`${values.arrival}T12:00:00`)
    : null;

  if (!calendarDate || Number.isNaN(calendarDate.getTime()) || localDateString(calendarDate) !== values.arrival) {
    errors.arrival = "Choose a valid arrival date.";
  } else if (values.arrival < min || values.arrival > max) {
    errors.arrival = "Choose today or a date within the next 365 days.";
  }
  if (!Number.isInteger(values.nights) || values.nights < 1 || values.nights > 30) {
    errors.nights = "Choose between 1 and 30 nights.";
  }
  if (!Number.isInteger(values.adults) || values.adults < 1 || values.adults > 2) {
    errors.adults = "Choose 1 or 2 adults.";
  }
  return errors;
}

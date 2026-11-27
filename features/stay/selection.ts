import type { RoomSlug } from "../../data/rooms.ts";
import { localDateString, validateStaySearch, type StaySearchValues } from "./stay-search.ts";

export type StaySelection = StaySearchValues & { category: RoomSlug };
// Accept URLSearchParams and Next's readonly query object through the same boundary.
type Query = { get(name: string): string | null; getAll(name: string): string[] };

export function readCategory(query: Query): RoomSlug | null {
  const value = query.get("category");
  if (query.getAll("category").length !== 1) return null;
  return value === "essential" || value === "executive" || value === "signature" ? value : null;
}

export function parseStaySearch(query: Query, today = new Date()): StaySearchValues | null {
  if (["arrival", "nights", "adults"].some(key => query.getAll(key).length !== 1)) return null;
  const nights = query.get("nights") ?? "";
  const adults = query.get("adults") ?? "";
  if (!/^[1-9]\d*$/.test(nights) || !/^[1-9]\d*$/.test(adults)) return null;
  const values = { arrival: query.get("arrival") ?? "", nights: Number(nights), adults: Number(adults) };
  return Object.keys(validateStaySearch(values, today)).length ? null : values;
}

export function parseStaySelection(query: Query, today = new Date()): StaySelection | null {
  const values = parseStaySearch(query, today);
  const category = readCategory(query);
  return values && category ? { ...values, category } : null;
}

export function stayUrl(path: "/stay" | "/checkout" | "/checkout/confirmation", values: StaySearchValues & { category?: RoomSlug }) {
  const query = new URLSearchParams({ arrival: values.arrival, nights: String(values.nights), adults: String(values.adults) });
  if (values.category) query.set("category", values.category);
  return `${path}?${query}`;
}

export function departureDate(selection: StaySearchValues): string {
  const date = new Date(`${selection.arrival}T12:00:00`);
  date.setDate(date.getDate() + selection.nights);
  return localDateString(date);
}

export function formatStayDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(`${date}T12:00:00`));
}

import type { AssetId } from "./assets";

export type RoomSlug = "essential" | "executive" | "signature";
export type Room = {
  slug: RoomSlug;
  name: string;
  image: AssetId;
  hero: AssetId;
  size: number;
  count: number;
  nightlyRateCents: number;
  description: string;
  amenities: string[];
  gallery: { id: AssetId; caption: string }[];
};

export const rooms: Room[] = [
  {
    slug: "essential", name: "Essential", image: "R01", hero: "R01", size: 32, count: 40, nightlyRateCents: 18000,
    description: "Everything you need, thoughtfully placed. A king bed, dedicated workspace and a view of the city.",
    amenities: ["King bed", "Dedicated workspace", "Rainfall shower", "City view", "Breakfast included"],
    gallery: [
      { id: "ES01", caption: "A place to focus" }, { id: "ES02", caption: "Natural stone and a rainfall shower" },
      { id: "ES03", caption: "Rest comes naturally" }, { id: "ES04", caption: "A window onto the city" },
    ],
  },
  {
    slug: "executive", name: "Executive", image: "R02", hero: "H01", size: 48, count: 30, nightlyRateCents: 28000,
    description: "More room to find your rhythm. A generous workspace, a quiet lounge and a jacuzzi to unwind.",
    amenities: ["King bed", "Enhanced workspace", "Lounge area", "Rainfall shower", "Jacuzzi", "City view", "Breakfast included"],
    gallery: [
      { id: "R02", caption: "Room for the day ahead" }, { id: "EX01", caption: "A generous workspace" },
      { id: "EX02", caption: "Your own quiet retreat" }, { id: "EX03", caption: "A comfortable end to the day" },
      { id: "EX04", caption: "The city in morning light" }, { id: "EX05", caption: "A moment by the window" },
      { id: "EX06", caption: "Time to unwind" },
    ],
  },
  {
    slug: "signature", name: "Signature", image: "R03", hero: "R03", size: 75, count: 10, nightlyRateCents: 45000,
    description: "Space to make your own. A separate living room, panoramic windows and a private jacuzzi.",
    amenities: ["King bed", "Generous workspace", "Separate living room", "Panoramic views", "Rainfall shower", "Jacuzzi", "Breakfast included"],
    gallery: [
      { id: "SI01", caption: "Work with a little more space" }, { id: "SI02", caption: "Stone, water and quiet" },
      { id: "SI03", caption: "A king bed and soft light" }, { id: "SI04", caption: "A wider view of the city" },
      { id: "SI05", caption: "A living room of your own" }, { id: "SI06", caption: "A slower evening" },
    ],
  },
];

export function getRoom(slug: RoomSlug): Room {
  const room = rooms.find(room => room.slug === slug);
  if (!room) throw new Error(`Missing room definition: ${slug}`);
  return room;
}

import type { AssetId } from "@/data/assets";

export const categories = ["All", "Architecture", "Rooms", "Dining", "Facilities", "People"] as const;
export type GalleryCategory = typeof categories[number];
export type GalleryItem = { id: AssetId; category: Exclude<GalleryCategory, "All">; caption: string };
export const galleryItems: GalleryItem[] = [
  { id: "A02", category: "Architecture", caption: "The hotel at dusk" },
  { id: "H02", category: "Architecture", caption: "Light in the lobby" },
  { id: "H03", category: "Rooms", caption: "A room card waiting inside" },
  { id: "R01", category: "Rooms", caption: "Essential" },
  { id: "R02", category: "Rooms", caption: "Executive" },
  { id: "R03", category: "Rooms", caption: "Signature" },
  { id: "H01", category: "Rooms", caption: "Executive at dusk" },
  { id: "ES01", category: "Rooms", caption: "Essential workspace" },
  { id: "ES02", category: "Rooms", caption: "Essential bathroom" },
  { id: "EX02", category: "Rooms", caption: "Executive bathroom" },
  { id: "EX05", category: "Rooms", caption: "Executive lounge" },
  { id: "EX06", category: "Rooms", caption: "Executive jacuzzi" },
  { id: "SI02", category: "Rooms", caption: "Signature bathroom" },
  { id: "SI05", category: "Rooms", caption: "Signature living room" },
  { id: "SI06", category: "Rooms", caption: "Signature jacuzzi" },
  { id: "D01", category: "Dining", caption: "The restaurant" },
  { id: "D02", category: "Dining", caption: "The café" },
  { id: "D03", category: "People", caption: "Care in the kitchen" },
  { id: "F04", category: "Dining", caption: "Jollof rice and grilled chicken" },
  { id: "F07", category: "Dining", caption: "Seared salmon" },
  { id: "F14", category: "Dining", caption: "Fruit cheesecake" },
  { id: "F15", category: "Dining", caption: "A quiet coffee" },
  { id: "E01", category: "Facilities", caption: "The indoor pool" },
  { id: "E04", category: "Facilities", caption: "By the water" },
  { id: "E02", category: "Facilities", caption: "The fitness studio" },
  { id: "E03", category: "Facilities", caption: "The boutique" },
  { id: "E06", category: "Facilities", caption: "Considered pieces" },
  { id: "A01", category: "People", caption: "A welcome at reception" },
  { id: "E07", category: "People", caption: "Fresh linens, thoughtfully arranged" },
  { id: "A03", category: "People", caption: "A team with a human touch" },
  { id: "A04", category: "Architecture", caption: "Walnut, limestone and light" },
];

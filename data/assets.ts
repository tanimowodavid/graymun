// Canonical IDs, paths, source ratios and alt text from .planning/ASSETS.md.
// Mark ready only after the delivered file exists at public + url.
export type VisualAsset = {
  id: string;
  url: `/images/${string}.webp`;
  aspectRatio: "16 / 9" | "3 / 2" | "4 / 3";
  alt: string;
  ready: boolean;
};
export const assets: Record<AssetId, VisualAsset> = {
  "H01": {
    "id": "H01",
    "url": "/images/rooms/executive-hero.webp",
    "aspectRatio": "16 / 9",
    "alt": "Executive bedroom with a king bed and city skyline at dusk.",
    "ready": false
  },
  "H02": {
    "id": "H02",
    "url": "/images/hotel/lobby-wide.webp",
    "aspectRatio": "3 / 2",
    "alt": "Sunlit hotel lobby with stone reception desk and lounge seating.",
    "ready": false
  },
  "R01": {
    "id": "R01",
    "url": "/images/rooms/essential-overview.webp",
    "aspectRatio": "4 / 3",
    "alt": "Essential room with king bed and dedicated desk.",
    "ready": false
  },
  "R02": {
    "id": "R02",
    "url": "/images/rooms/executive-overview.webp",
    "aspectRatio": "4 / 3",
    "alt": "Executive room with king bed, lounge chair and city view.",
    "ready": false
  },
  "R03": {
    "id": "R03",
    "url": "/images/rooms/signature-overview.webp",
    "aspectRatio": "4 / 3",
    "alt": "Signature suite with separate living area and panoramic windows.",
    "ready": false
  },
  "H03": {
    "id": "H03",
    "url": "/images/hotel/arrival-card.webp",
    "aspectRatio": "3 / 2",
    "alt": "Charcoal room card resting on white bed linen.",
    "ready": false
  },
  "D01": {
    "id": "D01",
    "url": "/images/dining/restaurant-wide.webp",
    "aspectRatio": "3 / 2",
    "alt": "Hotel restaurant with warm lighting and city-facing tables.",
    "ready": false
  },
  "D02": {
    "id": "D02",
    "url": "/images/dining/cafe-wide.webp",
    "aspectRatio": "4 / 3",
    "alt": "Quiet café with a stone counter and window seating.",
    "ready": false
  },
  "E01": {
    "id": "E01",
    "url": "/images/experiences/pool-wide.webp",
    "aspectRatio": "3 / 2",
    "alt": "Indoor pool surrounded by limestone and lounge chairs.",
    "ready": false
  },
  "E02": {
    "id": "E02",
    "url": "/images/experiences/fitness-wide.webp",
    "aspectRatio": "4 / 3",
    "alt": "Compact fitness studio with cardio equipment and weights.",
    "ready": false
  },
  "E03": {
    "id": "E03",
    "url": "/images/experiences/boutique-wide.webp",
    "aspectRatio": "4 / 3",
    "alt": "Hotel boutique with tailored and casual clothing on display.",
    "ready": false
  },
  "A01": {
    "id": "A01",
    "url": "/images/hotel/staff-concierge.webp",
    "aspectRatio": "3 / 2",
    "alt": "Reception staff member at the hotel desk.",
    "ready": false
  },
  "A02": {
    "id": "A02",
    "url": "/images/hotel/exterior-dusk.webp",
    "aspectRatio": "16 / 9",
    "alt": "Concrete and glass hotel exterior at dusk.",
    "ready": false
  },
  "EX02": {
    "id": "EX02",
    "url": "/images/rooms/executive-bathroom.webp",
    "aspectRatio": "4 / 3",
    "alt": "Stone bathroom with rainfall shower and jacuzzi tub.",
    "ready": false
  },
  "E04": {
    "id": "E04",
    "url": "/images/experiences/pool-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "Poolside loungers and folded towels.",
    "ready": false
  },
  "F07": {
    "id": "F07",
    "url": "/images/dining/menu/salmon.webp",
    "aspectRatio": "4 / 3",
    "alt": "Seared salmon with greens and potatoes.",
    "ready": false
  },
  "A04": {
    "id": "A04",
    "url": "/images/hotel/architecture-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "Walnut and limestone architectural details in daylight.",
    "ready": false
  },
  "ES01": {
    "id": "ES01",
    "url": "/images/rooms/essential-workspace.webp",
    "aspectRatio": "4 / 3",
    "alt": "Dedicated workspace with desk, chair and task lighting.",
    "ready": false
  },
  "ES02": {
    "id": "ES02",
    "url": "/images/rooms/essential-bathroom.webp",
    "aspectRatio": "4 / 3",
    "alt": "Stone bathroom with rainfall shower.",
    "ready": false
  },
  "ES03": {
    "id": "ES03",
    "url": "/images/rooms/essential-bed-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "King bed with white linen and warm bedside lighting.",
    "ready": false
  },
  "ES04": {
    "id": "ES04",
    "url": "/images/rooms/essential-window-view.webp",
    "aspectRatio": "3 / 2",
    "alt": "City skyline viewed through the room window.",
    "ready": false
  },
  "EX01": {
    "id": "EX01",
    "url": "/images/rooms/executive-workspace.webp",
    "aspectRatio": "4 / 3",
    "alt": "Dedicated workspace with desk, chair and task lighting.",
    "ready": false
  },
  "EX03": {
    "id": "EX03",
    "url": "/images/rooms/executive-bed-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "King bed with white linen and warm bedside lighting.",
    "ready": false
  },
  "EX04": {
    "id": "EX04",
    "url": "/images/rooms/executive-window-view.webp",
    "aspectRatio": "3 / 2",
    "alt": "City skyline viewed through the room window.",
    "ready": false
  },
  "EX05": {
    "id": "EX05",
    "url": "/images/rooms/executive-lounge.webp",
    "aspectRatio": "3 / 2",
    "alt": "Lounge chair beside the city-facing window.",
    "ready": false
  },
  "EX06": {
    "id": "EX06",
    "url": "/images/rooms/executive-jacuzzi.webp",
    "aspectRatio": "4 / 3",
    "alt": "Jacuzzi tub in a stone bathroom.",
    "ready": false
  },
  "SI01": {
    "id": "SI01",
    "url": "/images/rooms/signature-workspace.webp",
    "aspectRatio": "4 / 3",
    "alt": "Dedicated workspace with desk, chair and task lighting.",
    "ready": false
  },
  "SI02": {
    "id": "SI02",
    "url": "/images/rooms/signature-bathroom.webp",
    "aspectRatio": "4 / 3",
    "alt": "Stone bathroom with rainfall shower and jacuzzi tub.",
    "ready": false
  },
  "SI03": {
    "id": "SI03",
    "url": "/images/rooms/signature-bed-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "King bed with white linen and warm bedside lighting.",
    "ready": false
  },
  "SI04": {
    "id": "SI04",
    "url": "/images/rooms/signature-window-view.webp",
    "aspectRatio": "3 / 2",
    "alt": "City skyline viewed through the room window.",
    "ready": false
  },
  "SI05": {
    "id": "SI05",
    "url": "/images/rooms/signature-lounge.webp",
    "aspectRatio": "3 / 2",
    "alt": "Separate suite living room.",
    "ready": false
  },
  "SI06": {
    "id": "SI06",
    "url": "/images/rooms/signature-jacuzzi.webp",
    "aspectRatio": "4 / 3",
    "alt": "Jacuzzi tub in a stone bathroom.",
    "ready": false
  },
  "D03": {
    "id": "D03",
    "url": "/images/dining/chef-kitchen.webp",
    "aspectRatio": "3 / 2",
    "alt": "Chef plating a dish in the hotel kitchen.",
    "ready": false
  },
  "F01": {
    "id": "F01",
    "url": "/images/dining/menu/breakfast-eggs.webp",
    "aspectRatio": "4 / 3",
    "alt": "Eggs, toast, mushrooms and grilled tomatoes.",
    "ready": false
  },
  "F02": {
    "id": "F02",
    "url": "/images/dining/menu/breakfast-pancakes.webp",
    "aspectRatio": "4 / 3",
    "alt": "Pancakes with berries and yogurt.",
    "ready": false
  },
  "F03": {
    "id": "F03",
    "url": "/images/dining/menu/breakfast-fruit.webp",
    "aspectRatio": "4 / 3",
    "alt": "Fresh seasonal fruit and granola bowl.",
    "ready": false
  },
  "F04": {
    "id": "F04",
    "url": "/images/dining/menu/jollof-chicken.webp",
    "aspectRatio": "4 / 3",
    "alt": "Jollof rice with grilled chicken and plantain.",
    "ready": false
  },
  "F05": {
    "id": "F05",
    "url": "/images/dining/menu/pepper-soup.webp",
    "aspectRatio": "4 / 3",
    "alt": "Bowl of regional pepper soup with herbs.",
    "ready": false
  },
  "F06": {
    "id": "F06",
    "url": "/images/dining/menu/grilled-fish.webp",
    "aspectRatio": "4 / 3",
    "alt": "Grilled fish with vegetables and rice.",
    "ready": false
  },
  "F08": {
    "id": "F08",
    "url": "/images/dining/menu/steak.webp",
    "aspectRatio": "4 / 3",
    "alt": "Grilled steak with roasted vegetables.",
    "ready": false
  },
  "F09": {
    "id": "F09",
    "url": "/images/dining/menu/pasta.webp",
    "aspectRatio": "4 / 3",
    "alt": "Pasta with tomato sauce and basil.",
    "ready": false
  },
  "F10": {
    "id": "F10",
    "url": "/images/dining/menu/salad.webp",
    "aspectRatio": "4 / 3",
    "alt": "Fresh mixed salad with avocado and vegetables.",
    "ready": false
  },
  "F11": {
    "id": "F11",
    "url": "/images/dining/menu/sandwich.webp",
    "aspectRatio": "4 / 3",
    "alt": "Toasted chicken sandwich with salad.",
    "ready": false
  },
  "F12": {
    "id": "F12",
    "url": "/images/dining/menu/soup.webp",
    "aspectRatio": "4 / 3",
    "alt": "Creamy vegetable soup with bread.",
    "ready": false
  },
  "F13": {
    "id": "F13",
    "url": "/images/dining/menu/chocolate-dessert.webp",
    "aspectRatio": "4 / 3",
    "alt": "Chocolate dessert with berries.",
    "ready": false
  },
  "F14": {
    "id": "F14",
    "url": "/images/dining/menu/cheesecake.webp",
    "aspectRatio": "4 / 3",
    "alt": "Slice of cheesecake with fruit.",
    "ready": false
  },
  "F15": {
    "id": "F15",
    "url": "/images/dining/menu/coffee.webp",
    "aspectRatio": "4 / 3",
    "alt": "Cup of coffee on a stone café table.",
    "ready": false
  },
  "F16": {
    "id": "F16",
    "url": "/images/dining/menu/pastry.webp",
    "aspectRatio": "4 / 3",
    "alt": "Fresh croissant on a ceramic plate.",
    "ready": false
  },
  "F17": {
    "id": "F17",
    "url": "/images/dining/menu/juice.webp",
    "aspectRatio": "4 / 3",
    "alt": "Glass of fresh orange juice.",
    "ready": false
  },
  "E05": {
    "id": "E05",
    "url": "/images/experiences/fitness-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "Dumbbells and mats in the fitness studio.",
    "ready": false
  },
  "E06": {
    "id": "E06",
    "url": "/images/experiences/boutique-detail.webp",
    "aspectRatio": "4 / 3",
    "alt": "Shirts and knitwear displayed on boutique shelves.",
    "ready": false
  },
  "E07": {
    "id": "E07",
    "url": "/images/experiences/housekeeping.webp",
    "aspectRatio": "3 / 2",
    "alt": "Housekeeping staff arranging fresh bed linen.",
    "ready": false
  },
  "E08": {
    "id": "E08",
    "url": "/images/experiences/laundry.webp",
    "aspectRatio": "4 / 3",
    "alt": "Pressed shirts and folded towels on a service counter.",
    "ready": false
  },
  "E09": {
    "id": "E09",
    "url": "/images/experiences/parking.webp",
    "aspectRatio": "3 / 2",
    "alt": "Covered hotel parking area with marked bays.",
    "ready": false
  },
  "A03": {
    "id": "A03",
    "url": "/images/hotel/staff-team.webp",
    "aspectRatio": "3 / 2",
    "alt": "Hotel staff in charcoal uniforms standing in the lobby.",
    "ready": false
  }
};

export type AssetId = "H01" | "H02" | "R01" | "R02" | "R03" | "H03" | "D01" | "D02" | "E01" | "E02" | "E03" | "A01" | "A02" | "EX02" | "E04" | "F07" | "A04" | "ES01" | "ES02" | "ES03" | "ES04" | "EX01" | "EX03" | "EX04" | "EX05" | "EX06" | "SI01" | "SI02" | "SI03" | "SI04" | "SI05" | "SI06" | "D03" | "F01" | "F02" | "F03" | "F04" | "F05" | "F06" | "F08" | "F09" | "F10" | "F11" | "F12" | "F13" | "F14" | "F15" | "F16" | "F17" | "E05" | "E06" | "E07" | "E08" | "E09" | "A03";

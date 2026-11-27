import type { AssetId } from "@/data/assets";

export type MenuDish = { name: string; description: string; priceCents: number; image: AssetId };
export const menu: { name: string; dishes: MenuDish[] }[] = [
  { name: "Breakfast", dishes: [
    { name: "Eggs and toast", description: "Mushrooms and grilled tomatoes.", priceCents: 1800, image: "F01" },
    { name: "Berry pancakes", description: "Soft pancakes, berries and yogurt.", priceCents: 1600, image: "F02" },
    { name: "Seasonal fruit and granola", description: "Fresh fruit with a crisp granola topping.", priceCents: 1200, image: "F03" },
  ] },
  { name: "Regional specialties", dishes: [
    { name: "Jollof rice and grilled chicken", description: "Served with plantain.", priceCents: 2600, image: "F04" },
    { name: "Pepper soup", description: "A warming regional soup with herbs.", priceCents: 1800, image: "F05" },
    { name: "Grilled fish", description: "Vegetables and rice on the side.", priceCents: 3000, image: "F06" },
  ] },
  { name: "International mains", dishes: [
    { name: "Seared salmon", description: "Greens and potatoes.", priceCents: 3400, image: "F07" },
    { name: "Grilled steak", description: "With roasted vegetables.", priceCents: 3800, image: "F08" },
    { name: "Tomato and basil pasta", description: "A simple, familiar favourite.", priceCents: 2200, image: "F09" },
  ] },
  { name: "Light meals", dishes: [
    { name: "Avocado garden salad", description: "Mixed leaves and fresh vegetables.", priceCents: 1700, image: "F10" },
    { name: "Toasted chicken sandwich", description: "With a fresh side salad.", priceCents: 1900, image: "F11" },
    { name: "Vegetable soup", description: "Creamy vegetable soup with bread.", priceCents: 1400, image: "F12" },
  ] },
  { name: "Desserts", dishes: [
    { name: "Chocolate and berries", description: "A rich chocolate dessert with fresh berries.", priceCents: 1200, image: "F13" },
    { name: "Fruit cheesecake", description: "A slice of cheesecake with fruit.", priceCents: 1100, image: "F14" },
  ] },
  { name: "Café", dishes: [
    { name: "Coffee", description: "A quiet pause, freshly brewed.", priceCents: 500, image: "F15" },
    { name: "Butter croissant", description: "A fresh, flaky pastry.", priceCents: 600, image: "F16" },
  ] },
  { name: "Beverages", dishes: [
    { name: "Fresh orange juice", description: "Freshly squeezed orange juice.", priceCents: 700, image: "F17" },
  ] },
];

import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  { id: "grills", title: "Grills", image: "suya.jpg" },
  { id: "rice-local", title: "Rice & Local Dishes", image: "jollof.jpg" },
  { id: "seafood-pepper-soup", title: "Seafood & Pepper Soup", image: "fish.jpg" },
  { id: "small-chops", title: "Small Chops", image: "abacha.jpg" },
  { id: "desserts", title: "Desserts", image: "cakes.jpg" },
  { id: "drinks-cocktails", title: "Drinks & Cocktails", image: "cups.jpg" },
];

export const menuItems: MenuItem[] = [
  { id: "suya-platter", category: "grills", name: "Suya Platter", description: "Spiced beef suya, onions and yaji", price: 5_000, image: "suya.jpg", soldOut: false },
  { id: "grilled-catfish", category: "grills", name: "Grilled Catfish", description: "Whole fish in rich pepper sauce", price: 7_500, image: "fish.jpg", soldOut: false },
  { id: "goat-meat-combo", category: "grills", name: "Goat Meat Combo", description: "Tender goat meat with fresh greens", price: 6_500, image: "goat.jpg", soldOut: false },
  { id: "barbecue-chicken", category: "grills", name: "Barbecue Chicken", description: "Half chicken, smoky and juicy", price: 6_500, soldOut: false },
  { id: "abacha", category: "rice-local", name: "Abacha (African Salad)", description: "A guest favourite", price: 3_500, image: "abacha.jpg", soldOut: false },
  { id: "vegetable-soup", category: "rice-local", name: "Vegetable Soup", description: "Rich and leafy, with assorted meat", price: 4_500, image: "soup.jpg", soldOut: false },
  { id: "fried-rice-fish-plantain", category: "rice-local", name: "Fried Rice, Fish & Plantain", description: "Colourful and satisfying", price: 5_500, image: "fried.jpg", soldOut: false },
  { id: "jollof-prawns", category: "rice-local", name: "Jollof Rice & Prawns", description: "Smoky party jollof", price: 5_500, image: "jollof.jpg", soldOut: false },
  { id: "chef-special", category: "rice-local", name: "Chef’s Special", description: "Our hearty local plate", price: 5_000, image: "special.jpg", soldOut: false },
  { id: "catfish-pepper-soup", category: "seafood-pepper-soup", name: "Catfish Pepper Soup", description: "Hot and aromatic", price: 5_500, image: "fish.jpg", soldOut: false },
  { id: "goat-pepper-soup", category: "seafood-pepper-soup", name: "Goat Meat Pepper Soup", description: "The classic bowl", price: 5_000, image: "goat.jpg", soldOut: false },
  { id: "seafood-platter", category: "seafood-pepper-soup", name: "Seafood Platter", description: "Prawns, calamari and fish", price: 12_000, image: "fish.jpg", soldOut: false },
  { id: "small-chops-platter", category: "small-chops", name: "Small Chops Platter", description: "Puff-puff, spring rolls, samosa", price: 6_000, image: "abacha.jpg", soldOut: false },
  { id: "peppered-snail", category: "small-chops", name: "Peppered Snail", description: "Spicy and tender", price: 6_000, image: "special.jpg", soldOut: false },
  { id: "red-velvet-cake", category: "desserts", name: "Red Velvet Cake", description: "With cream-cheese frosting", price: 2_500, image: "redvelvet.jpg", soldOut: false },
  { id: "caramel-flan", category: "desserts", name: "Caramel Flan", description: "Silky, with golden caramel", price: 2_500, image: "flan.jpg", soldOut: false },
  { id: "chocolate-cake", category: "desserts", name: "Chocolate Cake", description: "Rich and moist", price: 2_500, image: "choc.jpg", soldOut: false },
  { id: "dessert-cups", category: "desserts", name: "Dessert Cups", description: "Creamy and chilled", price: 2_000, image: "cups.jpg", soldOut: false },
  { id: "house-cocktail", category: "drinks-cocktails", name: "House Cocktail", description: "Ask the bar for tonight’s special", price: 4_000, image: "cups.jpg", soldOut: false },
  { id: "mocktail", category: "drinks-cocktails", name: "Mocktail", description: "Fresh and fruity", price: 3_000, image: "cups.jpg", soldOut: false },
  { id: "beer-bucket", category: "drinks-cocktails", name: "Bucket of Beer (5)", description: "Made for match day", price: 10_000, image: "cups.jpg", soldOut: false },
];

/**
 * Seed data for the demo: one example shop, so the demo works without setup.
 *
 * DEMO DATA: nutrition figures are reasonable approximations based on typical
 * published values for raw ingredients. They are not lab-measured and must not
 * be used for a real shop.
 */
import type { BatchRecipe, Macros } from "./nutrition";

export type ToolType = "spoon" | "ladle" | "sauce";

/** A prepped ingredient served with a weight-sensing tool. */
export interface ScoopedIngredient {
  id: string;
  name: string;
  /** Kind of serving tool assigned to this ingredient. */
  tool: ToolType;
  recipe: BatchRecipe;
  /** Target portion per scoop, in grams. */
  targetGrams: number;
}

/** An item tapped in by count on the tablet (tortilla, chips). */
export interface CountedItem {
  id: string;
  name: string;
  perUnit: Macros;
}

export interface Shop {
  id: string;
  name: string;
  ingredients: ScoopedIngredient[];
  countedItems: CountedItem[];
}

function m(calories: number, protein: number, carbs: number, fat: number): Macros {
  return { calories, protein, carbs, fat };
}

export const demoShop: Shop = {
  id: "demo-shop",
  name: "Riverside Bowls",
  ingredients: [
    {
      id: "brown-rice",
      name: "Brown rice",
      tool: "spoon",
      targetGrams: 150,
      recipe: {
        ingredients: [
          { name: "Brown rice, dry", rawGrams: 1000, macros: m(3670, 75, 762, 32) },
          { name: "Olive oil", rawGrams: 15, macros: m(119, 0, 0, 13.5) },
          { name: "Water", rawGrams: 2400, macros: m(0, 0, 0, 0) },
        ],
        // Rice absorbs water: the cooked batch weighs far more than the dry rice.
        cookedWeightGrams: 2700,
      },
    },
    {
      id: "chicken",
      name: "Grilled chicken",
      tool: "spoon",
      targetGrams: 120,
      recipe: {
        ingredients: [
          { name: "Chicken thigh, raw, boneless", rawGrams: 3000, macros: m(3630, 591, 0, 123) },
          { name: "Olive oil", rawGrams: 45, macros: m(398, 0, 0, 45) },
          { name: "Spice rub", rawGrams: 30, macros: m(80, 3, 15, 1) },
        ],
        // Chicken loses water on the grill.
        cookedWeightGrams: 2250,
      },
    },
    {
      id: "tofu",
      name: "Sesame tofu",
      tool: "spoon",
      targetGrams: 100,
      recipe: {
        ingredients: [
          { name: "Firm tofu", rawGrams: 2000, macros: m(2880, 346, 56, 174) },
          { name: "Soy sauce", rawGrams: 60, macros: m(32, 5, 3, 0) },
          { name: "Sesame oil", rawGrams: 30, macros: m(265, 0, 0, 30) },
        ],
        cookedWeightGrams: 1700,
      },
    },
    {
      id: "black-beans",
      name: "Black beans",
      tool: "ladle",
      targetGrams: 90,
      recipe: {
        ingredients: [
          { name: "Black beans, dried", rawGrams: 1000, macros: m(3410, 216, 624, 14) },
          { name: "Onion", rawGrams: 150, macros: m(60, 1.7, 14, 0.2) },
          { name: "Olive oil", rawGrams: 20, macros: m(177, 0, 0, 20) },
          { name: "Water", rawGrams: 2000, macros: m(0, 0, 0, 0) },
        ],
        cookedWeightGrams: 2600,
      },
    },
    {
      id: "salsa",
      name: "Pico de gallo",
      tool: "spoon",
      targetGrams: 40,
      recipe: {
        ingredients: [
          { name: "Tomato", rawGrams: 1000, macros: m(180, 9, 39, 2) },
          { name: "Onion", rawGrams: 200, macros: m(80, 2.2, 18.7, 0.2) },
          { name: "Cilantro", rawGrams: 50, macros: m(12, 1, 2, 0.3) },
          { name: "Lime juice", rawGrams: 60, macros: m(15, 0.2, 5, 0) },
          { name: "Jalapeño", rawGrams: 30, macros: m(9, 0.3, 2, 0.1) },
        ],
        // Not cooked; weighed after trimming and draining.
        cookedWeightGrams: 1250,
      },
    },
    {
      id: "chipotle-crema",
      name: "Chipotle crema",
      tool: "sauce",
      targetGrams: 30,
      recipe: {
        ingredients: [
          { name: "Sour cream", rawGrams: 500, macros: m(990, 12, 23, 97) },
          { name: "Mayonnaise", rawGrams: 200, macros: m(1360, 2, 1, 150) },
          { name: "Chipotle in adobo", rawGrams: 60, macros: m(40, 1, 7, 1.5) },
          { name: "Lime juice", rawGrams: 30, macros: m(8, 0.1, 2.5, 0) },
        ],
        cookedWeightGrams: 790,
      },
    },
  ],
  countedItems: [
    { id: "tortilla", name: "Flour tortilla (12 in)", perUnit: m(300, 8, 50, 8) },
    { id: "chips", name: "Side of chips", perUnit: m(250, 3.5, 32, 12) },
  ],
};

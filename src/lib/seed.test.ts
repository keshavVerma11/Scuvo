import { describe, expect, it } from "vitest";
import { perGramFromRecipe } from "./nutrition";
import { demoShop } from "./seed";

describe("demoShop seed data", () => {
  it("has 5–8 scooped ingredients and the counted items", () => {
    expect(demoShop.ingredients.length).toBeGreaterThanOrEqual(5);
    expect(demoShop.ingredients.length).toBeLessThanOrEqual(8);
    expect(demoShop.countedItems.map((i) => i.id)).toEqual(
      expect.arrayContaining(["tortilla", "chips"]),
    );
  });

  it("uses unique ids", () => {
    const ids = [...demoShop.ingredients, ...demoShop.countedItems].map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(demoShop.ingredients)(
    "$name has a valid recipe, cooked weight and target portion",
    (ingredient) => {
      expect(ingredient.targetGrams).toBeGreaterThan(0);
      const perGram = perGramFromRecipe(ingredient.recipe);
      // Plausible food: between 0 and 9 kcal per gram (pure fat is ~9).
      expect(perGram.calories).toBeGreaterThan(0);
      expect(perGram.calories).toBeLessThan(9);
    },
  );
});

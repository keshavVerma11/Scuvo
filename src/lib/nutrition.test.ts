import { describe, expect, it } from "vitest";
import {
  type BatchRecipe,
  classifyPortion,
  type Macros,
  orderTotals,
  perGramFromRecipe,
  ZERO_MACROS,
  countedItemMacros,
  recipeTotals,
  scoopMacros,
} from "./nutrition";

function m(calories: number, protein: number, carbs: number, fat: number): Macros {
  return { calories, protein, carbs, fat };
}

function expectMacrosClose(actual: Macros, expected: Macros): void {
  expect(actual.calories).toBeCloseTo(expected.calories, 6);
  expect(actual.protein).toBeCloseTo(expected.protein, 6);
  expect(actual.carbs).toBeCloseTo(expected.carbs, 6);
  expect(actual.fat).toBeCloseTo(expected.fat, 6);
}

const chickenRecipe: BatchRecipe = {
  ingredients: [
    { name: "Chicken", rawGrams: 1000, macros: m(1200, 200, 0, 40) },
    { name: "Oil", rawGrams: 20, macros: m(180, 0, 0, 20) },
  ],
  cookedWeightGrams: 750,
};

describe("recipeTotals", () => {
  it("sums every ingredient's macros", () => {
    expectMacrosClose(recipeTotals(chickenRecipe), m(1380, 200, 0, 60));
  });

  it("returns zeros for a recipe with no ingredients", () => {
    expect(recipeTotals({ ingredients: [], cookedWeightGrams: 100 })).toEqual(
      m(0, 0, 0, 0),
    );
  });

  it("returns a fresh, mutable object for an empty recipe (not the shared ZERO_MACROS)", () => {
    const totals = recipeTotals({ ingredients: [], cookedWeightGrams: 100 });
    expect(totals).not.toBe(ZERO_MACROS);
    expect(Object.isFrozen(totals)).toBe(false);
    totals.calories = 5;
    expect(ZERO_MACROS.calories).toBe(0);
  });
});

describe("perGramFromRecipe (cooked-weight conversion)", () => {
  it("divides recipe totals by the cooked batch weight, not the raw weight", () => {
    // 1380 kcal / 750 g cooked = 1.84 kcal/g (raw weight 1020 g would give ~1.35).
    expectMacrosClose(
      perGramFromRecipe(chickenRecipe),
      m(1380 / 750, 200 / 750, 0, 60 / 750),
    );
  });

  it("gives higher per-gram values when cooking loses water", () => {
    const lessWaterLost = perGramFromRecipe({ ...chickenRecipe, cookedWeightGrams: 900 });
    const moreWaterLost = perGramFromRecipe({ ...chickenRecipe, cookedWeightGrams: 600 });
    expect(moreWaterLost.calories).toBeGreaterThan(lessWaterLost.calories);
    expect(moreWaterLost.protein).toBeGreaterThan(lessWaterLost.protein);
  });

  it("gives lower per-gram values when cooking absorbs water", () => {
    const rice: BatchRecipe = {
      ingredients: [
        { name: "Dry rice", rawGrams: 1000, macros: m(3600, 70, 780, 30) },
        { name: "Water", rawGrams: 2000, macros: m(0, 0, 0, 0) },
      ],
      cookedWeightGrams: 2500,
    };
    expectMacrosClose(perGramFromRecipe(rice), m(1.44, 0.028, 0.312, 0.012));
  });

  it("round-trips: the whole cooked batch adds back up to the recipe totals", () => {
    const perGram = perGramFromRecipe(chickenRecipe);
    const wholeBatch = scoopMacros({ grams: chickenRecipe.cookedWeightGrams, perGram });
    expectMacrosClose(wholeBatch, recipeTotals(chickenRecipe));
  });

  it("rejects a zero or invalid cooked weight", () => {
    expect(() => perGramFromRecipe({ ...chickenRecipe, cookedWeightGrams: 0 })).toThrow(
      RangeError,
    );
    expect(() => perGramFromRecipe({ ...chickenRecipe, cookedWeightGrams: -5 })).toThrow(
      RangeError,
    );
    expect(() =>
      perGramFromRecipe({ ...chickenRecipe, cookedWeightGrams: Number.NaN }),
    ).toThrow(RangeError);
  });

  it("rejects negative ingredient nutrition", () => {
    expect(() =>
      perGramFromRecipe({
        ingredients: [{ name: "Bad", rawGrams: 10, macros: m(-1, 0, 0, 0) }],
        cookedWeightGrams: 10,
      }),
    ).toThrow(RangeError);
  });
});

describe("orderTotals", () => {
  const rice = m(1.4, 0.03, 0.3, 0.012);
  const chicken = m(1.8, 0.26, 0.01, 0.07);
  const tortilla = m(300, 8, 50, 8);
  const chips = m(250, 3.5, 32, 12);

  it("returns zeros for an empty order", () => {
    expect(orderTotals({ scoops: [], countedItems: [] })).toEqual(m(0, 0, 0, 0));
  });

  it("returns a fresh, mutable object for an empty order (not the shared ZERO_MACROS)", () => {
    const totals = orderTotals({ scoops: [], countedItems: [] });
    expect(totals).not.toBe(ZERO_MACROS);
    expect(Object.isFrozen(totals)).toBe(false);
    totals.protein = 5;
    expect(ZERO_MACROS.protein).toBe(0);
  });

  it("sums grams × per-gram value over scoops", () => {
    const totals = orderTotals({
      scoops: [
        { grams: 150, perGram: rice },
        { grams: 120, perGram: chicken },
      ],
      countedItems: [],
    });
    expectMacrosClose(
      totals,
      m(150 * 1.4 + 120 * 1.8, 150 * 0.03 + 120 * 0.26, 150 * 0.3 + 120 * 0.01, 150 * 0.012 + 120 * 0.07),
    );
  });

  it("sums count × per-unit value over counted items", () => {
    const totals = orderTotals({
      scoops: [],
      countedItems: [
        { count: 1, perUnit: tortilla },
        { count: 2, perUnit: chips },
      ],
    });
    expectMacrosClose(totals, m(800, 15, 114, 32));
  });

  it("adds scoops and counted items together", () => {
    const totals = orderTotals({
      scoops: [
        { grams: 150, perGram: rice },
        { grams: 60, perGram: chicken },
        { grams: 60, perGram: chicken }, // a second scoop of the same ingredient
      ],
      countedItems: [{ count: 1, perUnit: tortilla }],
    });
    expectMacrosClose(
      totals,
      m(
        150 * 1.4 + 120 * 1.8 + 300,
        150 * 0.03 + 120 * 0.26 + 8,
        150 * 0.3 + 120 * 0.01 + 50,
        150 * 0.012 + 120 * 0.07 + 8,
      ),
    );
  });

  it("treats a 0 g scoop and a 0 count item as adding nothing", () => {
    const totals = orderTotals({
      scoops: [{ grams: 0, perGram: rice }],
      countedItems: [{ count: 0, perUnit: tortilla }],
    });
    expect(totals).toEqual(m(0, 0, 0, 0));
  });

  it("rejects negative grams or counts", () => {
    expect(() =>
      orderTotals({ scoops: [{ grams: -10, perGram: rice }], countedItems: [] }),
    ).toThrow(RangeError);
    expect(() =>
      orderTotals({ scoops: [], countedItems: [{ count: -1, perUnit: chips }] }),
    ).toThrow(RangeError);
  });

  it("rejects negative or non-finite per-gram values on a scoop", () => {
    expect(() => scoopMacros({ grams: 100, perGram: m(-1, 0, 0, 0) })).toThrow(RangeError);
    expect(() => scoopMacros({ grams: 100, perGram: m(1, Number.NaN, 0, 0) })).toThrow(
      RangeError,
    );
    expect(() =>
      orderTotals({
        scoops: [{ grams: 100, perGram: m(1, 0, 0, Number.POSITIVE_INFINITY) }],
        countedItems: [],
      }),
    ).toThrow(RangeError);
  });

  it("rejects negative or non-finite per-unit values on a counted item", () => {
    expect(() => countedItemMacros({ count: 1, perUnit: m(300, -8, 50, 8) })).toThrow(
      RangeError,
    );
    expect(() =>
      countedItemMacros({ count: 1, perUnit: m(300, 8, Number.NaN, 8) }),
    ).toThrow(RangeError);
    expect(() =>
      orderTotals({ scoops: [], countedItems: [{ count: 2, perUnit: m(250, 3.5, 32, -12) }] }),
    ).toThrow(RangeError);
  });
});

describe("classifyPortion", () => {
  it("is on target at the target and at the edges of the ±10% tolerance", () => {
    expect(classifyPortion(120, 120)).toBe("on-target");
    expect(classifyPortion(108, 120)).toBe("on-target");
    expect(classifyPortion(132, 120)).toBe("on-target");
  });

  it("is under below the tolerance and over above it", () => {
    expect(classifyPortion(107, 120)).toBe("under");
    expect(classifyPortion(133, 120)).toBe("over");
  });

  it("treats an empty scoop (0 g) as under", () => {
    expect(classifyPortion(0, 120)).toBe("under");
  });

  it("uses a custom tolerance, including zero", () => {
    expect(classifyPortion(110, 100, 0.2)).toBe("on-target");
    expect(classifyPortion(101, 100, 0)).toBe("over");
    expect(classifyPortion(100, 100, 0)).toBe("on-target");
  });

  it("rejects invalid grams, targets and tolerances", () => {
    expect(() => classifyPortion(-1, 120)).toThrow(RangeError);
    expect(() => classifyPortion(Number.NaN, 120)).toThrow(RangeError);
    expect(() => classifyPortion(100, 0)).toThrow(RangeError);
    expect(() => classifyPortion(100, -5)).toThrow(RangeError);
    expect(() => classifyPortion(100, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => classifyPortion(100, 120, -0.1)).toThrow(RangeError);
  });
});

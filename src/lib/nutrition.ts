/**
 * All nutrition math for Scuvo lives here (CLAUDE.md rule 1).
 *
 * - Per-gram value = recipe total ÷ cooked batch weight.
 * - Order macros = Σ(grams × per-gram value) + Σ(count × per-unit value).
 *
 * Values are kept unrounded; rounding for display is up to the screen.
 */

/** Calories (kcal) and protein, carbs and fat (g). */
export interface Macros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

/** One raw ingredient in a batch recipe and the nutrition it adds to the batch. */
export interface RecipeIngredient {
  name: string;
  /** Raw weight that goes into the batch, in grams. */
  rawGrams: number;
  /** Total nutrition this ingredient adds at `rawGrams`. */
  macros: Macros;
}

/** A prepped batch: raw ingredients plus the weight of the finished batch. */
export interface BatchRecipe {
  ingredients: RecipeIngredient[];
  /** Weight of the finished (cooked) batch, in grams. */
  cookedWeightGrams: number;
}

/** One scoop logged to an order. */
export interface OrderScoop {
  grams: number;
  /** Nutrition per gram of the batch this scoop came from. */
  perGram: Macros;
}

/** A counted item (tortilla, chips) logged to an order. */
export interface OrderCountedItem {
  count: number;
  perUnit: Macros;
}

export interface Order {
  scoops: OrderScoop[];
  countedItems: OrderCountedItem[];
}

export const ZERO_MACROS: Macros = Object.freeze({
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
});

const MACRO_KEYS = ["calories", "protein", "carbs", "fat"] as const;

function mapMacros(m: Macros, fn: (value: number) => number): Macros {
  return {
    calories: fn(m.calories),
    protein: fn(m.protein),
    carbs: fn(m.carbs),
    fat: fn(m.fat),
  };
}

function addMacros(a: Macros, b: Macros): Macros {
  return {
    calories: a.calories + b.calories,
    protein: a.protein + b.protein,
    carbs: a.carbs + b.carbs,
    fat: a.fat + b.fat,
  };
}

function assertNonNegative(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${label} must be a finite number ≥ 0, got ${value}`);
  }
}

function assertValidMacros(m: Macros, label: string): void {
  for (const key of MACRO_KEYS) {
    assertNonNegative(m[key], `${label} ${key}`);
  }
}

/** Total nutrition of a batch recipe: the sum of its raw ingredients. */
export function recipeTotals(recipe: BatchRecipe): Macros {
  return recipe.ingredients.reduce((total, ingredient) => {
    assertValidMacros(ingredient.macros, ingredient.name);
    return addMacros(total, ingredient.macros);
  }, { ...ZERO_MACROS });
}

/**
 * Nutrition per gram of the finished batch: recipe totals ÷ cooked batch weight.
 * Using the cooked weight accounts for water lost or absorbed and oil added.
 */
export function perGramFromRecipe(recipe: BatchRecipe): Macros {
  const { cookedWeightGrams } = recipe;
  if (!Number.isFinite(cookedWeightGrams) || cookedWeightGrams <= 0) {
    throw new RangeError(
      `Cooked batch weight must be greater than 0 g, got ${cookedWeightGrams}`,
    );
  }
  return mapMacros(recipeTotals(recipe), (v) => v / cookedWeightGrams);
}

/** Nutrition of one scoop: grams × per-gram value. */
export function scoopMacros(scoop: OrderScoop): Macros {
  assertNonNegative(scoop.grams, "Scoop grams");
  assertValidMacros(scoop.perGram, "Scoop per-gram");
  return mapMacros(scoop.perGram, (v) => v * scoop.grams);
}

/** Nutrition of a counted item line: count × per-unit value. */
export function countedItemMacros(item: OrderCountedItem): Macros {
  assertNonNegative(item.count, "Item count");
  assertValidMacros(item.perUnit, "Item per-unit");
  return mapMacros(item.perUnit, (v) => v * item.count);
}

/** Order macros = Σ(grams × per-gram value) + Σ(count × per-unit value). */
export function orderTotals(order: Order): Macros {
  const fromScoops = order.scoops.map(scoopMacros);
  const fromItems = order.countedItems.map(countedItemMacros);
  return [...fromScoops, ...fromItems].reduce(addMacros, { ...ZERO_MACROS });
}

/** How a serving compares with its target portion. */
export type PortionStatus = "under" | "on-target" | "over";

/**
 * How far a serving may land from the target and still count as on target,
 * as a fraction of the target. 0.1 means within ±10%.
 */
export const PORTION_TOLERANCE = 0.1;

/**
 * Classify a serving against its target portion (the under / on target / over
 * guide). Within ±tolerance of the target (inclusive) is on target.
 */
export function classifyPortion(
  grams: number,
  targetGrams: number,
  tolerance: number = PORTION_TOLERANCE,
): PortionStatus {
  assertNonNegative(grams, "Serving grams");
  if (!Number.isFinite(targetGrams) || targetGrams <= 0) {
    throw new RangeError(`Target portion must be greater than 0 g, got ${targetGrams}`);
  }
  assertNonNegative(tolerance, "Portion tolerance");
  // A tiny epsilon keeps exact edges (e.g. 108 g of 120 g) on target despite float error.
  const deviation = (grams - targetGrams) / targetGrams;
  const epsilon = 1e-9;
  if (deviation < -tolerance - epsilon) return "under";
  if (deviation > tolerance + epsilon) return "over";
  return "on-target";
}

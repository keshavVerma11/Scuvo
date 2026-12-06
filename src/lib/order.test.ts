import { describe, expect, it } from "vitest";
import {
  addCountedItem,
  addScoop,
  closeOrder,
  isOpen,
  lastScoopGrams,
  MAX_COUNT,
  removeLine,
  type ServingOrder,
  startOrder,
  stepCount,
} from "./order";

const chicken = { ingredientId: "chicken", name: "Grilled chicken", takenAt: 1000 };
const tortilla = { itemId: "tortilla", name: "Flour tortilla (12 in)" };

describe("startOrder", () => {
  it("starts order 1 as an empty open order", () => {
    expect(startOrder(null)).toEqual({ number: 1, status: "open", lines: [], nextLineId: 1 });
  });

  it("numbers the next order after a closed one", () => {
    const next = startOrder(closeOrder(startOrder(null)));
    expect(next.number).toBe(2);
    expect(next.status).toBe("open");
    expect(next.lines).toEqual([]);
  });

  it("refuses to start while an order is open", () => {
    expect(() => startOrder(startOrder(null))).toThrow(/still open/);
  });
});

describe("isOpen", () => {
  it("is false for no order and for a closed order", () => {
    expect(isOpen(null)).toBe(false);
    expect(isOpen(closeOrder(startOrder(null)))).toBe(false);
    expect(isOpen(startOrder(null))).toBe(true);
  });
});

describe("addScoop", () => {
  it("appends a scoop line with a new id and leaves the input unchanged", () => {
    const order = startOrder(null);
    const next = addScoop(order, { ...chicken, grams: 124 });
    expect(next.lines).toEqual([{ kind: "scoop", id: 1, ...chicken, grams: 124 }]);
    expect(next.nextLineId).toBe(2);
    expect(order.lines).toEqual([]);
  });

  it("accepts a 0 g scoop", () => {
    expect(addScoop(startOrder(null), { ...chicken, grams: 0 }).lines).toHaveLength(1);
  });

  it("rejects negative or non-finite grams", () => {
    const order = startOrder(null);
    expect(() => addScoop(order, { ...chicken, grams: -1 })).toThrow(RangeError);
    expect(() => addScoop(order, { ...chicken, grams: Number.NaN })).toThrow(RangeError);
  });

  it("refuses a closed order", () => {
    const closed = closeOrder(startOrder(null));
    expect(() => addScoop(closed, { ...chicken, grams: 120 })).toThrow(/closed/);
  });
});

describe("addCountedItem", () => {
  it("appends a counted line with the count", () => {
    const next = addCountedItem(startOrder(null), tortilla, 2);
    expect(next.lines).toEqual([{ kind: "counted", id: 1, ...tortilla, count: 2 }]);
  });

  it("accepts 1 and MAX_COUNT", () => {
    const order = startOrder(null);
    expect(addCountedItem(order, tortilla, 1).lines[0]).toMatchObject({ count: 1 });
    expect(addCountedItem(order, tortilla, MAX_COUNT).lines[0]).toMatchObject({ count: MAX_COUNT });
  });

  it("rejects zero, negative, fractional and too-large counts", () => {
    const order = startOrder(null);
    for (const bad of [0, -1, 1.5, MAX_COUNT + 1, Number.NaN]) {
      expect(() => addCountedItem(order, tortilla, bad)).toThrow(RangeError);
    }
  });

  it("refuses a closed order", () => {
    expect(() => addCountedItem(closeOrder(startOrder(null)), tortilla, 1)).toThrow(/closed/);
  });
});

describe("removeLine", () => {
  function orderWithTwoLines(): ServingOrder {
    return addCountedItem(addScoop(startOrder(null), { ...chicken, grams: 160 }), tortilla, 1);
  }

  it("removes only the chosen line", () => {
    const next = removeLine(orderWithTwoLines(), 1);
    expect(next.lines.map((l) => l.id)).toEqual([2]);
  });

  it("never reuses a removed line's id", () => {
    const next = addScoop(removeLine(orderWithTwoLines(), 2), { ...chicken, grams: 120 });
    expect(next.lines.map((l) => l.id)).toEqual([1, 3]);
  });

  it("rejects an unknown line", () => {
    expect(() => removeLine(orderWithTwoLines(), 99)).toThrow(/no line 99/);
    expect(() => removeLine(startOrder(null), 1)).toThrow(/no line 1/);
  });

  it("refuses a closed order", () => {
    expect(() => removeLine(closeOrder(orderWithTwoLines()), 1)).toThrow(/closed/);
  });
});

describe("closeOrder", () => {
  it("closes the order and keeps its lines", () => {
    const order = addScoop(startOrder(null), { ...chicken, grams: 120 });
    const closed = closeOrder(order);
    expect(closed.status).toBe("closed");
    expect(closed.lines).toEqual(order.lines);
  });

  it("can close an empty order", () => {
    expect(closeOrder(startOrder(null)).status).toBe("closed");
  });

  it("refuses to close twice", () => {
    expect(() => closeOrder(closeOrder(startOrder(null)))).toThrow(/closed/);
  });
});

describe("lastScoopGrams", () => {
  it("returns null with no order or no scoop of that ingredient", () => {
    expect(lastScoopGrams(null, "chicken")).toBeNull();
    expect(lastScoopGrams(startOrder(null), "chicken")).toBeNull();
  });

  it("returns the latest scoop of the ingredient, falling back after a removal", () => {
    let order = addScoop(startOrder(null), { ...chicken, grams: 118 });
    order = addScoop(order, { ingredientId: "rice", name: "Rice", grams: 150, takenAt: 2 });
    order = addScoop(order, { ...chicken, grams: 170 });
    expect(lastScoopGrams(order, "chicken")).toBe(170);
    expect(lastScoopGrams(removeLine(order, 3), "chicken")).toBe(118);
  });
});

describe("stepCount", () => {
  it("steps up and down", () => {
    expect(stepCount(1, 1)).toBe(2);
    expect(stepCount(3, -1)).toBe(2);
  });

  it("stays within 1 and MAX_COUNT", () => {
    expect(stepCount(1, -1)).toBe(1);
    expect(stepCount(MAX_COUNT, 1)).toBe(MAX_COUNT);
    expect(stepCount(0, 0)).toBe(1);
  });

  it("treats invalid input as safe defaults", () => {
    expect(stepCount(Number.NaN, 1)).toBe(2);
    expect(stepCount(2, Number.NaN)).toBe(2);
  });
});

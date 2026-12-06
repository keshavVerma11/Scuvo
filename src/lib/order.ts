/**
 * Order state for the serving line (spec: "Order flow").
 *
 * One order is open at a time. Every scoop and counted item goes to it until
 * staff close it. A mis-scoop can be removed while the order is open.
 *
 * All functions are pure: they return a new order and never mutate the input.
 */

/** A scoop logged from a serving tool, in grams. */
export interface ScoopLine {
  kind: "scoop";
  id: number;
  ingredientId: string;
  name: string;
  grams: number;
  /** When the scale took the reading (ms since epoch). */
  takenAt: number;
}

/** A counted item (tortilla, chips) tapped in on the tablet. */
export interface CountedLine {
  kind: "counted";
  id: number;
  itemId: string;
  name: string;
  count: number;
}

export type OrderLine = ScoopLine | CountedLine;

export interface ServingOrder {
  /** Order number shown to staff, counting up from 1. */
  number: number;
  status: "open" | "closed";
  lines: OrderLine[];
  /** Id the next line will get; ids are unique within an order. */
  nextLineId: number;
}

/** Most of one counted item staff can tap in at once. */
export const MAX_COUNT = 9;

function assertOpen(order: ServingOrder): void {
  if (order.status !== "open") {
    throw new Error(`Order ${order.number} is closed`);
  }
}

/** True when an order is open and taking servings. */
export function isOpen(
  order: ServingOrder | null,
): order is ServingOrder & { status: "open" } {
  return order !== null && order.status === "open";
}

/**
 * Start a new order. Only one order can be open at a time, so the previous
 * order (if any) must be closed first. Numbers continue from the previous one.
 */
export function startOrder(previous: ServingOrder | null): ServingOrder {
  if (isOpen(previous)) {
    throw new Error(`Order ${previous.number} is still open; close it first`);
  }
  return {
    number: previous ? previous.number + 1 : 1,
    status: "open",
    lines: [],
    nextLineId: 1,
  };
}

/** Log a scoop reading to the open order. */
export function addScoop(
  order: ServingOrder,
  scoop: { ingredientId: string; name: string; grams: number; takenAt: number },
): ServingOrder {
  assertOpen(order);
  if (!Number.isFinite(scoop.grams) || scoop.grams < 0) {
    throw new RangeError(`Scoop grams must be a finite number ≥ 0, got ${scoop.grams}`);
  }
  const line: ScoopLine = { kind: "scoop", id: order.nextLineId, ...scoop };
  return { ...order, lines: [...order.lines, line], nextLineId: order.nextLineId + 1 };
}

/** Tap a counted item into the open order, `count` at a time (1 to MAX_COUNT). */
export function addCountedItem(
  order: ServingOrder,
  item: { itemId: string; name: string },
  count: number,
): ServingOrder {
  assertOpen(order);
  if (!Number.isInteger(count) || count < 1 || count > MAX_COUNT) {
    throw new RangeError(`Count must be a whole number from 1 to ${MAX_COUNT}, got ${count}`);
  }
  const line: CountedLine = { kind: "counted", id: order.nextLineId, ...item, count };
  return { ...order, lines: [...order.lines, line], nextLineId: order.nextLineId + 1 };
}

/** Remove a line (for example a mis-scoop) from the open order. */
export function removeLine(order: ServingOrder, lineId: number): ServingOrder {
  assertOpen(order);
  if (!order.lines.some((line) => line.id === lineId)) {
    throw new Error(`Order ${order.number} has no line ${lineId}`);
  }
  return { ...order, lines: order.lines.filter((line) => line.id !== lineId) };
}

/** Close the open order. Nothing can be added or removed afterwards. */
export function closeOrder(order: ServingOrder): ServingOrder {
  assertOpen(order);
  return { ...order, status: "closed" };
}

/** Grams of the latest scoop of an ingredient in the order, or null if none. */
export function lastScoopGrams(order: ServingOrder | null, ingredientId: string): number | null {
  if (!order) return null;
  for (let i = order.lines.length - 1; i >= 0; i--) {
    const line = order.lines[i];
    if (line.kind === "scoop" && line.ingredientId === ingredientId) return line.grams;
  }
  return null;
}

/** Step a count picker by `delta`, kept within 1 to MAX_COUNT. */
export function stepCount(count: number, delta: number): number {
  const next = Math.round((Number.isFinite(count) ? count : 1) + (Number.isFinite(delta) ? delta : 0));
  return Math.min(MAX_COUNT, Math.max(1, next));
}

"use client";

import { useState } from "react";
import {
  addCountedItem,
  addScoop,
  closeOrder,
  isOpen,
  lastScoopGrams,
  removeLine,
  type ServingOrder,
  startOrder,
} from "@/lib/order";
import { type ScaleSource, SimulatedScale } from "@/lib/scale";
import type { CountedItem, ScoopedIngredient, Shop } from "@/lib/seed";
import CountedItemPicker from "./CountedItemPicker";
import OrderPanel from "./OrderPanel";
import PresenterControls from "./PresenterControls";
import ToolTile from "./ToolTile";
import styles from "./line.module.css";

export default function ServingLine({ shop }: { shop: Shop }) {
  // One simulated scale for the whole line. Screens read weights only through
  // ScaleSource; the presenter slider is the one demo-only control on it.
  const [simulatedScale] = useState(() => new SimulatedScale());
  const scale: ScaleSource = simulatedScale;
  const [bias, setBias] = useState(simulatedScale.getBias());
  const [order, setOrder] = useState<ServingOrder | null>(null);
  const open = isOpen(order);

  function handleBiasChange(next: number) {
    simulatedScale.setBias(next);
    setBias(simulatedScale.getBias());
  }

  async function handleScoop(ingredient: ScoopedIngredient) {
    const reading = await scale.readServing({
      id: ingredient.id,
      targetGrams: ingredient.targetGrams,
    });
    setOrder((current) =>
      isOpen(current)
        ? addScoop(current, {
            ingredientId: ingredient.id,
            name: ingredient.name,
            grams: reading.grams,
            takenAt: reading.takenAt,
          })
        : current,
    );
  }

  function handleAddItem(item: CountedItem, count: number) {
    setOrder((current) =>
      isOpen(current) ? addCountedItem(current, { itemId: item.id, name: item.name }, count) : current,
    );
  }

  function handleRemove(lineId: number) {
    setOrder((current) => (isOpen(current) ? removeLine(current, lineId) : current));
  }

  return (
    <div className={styles.screen}>
      <header className={styles.header}>
        <div>
          <p className={styles.brand}>{shop.name}</p>
          <h1 className={styles.title}>Serving line</h1>
        </div>
        <div className={styles.headerActions}>
          <span className={styles.orderStatus}>
            {order === null
              ? "No order open"
              : open
                ? `Order #${order.number} open`
                : `Order #${order.number} closed`}
          </span>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setOrder((current) => (isOpen(current) ? current : startOrder(current)))}
            disabled={open}
          >
            New order
          </button>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => setOrder((current) => (isOpen(current) ? closeOrder(current) : current))}
            disabled={!open}
          >
            Close order
          </button>
        </div>
      </header>

      <main className={styles.body}>
        <section className={styles.tools} aria-label="Serving tools">
          <div className={styles.tileGrid}>
            {shop.ingredients.map((ingredient) => (
              <ToolTile
                key={ingredient.id}
                ingredient={ingredient}
                lastGrams={lastScoopGrams(order, ingredient.id)}
                disabled={!open}
                onScoop={() => handleScoop(ingredient)}
              />
            ))}
          </div>
          <div className={styles.countedRow}>
            {shop.countedItems.map((item) => (
              <CountedItemPicker
                key={item.id}
                item={item}
                disabled={!open}
                onAdd={(count) => handleAddItem(item, count)}
              />
            ))}
          </div>
        </section>

        <aside className={styles.side}>
          <OrderPanel order={order} onRemove={handleRemove} />
          <PresenterControls bias={bias} onChange={handleBiasChange} />
        </aside>
      </main>
    </div>
  );
}

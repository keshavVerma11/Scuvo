import { isOpen, type ServingOrder } from "@/lib/order";
import styles from "./line.module.css";

interface OrderPanelProps {
  order: ServingOrder | null;
  onRemove: (lineId: number) => void;
}

export default function OrderPanel({ order, onRemove }: OrderPanelProps) {
  const open = isOpen(order);

  return (
    <section className={styles.orderPanel} aria-label="Order">
      <h2 className={styles.panelTitle}>
        {order === null ? "Order" : `Order #${order.number}${open ? "" : " (closed)"}`}
      </h2>
      {order === null ? (
        <p className={styles.empty}>Tap “New order” to start.</p>
      ) : order.lines.length === 0 ? (
        <p className={styles.empty}>
          {open ? "Nothing yet. Scoop or add an item." : "Closed with nothing on it."}
        </p>
      ) : (
        <ul className={styles.lines}>
          {order.lines.map((line) => (
            <li key={line.id} className={styles.line}>
              <span className={styles.lineName}>{line.name}</span>
              <span className={styles.lineAmount}>
                {line.kind === "scoop" ? `${line.grams} g` : `× ${line.count}`}
              </span>
              {open && (
                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => onRemove(line.id)}
                  aria-label={`Remove ${line.name}`}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

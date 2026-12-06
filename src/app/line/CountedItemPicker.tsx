import { useState } from "react";
import { MAX_COUNT, stepCount } from "@/lib/order";
import type { CountedItem } from "@/lib/seed";
import styles from "./line.module.css";

interface CountedItemPickerProps {
  item: CountedItem;
  disabled: boolean;
  onAdd: (count: number) => void;
}

export default function CountedItemPicker({ item, disabled, onAdd }: CountedItemPickerProps) {
  const [count, setCount] = useState(1);

  function handleAdd() {
    onAdd(count);
    setCount(1);
  }

  return (
    <div className={styles.counted}>
      <span className={styles.tileName}>{item.name}</span>
      <div className={styles.countedControls}>
        <div className={styles.stepper}>
          <button
            type="button"
            aria-label={`One fewer ${item.name}`}
            onClick={() => setCount((c) => stepCount(c, -1))}
            disabled={disabled || count <= 1}
          >
            −
          </button>
          <span className={styles.count} aria-live="polite">
            {count}
          </span>
          <button
            type="button"
            aria-label={`One more ${item.name}`}
            onClick={() => setCount((c) => stepCount(c, 1))}
            disabled={disabled || count >= MAX_COUNT}
          >
            +
          </button>
        </div>
        <button type="button" className={styles.addButton} onClick={handleAdd} disabled={disabled}>
          Add {count}
        </button>
      </div>
    </div>
  );
}

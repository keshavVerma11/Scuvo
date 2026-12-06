import { useState } from "react";
import { classifyPortion, type PortionStatus } from "@/lib/nutrition";
import type { ScoopedIngredient } from "@/lib/seed";
import styles from "./line.module.css";

const STATUS_LABEL: Record<PortionStatus, string> = {
  under: "Under",
  "on-target": "On target",
  over: "Over",
};

const TOOL_LABEL: Record<ScoopedIngredient["tool"], string> = {
  spoon: "Spoon",
  ladle: "Ladle",
  sauce: "Sauce spoon",
};

interface ToolTileProps {
  ingredient: ScoopedIngredient;
  lastGrams: number | null;
  disabled: boolean;
  onScoop: () => Promise<void>;
}

export default function ToolTile({ ingredient, lastGrams, disabled, onScoop }: ToolTileProps) {
  const [reading, setReading] = useState(false);
  const status = lastGrams === null ? null : classifyPortion(lastGrams, ingredient.targetGrams);

  async function handleClick() {
    setReading(true);
    try {
      await onScoop();
    } finally {
      setReading(false);
    }
  }

  return (
    <div className={styles.tile}>
      <div className={styles.tileHead}>
        <span className={styles.tileName}>{ingredient.name}</span>
        <span className={styles.tileMeta}>
          {TOOL_LABEL[ingredient.tool]} · target {ingredient.targetGrams} g
        </span>
      </div>
      <div className={styles.tileReading}>
        <span className={styles.grams}>{lastGrams === null ? "–" : `${lastGrams} g`}</span>
        {status && (
          <span className={`${styles.guide} ${styles[status]}`}>{STATUS_LABEL[status]}</span>
        )}
      </div>
      <button
        type="button"
        className={styles.scoopButton}
        onClick={handleClick}
        disabled={disabled || reading}
      >
        Scoop
      </button>
    </div>
  );
}

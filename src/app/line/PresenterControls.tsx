import { describeBias, MAX_BIAS } from "@/lib/scale";
import styles from "./line.module.css";

const PERCENT_RANGE = Math.round(MAX_BIAS * 100);

interface PresenterControlsProps {
  bias: number;
  onChange: (bias: number) => void;
}

/** Demo-only: nudges the simulated scale to under- or over-serve on purpose. */
export default function PresenterControls({ bias, onChange }: PresenterControlsProps) {
  return (
    <section className={styles.presenter} aria-label="Presenter controls">
      <label className={styles.presenterLabel} htmlFor="scale-bias">
        Presenter: simulated scale
      </label>
      <input
        id="scale-bias"
        type="range"
        min={-PERCENT_RANGE}
        max={PERCENT_RANGE}
        step={5}
        value={Math.round(bias * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className={styles.slider}
      />
      <div className={styles.sliderScale}>
        <span>Under-serve</span>
        <span>{describeBias(bias)}</span>
        <span>Over-serve</span>
      </div>
    </section>
  );
}

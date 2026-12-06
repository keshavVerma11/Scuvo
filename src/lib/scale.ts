/**
 * Weight readings for serving tools (CLAUDE.md rule 2).
 *
 * Screens only talk to `ScaleSource`. Today that is `SimulatedScale`; later a
 * Bluetooth scale can implement the same interface without touching screens.
 */

/** What a scale needs to know about the tool being used. */
export interface ScaleTool {
  id: string;
  /** Target portion for this tool's ingredient, in grams. */
  targetGrams: number;
}

/** One completed serving: grams that left the tool (loaded − after dump). */
export interface ScaleReading {
  toolId: string;
  grams: number;
  /** When the reading was taken (ms since epoch). */
  takenAt: number;
}

export interface ScaleSource {
  /** Wait for the next serving from `tool` and return the grams served. */
  readServing(tool: ScaleTool): Promise<ScaleReading>;
}

/** Largest bias the simulated scale accepts, as a fraction of the target (±50%). */
export const MAX_BIAS = 0.5;

export interface SimulatedScaleOptions {
  /**
   * Random spread around the (biased) target, as a fraction of the target.
   * 0.08 means a scoop lands within ±8% of the aim. Default 0.08.
   */
  spread?: number;
  /** Starting bias; see `setBias`. Default 0. */
  bias?: number;
  /** Random source returning [0, 1). Inject a fixed one in tests. */
  random?: () => number;
  /** Clock in ms since epoch. Inject a fixed one in tests. */
  now?: () => number;
}

function clampBias(bias: number): number {
  if (!Number.isFinite(bias)) return 0;
  return Math.min(MAX_BIAS, Math.max(-MAX_BIAS, bias));
}

/**
 * A pretend scale: each serving lands near the tool's target portion, with
 * some random spread and an optional bias the demo presenter controls
 * (e.g. a slider to over- or under-serve on purpose).
 */
export class SimulatedScale implements ScaleSource {
  private bias: number;
  private readonly spread: number;
  private readonly random: () => number;
  private readonly now: () => number;

  constructor(options: SimulatedScaleOptions = {}) {
    this.spread = Math.max(0, options.spread ?? 0.08);
    this.bias = clampBias(options.bias ?? 0);
    this.random = options.random ?? Math.random;
    this.now = options.now ?? Date.now;
  }

  /**
   * Over/under-serving as a fraction of the target, clamped to ±MAX_BIAS.
   * 0.2 aims 20% over the target; -0.2 aims 20% under.
   */
  setBias(bias: number): void {
    this.bias = clampBias(bias);
  }

  getBias(): number {
    return this.bias;
  }

  async readServing(tool: ScaleTool): Promise<ScaleReading> {
    // Uniform noise in [-spread, +spread).
    const noise = (this.random() * 2 - 1) * this.spread;
    const grams = Math.max(
      0,
      Math.round(tool.targetGrams * (1 + this.bias + noise)),
    );
    return { toolId: tool.id, grams, takenAt: this.now() };
  }
}

/**
 * Plain-language label for a simulated-scale bias, for the presenter slider.
 * 0.2 → "Aiming 20% over target"; -0.1 → "Aiming 10% under target".
 */
export function describeBias(bias: number): string {
  const percent = Math.round(clampBias(bias) * 100);
  if (percent === 0) return "Aiming at target";
  return `Aiming ${Math.abs(percent)}% ${percent > 0 ? "over" : "under"} target`;
}

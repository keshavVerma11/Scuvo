import { describe, expect, it } from "vitest";
import { describeBias, MAX_BIAS, type ScaleSource, SimulatedScale } from "./scale";

const chickenTool = { id: "chicken", targetGrams: 120 };

describe("SimulatedScale", () => {
  it("returns the target when the random noise is centred and there is no bias", async () => {
    const scale = new SimulatedScale({ random: () => 0.5, now: () => 1000 });
    await expect(scale.readServing(chickenTool)).resolves.toEqual({
      toolId: "chicken",
      grams: 120,
      takenAt: 1000,
    });
  });

  it("stays within the spread of the target", async () => {
    const scale = new SimulatedScale({ spread: 0.1 });
    for (let i = 0; i < 200; i++) {
      const { grams } = await scale.readServing(chickenTool);
      expect(grams).toBeGreaterThanOrEqual(108);
      expect(grams).toBeLessThanOrEqual(132);
      expect(Number.isInteger(grams)).toBe(true);
    }
  });

  it("over-serves with a positive bias and under-serves with a negative one", async () => {
    const scale = new SimulatedScale({ random: () => 0.5 });
    scale.setBias(0.25);
    expect((await scale.readServing(chickenTool)).grams).toBe(150);
    scale.setBias(-0.25);
    expect((await scale.readServing(chickenTool)).grams).toBe(90);
  });

  it("clamps the bias to ±MAX_BIAS", () => {
    const scale = new SimulatedScale();
    scale.setBias(5);
    expect(scale.getBias()).toBe(MAX_BIAS);
    scale.setBias(-5);
    expect(scale.getBias()).toBe(-MAX_BIAS);
    scale.setBias(Number.NaN);
    expect(scale.getBias()).toBe(0);
  });

  it("can be used through the ScaleSource interface", async () => {
    const source: ScaleSource = new SimulatedScale({ random: () => 0.5 });
    expect((await source.readServing({ id: "rice", targetGrams: 150 })).grams).toBe(150);
  });
});

describe("describeBias", () => {
  it("describes no bias, over and under", () => {
    expect(describeBias(0)).toBe("Aiming at target");
    expect(describeBias(0.2)).toBe("Aiming 20% over target");
    expect(describeBias(-0.15)).toBe("Aiming 15% under target");
  });

  it("rounds to whole percents and clamps to ±MAX_BIAS", () => {
    expect(describeBias(0.004)).toBe("Aiming at target");
    expect(describeBias(3)).toBe("Aiming 50% over target");
    expect(describeBias(-3)).toBe("Aiming 50% under target");
  });

  it("treats invalid input as no bias", () => {
    expect(describeBias(Number.NaN)).toBe("Aiming at target");
  });
});

import { describe, it, expect } from "vitest";
import { calculateProgress } from "./matchUtils";

describe("matchUtils", () => {
  describe("calculateProgress", () => {
    it("should return undefined for null status", () => {
      expect(calculateProgress(null)).toBeUndefined();
    });

    it("should return undefined for empty string", () => {
      expect(calculateProgress("")).toBeUndefined();
    });

    it("should return undefined for non-numeric status", () => {
      expect(calculateProgress("HT")).toBeUndefined();
      expect(calculateProgress("FT")).toBeUndefined();
      expect(calculateProgress("LIVE")).toBeUndefined();
    });

    it("should calculate progress for valid minute format", () => {
      expect(calculateProgress("45'")).toBeCloseTo(50, 1);
      expect(calculateProgress("90'")).toBe(100);
      expect(calculateProgress("0'")).toBe(0);
    });

    it("should calculate progress without apostrophe", () => {
      expect(calculateProgress("45")).toBeCloseTo(50, 1);
      expect(calculateProgress("30")).toBeCloseTo(33.33, 1);
      expect(calculateProgress("60")).toBeCloseTo(66.67, 1);
    });

    it("should cap progress at 100%", () => {
      expect(calculateProgress("95'")).toBe(100);
      expect(calculateProgress("120'")).toBe(100);
      expect(calculateProgress("150")).toBe(100);
    });

    it("should handle early minutes correctly", () => {
      expect(calculateProgress("1'")).toBeCloseTo(1.11, 1);
      expect(calculateProgress("5")).toBeCloseTo(5.56, 1);
    });

    it("should handle mid-game minutes correctly", () => {
      expect(calculateProgress("45'")).toBeCloseTo(50, 1);
      expect(calculateProgress("70")).toBeCloseTo(77.78, 1);
    });
  });
});

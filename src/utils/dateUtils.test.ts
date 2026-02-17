import { describe, it, expect } from "vitest";
import { getDaySuffix, formatMatchDate } from "./dateUtils";

describe("dateUtils", () => {
  describe("getDaySuffix", () => {
    it("should return 'st' for 1, 21, 31", () => {
      expect(getDaySuffix(1)).toBe("st");
      expect(getDaySuffix(21)).toBe("st");
      expect(getDaySuffix(31)).toBe("st");
    });

    it("should return 'nd' for 2, 22", () => {
      expect(getDaySuffix(2)).toBe("nd");
      expect(getDaySuffix(22)).toBe("nd");
    });

    it("should return 'rd' for 3, 23", () => {
      expect(getDaySuffix(3)).toBe("rd");
      expect(getDaySuffix(23)).toBe("rd");
    });

    it("should return 'th' for 4-20", () => {
      expect(getDaySuffix(4)).toBe("th");
      expect(getDaySuffix(11)).toBe("th");
      expect(getDaySuffix(12)).toBe("th");
      expect(getDaySuffix(13)).toBe("th");
      expect(getDaySuffix(20)).toBe("th");
    });

    it("should return 'th' for 24-30", () => {
      expect(getDaySuffix(24)).toBe("th");
      expect(getDaySuffix(25)).toBe("th");
      expect(getDaySuffix(30)).toBe("th");
    });
  });

  describe("formatMatchDate", () => {
    it("should format timestamp correctly", () => {
      // January 15, 2024 at 14:30:00
      const timestamp = 1705328400;
      const result = formatMatchDate(timestamp);
      expect(result).toMatch(/JAN 15(st|nd|rd|th) \d{2}:\d{2}/);
      expect(result).toContain("JAN");
      expect(result).toContain("15th");
    });

    it("should format date with correct suffix", () => {
      // March 1, 2024 at 10:00:00
      const timestamp = 1709287200;
      const result = formatMatchDate(timestamp);
      expect(result).toContain("1st");
    });

    it("should format date with correct time padding", () => {
      // Date with single digit hour/minute
      const timestamp = 1705294800; // Jan 15, 2024 at 05:00:00
      const result = formatMatchDate(timestamp);
      expect(result).toMatch(/\d{2}:\d{2}$/); // Should have padded time
    });

    it("should uppercase month names", () => {
      const timestamp = 1705328400;
      const result = formatMatchDate(timestamp);
      expect(result).toMatch(/^[A-Z]{3}/); // First 3 chars should be uppercase
    });
  });
});

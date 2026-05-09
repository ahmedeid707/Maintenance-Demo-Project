// ─── Unit Tests: mathUtils ─────────────────────────────────────────────────
const { add, divide, factorial } = require("./mathUtils");

describe("mathUtils", () => {
  // ── add ──────────────────────────────────────────────────────────────────
  describe("add()", () => {
    test("adds two positive integers", () => {
      expect(add(3, 4)).toBe(7);
    });

    test("adds negative numbers", () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test("adds floats", () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    test("adding zero returns the other number", () => {
      expect(add(42, 0)).toBe(42);
    });

    test("throws TypeError when arguments are not numbers", () => {
      expect(() => add("3", 4)).toThrow(TypeError);
      expect(() => add(3, null)).toThrow(TypeError);
    });
  });

  // ── divide ────────────────────────────────────────────────────────────────
  describe("divide()", () => {
    test("divides correctly", () => {
      expect(divide(10, 2)).toBe(5);
    });

    test("returns a float result", () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    test("throws on division by zero", () => {
      expect(() => divide(10, 0)).toThrow("Division by zero");
    });

    test("throws TypeError for non-number arguments", () => {
      expect(() => divide("10", 2)).toThrow(TypeError);
    });
  });

  // ── factorial ─────────────────────────────────────────────────────────────
  describe("factorial()", () => {
    test("0! = 1", () => expect(factorial(0)).toBe(1));
    test("1! = 1", () => expect(factorial(1)).toBe(1));
    test("5! = 120", () => expect(factorial(5)).toBe(120));
    test("10! = 3628800", () => expect(factorial(10)).toBe(3628800));

    test("throws for negative numbers", () => {
      expect(() => factorial(-1)).toThrow(RangeError);
    });

    test("throws for non-integers", () => {
      expect(() => factorial(3.5)).toThrow(RangeError);
    });
  });
});

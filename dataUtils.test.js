// ─── Unit Tests: stringUtils & arrayUtils ─────────────────────────────────
const { isPalindrome, countChar } = require("./stringUtils");
const { unique, sum } = require("./arrayUtils");

// ════════════════════════════════════════════════════════════════════════════
//  STRING UTILS
// ════════════════════════════════════════════════════════════════════════════
describe("stringUtils", () => {

  describe("isPalindrome()", () => {
    test("'racecar' is a palindrome", () => {
      expect(isPalindrome("racecar")).toBe(true);
    });

    test("case-insensitive check", () => {
      expect(isPalindrome("Racecar")).toBe(true);
    });

    test("ignores spaces", () => {
      expect(isPalindrome("a man a plan a canal panama")).toBe(true);
    });

    test("'hello' is not a palindrome", () => {
      expect(isPalindrome("hello")).toBe(false);
    });

    test("single character is a palindrome", () => {
      expect(isPalindrome("a")).toBe(true);
    });

    test("throws TypeError for non-string", () => {
      expect(() => isPalindrome(123)).toThrow(TypeError);
    });
  });

  describe("countChar()", () => {
    test("counts occurrences correctly", () => {
      expect(countChar("banana", "a")).toBe(3);
    });

    test("returns 0 when char not found", () => {
      expect(countChar("hello", "z")).toBe(0);
    });

    test("throws RangeError for multi-char second arg", () => {
      expect(() => countChar("hello", "he")).toThrow(RangeError);
    });

    test("throws TypeError for non-string first arg", () => {
      expect(() => countChar(123, "a")).toThrow(TypeError);
    });
  });
});

// ════════════════════════════════════════════════════════════════════════════
//  ARRAY UTILS
// ════════════════════════════════════════════════════════════════════════════
describe("arrayUtils", () => {
  describe("unique()", () => {
    test("removes duplicate primitives", () => {
      expect(unique([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
    });

    test("preserves order", () => {
      expect(unique([3, 1, 2, 1, 3])).toEqual([3, 1, 2]);
    });

    test("returns empty array for empty input", () => {
      expect(unique([])).toEqual([]);
    });

    test("works with strings", () => {
      expect(unique(["a", "b", "a"])).toEqual(["a", "b"]);
    });

    test("throws TypeError for non-array", () => {
      expect(() => unique("abc")).toThrow(TypeError);
    });
  });

  describe("sum()", () => {
    test("sums a list of numbers", () => {
      expect(sum([1, 2, 3, 4])).toBe(10);
    });

    test("returns 0 for empty array", () => {
      expect(sum([])).toBe(0);
    });

    test("handles negative numbers", () => {
      expect(sum([-1, -2, 3])).toBe(0);
    });

    test("throws TypeError when array contains non-numbers", () => {
      expect(() => sum([1, "two", 3])).toThrow(TypeError);
    });
  });
});

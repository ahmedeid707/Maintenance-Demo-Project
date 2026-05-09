// ─── Math & Number Utilities ───────────────────────────────────────────────

/**
 * Add two numbers together.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a + b;
}

/**
 * Divide a by b. Throws on division by zero.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

/**
 * Return the factorial of n (non-negative integer).
 * @param {number} n
 * @returns {number}
 */
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n must be a non-negative integer");
  }
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

module.exports = { add, divide, factorial };

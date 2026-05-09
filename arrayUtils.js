// ─── Array Utilities ──────────────────────────────────────────────────────

/**
 * Return the unique elements of an array, preserving order.
 * @param {Array} arr
 * @returns {Array}
 */
function unique(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  return [...new Set(arr)];
}

/**
 * Return the sum of all numbers in an array.
 * @param {number[]} arr
 * @returns {number}
 */
function sum(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Expected an array");
  if (arr.length === 0) return 0;
  return arr.reduce((acc, val) => {
    if (typeof val !== "number") throw new TypeError("Array must contain only numbers");
    return acc + val;
  }, 0);
}

module.exports = { unique, sum };

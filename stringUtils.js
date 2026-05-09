// ─── String Utilities ─────────────────────────────────────────────────────

/**
 * Return true if str is a palindrome (case-insensitive, ignores spaces).
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  if (typeof str !== "string") throw new TypeError("Expected a string");
  const cleaned = str.toLowerCase().replace(/\s/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

/**
 * Count how many times `char` appears in `str`.
 * @param {string} str
 * @param {string} char
 * @returns {number}
 */
function countChar(str, char) {
  if (typeof str !== "string" || typeof char !== "string") {
    throw new TypeError("Both arguments must be strings");
  }
  if (char.length !== 1) throw new RangeError("char must be a single character");
  return str.split(char).length - 1;
}

module.exports = {isPalindrome, countChar };

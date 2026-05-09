// ─── Order Service (Integration Layer) ───────────────────────────────────
const { sum } = require("./arrayUtils");
const { getUserById } = require("./userService");

/**
 * Calculate the total price of an order, applying a discount if the user
 * has the "premium" role.
 *
 * @param {number} userId
 * @param {{ name: string, price: number }[]} items
 * @returns {Promise<{ user: Object, items: Array, subtotal: number, discount: number, total: number }>}
 */
async function calculateOrder(userId, items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Order must contain at least one item");
  }

  const user = await getUserById(userId);

  const prices = items.map((item) => {
    if (typeof item.price !== "number" || item.price < 0) {
      throw new Error(`Invalid price for item "${item.name}"`);
    }
    return item.price;
  });

  const subtotal = sum(prices);
  const discount = user.role === "premium" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return { user, items, subtotal, discount, total };
}

/**
 * Apply a coupon code to a total. Returns the discounted total.
 * @param {number} total
 * @param {string} coupon
 * @returns {number}
 */
function applyCoupon(total, coupon) {
  const coupons = { SAVE10: 0.1, SAVE20: 0.2, HALFOFF: 0.5 };
  if (!coupons[coupon]) throw new Error(`Unknown coupon: ${coupon}`);
  return total * (1 - coupons[coupon]);
}

module.exports = { calculateOrder, applyCoupon };

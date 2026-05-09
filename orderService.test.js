// ─── Integration Tests: orderService ─────────────────────────────────────
// orderService combines userService + arrayUtils.sum — we mock only the DB
// layer so the real business-logic functions run together.
jest.mock("./db");

const db = require("./db");
const { calculateOrder, applyCoupon } = require("./orderService");

beforeEach(() => jest.clearAllMocks());

const STANDARD_USER  = { id: 1, name: "Alice", email: "a@a.com", role: "user" };
const PREMIUM_USER   = { id: 2, name: "Bob",   email: "b@b.com", role: "premium" };

const ITEMS = [
  { name: "Widget",  price: 20 },
  { name: "Gadget",  price: 30 },
  { name: "Doohickey", price: 50 },
];

describe("orderService — integration tests", () => {
  describe("calculateOrder()", () => {
    test("calculates subtotal correctly for a standard user", async () => {
      db.findById.mockResolvedValue(STANDARD_USER);

      const order = await calculateOrder(1, ITEMS);

      expect(order.subtotal).toBe(100);
      expect(order.discount).toBe(0);
      expect(order.total).toBe(100);
      expect(order.user).toEqual(STANDARD_USER);
      expect(order.items).toHaveLength(3);
    });

    test("applies 10% discount for premium users", async () => {
      db.findById.mockResolvedValue(PREMIUM_USER);

      const order = await calculateOrder(2, ITEMS);

      expect(order.subtotal).toBe(100);
      expect(order.discount).toBe(10);
      expect(order.total).toBe(90);
    });

    test("rejects when items array is empty", async () => {
      db.findById.mockResolvedValue(STANDARD_USER);

      await expect(calculateOrder(1, [])).rejects.toThrow(
        "Order must contain at least one item"
      );
    });

    test("rejects when items is not an array", async () => {
      await expect(calculateOrder(1, null)).rejects.toThrow(
        "Order must contain at least one item"
      );
    });

    test("rejects when an item has an invalid price", async () => {
      db.findById.mockResolvedValue(STANDARD_USER);

      const badItems = [{ name: "Broken", price: -5 }];

      await expect(calculateOrder(1, badItems)).rejects.toThrow(
        'Invalid price for item "Broken"'
      );
    });

    test("rejects when user does not exist", async () => {
      db.findById.mockResolvedValue(null);

      await expect(calculateOrder(99, ITEMS)).rejects.toThrow("User 99 not found");
    });

    test("calls db.findById exactly once per order", async () => {
      db.findById.mockResolvedValue(STANDARD_USER);
      await calculateOrder(1, ITEMS);
      expect(db.findById).toHaveBeenCalledTimes(1);
    });
  });

  describe("applyCoupon()", () => {
    test("SAVE10 gives 10% off", () => {
      expect(applyCoupon(100, "SAVE10")).toBeCloseTo(90);
    });

    test("SAVE20 gives 20% off", () => {
      expect(applyCoupon(100, "SAVE20")).toBeCloseTo(80);
    });

    test("HALFOFF gives 50% off", () => {
      expect(applyCoupon(200, "HALFOFF")).toBeCloseTo(100);
    });

    test("throws for unknown coupon", () => {
      expect(() => applyCoupon(100, "INVALID")).toThrow("Unknown coupon: INVALID");
    });

    test("integration: coupon applied to calculateOrder total", async () => {
      db.findById.mockResolvedValue(STANDARD_USER);
      const { total } = await calculateOrder(1, ITEMS);
      const discounted = applyCoupon(total, "SAVE10");
      expect(discounted).toBeCloseTo(90);
    });
  });
});

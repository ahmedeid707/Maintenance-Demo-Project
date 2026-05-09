// ─── Async & Mock Tests: userService ─────────────────────────────────────
// jest.mock replaces the entire ./db module with auto-mocked functions.
jest.mock("./db");

const db = require("./db");
const { getUserById, createUser, updateUser, deleteUser } = require("./userService");

const MOCK_USER = { id: 1, name: "mohamed", email: "mohamed.selem@gmail.com", role: "tester" };

// Reset all mocks before each test so state doesn't bleed between tests.
beforeEach(() => {
  jest.clearAllMocks();
});

// ════════════════════════════════════════════════════════════════════════════
//  ASYNC + MODULE MOCK
// ════════════════════════════════════════════════════════════════════════════
describe("userService — async & module mocking", () => {
  describe("getUserById()", () => {
    test("resolves with user when found", async () => {
      db.findById.mockResolvedValue(MOCK_USER);

      const user = await getUserById(1);

      expect(user).toEqual(MOCK_USER);
      expect(db.findById).toHaveBeenCalledWith(1);
      expect(db.findById).toHaveBeenCalledTimes(1);
    });

    test("rejects with 'not found' error when user is missing", async () => {
      db.findById.mockResolvedValue(null);

      await expect(getUserById(99)).rejects.toThrow("User 99 not found");
    });

    test("throws TypeError for invalid id", async () => {
      await expect(getUserById("abc")).rejects.toThrow(TypeError);
      expect(db.findById).not.toHaveBeenCalled();
    });

    test("propagates db errors", async () => {
      db.findById.mockRejectedValue(new Error("DB connection lost"));

      await expect(getUserById(1)).rejects.toThrow("DB connection lost");
    });
  });

  describe("createUser()", () => {
    test("creates a user and returns it with an id", async () => {
      db.insert.mockResolvedValue(undefined);

      const user = await createUser({ name: "Bob", email: "bob@example.com" });

      expect(user).toMatchObject({ name: "Bob", email: "bob@example.com", role: "user" });
      expect(user.id).toBeDefined();
      expect(db.insert).toHaveBeenCalledTimes(1);
    });

    test("applies default role 'user'", async () => {
      db.insert.mockResolvedValue(undefined);
      const user = await createUser({ name: "Carol", email: "carol@example.com" });
      expect(user.role).toBe("user");
    });

    test("throws when name is missing", async () => {
      await expect(createUser({ email: "x@x.com" })).rejects.toThrow(
        "name and email are required"
      );
    });

    test("throws for invalid email format", async () => {
      await expect(createUser({ name: "Dave", email: "not-an-email" })).rejects.toThrow(
        "Invalid email format"
      );
    });
  });

  describe("updateUser()", () => {
    test("merges updates and returns updated user", async () => {
      db.findById.mockResolvedValue(MOCK_USER);
      db.update.mockResolvedValue(undefined);

      const result = await updateUser(1, { role: "premium" });

      expect(result).toMatchObject({ id: 1, name: "mohamed", role: "premium" });
      expect(db.update).toHaveBeenCalledWith(1, expect.objectContaining({ role: "premium" }));
    });

    test("rejects if user not found", async () => {
      db.findById.mockResolvedValue(null);

      await expect(updateUser(999, { name: "Ghost" })).rejects.toThrow("User 999 not found");
      expect(db.update).not.toHaveBeenCalled();
    });
  });

  describe("deleteUser()", () => {
    test("deletes user and returns { deleted: true }", async () => {
      db.findById.mockResolvedValue(MOCK_USER);
      db.remove.mockResolvedValue(undefined);

      const result = await deleteUser(1);

      expect(result).toEqual({ deleted: true });
      expect(db.remove).toHaveBeenCalledWith(1);
    });

    test("rejects if user does not exist", async () => {
      db.findById.mockResolvedValue(null);

      await expect(deleteUser(42)).rejects.toThrow("User 42 not found");
      expect(db.remove).not.toHaveBeenCalled();
    });
  });
});

// ════════════════════════════════════════════════════════════════════════════
//  FUNCTION-LEVEL MOCKING (jest.fn)
// ════════════════════════════════════════════════════════════════════════════
describe("jest.fn() — manual function mocks", () => {
  test("tracks calls, arguments, and return values", async () => {
    const mockFn = jest.fn().mockReturnValue(42);

    const result = mockFn("hello", "world");

    expect(mockFn).toHaveBeenCalledTimes(1);
    expect(mockFn).toHaveBeenCalledWith("hello", "world");
    expect(result).toBe(42);
  });

  test("mockImplementation can replace behaviour", () => {
    const greet = jest.fn().mockImplementation((name) => `Hi, ${name}!`);
    expect(greet("Alice")).toBe("Hi, Alice!");
    expect(greet).toHaveBeenCalledWith("Alice");
  });

  test("mockResolvedValue simulates async functions", async () => {
    const asyncFetch = jest.fn().mockResolvedValue({ data: "payload" });
    const result = await asyncFetch();
    expect(result).toEqual({ data: "payload" });
  });

  test("mockRejectedValue simulates async errors", async () => {
    const failingFetch = jest.fn().mockRejectedValue(new Error("Network error"));
    await expect(failingFetch()).rejects.toThrow("Network error");
  });
});

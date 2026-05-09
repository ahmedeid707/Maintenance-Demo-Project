// ─── User Service (Async) ─────────────────────────────────────────────────
const db = require("./db");

/**
 * Fetch a user by ID from the database.
 * @param {number} id
 * @returns {Promise<Object>}
 */
async function getUserById(id) {
  if (!id || typeof id !== "number") {
    throw new TypeError("id must be a positive number");
  }
  const user = await db.findById(id);
  if (!user) throw new Error(`User ${id} not found`);
  return user;
}

/**
 * Create a new user. Returns the created user with an auto-assigned id.
 * @param {{ name: string, email: string, role?: string }} data
 * @returns {Promise<Object>}
 */
async function createUser(data) {
  if (!data.name || !data.email) {
    throw new Error("name and email are required");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error("Invalid email format");
  }
  const newUser = { id: Date.now(), role: "user", ...data };
  await db.insert(newUser);
  return newUser;
}

/**
 * Update an existing user.
 * @param {number} id
 * @param {Object} updates
 * @returns {Promise<Object>}
 */
async function updateUser(id, updates) {
  const existing = await getUserById(id);
  const updated = { ...existing, ...updates, id };
  await db.update(id, updated);
  return updated;
}

/**
 * Delete a user by ID.
 * @param {number} id
 * @returns {Promise<{ deleted: boolean }>}
 */
async function deleteUser(id) {
  await getUserById(id); // throws if not found
  await db.remove(id);
  return { deleted: true };
}

module.exports = { getUserById, createUser, updateUser, deleteUser };

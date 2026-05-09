// ─── Database Abstraction (stub — will be mocked in tests) ────────────────
const store = new Map();

async function findById(id) {
  return store.get(id) || null;
}

async function insert(record) {
  store.set(record.id, record);
  return record;
}

async function update(id, record) {
  if (!store.has(id)) throw new Error("Record not found");
  store.set(id, record);
  return record;
}

async function remove(id) {
  store.delete(id);
}

module.exports = { findById, insert, update, remove };

const User = require("../models/user");

// In-memory store simulating a database
const users = new Map();
let nextId = 1;

const userRepository = {
  findAll() {
    return Array.from(users.values());
  },

  findById(id) {
    return users.get(id) || null;
  },

  findByEmail(email) {
    return Array.from(users.values()).find((u) => u.email === email) || null;
  },

  save(data) {
    const user = new User({ id: nextId++, ...data });
    users.set(user.id, user);
    return user;
  },

  deleteById(id) {
    return users.delete(id);
  },

  // Test helper — resets store between tests
  _reset() {
    users.clear();
    nextId = 1;
  },
};

module.exports = userRepository;

const userRepository = require("../repositories/userRepository");

const userService = {
  getAllUsers() {
    return userRepository.findAll();
  },

  getUserById(id) {
    const user = userRepository.findById(id);
    if (!user) throw new Error(`User with id ${id} not found`);
    return user;
  },

  createUser({ name, email }) {
    if (!name || !email) throw new Error("name and email are required");
    return userRepository.save({ name, email });
  },

  deleteUser(id) {
    const deleted = userRepository.deleteById(id);
    if (!deleted) throw new Error(`User with id ${id} not found`);
    return { deleted: true };
  },
};

module.exports = userService;

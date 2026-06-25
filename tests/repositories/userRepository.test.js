const userRepository = require("../../src/repositories/userRepository");

beforeEach(() => userRepository._reset());

describe("userRepository", () => {
  test("saves and retrieves a user by id", () => {
    const saved = userRepository.save({ name: "Alice", email: "alice@example.com" });
    expect(saved.id).toBe(1);
    expect(userRepository.findById(1)).toEqual(saved);
  });

  test("findAll returns all saved users", () => {
    userRepository.save({ name: "Alice", email: "alice@example.com" });
    userRepository.save({ name: "Bob", email: "bob@example.com" });
    expect(userRepository.findAll()).toHaveLength(2);
  });

  test("findByEmail returns matching user", () => {
    userRepository.save({ name: "Alice", email: "alice@example.com" });
    const found = userRepository.findByEmail("alice@example.com");
    expect(found.name).toBe("Alice");
  });

  test("findByEmail returns null when not found", () => {
    expect(userRepository.findByEmail("nobody@example.com")).toBeNull();
  });

  test("findById returns null for missing id", () => {
    expect(userRepository.findById(999)).toBeNull();
  });

  test("deleteById removes the user", () => {
    userRepository.save({ name: "Alice", email: "alice@example.com" });
    expect(userRepository.deleteById(1)).toBe(true);
    expect(userRepository.findById(1)).toBeNull();
  });

  test("deleteById returns false for missing id", () => {
    expect(userRepository.deleteById(999)).toBe(false);
  });
});

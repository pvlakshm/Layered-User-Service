const userRepository = require("../../src/repositories/userRepository");
const userService = require("../../src/services/userService");

beforeEach(() => userRepository._reset());

describe("userService", () => {
  test("createUser saves and returns a user", () => {
    const user = userService.createUser({ name: "Alice", email: "alice@example.com" });
    expect(user.name).toBe("Alice");
    expect(user.email).toBe("alice@example.com");
    expect(user.id).toBeDefined();
  });

  test("createUser throws when name is missing", () => {
    expect(() => userService.createUser({ email: "alice@example.com" })).toThrow(
      "name and email are required"
    );
  });

  test("createUser throws when email is missing", () => {
    expect(() => userService.createUser({ name: "Alice" })).toThrow(
      "name and email are required"
    );
  });

  test("getAllUsers returns all users", () => {
    userService.createUser({ name: "Alice", email: "alice@example.com" });
    userService.createUser({ name: "Bob", email: "bob@example.com" });
    expect(userService.getAllUsers()).toHaveLength(2);
  });

  test("getUserById returns the correct user", () => {
    const created = userService.createUser({ name: "Alice", email: "alice@example.com" });
    const found = userService.getUserById(created.id);
    expect(found).toEqual(created);
  });

  test("getUserById throws for missing id", () => {
    expect(() => userService.getUserById(999)).toThrow("User with id 999 not found");
  });

  test("deleteUser removes the user", () => {
    const created = userService.createUser({ name: "Alice", email: "alice@example.com" });
    const result = userService.deleteUser(created.id);
    expect(result).toEqual({ deleted: true });
    expect(() => userService.getUserById(created.id)).toThrow();
  });

  test("deleteUser throws for missing id", () => {
    expect(() => userService.deleteUser(999)).toThrow("User with id 999 not found");
  });
});

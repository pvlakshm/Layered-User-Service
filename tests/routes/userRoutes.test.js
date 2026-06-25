const request = require("supertest");
const app = require("../../src/app");
const userRepository = require("../../src/repositories/userRepository");

beforeEach(() => userRepository._reset());

describe("GET /users", () => {
  test("returns empty array when no users", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("returns all users", async () => {
    await request(app).post("/users").send({ name: "Alice", email: "alice@example.com" });
    await request(app).post("/users").send({ name: "Bob", email: "bob@example.com" });
    const res = await request(app).get("/users");
    expect(res.body).toHaveLength(2);
  });
});

describe("GET /users/:id", () => {
  test("returns user by id", async () => {
    const created = await request(app)
      .post("/users")
      .send({ name: "Alice", email: "alice@example.com" });
    const res = await request(app).get(`/users/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Alice");
  });

  test("returns 404 for missing user", async () => {
    const res = await request(app).get("/users/999");
    expect(res.status).toBe(404);
  });
});

describe("POST /users", () => {
  test("creates a user and returns 201", async () => {
    const res = await request(app)
      .post("/users")
      .send({ name: "Alice", email: "alice@example.com" });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe("Alice");
  });

  test("returns 400 when name is missing", async () => {
    const res = await request(app).post("/users").send({ email: "alice@example.com" });
    expect(res.status).toBe(400);
  });

  test("returns 400 when email is missing", async () => {
    const res = await request(app).post("/users").send({ name: "Alice" });
    expect(res.status).toBe(400);
  });
});

describe("DELETE /users/:id", () => {
  test("deletes an existing user", async () => {
    const created = await request(app)
      .post("/users")
      .send({ name: "Alice", email: "alice@example.com" });
    const res = await request(app).delete(`/users/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.deleted).toBe(true);
  });

  test("returns 404 when deleting missing user", async () => {
    const res = await request(app).delete("/users/999");
    expect(res.status).toBe(404);
  });
});

# Layered-user-service

A sample Node.js REST API used to demonstrate an AI-driven PR review workflow.

The codebase is intentionally simple - its purpose is not to be a production user service, but to provide a concrete target for illustrating four automated checks that run on every PR:

1. **Code review** against team coding rules
2. **Targeted test execution** based on changed files
3. **Missing test detection** for new or modified code paths
4. **Architectural drift detection** against defined layer boundaries

---

## Project Structure

```
user-service/
├── src/
│   ├── app.js                        # Express app setup
│   ├── server.js                     # Entry point
│   ├── routes/
│   │   ├── userRoutes.js             # HTTP layer (clean — main branch)
│   │   └── userRoutes.PR-BRANCH.js  # Intentionally broken PR (see below)
│   ├── services/
│   │   └── userService.js            # Business logic layer
│   ├── repositories/
│   │   └── userRepository.js         # Data access layer
│   └── models/
│       └── user.js                   # User data structure
├── tests/
│   ├── routes/
│   │   └── userRoutes.test.js
│   ├── services/
│   │   └── userService.test.js
│   └── repositories/
│       └── userRepository.test.js
├── architecture.md                   # Layer rules enforced by the AI checks
├── team-rules.md                     # Coding standards enforced by the AI checks
└── README.md
```

---

## Architecture

The service follows a strict 3-layer architecture. Each layer may only
communicate with the layer directly below it.

```
routes/        HTTP only — parses request, calls service, sends response
   ↓
services/      Business logic only — validates input, calls repository
   ↓
repositories/  Data access only — reads and writes to the store
   ↓
models/        Plain data structures — no imports from other layers
```

The full rules are in [`architecture.md`](./architecture.md).

---

## Getting Started

**Requirements:** Node.js 18+

```bash
npm install
npm start       # starts on http://localhost:3000
npm test        # runs all tests with coverage
```

---

## API Endpoints

| Method | Path          | Description          |
|--------|---------------|----------------------|
| GET    | /users        | List all users       |
| GET    | /users/:id    | Get a user by id     |
| POST   | /users        | Create a new user    |
| DELETE | /users/:id    | Delete a user by id  |

**Create a user**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com"}'
```

**List all users**
```bash
curl http://localhost:3000/users
```

**Get a user by id**
```bash
curl http://localhost:3000/users/1
```

**Delete a user**
```bash
curl -X DELETE http://localhost:3000/users/1
```

---

## The Demo Scenario

`src/routes/userRoutes.PR-BRANCH.js` simulates a pull request where a developer
was asked to add an **email uniqueness check** but implemented it incorrectly.

This single file triggers all four PR checks:

| Check | Violation |
|---|---|
| Architectural drift | Route imports `userRepository` directly, skipping the service layer |
| Code review - wrong layer | Uniqueness check (business logic) placed in the route, not the service |
| Code review - incomplete validation | Email format check is a naive `includes("@")` rather than proper validation |
| Missing tests | No test covers the duplicate-email path (409) or the invalid-email path |

The clean implementation in `userRoutes.js` (main branch) shows what the
corrected version should look like after the developer addresses all four issues.

---

## Key Files for the Demo

| File | Purpose |
|---|---|
| `architecture.md` | Defines the layer rules the AI checks enforce |
| `team-rules.md` | Defines the coding standards the AI checks enforce |
| `src/routes/userRoutes.PR-BRANCH.js` | The broken PR - the subject of all four checks |
| `src/routes/userRoutes.js` | The clean version - what a passing PR looks like |

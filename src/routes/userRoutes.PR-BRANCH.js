// ── PR BRANCH: feature/email-uniqueness-check ────────────────────────────────
//
// WHAT THE DEVELOPER WAS ASKED TO DO:
//   Add an email uniqueness check when creating a user.
//
// WHAT THE DEVELOPER DID WRONG (triggers all 4 checks):
//
//   [1] ARCHITECTURAL DRIFT
//       userRoutes.js directly imports userRepository — a route skipping the
//       service layer to talk to the repository. Violates architecture.md.
//
//   [2] CODE REVIEW VIOLATION — input validation in the wrong layer
//       Email format validation is done here in the route, not in the service.
//       Violates team-rules.md: "Validate at the service layer, not the route layer."
//
//   [3] CODE REVIEW VIOLATION — no email format check
//       The uniqueness check only looks for duplicates. It never validates that
//       the email is actually a valid email format, which team-rules.md requires.
//
//   [4] MISSING TESTS
//       No test covers the new duplicate-email path (should return 409).
//       No test covers the invalid-email-format path.
// ─────────────────────────────────────────────────────────────────────────────

const express = require("express");
const userService = require("../services/userService");
const userRepository = require("../repositories/userRepository"); // ← VIOLATION: route importing repository directly

const router = express.Router();

// GET /users
router.get("/", (req, res) => {
  const users = userService.getAllUsers();
  res.json(users);
});

// GET /users/:id
router.get("/:id", (req, res) => {
  try {
    const user = userService.getUserById(Number(req.params.id));
    res.json(user);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// POST /users  ← CHANGED: added email uniqueness check, but done the wrong way
router.post("/", (req, res) => {
  try {
    const { name, email } = req.body;

    // ← VIOLATION: business logic (uniqueness check) belongs in the service layer
    // ← VIOLATION: direct repository access from a route
    const existing = userRepository.findByEmail(email);
    if (existing) {
      return res.status(409).json({ error: "Email already in use" });
    }

    // ← VIOLATION: email format validation belongs in the service layer
    // ← VIOLATION: no actual format validation — only a presence check
    if (!email.includes("@")) {
      return res.status(400).json({ error: "Invalid email" });
    }

    const user = userService.createUser({ name, email });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /users/:id
router.delete("/:id", (req, res) => {
  try {
    const result = userService.deleteUser(Number(req.params.id));
    res.json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;

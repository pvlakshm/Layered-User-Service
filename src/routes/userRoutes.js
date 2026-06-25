const express = require("express");
const userService = require("../services/userService");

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

// POST /users
router.post("/", (req, res) => {
  try {
    const { name, email } = req.body;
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

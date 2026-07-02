const express = require("express");
const router = express.Router();
const UsersAuthenService = require("./UsersAuthenService");
const authenticateToken = require("../middleware/AuthMiddleware");

router.post("/api/register", async (req, res) => {
  try {
    await UsersAuthenService.register(req.body);
    res.send({ message: "User registered successfully", result: true });
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      res.json({ message: "Email duplicate.", result: false });
    } else {
      res.json({ message: "An unexpected error occurred.", result: false });
    }
  }
});

router.post("/api/login", async (req, res) => {
  const result = await UsersAuthenService.login(req.body);
  res.send(result);
});

router.get("/api/users", authenticateToken, async (req, res) => {
  try {
    const result = await UsersAuthenService.getUsers();
    res.send({
      message: "Get users Success!",
      result: result,
    });
  } catch (error) {
    res.send({
      message: JSON.stringify(error),
    });
  }
});

module.exports = router;

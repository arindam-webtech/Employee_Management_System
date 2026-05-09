const express = require("express");
console.log("Auth routes loaded");
const { login, logout } = require("../controllers/authController");

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);

module.exports = router;

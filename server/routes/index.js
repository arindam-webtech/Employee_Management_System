const express = require("express");
const { getHealth } = require("../controllers/indexController");

const router = express.Router();

router.get("/", getHealth);

module.exports = router;

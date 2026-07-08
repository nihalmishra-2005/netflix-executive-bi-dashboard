const express = require("express");
const router = express.Router();
const { getTitles } = require("../controllers/titlesController");

router.get("/", getTitles);

module.exports = router;

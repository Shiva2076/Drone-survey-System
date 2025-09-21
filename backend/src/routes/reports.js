const express = require("express");
const router = express.Router();

// Example endpoints
router.get("/", (req, res) => {
  res.json({ message: "Get all reports" });
});

router.post("/", (req, res) => {
  res.json({ message: "Generate a new report", data: req.body });
});

module.exports = router;

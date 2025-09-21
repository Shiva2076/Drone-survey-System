const express = require('express');
const router = express.Router();

// GET /surveys
router.get('/', (req, res) => {
  res.json({ message: 'Surveys route working' });
});

module.exports = router;
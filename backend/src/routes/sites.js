const express = require('express');
const router = express.Router();
const siteController = require('../controllers/siteController');

// Get all sites
router.get('/', siteController.getAllSites);

// Get site statistics
router.get('/stats', siteController.getSiteStats);

// Get site by ID
router.get('/:id', siteController.getSiteById);

// Create a new site
router.post('/', siteController.createSite);

module.exports = router;
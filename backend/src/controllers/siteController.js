const Site = require('../models/Site');

const siteController = {
  // Get all sites
  getAllSites: async (req, res) => {
    try {
      const sites = await Site.find().sort({ created_at: -1 });
      res.json(sites);
    } catch (error) {
      console.error('Error fetching sites:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Get site by ID
  getSiteById: async (req, res) => {
    try {
      const { id } = req.params;
      const site = await Site.findById(id);

      if (!site) {
        return res.status(404).json({ error: 'Site not found' });
      }

      res.json(site);
    } catch (error) {
      console.error('Error fetching site:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Create a new site
  createSite: async (req, res) => {
    try {
      const { name, location, description, address } = req.body;

      const site = new Site({
        name,
        location,
        description,
        address
      });

      const savedSite = await site.save();
      res.status(201).json(savedSite);
    } catch (error) {
      console.error('Error creating site:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },


  getSiteStats : async (req, res) => {
  try {
    const totalSites = await Site.countDocuments();
    
    res.json({
      totalSites
    });
  } catch (error) {
    console.error('Error fetching site stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
},
  // Get site statistics
  getSiteStats: async (req, res) => {
    try {
      const totalSites = await Site.countDocuments();
      
      res.json({
        totalSites
      });
    } catch (error) {
      console.error('Error fetching site stats:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

module.exports = siteController;
const Drone = require('../models/Drone');

const droneController = {
  // Get all drones
  getAllDrones: async (req, res) => {
    try {
      const drones = await Drone.find().sort({ created_at: -1 });
      res.json(drones);
    } catch (error) {
      console.error('Error fetching drones:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Get drone by ID
  getDroneById: async (req, res) => {
    try {
      const { id } = req.params;
      const drone = await Drone.findById(id);

      if (!drone) {
        return res.status(404).json({ error: 'Drone not found' });
      }

      res.json(drone);
    } catch (error) {
      console.error('Error fetching drone:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Create a new drone
  createDrone: async (req, res) => {
    try {
      const { name, model, status, battery_level, current_location } = req.body;

      const drone = new Drone({
        name,
        model,
        status: status || 'available',
        battery_level: battery_level || 100,
        current_location
      });

      const savedDrone = await drone.save();
      res.status(201).json(savedDrone);
    } catch (error) {
      console.error('Error creating drone:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Update a drone
  updateDrone: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, model, status, battery_level, current_location } = req.body;

      const updatedDrone = await Drone.findByIdAndUpdate(
        id,
        {
          name,
          model,
          status,
          battery_level,
          current_location,
          updated_at: Date.now()
        },
        { new: true, runValidators: true }
      );

      if (!updatedDrone) {
        return res.status(404).json({ error: 'Drone not found' });
      }

      res.json(updatedDrone);
    } catch (error) {
      console.error('Error updating drone:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  getDroneStats : async (req, res) => {
  try {
    const totalDrones = await Drone.countDocuments();
    const availableDrones = await Drone.countDocuments({ status: 'available' });
    
    res.json({
      totalDrones,
      availableDrones
    });
  } catch (error) {
    console.error('Error fetching drone stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
},

  // Delete a drone
  deleteDrone: async (req, res) => {
    try {
      const { id } = req.params;
      const deletedDrone = await Drone.findByIdAndDelete(id);

      if (!deletedDrone) {
        return res.status(404).json({ error: 'Drone not found' });
      }

      res.json({ message: 'Drone deleted successfully', drone: deletedDrone });
    } catch (error) {
      console.error('Error deleting drone:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Get drone statistics
  getDroneStats: async (req, res) => {
    try {
      const totalDrones = await Drone.countDocuments();
      const availableDrones = await Drone.countDocuments({ status: 'available' });
      const inMissionDrones = await Drone.countDocuments({ status: 'in-mission' });
      const maintenanceDrones = await Drone.countDocuments({ status: 'maintenance' });
      
      res.json({
        totalDrones,
        availableDrones,
        inMissionDrones,
        maintenanceDrones
      });
    } catch (error) {
      console.error('Error fetching drone stats:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

module.exports = droneController;
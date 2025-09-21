const Mission = require('../models/Mission');
const Site = require('../models/Site');
const Drone = require('../models/Drone');
const { generateCrosshatchPattern, generatePerimeterPattern } = require('../services/pathGenerationService');

const missionController = {
  // Get all missions with optional filtering
  getAllMissions: async (req, res) => {
    try {
      const { status, site_id, drone_id } = req.query;
      let filter = {};
      
      if (status) filter.status = status;
      if (site_id) filter.site_id = site_id;
      if (drone_id) filter.drone_id = drone_id;

      const missions = await Mission.find(filter)
        .populate('site_id', 'name location')
        .populate('drone_id', 'name model')
        .sort({ created_at: -1 });

      res.json(missions);
    } catch (error) {
      console.error('Error fetching missions:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Get mission by ID
  getMissionById: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findById(id)
        .populate('site_id', 'name location')
        .populate('drone_id', 'name model status battery_level');

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      res.json(mission);
    } catch (error) {
      console.error('Error fetching mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Create a new mission
  createMission: async (req, res) => {
    try {
      const { name, site_id, drone_id, altitude, overlap_percentage, pattern_type, scheduled_start, scheduled_end } = req.body;

      // Check if drone is available
      const drone = await Drone.findById(drone_id);
      if (!drone || drone.status !== 'available') {
        return res.status(400).json({ error: 'Selected drone is not available' });
      }

      const mission = new Mission({
        name,
        site_id,
        drone_id,
        altitude,
        overlap_percentage,
        pattern_type,
        scheduled_start,
        scheduled_end
      });

      const savedMission = await mission.save();
      
      // Update drone status
      await Drone.findByIdAndUpdate(drone_id, { status: 'in-mission' });

      res.status(201).json(savedMission);
    } catch (error) {
      console.error('Error creating mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Update a mission
  updateMission: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, site_id, drone_id, altitude, overlap_percentage, pattern_type, scheduled_start, scheduled_end, status } = req.body;

      const updatedMission = await Mission.findByIdAndUpdate(
        id,
        {
          name,
          site_id,
          drone_id,
          altitude,
          overlap_percentage,
          pattern_type,
          scheduled_start,
          scheduled_end,
          status: status || undefined,
          updated_at: Date.now()
        },
        { new: true, runValidators: true }
      );

      if (!updatedMission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      res.json(updatedMission);
    } catch (error) {
      console.error('Error updating mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Delete a mission
  deleteMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findById(id);
      
      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      // Free up the drone
      await Drone.findByIdAndUpdate(mission.drone_id, { status: 'available' });

      await Mission.findByIdAndDelete(id);

      res.json({ message: 'Mission deleted successfully', mission });
    } catch (error) {
      console.error('Error deleting mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Start mission
  startMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findByIdAndUpdate(
        id,
        {
          status: 'in-progress',
          actual_start: Date.now()
        },
        { new: true }
      );

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      res.json({ message: 'Mission started successfully', mission });
    } catch (error) {
      console.error('Error starting mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Complete mission
  completeMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findByIdAndUpdate(
        id,
        {
          status: 'completed',
          actual_end: Date.now()
        },
        { new: true }
      );

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      // Free up the drone
      await Drone.findByIdAndUpdate(mission.drone_id, { status: 'available' });

      res.json({ message: 'Mission completed successfully', mission });
    } catch (error) {
      console.error('Error completing mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Pause mission
  pauseMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findByIdAndUpdate(
        id,
        { status: 'paused' },
        { new: true }
      );

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      res.json({ message: 'Mission paused successfully', mission });
    } catch (error) {
      console.error('Error pausing mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Resume mission
  resumeMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findByIdAndUpdate(
        id,
        { status: 'in-progress' },
        { new: true }
      );

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      res.json({ message: 'Mission resumed successfully', mission });
    } catch (error) {
      console.error('Error resuming mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Abort mission
  abortMission: async (req, res) => {
    try {
      const { id } = req.params;
      const mission = await Mission.findByIdAndUpdate(
        id,
        {
          status: 'aborted',
          actual_end: Date.now()
        },
        { new: true }
      );

      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      // Free up the drone
      await Drone.findByIdAndUpdate(mission.drone_id, { status: 'available' });

      res.json({ message: 'Mission aborted successfully', mission });
    } catch (error) {
      console.error('Error aborting mission:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Generate flight path
  generateFlightPath: async (req, res) => {
    try {
      const { id } = req.params;
      const { pattern_type } = req.body;

      const mission = await Mission.findById(id).populate('site_id');
      
      if (!mission) {
        return res.status(404).json({ error: 'Mission not found' });
      }

      let waypoints = [];

      if (pattern_type === 'crosshatch') {
        waypoints = generateCrosshatchPattern(mission.site_id.location, mission.altitude, mission.overlap_percentage);
      } else if (pattern_type === 'perimeter') {
        waypoints = generatePerimeterPattern(mission.site_id.location, mission.altitude, mission.overlap_percentage);
      } else {
        return res.status(400).json({ error: 'Invalid pattern type' });
      }

      // Update mission with waypoints
      mission.waypoints = waypoints;
      mission.pattern_type = pattern_type;
      await mission.save();

      res.json({ message: 'Flight path generated successfully', waypoints });
    } catch (error) {
      console.error('Error generating flight path:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  // Get mission statistics
  getMissionStats: async (req, res) => {
    try {
      const totalMissions = await Mission.countDocuments();
      const completedMissions = await Mission.countDocuments({ status: 'completed' });
      const inProgressMissions = await Mission.countDocuments({ status: 'in-progress' });
      
      res.json({
        totalMissions,
        completedMissions,
        inProgressMissions
      });
    } catch (error) {
      console.error('Error fetching mission stats:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

module.exports = missionController;
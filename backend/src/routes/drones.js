const express = require('express');
const router = express.Router();
const droneController = require('../controllers/droneController');

// Get all drones
router.get('/', droneController.getAllDrones);

// Get drone statistics
router.get('/stats', droneController.getDroneStats);

// Get drone by ID
router.get('/:id', droneController.getDroneById);

// Create a new drone
router.post('/', droneController.createDrone);

// Update a drone
router.put('/:id', droneController.updateDrone);

// Delete a drone
router.delete('/:id', droneController.deleteDrone);

module.exports = router;
const express = require('express');
const router = express.Router();
const missionController = require('../controllers/missionController');

// Define stats route BEFORE parameterized routes
router.get('/stats', missionController.getMissionStats);
router.get('/', missionController.getAllMissions);
router.get('/:id', missionController.getMissionById);
router.post('/', missionController.createMission);
router.put('/:id', missionController.updateMission);
router.delete('/:id', missionController.deleteMission);

// Mission action routes
router.post('/:id/start', missionController.startMission);
router.post('/:id/complete', missionController.completeMission);
router.post('/:id/pause', missionController.pauseMission);
router.post('/:id/resume', missionController.resumeMission);
router.post('/:id/abort', missionController.abortMission);
router.post('/:id/generate-path', missionController.generateFlightPath);

module.exports = router;
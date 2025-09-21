const mongoose = require('mongoose');

const waypointSchema = new mongoose.Schema({
  longitude: { type: Number, required: true },
  latitude: { type: Number, required: true },
  altitude: { type: Number, required: true },
  point_order: { type: Number, required: true }
});

const missionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  site_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Site', required: true },
  drone_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Drone', required: true },
  altitude: { type: Number, required: true },
  overlap_percentage: { type: Number, required: true },
  pattern_type: { 
    type: String, 
    enum: ['crosshatch', 'perimeter', 'waypoint'], 
    default: 'crosshatch' 
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed', 'paused', 'aborted'],
    default: 'pending'
  },
  scheduled_start: { type: Date },
  scheduled_end: { type: Date },
  actual_start: { type: Date },
  actual_end: { type: Date },
  waypoints: [waypointSchema],
  flight_path: {
    type: {
      type: String,
      enum: ['LineString', 'Polygon'],
      default: 'LineString'
    },
    coordinates: { type: [[[Number]]], default: [] }
  },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

missionSchema.pre('save', function(next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Mission', missionSchema);
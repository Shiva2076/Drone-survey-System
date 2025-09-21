const mongoose = require('mongoose');

const droneSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  status: {
    type: String,
    enum: ['available', 'in-mission', 'maintenance', 'offline'],
    default: 'available'
  },
  battery_level: { type: Number, min: 0, max: 100, default: 100 },
  current_location: {
    longitude: { type: Number },
    latitude: { type: Number },
    altitude: { type: Number }
  },
  last_maintenance: { type: Date },
  next_maintenance: { type: Date },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

droneSchema.pre('save', function(next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Drone', droneSchema);
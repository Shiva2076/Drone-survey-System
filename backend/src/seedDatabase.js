const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Drone = require('./models/Drone');
const Site = require('./models/Site');
const Mission = require('./models/Mission');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/drone-survey-system');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Drone.deleteMany({});
    await Site.deleteMany({});
    await Mission.deleteMany({});
    console.log('Cleared existing data');

    // Create sample drones
    const drones = await Drone.insertMany([
      {
        name: 'DJI Mavic 3 Enterprise',
        model: 'Mavic 3E',
        status: 'available',
        battery_level: 95,
        current_location: {
          longitude: -122.4194,
          latitude: 37.7749,
          altitude: 0
        }
      },
      {
        name: 'Autel Evo II Pro',
        model: 'Evo II Pro',
        status: 'available',
        battery_level: 88,
        current_location: {
          longitude: -122.4083,
          latitude: 37.7845,
          altitude: 0
        }
      },
      {
        name: 'DJI Matrice 300',
        model: 'Matrice 300',
        status: 'maintenance',
        battery_level: 45,
        current_location: {
          longitude: -122.4012,
          latitude: 37.7699,
          altitude: 0
        }
      },
      {
        name: 'Parrot Anafi USA',
        model: 'Anafi USA',
        status: 'available',
        battery_level: 100,
        current_location: {
          longitude: -122.4312,
          latitude: 37.7689,
          altitude: 0
        }
      }
    ]);
    console.log('Created sample drones');

    // Create sample sites
    const sites = await Site.insertMany([
      {
        name: 'San Francisco Office Campus',
        location: {
          type: 'Polygon',
          coordinates: [[
            [-122.4020, 37.7890],
            [-122.4020, 37.7910],
            [-122.3980, 37.7910],
            [-122.3980, 37.7890],
            [-122.4020, 37.7890]
          ]]
        },
        description: 'Main corporate office campus',
        address: '123 Tech Street, San Francisco, CA'
      },
      {
        name: 'Mountain View Data Center',
        location: {
          type: 'Polygon',
          coordinates: [[
            [-122.0850, 37.4220],
            [-122.0850, 37.4240],
            [-122.0810, 37.4240],
            [-122.0810, 37.4220],
            [-122.0850, 37.4220]
          ]]
        },
        description: 'Primary data center facility',
        address: '456 Data Lane, Mountain View, CA'
      },
      {
        name: 'Oakland Warehouse Facility',
        location: {
          type: 'Polygon',
          coordinates: [[
            [-122.2750, 37.8120],
            [-122.2750, 37.8140],
            [-122.2710, 37.8140],
            [-122.2710, 37.8120],
            [-122.2750, 37.8120]
          ]]
        },
        description: 'Storage and logistics warehouse',
        address: '789 Storage Ave, Oakland, CA'
      }
    ]);
    console.log('Created sample sites');

    // Create sample missions
    const missions = await Mission.insertMany([
      {
        name: 'Weekly Campus Inspection',
        site_id: sites[0]._id,
        drone_id: drones[0]._id,
        altitude: 80,
        overlap_percentage: 70,
        pattern_type: 'crosshatch',
        status: 'completed',
        scheduled_start: new Date(Date.now() - 86400000), // 1 day ago
        scheduled_end: new Date(Date.now() - 82800000), // 1 day ago + 1 hour
        actual_start: new Date(Date.now() - 86400000),
        actual_end: new Date(Date.now() - 82800000)
      },
      {
        name: 'Data Center Security Patrol',
        site_id: sites[1]._id,
        drone_id: drones[1]._id,
        altitude: 60,
        overlap_percentage: 65,
        pattern_type: 'perimeter',
        status: 'in-progress',
        scheduled_start: new Date(),
        scheduled_end: new Date(Date.now() + 3600000) // 1 hour from now
      },
      {
        name: 'Warehouse Inventory Mapping',
        site_id: sites[2]._id,
        drone_id: drones[3]._id,
        altitude: 50,
        overlap_percentage: 75,
        pattern_type: 'crosshatch',
        status: 'pending',
        scheduled_start: new Date(Date.now() + 86400000), // 1 day from now
        scheduled_end: new Date(Date.now() + 90000000) // 1 day + 1 hour from now
      }
    ]);
    console.log('Created sample missions');

    console.log('Database seeded successfully!');
    console.log(`Created: ${drones.length} drones, ${sites.length} sites, ${missions.length} missions`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
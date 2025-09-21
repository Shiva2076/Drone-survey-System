CREATE EXTENSION IF NOT EXISTS postgis;

-- Drones table
CREATE TABLE drones (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    model VARCHAR(255) NOT NULL,
    serial_number VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'available',
    battery_level INTEGER DEFAULT 100,
    current_location GEOGRAPHY(Point, 4326),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sites table
CREATE TABLE sites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location GEOGRAPHY(Polygon, 4326) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Missions table
CREATE TABLE missions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    site_id INTEGER REFERENCES sites(id),
    drone_id INTEGER REFERENCES drones(id),
    status VARCHAR(50) DEFAULT 'planned',
    flight_path GEOGRAPHY(LineString, 4326),
    altitude NUMERIC(5,2) DEFAULT 50.0,
    overlap_percentage INTEGER DEFAULT 70,
    pattern_type VARCHAR(50) DEFAULT 'crosshatch',
    scheduled_start TIMESTAMP,
    scheduled_end TIMESTAMP,
    actual_start TIMESTAMP,
    actual_end TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Mission waypoints table
CREATE TABLE mission_waypoints (
    id SERIAL PRIMARY KEY,
    mission_id INTEGER REFERENCES missions(id),
    point_order INTEGER NOT NULL,
    location GEOGRAPHY(Point, 4326) NOT NULL,
    altitude NUMERIC(5,2) NOT NULL,
    action VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Survey reports table
CREATE TABLE survey_reports (
    id SERIAL PRIMARY KEY,
    mission_id INTEGER REFERENCES missions(id),
    drone_id INTEGER REFERENCES drones(id),
    site_id INTEGER REFERENCES sites(id),
    total_distance NUMERIC(8,2),
    total_duration INTERVAL,
    coverage_area NUMERIC(10,2),
    images_captured INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_drones_status ON drones(status);
CREATE INDEX idx_drones_battery ON drones(battery_level);
CREATE INDEX idx_missions_status ON missions(status);
CREATE INDEX idx_missions_site ON missions(site_id);
CREATE INDEX idx_missions_drone ON missions(drone_id);
CREATE INDEX idx_waypoints_mission ON mission_waypoints(mission_id);
CREATE INDEX idx_survey_reports_mission ON survey_reports(mission_id);
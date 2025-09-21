const pathGenerationService = {
  generateCrosshatchPattern: (location, altitude, overlapPercentage) => {
    const waypoints = [];
    const bounds = pathGenerationService.getPolygonBounds(location);
    
    // Calculate flight lines based on overlap percentage and altitude
    const lineSpacing = altitude * (1 - overlapPercentage / 100);
    
    // Generate parallel flight lines in two directions (crosshatch)
    this.generateParallelLines(bounds, lineSpacing, 'ns', waypoints, altitude);
    this.generateParallelLines(bounds, lineSpacing, 'ew', waypoints, altitude);
    
    return waypoints.map((wp, index) => ({
      longitude: wp.longitude,
      latitude: wp.latitude,
      altitude: wp.altitude,
      point_order: index
    }));
  },

  generatePerimeterPattern: (location, altitude, overlapPercentage) => {
    const waypoints = [];
    const bounds = pathGenerationService.getPolygonBounds(location);
    
    // Calculate offset based on overlap
    const offset = altitude * (overlapPercentage / 100);
    
    // Generate perimeter waypoints
    waypoints.push({ longitude: bounds.west, latitude: bounds.north, altitude });
    waypoints.push({ longitude: bounds.east, latitude: bounds.north, altitude });
    waypoints.push({ longitude: bounds.east, latitude: bounds.south, altitude });
    waypoints.push({ longitude: bounds.west, latitude: bounds.south, altitude });
    waypoints.push({ longitude: bounds.west, latitude: bounds.north, altitude });
    
    return waypoints.map((wp, index) => ({
      longitude: wp.longitude,
      latitude: wp.latitude,
      altitude: wp.altitude,
      point_order: index
    }));
  },

  getPolygonBounds: (location) => {
    // Extract bounds from location coordinates
    const coordinates = location.coordinates[0];
    const lats = coordinates.map(coord => coord[1]);
    const lons = coordinates.map(coord => coord[0]);
    
    return {
      north: Math.max(...lats),
      south: Math.min(...lats),
      east: Math.max(...lons),
      west: Math.min(...lons)
    };
  },

  generateParallelLines: (bounds, spacing, direction, waypoints, altitude) => {
    if (direction === 'ns') {
      for (let lon = bounds.west; lon <= bounds.east; lon += spacing) {
        waypoints.push({ longitude: lon, latitude: bounds.north, altitude });
        waypoints.push({ longitude: lon, latitude: bounds.south, altitude });
      }
    } else {
      for (let lat = bounds.north; lat >= bounds.south; lat -= spacing) {
        waypoints.push({ longitude: bounds.west, latitude: lat, altitude });
        waypoints.push({ longitude: bounds.east, latitude: lat, altitude });
      }
    }
  }
};

module.exports = pathGenerationService;
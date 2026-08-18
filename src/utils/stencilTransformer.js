// Project normalized stencil vector coordinates ({x, y} in [-1, 1]) to latitude and longitude centered on map

export function projectStencilToCoords(stencil, centerLat, centerLng, scaleMiles = 1.0, rotationDeg = 0) {
  if (!stencil || !stencil.points) return [];

  // 1 degree latitude is approx 69 miles (111 km)
  // 1 degree longitude at lat 32.79 is approx 69 * cos(32.79 deg) = 58 miles
  const latMilesPerDeg = 69.0;
  const lngMilesPerDeg = 69.0 * Math.cos((centerLat * Math.PI) / 180);

  const rad = (rotationDeg * Math.PI) / 180;

  return stencil.points.map((pt) => {
    // Apply rotation
    const rx = pt.x * Math.cos(rad) - pt.y * Math.sin(rad);
    const ry = pt.x * Math.sin(rad) + pt.y * Math.cos(rad);

    // Scale by radius in miles
    const offsetLatMiles = ry * scaleMiles;
    const offsetLngMiles = rx * scaleMiles;

    const lat = centerLat + offsetLatMiles / latMilesPerDeg;
    const lng = centerLng + offsetLngMiles / lngMilesPerDeg;

    return [lat, lng];
  });
}

// Calculate total path distance in miles using Haversine formula
export function calculatePathDistanceMiles(path) {
  if (!path || path.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const pt1 = path[i];
    const pt2 = path[i + 1];
    const lat1 = Array.isArray(pt1) ? pt1[0] : pt1.lat;
    const lng1 = Array.isArray(pt1) ? pt1[1] : pt1.lng;
    const lat2 = Array.isArray(pt2) ? pt2[0] : pt2.lat;
    const lng2 = Array.isArray(pt2) ? pt2[1] : pt2.lng;

    total += haversineDistanceMiles(lat1, lng1, lat2, lng2);
  }
  return total;
}

export function haversineDistanceMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8; // Radius of Earth in miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

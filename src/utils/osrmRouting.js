// OSRM Pedestrian Routing & Street Snapping Engine for El Cajon Grid

export async function fetchOSRMRoute(waypoints) {
  if (!waypoints || waypoints.length < 2) return null;

  // Format waypoints string: "lng1,lat1;lng2,lat2;..."
  const coordinatesString = waypoints
    .map((wp) => {
      const lat = Array.isArray(wp) ? wp[0] : wp.lat;
      const lng = Array.isArray(wp) ? wp[1] : wp.lng;
      return `${lng.toFixed(6)},${lat.toFixed(6)}`;
    })
    .join(';');

  const url = `https://router.project-osrm.org/route/v1/foot/${coordinatesString}?overview=full&geometries=geojson&steps=true`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`OSRM API error: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.routes || data.routes.length === 0) {
      throw new Error('No valid pedestrian route found.');
    }

    const primaryRoute = data.routes[0];
    // GeoJSON coordinates are [lng, lat], convert back to Leaflet [lat, lng]
    const path = primaryRoute.geometry.coordinates.map((coord) => [coord[1], coord[0]]);
    const distanceMeters = primaryRoute.distance;
    const distanceMiles = distanceMeters * 0.000621371;
    const durationSeconds = primaryRoute.duration;

    // Extract turn-by-turn navigation steps
    const steps = [];
    if (primaryRoute.legs) {
      primaryRoute.legs.forEach((leg, legIdx) => {
        if (leg.steps) {
          leg.steps.forEach((step) => {
            const streetName = step.name || 'El Cajon Street';
            const instruction = formatStepInstruction(step.maneuver?.type, step.maneuver?.modifier, streetName);
            const stepDistMiles = step.distance * 0.000621371;
            if (stepDistMiles > 0.01) {
              steps.push({
                instruction,
                streetName,
                distanceMiles: stepDistMiles,
                lat: step.maneuver?.location ? step.maneuver.location[1] : null,
                lng: step.maneuver?.location ? step.maneuver.location[0] : null
              });
            }
          });
        }
      });
    }

    return {
      path,
      distanceMiles,
      durationMinutes: Math.round(durationSeconds / 60),
      steps
    };
  } catch (error) {
    console.warn('OSRM routing failed, utilizing fallback grid path:', error);
    // Fallback: interpolate points directly
    return createFallbackRoute(waypoints);
  }
}

function formatStepInstruction(type, modifier, streetName) {
  const modStr = modifier ? modifier.replace('_', ' ') : '';
  if (type === 'depart') return `Start heading ${modStr || 'north'} on ${streetName}`;
  if (type === 'arrive') return `Arrive at waypoint on ${streetName}`;
  if (type === 'turn') return `Turn ${modStr} onto ${streetName}`;
  if (type === 'continue') return `Continue straight on ${streetName}`;
  if (type === 'fork') return `Take the ${modStr} fork onto ${streetName}`;
  return `Follow ${streetName} ${modStr ? '(' + modStr + ')' : ''}`;
}

function createFallbackRoute(waypoints) {
  const path = waypoints.map((wp) => (Array.isArray(wp) ? wp : [wp.lat, wp.lng]));
  let dist = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const lat1 = path[i][0], lng1 = path[i][1];
    const lat2 = path[i+1][0], lng2 = path[i+1][1];
    dist += Math.sqrt(Math.pow(lat2 - lat1, 2) + Math.pow(lng2 - lng1, 2)) * 69;
  }
  return {
    path,
    distanceMiles: dist,
    durationMinutes: Math.round(dist * 9),
    steps: [
      { instruction: "Start run along El Cajon grid route", streetName: "El Cajon Grid", distanceMiles: dist }
    ]
  };
}

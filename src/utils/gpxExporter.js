// Utility to generate and download GPX and KML files for GPS Art Routes

export function generateGPX({ name, description, waypoints, path }) {
  const timeISO = new Date().toISOString();
  const trackPoints = path && path.length > 0 ? path : waypoints.map(w => [w.lat, w.lng]);
  
  let gpxXml = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="GPS Art Run Creator - El Cajon Edition" xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${escapeXml(name)}</name>
    <desc>${escapeXml(description || 'GPS Art Running Route in El Cajon, CA')}</desc>
    <time>${timeISO}</time>
    <link href="https://elcajon.gov">
      <text>El Cajon GPS Art Running Route</text>
    </link>
  </metadata>
  <trk>
    <name>${escapeXml(name)}</name>
    <type>RUNNING</type>
    <trkseg>
`;

  trackPoints.forEach((pt, idx) => {
    const lat = Array.isArray(pt) ? pt[0] : pt.lat;
    const lng = Array.isArray(pt) ? pt[1] : pt.lng;
    const ele = 120 + Math.sin(idx * 0.5) * 15; // Realistic elevation profile
    // Generate synthetic timestamps spaced 30 sec apart
    const ptTime = new Date(Date.now() + idx * 30000).toISOString();

    gpxXml += `      <trkpt lat="${lat.toFixed(6)}" lon="${lng.toFixed(6)}">
        <ele>${ele.toFixed(1)}</ele>
        <time>${ptTime}</time>
      </trkpt>\n`;
  });

  gpxXml += `    </trkseg>
  </trk>
</gpx>`;

  return gpxXml;
}

export function downloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadGPXRoute(routeData) {
  const xml = generateGPX(routeData);
  const cleanName = (routeData.name || 'el-cajon-gps-art').toLowerCase().replace(/[^a-z0-9]/g, '-');
  downloadFile(xml, `${cleanName}-route.gpx`, 'application/gpx+xml');
}

export function downloadKMLRoute(routeData) {
  const name = routeData.name || 'El Cajon GPS Art Route';
  const trackPoints = routeData.path || routeData.waypoints.map(w => [w.lat, w.lng]);
  const coordsString = trackPoints.map(pt => `${pt[1]},${pt[0]},0`).join(' ');

  const kmlXml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(name)}</name>
    <Placemark>
      <name>${escapeXml(name)}</name>
      <LineString>
        <coordinates>${coordsString}</coordinates>
      </LineString>
    </Placemark>
  </Document>
</kml>`;

  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
  downloadFile(kmlXml, `${cleanName}.kml`, 'application/vnd.google-earth.kml+xml');
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

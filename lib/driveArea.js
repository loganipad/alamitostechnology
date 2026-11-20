import counties from './counties.json';

// Los Angeles County and Orange County outlines. A click counts only when it
// lands inside one of them.
export const serviceCounties = counties;

function ringContains(ring, lng, lat) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const crosses = yi > lat !== yj > lat;
    if (crosses && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function polygonContains(rings, lng, lat) {
  if (!ringContains(rings[0], lng, lat)) return false;
  return rings.slice(1).every((hole) => !ringContains(hole, lng, lat));
}

export function inServiceArea(lng, lat) {
  return serviceCounties.features.some((feature) => {
    const { type, coordinates } = feature.geometry;
    const polygons = type === 'Polygon' ? [coordinates] : coordinates;
    return polygons.some((rings) => polygonContains(rings, lng, lat));
  });
}

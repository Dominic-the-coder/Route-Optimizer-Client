// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
};

const toRad = (value) => {
  return (value * Math.PI) / 180;
};

// Calculate total route distance from route string
export const calculateRouteDistance = (routeString) => {
  if (!routeString) return 0;

  const points = routeString.split("|").map((point) => {
    const [lat, lng] = point.split(",").map(Number);
    return { lat, lng };
  });

  if (points.length < 2) return 0;

  let totalDistance = 0;
  for (let i = 0; i < points.length - 1; i++) {
    totalDistance += calculateDistance(
      points[i].lat,
      points[i].lng,
      points[i + 1].lat,
      points[i + 1].lng
    );
  }

  return totalDistance;
};

// Parse route string to coordinate array
export const parseRouteString = (routeString) => {
  if (!routeString) return [];

  return routeString.split("|").map((point) => {
    const [lat, lng] = point.split(",").map(Number);
    return [lat, lng];
  });
};

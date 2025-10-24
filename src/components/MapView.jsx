import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  useMap,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Component to update map view when route changes
const MapUpdater = ({ routes }) => {
  const map = useMap();

  useEffect(() => {
    if (routes && routes.length > 0) {
      const allCoords = routes.flat();
      if (allCoords.length > 0) {
        map.fitBounds(allCoords, { padding: [50, 50] });
      }
    } else {
      // Default to Malaysia center
      map.setView([4.21, 101.98], 7);
    }
  }, [routes, map]);

  return null;
};

const MapView = ({ trips, selectedTrip }) => {
  // If a trip is selected, show only that trip. Otherwise show all trips.
  const displayTrips = selectedTrip ? [selectedTrip] : trips || [];

  // Get routes for map updater
  const allRoutes = displayTrips.flatMap((trip) =>
    [trip.coords, trip.optimized_coords].filter((r) => r && r.length > 0)
  );

  console.log(displayTrips);

  return (
    <div className="h-full w-full overflow-hidden">
      <MapContainer
        center={selectedTrip ? selectedTrip.coords[0] : [4.21, 101.98]}
        zoom={selectedTrip ? 20 : 7}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {displayTrips.map((trip, index) => (
          <React.Fragment key={trip.trip_id || index}>
            {/* Unoptimized Route - Red Solid Line */}
            {trip.coords && trip.coords.length > 0 && (
              <Polyline
                positions={trip.coords}
                color="#ef4444"
                weight={5}
                opacity={0.8}
              >
                <Popup>
                  <div className="text-sm">
                    <strong>{!trip.is_optimized ?? "Unoptimized"} Route {index + 1}</strong>
                    <div>Distance: {trip.distance_km?.toFixed(1)} km</div>
                    <div>Fuel: {trip.fuel_litre?.toFixed(1)} L</div>
                    {trip.duration_min && (
                      <div>
                        Duration: {Math.floor(trip.duration_min / 60)}h{" "}
                        {Math.floor(trip.duration_min % 60)}m
                      </div>
                    )}
                  </div>
                </Popup>
              </Polyline>
            )}

            {/* Optimized Route - Black Dotted Line */}
            {!trip.is_optimized && trip.optimized_coords && trip.optimized_coords.length > 0 && (
              <Polyline
                positions={trip.optimized_coords}
                color="#1ef31eff"
                weight={5}
                opacity={0.8}
                dashArray="10, 10"
              >
                <Popup>
                  <div className="text-sm">
                    <strong>Optimized Route {index + 1}</strong>
                    <div>
                      Distance: {trip.optimized_distance_km?.toFixed(1)} km
                    </div>
                    {trip.optimized_duration_min && (
                      <div>
                        Duration: {Math.floor(trip.optimized_duration_min / 60)}
                        h {Math.floor(trip.optimized_duration_min % 60)}m
                      </div>
                    )}
                    <div className="mt-1 pt-1 border-t border-gray-300">
                      <strong className="text-green-600">Savings:</strong>
                    </div>
                    <div>
                      Fuel: {trip.fuel_saving_litre?.toFixed(1)} L
                    </div>
                    {trip.time_saving_sec && (
                      <div>
                        Time: {(trip.time_saving_sec / 60).toFixed(0)} min
                      </div>
                    )}
                    <div>
                      ({trip.fuel_saving_pct?.toFixed(1)}% Increase)
                    </div>
                  </div>
                </Popup>
              </Polyline>
            )}
          </React.Fragment>
        ))}

        <MapUpdater routes={allRoutes} />
      </MapContainer>
    </div>
  );
};

export default MapView;

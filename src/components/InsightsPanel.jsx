import React from "react";

const InsightsPanel = ({ trips, selectedPlate, onTripSelect }) => {
  if (!trips || trips.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-amber-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          Optimization Insights
        </h3>
        <p className="text-sm text-slate-500 text-center py-8">
          Select a vehicle to see optimization insights
        </p>
      </div>
    );
  }

  // Get non-optimized trips
  const nonOptimizedTrips = trips.filter((trip) => !trip.is_optimized);

  // Calculate total potential savings
  const totalFuelSavings = nonOptimizedTrips.reduce(
    (sum, trip) => sum + (trip.fuel_saving_litre || 0),
    0
  );
  const totalTimeSavings = nonOptimizedTrips.reduce(
    (sum, trip) => sum + (trip.time_saving_sec || 0),
    0
  );

  // Get top 5 trips with highest savings potential
  const topSavingsTrips = [...trips]
    .map((trip, index) => ({ ...trip, index })).filter((trip) => !trip.is_optimized)
    .sort((a, b) => (b.fuel_saving_pct || 0) - (a.fuel_saving_pct || 0))
    .slice(0, 5);

    console.log(topSavingsTrips)
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-amber-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        Optimization Insights
      </h3>

      {/* Selected Vehicle Info */}
      {selectedPlate && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm font-medium text-blue-900">
            Vehicle: <span className="font-bold">{selectedPlate}</span>
          </p>
          <p className="text-xs text-blue-700 mt-1">
            {trips.length} total trips • {nonOptimizedTrips.length} can be
            optimized
          </p>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl">
          <p className="text-xs font-medium text-green-700 uppercase tracking-wide mb-1">
            Potential Fuel Savings
          </p>
          <p className="text-2xl font-bold text-green-900">
            {totalFuelSavings.toFixed(1)}
            <span className="text-sm font-normal text-green-700 ml-1">L</span>
          </p>
        </div>

        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl">
          <p className="text-xs font-medium text-purple-700 uppercase tracking-wide mb-1">
            Potential Time Savings
          </p>
          <p className="text-2xl font-bold text-purple-900">
            {(totalTimeSavings / 3600).toFixed(1)}
            <span className="text-sm font-normal text-purple-700 ml-1">
              hrs
            </span>
          </p>
        </div>
      </div>

      {/* Top Opportunities */}
      {topSavingsTrips.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2 mt-4">
            <svg
              className="w-4 h-4 text-amber-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
            Top Optimization Opportunities
          </h4>

          {topSavingsTrips.map((trip, index) => (
            <div
              key={index}
              className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-amber-200 text-amber-900 text-xs font-bold rounded">
                      #{index + 1}
                    </span>
                    <span className="text-xs font-medium text-amber-800">
                      Route {trip.index}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sm">
                      <svg
                        className="w-4 h-4 text-green-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                      <svg
                        className="w-4 h-4 text-blue-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-slate-700">
                        Save{" "}
                        <span className="font-bold text-green-700">
                          {trip.fuel_saving_pct.toFixed(1)}%
                        </span>{" "}
                        on fuel and time
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-600 mt-2 pt-2 border-t border-amber-200">
                      <span>Current: {trip.distance_km.toFixed(1)} km</span>
                      <span>→</span>
                      <span className="text-green-700 font-medium">
                        Optimized: {trip.optimized_distance_km.toFixed(1)} km
                      </span>
                    </div>

                    {/* View on Map Button */}
                    {onTripSelect && (
                      <button
                        onClick={() => onTripSelect(trip)}
                        className="mt-3 w-full px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                          />
                        </svg>
                        View on Map
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-amber-700">
                      {trip.efficiency_score.toFixed(0)}
                    </span>
                  </div>
                  <p className="text-xs text-center text-slate-600 mt-1">
                    Score
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {nonOptimizedTrips.length === 0 && (
        <div className="p-6 text-center">
          <svg
            className="w-12 h-12 text-green-600 mx-auto mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-sm font-medium text-slate-700">
            All routes are optimized!
          </p>
          <p className="text-xs text-slate-500 mt-1">
            This vehicle is operating at peak efficiency
          </p>
        </div>
      )}
    </div>
  );
};

export default InsightsPanel;

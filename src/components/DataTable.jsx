import React from "react";

const DataTable = ({ data = [], onTripSelect, selectedTrip = null }) => {
  const handleRowClick = (trip) => {
    onTripSelect(trip);
  };

  return (
    <div className="overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          Trip Data
          {data.length > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
              {data.length} {data.length === 1 ? "trip" : "trips"}
            </span>
          )}
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Trip #
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Distance
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Fuel Used
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Efficiency
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Potential Savings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center gap-3">
                    <svg
                      className="w-12 h-12 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                    <div>
                      <p className="text-lg font-medium text-slate-600">
                        No trips found
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Select a vehicle to view trip data
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((trip, index) => {
                const isSelected =
                  selectedTrip && selectedTrip.trip_id === trip.trip_id;

                if (trip.efficiency_score == 0) return null;
                return (
                  <tr
                    key={trip.trip_id || index} 
                    onClick={() => handleRowClick(trip)}
                    className={`cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? "bg-blue-50 hover:bg-blue-100"
                        : index % 2 === 0
                        ? "bg-white hover:bg-slate-50"
                        : "bg-slate-50/50 hover:bg-slate-100"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-900">
                        #{index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600">
                        {trip.distance_km?.toFixed(1)} km
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600">
                        {trip.fuel_litre?.toFixed(1)} L
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-600">
                        {trip.duration_min
                          ? `${Math.floor(
                              trip.duration_sec / 60
                            )}h ${Math.floor(trip.duration_sec % 60)}m`
                          : "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-200 rounded-full h-2 max-w-[60px]">
                          <div
                            className={`h-2 rounded-full ${
                              (trip.efficiency_score || 0) >= 80
                                ? "bg-green-500"
                                : (trip.efficiency_score || 0) >= 60
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${trip.efficiency_score || 0}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-slate-700">
                          {trip.efficiency_score?.toFixed(0)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          trip.is_optimized
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {trip.is_optimized ? "Optimized" : "Not Optimized"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {!trip.is_optimized && trip.fuel_saving_pct > 0 ? (
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-green-600">
                            {trip.fuel_saving_pct?.toFixed(1)}%
                          </span>
                          <span className="text-xs text-slate-500">
                            {trip.fuel_saving_litre?.toFixed(1)}L
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;

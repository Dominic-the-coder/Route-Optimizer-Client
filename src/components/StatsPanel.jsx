import React from "react";
import { format } from "date-fns";

const StatsPanel = ({ data = [] }) => {
  // Calculate statistics from trip data
  const totalTrips = data.length;
  
  const totalDistance = data.reduce((sum, trip) => sum + (trip.distance_km || 0), 0);
  const totalFuel = data.reduce((sum, trip) => sum + (trip.fuel_litre || 0), 0);
  const totalOptimizedTrips = data.filter(trip => trip.is_optimized).length;
  const totalPotentialFuelSavings = data.reduce((sum, trip) =>
    trip.fuel_saving_litre > 0 ? sum + (trip.fuel_saving_litre || 0) : sum, 0
  );
  
  const averageEfficiency = totalTrips > 0
    ? data.reduce((sum, trip) => sum + (trip.efficiency_score || 0), 0) / totalTrips
    : 0;

  const currentTime = format(new Date(), "HH:mm:ss");
  const currentDate = format(new Date(), "MMM dd, yyyy");

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-blue-700 uppercase tracking-wide">
              Total Trips
            </p>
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
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-blue-900">{totalTrips}</h2>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-green-700 uppercase tracking-wide">
              Total Distance
            </p>
            <svg
              className="w-5 h-5 text-green-600"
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
          </div>
          <h2 className="text-2xl font-bold text-green-900">
            {totalDistance.toFixed(0)}
            <span className="text-sm font-normal text-green-700 ml-1">km</span>
          </h2>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-purple-700 uppercase tracking-wide">
              Avg Efficiency
            </p>
            <svg
              className="w-5 h-5 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-purple-900">
            {averageEfficiency.toFixed(0)}
            <span className="text-sm font-normal text-purple-700 ml-1">%</span>
          </h2>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-amber-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-amber-700 uppercase tracking-wide">
              Fuel Savings
            </p>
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-amber-900">
            {totalPotentialFuelSavings.toFixed(0)}
            <span className="text-sm font-normal text-amber-700 ml-1">L</span>
          </h2>
        </div>
      </div>

      {/* Optimization Status */}
      {totalTrips > 0 && (
        <div className="pt-6 border-t border-slate-200">
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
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
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Optimization Status
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-green-700">Optimized</span>
              <span className="text-lg font-bold text-green-900">{totalOptimizedTrips}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="text-sm font-medium text-yellow-700">Not Optimized</span>
              <span className="text-lg font-bold text-yellow-900">{totalTrips - totalOptimizedTrips}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsPanel;

import React, { useState } from "react";

const SearchFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    status: "",
    minDistance: "",
    minFuelSaving: "",
    minEfficiency: "",
  });

  const handleChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const emptyFilters = {
      status: "",
      minDistance: "",
      minFuelSaving: "",
      minEfficiency: "",
    };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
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
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Filters
        </h3>
      </div>

      <div className="space-y-4">
        {/* Optimization Status Filter */}
        <div>
          <label
            htmlFor="status-filter"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Optimization Status
          </label>
          <select
            id="status-filter"
            value={filters.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white"
          >
            <option value="">All Trips</option>
            <option value="optimized">Optimized Only</option>
            <option value="not-optimized">Not Optimized Only</option>
          </select>
        </div>

        {/* Minimum Distance Filter */}
        <div>
          <label
            htmlFor="min-distance"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Minimum Distance (km)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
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
            <input
              id="min-distance"
              type="number"
              min="0"
              step="0.1"
              placeholder="0.0"
              value={filters.minDistance}
              onChange={(e) => handleChange("minDistance", e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm"
            />
          </div>
        </div>

        {/* Minimum Fuel Saving Filter */}
        <div>
          <label
            htmlFor="min-fuel-saving"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Minimum Fuel Saving (%)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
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
            <input
              id="min-fuel-saving"
              type="number"
              min="0"
              max="100"
              step="1"
              placeholder="0"
              value={filters.minFuelSaving}
              onChange={(e) => handleChange("minFuelSaving", e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm"
            />
          </div>
        </div>

        {/* Minimum Efficiency Filter */}
        <div>
          <label
            htmlFor="min-efficiency"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Minimum Efficiency Score (%)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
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
            <input
              id="min-efficiency"
              type="number"
              min="0"
              max="100"
              step="1"
              placeholder="0"
              value={filters.minEfficiency}
              onChange={(e) => handleChange("minEfficiency", e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm"
            />
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="w-full px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-all duration-200 flex items-center justify-center gap-2"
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
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default SearchFilters;

// Helper function to apply filters (export for use in dashboard)
export const applyFilters = (data, filters) => {
  return data.filter((item) => {
    // Name filter
    if (
      filters.name &&
      !item.name.toLowerCase().includes(filters.name.toLowerCase())
    ) {
      return false;
    }

    // Status filter
    if (
      filters.status &&
      item.status?.toLowerCase() !== filters.status.toLowerCase()
    ) {
      return false;
    }

    // Date range filter
    if (filters.startDate || filters.endDate) {
      try {
        // Try to parse the date from the item
        const itemDate = parse(item.date, "yyyy-MM-dd", new Date());

        if (filters.startDate) {
          const startDate = new Date(filters.startDate);
          if (itemDate < startDate) return false;
        }

        if (filters.endDate) {
          const endDate = new Date(filters.endDate);
          endDate.setHours(23, 59, 59, 999);
          if (itemDate > endDate) return false;
        }
      } catch (error) {
        // If date parsing fails, skip this item
        console.error("Date parsing error:", error);
      }
    }

    return true;
  });
};

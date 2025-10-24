import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../../components/MapView";
import LineGraph from "../../components/LineGraph";
import DataTable from "../../components/DataTable";
import SearchFilters, { applyFilters } from "../../components/SearchFilters";
import StatsPanel from "../../components/StatsPanel";
import InsightsPanel from "../../components/InsightsPanel";
import { getAllTrips, getTripsByPlate } from "../../api/fleet";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [vehicles, setVehicles] = useState([]);
  const [selectedPlate, setSelectedPlate] = useState(null);
  const [allTrips, setAllTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [filters, setFilters] = useState({});
  const [filteredTrips, setFilteredTrips] = useState([]);

  useEffect(() => {
    loadVehicles();
  }, []);

  useEffect(() => {
    if (selectedPlate) {
      loadTripsByPlate(selectedPlate);
    }
  }, [selectedPlate]);

  useEffect(() => {
    // Apply filters to trips
    if (allTrips.length > 0) {
      const filtered = applyFiltersToTrips(allTrips, filters);
      setFilteredTrips(filtered);
    }
  }, [allTrips, filters]);

  const loadVehicles = async () => {
    try {
      setLoading(true);
      const response = await getAllTrips();
      if (response.success && response.plates) {
        setVehicles(response.plates);
        // Auto-select first vehicle
        if (response.plates.length > 0) {
          setSelectedPlate(response.plates[0]);
        }
      }
    } catch (error) {
      console.error("Error loading vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadTripsByPlate = async (plate) => {
    try {
      const response = await getTripsByPlate(plate, {
        includeEfficiency: true,
      });
      if (response.success && response.trips) {
        setAllTrips(response.trips);
        setFilteredTrips(response.trips);
      }
    } catch (error) {
      console.error(`Error loading trips for ${plate}:`, error);
    }
  };

  const applyFiltersToTrips = (trips, filters) => {
    return trips.filter((trip) => {
      // Filter by optimization status
      if (filters.status === "optimized" && !trip.is_optimized) return false;
      if (filters.status === "not-optimized" && trip.is_optimized) return false;

      // Filter by minimum distance
      if (
        filters.minDistance &&
        trip.distance_km < parseFloat(filters.minDistance)
      ) {
        return false;
      }

      // Filter by minimum fuel savings
      if (
        filters.minFuelSaving &&
        (trip.fuel_saving_pct || 0) < parseFloat(filters.minFuelSaving)
      ) {
        return false;
      }

      // Filter by minimum efficiency
      if (
        filters.minEfficiency &&
        (trip.efficiency_score || 0) < parseFloat(filters.minEfficiency)
      ) {
        return false;
      }

      return true;
    });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleTripSelect = (trip) => {
    setSelectedTrip(trip);
    // Scroll to map section
    const mapSection = document.getElementById("map-section");
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handlePlateChange = (plate) => {
    setSelectedPlate(plate);
    setSelectedTrip(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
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
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                Fleet Efficiency Dashboard
              </h1>
              <p className="text-xs text-slate-500 hidden md:block">
                Route optimization insights
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/uploads")}
            className="px-4 py-2 md:px-6 md:py-2.5 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-all duration-200 flex items-center gap-2"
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
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <span className="hidden md:inline">Upload Files</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sticky top-24">
            <SearchFilters onFilterChange={handleFilterChange} />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-6">
          {/* Vehicle Selector */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Vehicle
            </label>
            <select
              value={selectedPlate || ""}
              onChange={(e) => handlePlateChange(e.target.value)}
              disabled={loading || vehicles.length === 0}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-sm bg-white disabled:bg-slate-100 disabled:cursor-not-allowed"
            >
              {vehicles.length === 0 ? (
                <option>No vehicles available</option>
              ) : (
                vehicles.map((plate) => (
                  <option key={plate} value={plate}>
                    {plate}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Stats Panel */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <StatsPanel data={filteredTrips} />
          </div>

          {/* Insights Panel - Show optimization opportunities */}
          {filteredTrips.filter(
            (trip) => !trip.is_optimized && trip.fuel_saving_pct > 0
          ).length > 0 && (
            <InsightsPanel
              trips={filteredTrips}
              selectedPlate={selectedPlate}
              onTripSelect={handleTripSelect}
            />
          )}

          {/* Map Section */}
          <div
            id="map-section"
            className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
          >
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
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
                Route Map
              </h2>
              {selectedTrip && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  Route Selected
                </span>
              )}
            </div>
            <div className="h-[500px]">
              <MapView trips={filteredTrips} selectedTrip={selectedTrip} />
            </div>
          </div>

          {/* Graph Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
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
                  d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                />
              </svg>
              Performance Trends
            </h2>
            <LineGraph data={filteredTrips} />
          </div>

          {/* Table Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <DataTable
              data={filteredTrips}
              onTripSelect={handleTripSelect}
              selectedTrip={selectedTrip}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;

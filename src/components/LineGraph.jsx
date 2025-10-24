import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { calculateRouteDistance } from "../utils/distance";

const LineGraph = ({ data }) => {
  // Transform data for the graph
  const chartData = data.map((item, index) => ({
    index: index + 1,
    distance: item.distance_km,
    time: item.duration_sec ? `${(item.duration_sec / 60).toFixed(1)} min` : "N/A",
    name: `Route #${index + 1}`,
  }));

  return (
    <div className="line-graph-container">
      <h3>Route Distance Analysis</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorDistance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="index"
            label={{ value: "Route #", position: "insideBottom", offset: -5 }}
          />
          <YAxis
            label={{
              value: "Distance (km)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="custom-tooltip">
                    <p className="label">{`${payload[0].payload.name}`}</p>
                    <p className="distance">{`Distance: ${payload[0].value.toFixed(
                      2
                    )} km`}</p>
                    <p className="time">{`Time: ${payload[0].payload.time}`}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="distance"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#colorDistance)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineGraph;

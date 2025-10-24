import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import UploadsPage from "./app/uploads/page";
import DashboardPage from "./app/dashboard/page";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/uploads" replace />} />
        <Route path="/uploads" element={<UploadsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
};

export default App;

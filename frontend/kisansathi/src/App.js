import { BrowserRouter, Routes, Route } from "react-router-dom";

import FarmerLayout from "./layouts/FarmerLayout";
import AdminLayout from "./layouts/AdminLayout";

/* Farmer Pages */
import Homepage from "./farmer/pages/Homepage";
import Login from "./farmer/pages/Login";
import Dashboard from "./farmer/dashboard/Dashboard";
import About from "./farmer/pages/About";   // ✅ ADD THIS

/* Admin */
import ProtectedRoute from "./admin/components/ProtectedRoute";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ManageMarkets from "./admin/pages/ManageMarkets";
import ManageCrops from "./admin/pages/ManageCrops";
import ManagePrices from "./admin/pages/ManagePrices";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* FARMER SIDE */}
        <Route path="/" element={<FarmerLayout />}>
          <Route index element={<Homepage />} />
          <Route path="login" element={<Login />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="about" element={<About />} /> {/* ✅ FIX */}
        </Route>

        {/* ADMIN SIDE */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="login" element={<AdminLogin />} />
          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="markets"
            element={
              <ProtectedRoute>
                <ManageMarkets />
              </ProtectedRoute>
            }
          />
          <Route
            path="crops"
            element={
              <ProtectedRoute>
                <ManageCrops />
              </ProtectedRoute>
            }
          />
          <Route
            path="prices"
            element={
              <ProtectedRoute>
                <ManagePrices />
              </ProtectedRoute>
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;

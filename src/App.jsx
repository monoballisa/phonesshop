// App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import AdminProfile from "./pages/AdminProfile/AdminProfile";
import AdminUsers from "./pages/AdminUsers/AdminUsers";
import SuperAdminDashboard from "./pages/SuperAdminDashboard/SuperAdminDashboard";
import SuperAdminSettings from "./pages/SuperAdminSettings/SuperAdminSettings";
import ProtectedRoute from "./utils/ProtectedRoute";
import useAuthStore from "./store/useAuthStore";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { user } = useAuthStore();

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {user && <Sidebar />}
      <div className="main-content">
        {user && <Header darkMode={darkMode} setDarkMode={setDarkMode} />}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* Admin */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/profile"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AdminProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute roles={["admin"]}>
                  <AdminUsers />
                </ProtectedRoute>
              }
            />

            {/* SuperAdmin */}
            <Route
              path="/superadmin/dashboard"
              element={
                <ProtectedRoute roles={["superadmin"]}>
                  <SuperAdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/superadmin/settings"
              element={
                <ProtectedRoute roles={["superadmin"]}>
                  <SuperAdminSettings />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}

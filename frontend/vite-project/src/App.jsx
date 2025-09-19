import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Remove BrowserRouter import

// Import components and pages
import Sidebar from "./components/Sidebar";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Workspace from "./pages/Workspace";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

function App() {
  return (
    // Remove the <Router> wrapper from here
    <div className="app-container">
      {localStorage.getItem("token") && <Sidebar />}
      
      <div className="main-content-wrapper">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/projects" element={
            <PrivateRoute>
              <Projects />
            </PrivateRoute>
          } />
          <Route path="/tasks" element={
            <PrivateRoute>
              <Tasks />
            </PrivateRoute>
          } />
          <Route path="/workspaces" element={
            <PrivateRoute>
              <Workspace />
            </PrivateRoute>
          } />
          <Route path="/settings" element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          } />
          
          {/* 404 page */}
          <Route path="/404" element={<NotFound />} />
          
          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/404" />} />
        </Routes>
      </div>
    </div>
    // Remove the closing </Router> tag if you had it
  );
}

export default App;
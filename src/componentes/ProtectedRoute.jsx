import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  // Simulate authentication
  const isAuthenticated = localStorage.getItem("token"); // Your login sets this
  const userRole = localStorage.getItem("role"); // "admin" or "user"

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && userRole !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

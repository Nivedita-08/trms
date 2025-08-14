// AdminProfile.jsx

import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt, FaArrowLeft } from "react-icons/fa";
import { FiMoreVertical } from "react-icons/fi";

function AdminProfile() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef();

  const handleBack = () => navigate("/admin/master");
  const handleLogout = () => navigate("/");
  const handleLeaveRequest = () => alert("Leave Request clicked");
  const handleResign = () => alert("Resign clicked");

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center relative">
        {/* Dropdown icon in top-right */}
        <div className="absolute top-4 right-4" ref={menuRef}>
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <FiMoreVertical className="text-xl text-gray-600" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-50">
              <button
                onClick={handleLeaveRequest}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm text-gray-700"
              >
                Leave Request
              </button>
              <button
                onClick={handleResign}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm text-gray-700"
              >
                Resign
              </button>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm text-red-600"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center space-y-2 mb-6">
          <FaUserCircle className="text-6xl text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-800">Admin Name</h1>
          <p className="text-gray-500">admin@example.com</p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col space-y-4">
          <button
            onClick={handleBack}
            className="flex items-center justify-center space-x-2 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded"
          >
            <FaArrowLeft />
            <span>Back to Dashboard</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;

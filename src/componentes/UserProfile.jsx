import React, { useState } from "react";
import { FaUserCircle, FaArrowLeft, FaEllipsisV } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function UserProfile() {
  const navigate = useNavigate();

  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [leaveReason, setLeaveReason] = useState("");
  const [leaveDate, setLeaveDate] = useState("");
  const [leaveStatus, setLeaveStatus] = useState("");

  const [showResignModal, setShowResignModal] = useState(false);
  const [resignReason, setResignReason] = useState("");
  const [resignFeedback, setResignFeedback] = useState("");
  const [resignStatus, setResignStatus] = useState("");

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    setLeaveStatus("Pending");
    setShowLeaveModal(false);
  };

  const handleResignationSubmit = (e) => {
    e.preventDefault();
    setResignStatus("Submitted - Pending Approval");
    setShowResignModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10 px-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-3xl relative">
        {/* 🔙 Back Arrow */}
        <button
          onClick={() => navigate("/user")}
          className="absolute top-4 left-4 text-gray-600 hover:text-blue-600 flex items-center space-x-1"
        >
          <FaArrowLeft />
          <span className="text-sm">Back</span>
        </button>

        {/* ⋮ Dropdown Menu */}
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
          >
            <FaEllipsisV size={20} />
          </button>

          {menuOpen && (
            <div className="mt-2 bg-white border rounded shadow-lg absolute right-0 z-20 w-40">
              <button
                onClick={() => {
                  navigate("/");
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                Logout
              </button>
              <button
                onClick={() => {
                  setShowLeaveModal(true);
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                Request Leave
              </button>
              <button
                onClick={() => {
                  setShowResignModal(true);
                  setMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                Resign
              </button>
            </div>
          )}
        </div>

        {/* 👤 User Header */}
        <div className="flex items-center space-x-4 mb-6 mt-4">
          <FaUserCircle className="text-5xl text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
            <p className="text-gray-500">Software Engineer</p>
          </div>
        </div>

        {/* 📋 User Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-gray-800">john.doe@example.com</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Mobile</p>
            <p className="text-gray-800">9876543210</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Location</p>
            <p className="text-gray-800">New York, USA</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Joining Date</p>
            <p className="text-gray-800">Jan 15, 2022</p>
          </div>
        </div>

        {/* ✅ Status Alerts */}
        {leaveStatus && (
          <div className="text-sm text-yellow-700 bg-yellow-100 px-4 py-2 mb-4 rounded">
            Leave Request Status: <strong>{leaveStatus}</strong>
          </div>
        )}
        {resignStatus && (
          <div className="text-sm text-red-700 bg-red-100 px-4 py-2 mb-4 rounded">
            Resignation Status: <strong>{resignStatus}</strong>
          </div>
        )}
      </div>

      {/* 🟡 Leave Modal */}
      {showLeaveModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Leave Request</h3>
            <form onSubmit={handleLeaveSubmit} className="space-y-4">
              <input
                type="date"
                value={leaveDate}
                onChange={(e) => setLeaveDate(e.target.value)}
                className="w-full border p-2 rounded"
                required
              />
              <textarea
                value={leaveReason}
                onChange={(e) => setLeaveReason(e.target.value)}
                placeholder="Reason for leave"
                className="w-full border p-2 rounded"
                required
              ></textarea>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowLeaveModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔴 Resignation Modal */}
      {showResignModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Resignation Feedback</h3>
            <form onSubmit={handleResignationSubmit} className="space-y-4">
              <textarea
                value={resignFeedback}
                onChange={(e) => setResignFeedback(e.target.value)}
                placeholder="Your feedback"
                className="w-full border p-2 rounded"
                required
              ></textarea>
              <textarea
                value={resignReason}
                onChange={(e) => setResignReason(e.target.value)}
                placeholder="Reason for resignation"
                className="w-full border p-2 rounded"
                required
              ></textarea>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowResignModal(false)}
                  className="px-4 py-2 bg-gray-200 rounded"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
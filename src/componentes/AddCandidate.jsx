
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function AddCandidate() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;

  const [formData, setFormData] = useState({
    company: "",
    name: "",
    workMobile: "",
    email: "",
    altEmail: "",
    visaType: "",
    visaStartDate: "",
    payRate: "",
    currentLocation: "",
    preferredLocation: "",
    skill: "",
    source: "",
    fees: "",
  });

  const visaOptions = ["H1B", "L1", "OPT", "CPT", "GC", "Citizen"];
  const skillOptions = ["Java", "React", "Python", "AWS", "DevOps"];
  const sourceOptions = ["LinkedIn", "Referral", "Naukri", "Indeed", "Walk-In"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateMobile = (number) => /^[0-9]{10}$/.test(number);
  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check for missing fields
    for (const key in formData) {
      if (!formData[key].trim()) {
        alert(`Please fill in the "${key.replace(/([A-Z])/g, " $1")}" field.`);
        return;
      }
    }

    // Validate mobile and email
    if (!validateMobile(formData.workMobile)) {
      alert("Work Mobile must be a valid 10-digit number.");
      return;
    }

    if (!validateEmail(formData.email) || !validateEmail(formData.altEmail)) {
      alert("Please enter valid email addresses.");
      return;
    }

    if (parseFloat(formData.fees) <= 0 || parseFloat(formData.payRate) <= 0) {
      alert("Fees and Pay Rate must be positive values.");
      return;
    }

    alert("Candidate information submitted successfully.");
    navigate(from === "admin" ? "/admin/master" : "/user");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white p-8 rounded-md shadow-md">
        
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Add New Candidate
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-1">Candidate Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Work Mobile</label>
            <input
              name="workMobile"
              type="tel"
              pattern="[0-9]{10}"
              maxLength="10"
              value={formData.workMobile}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
              placeholder="10-digit number"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
              placeholder="example@domain.com"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Alternative Email</label>
            <input
              name="altEmail"
              type="email"
              value={formData.altEmail}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
              placeholder="example@domain.com"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Visa Type</label>
            <select
              name="visaType"
              value={formData.visaType}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            >
              <option value="">Select Visa Type</option>
              {visaOptions.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Visa Start Date</label>
            <input
              name="visaStartDate"
              type="date"
              value={formData.visaStartDate}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Pay Rate ($)</label>
            <input
              name="payRate"
              type="number"
              min="0"
              step="0.01"
              value={formData.payRate}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Current Location</label>
            <input
              name="currentLocation"
              type="text"
              value={formData.currentLocation}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Preferred Location</label>
            <input
              name="preferredLocation"
              type="text"
              value={formData.preferredLocation}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Candidate Skill</label>
            <select
              name="skill"
              value={formData.skill}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            >
              <option value="">Select Skill</option>
              {skillOptions.map((skill) => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Recruiting Source</label>
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            >
              <option value="">Select Source</option>
              {sourceOptions.map((src) => (
                <option key={src} value={src}>{src}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Fees ($)</label>
            <input
              name="fees"
              type="number"
              min="0"
              step="0.01"
              value={formData.fees}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
              required
            />
          </div>
        </form>

        <div className="flex justify-end mt-8 space-x-4">
          <button
            onClick={() => navigate(from === "admin" ? "/admin/master" : "/user")}
            className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Candidate
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCandidate;

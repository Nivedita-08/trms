import React from "react";
import { Link } from "react-router-dom";

const candidates = [
  {
    id: "001",
    enrolledDate: "2025-07-01",
    company: "Acme Corp",
    name: "Lindsay Walton",
    email: "lindsay.walton@example.com",
    mobile: "+91 9876543210",
    location: "Bangalore",
    followUp: "Called - Interested",
    visa: "Approved",
    recruitment: "Stage 2",
    visaStartDate: "2025-08-15",
  },
  // ... more candidates here
];

export default function ListCandidate() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-300 p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-white text-xl font-semibold">Candidates</h2>
          <p className="text-gray-400 max-w-md mt-1">
            A list of all candidates with their details including enrollment,
            contact, visa status, and recruitment stage.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded">
          Add Candidate
        </button>
      </div>

      <table className="w-full border-collapse table-auto">
        <thead>
          <tr className="border-b border-gray-700 text-left text-gray-400">
            <th className="px-4 py-2 border">ID</th>
            <th className="px-4 py-2 border">Enrolled Date</th>
            <th className="px-4 py-2 border">Company</th>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Mobile</th>
            <th className="px-4 py-2 border">Location</th>
            <th className="px-4 py-2 border">Follow-up</th>
            <th className="px-4 py-2 border">Visa</th>
            <th className="px-4 py-2 border">Recruitment</th>
            <th className="px-4 py-2 border">Visa Start Date</th>
            <th className="px-4 py-2 border"></th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id} className="border-b border-gray-800 hover:bg-gray-800">
              <td className="px-4 py-2 font-semibold text-white">{c.id}</td>
              <td className="px-4 py-2">{c.enrolledDate}</td>
              <td className="px-4 py-2">{c.company}</td>
              <td className="px-4 py-2">{c.name}</td>
              <td className="px-4 py-2">{c.email}</td>
              <td className="px-4 py-2">{c.mobile}</td>
              <td className="px-4 py-2">{c.location}</td>
              <td className="px-4 py-2">{c.followUp}</td>
              <td className="px-4 py-2">{c.visa}</td>
              <td className="px-4 py-2">{c.recruitment}</td>
              <td className="px-4 py-2">{c.visaStartDate}</td>
              <td className="px-4 py-2">
                <Link
                  to={`/candidates/${c.id}/edit`}
                  className="text-indigo-500 hover:text-indigo-400"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

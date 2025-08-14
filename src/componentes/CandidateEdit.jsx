import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CandidateEdit() {
  const { id } = useParams();

  // Candidate data (static for now)
  const candidate = {
    id,
    name: "John Doe",
    contactNumber: "+91 9876543210",
    email: "john.doe@example.com",
    service: "Software Development",
    primarySkill: "React.js",
    enrollmentDate: "2025-08-01",
    enrollmentStatus: "Active",
    offerLetterSendDate: "2025-08-02",
    emergencyContact: "+91 9123456789",
    tentativeTrainingStart: "2025-08-10",
    enrollmentFormNo: "ENR-2025-001",
    sendingEnrollmentDate: "2025-08-03",
    receivingEnrollmentDate: "2025-08-04",
    employmentLetterStart: "2025-08-05",
    recruiterName: "Jane Smith",
    payment: {
      transactionId: "TXN-123456789",
      totalAmount: "₹50,000",
      paidAmount: "₹30,000",
      paymentDate: "2025-08-06",
      dueAmount: "₹20,000",
      paymentMode: "Bank Transfer",
      dueDate: "2025-08-15",
    },
  };

  // Simulated last update info
  const lastUpdated = {
    name: "Jane Smith",
    datetime: "2025-08-07 14:35",
  };

  const [formType, setFormType] = useState("generate");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedFileLink, setUploadedFileLink] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [followUpRemark, setFollowUpRemark] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [nextFollowUpDate, setNextFollowUpDate] = useState("");
  const [followUps, setFollowUps] = useState([]);
  const currentUserId = "HRUser123";
  const generatedEnrollmentFormLink = "https://example.com/generated-enrollment-form.pdf";

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setUploadedFileLink(null);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }
    setUploading(true);
    setTimeout(() => {
      alert(`File "${selectedFile.name}" uploaded successfully!`);
      const fakeUploadedLink = URL.createObjectURL(selectedFile);
      setUploadedFileLink(fakeUploadedLink);
      setSelectedFile(null);
      setUploading(false);
    }, 1500);
  };

  const handleSendMail = () => {
    alert(`Mail sent for the ${formType === "generate" ? "Enrollment Form" : "Employment Form"}`);
  };

  const handleFollowUpSubmit = () => {
    if (!followUpRemark.trim()) {
      alert("Please enter a follow up remark.");
      return;
    }
    if (!followUpDate) {
      alert("Please select a follow up date.");
      return;
    }

    const newFollowUp = {
      remark: followUpRemark.trim(),
      followUpDate,
      nextFollowUpDate: nextFollowUpDate || "-",
      followUpBy: currentUserId,
    };

    setFollowUps((prev) => [newFollowUp, ...prev]);
    setFollowUpRemark("");
    setFollowUpDate("");
    setNextFollowUpDate("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 space-y-12">
      <Link to="/" className="text-indigo-400 hover:underline">
        &larr; Back to Candidates List
      </Link>

      {/* Header with candidate name and buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-3xl font-bold">
          Edit Candidate Details (ID: {id})<br />
          <button
            type="button"
            className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded text-white font-semibold"
            onClick={() => alert("Enrollment button clicked!")}
          >
            Enrollment
          </button>
        </h1>

        <div className="flex items-center space-x-4">
          <button
            type="button"
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded text-white font-semibold"
            onClick={() => alert("Edit clicked")}
          >
            Edit
          </button>

          <div className="bg-gray-800 rounded px-4 py-2 text-sm text-gray-300 text-right">
            <div>Updated by: <span className="text-indigo-400">{lastUpdated.name}</span></div>
            <div>{lastUpdated.datetime}</div>
          </div>
        </div>
      </div>

      {/* Enrollment Details */}
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          Enrollment Related Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-800 p-6 rounded-2xl shadow">
          <div><strong>Name:</strong> {candidate.name}</div>
          <div><strong>Contact Number:</strong> {candidate.contactNumber}</div>
          <div><strong>Email ID:</strong> {candidate.email}</div>
          <div><strong>Service:</strong> {candidate.service}</div>
          <div><strong>Primary Skill:</strong> {candidate.primarySkill}</div>
          <div><strong>Enrollment Date:</strong> {candidate.enrollmentDate}</div>
          <div><strong>Enrollment Status:</strong> {candidate.enrollmentStatus}</div>
          <div><strong>Offer Letter Send Date:</strong> {candidate.offerLetterSendDate}</div>
          <div><strong>Emergency Contact Detail:</strong> {candidate.emergencyContact}</div>
          <div><strong>Tentative Training Start Date:</strong> {candidate.tentativeTrainingStart}</div>
          <div><strong>Enrollment Form No:</strong> {candidate.enrollmentFormNo}</div>
          <div><strong>Sending Enrollment Date:</strong> {candidate.sendingEnrollmentDate}</div>
          <div><strong>Receiving Enrollment Date:</strong> {candidate.receivingEnrollmentDate}</div>
          <div><strong>Employment Letter Start Date:</strong> {candidate.employmentLetterStart}</div>
          <div><strong>Recruiter Name:</strong> {candidate.recruiterName}</div>
        </div>
      </div>

      {/* Payment Details */}
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-green-400">
          Payment Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-800 p-6 rounded-2xl shadow">
          <div><strong>Transaction Id:</strong> {candidate.payment.transactionId}</div>
          <div><strong>Total Amount:</strong> {candidate.payment.totalAmount}</div>
          <div><strong>Paid Amount:</strong> {candidate.payment.paidAmount}</div>
          <div><strong>Payment Date:</strong> {candidate.payment.paymentDate}</div>
          <div><strong>Due Amount:</strong> {candidate.payment.dueAmount}</div>
          <div><strong>Payment Mode:</strong> {candidate.payment.paymentMode}</div>
          <div><strong>Due Date:</strong> {candidate.payment.dueDate}</div>
        </div>
      </div>

      {/* Enrollment Documents */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-indigo-400">
          Enrollment Related Documents
        </h2>

        <div className="mb-6 space-x-6">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="radio"
              name="formType"
              value="generate"
              checked={formType === "generate"}
              onChange={() => {
                setFormType("generate");
                setSelectedFile(null);
                setUploadedFileLink(null);
              }}
              className="form-radio text-indigo-500"
            />
            <span className="ml-2">Generate Enrollment Form</span>
          </label>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="radio"
              name="formType"
              value="upload"
              checked={formType === "upload"}
              onChange={() => {
                setFormType("upload");
                setSelectedFile(null);
                setUploadedFileLink(null);
              }}
              className="form-radio text-indigo-500"
            />
            <span className="ml-2">Upload Employment Form</span>
          </label>
        </div>

        {formType === "generate" && (
          <div className="bg-gray-800 p-6 rounded-2xl shadow max-w-3xl space-y-4">
            <a
              href={generatedEnrollmentFormLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 underline hover:text-indigo-300"
            >
              View Generated Enrollment Form
            </a>
            <button
              onClick={handleSendMail}
              className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
            >
              Send Mail
            </button>
          </div>
        )}

        {formType === "upload" && (
          <div className="bg-gray-800 p-6 rounded-2xl shadow max-w-3xl space-y-6">
            <div>
              <label
                htmlFor="employment-upload"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Employment Form Upload
              </label>
              <input
                id="employment-upload"
                type="file"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-300
                  file:mr-4 file:py-2 file:px-4
                  file:rounded file:border-0
                  file:text-sm file:font-semibold
                  file:bg-indigo-600 file:text-white
                  hover:file:bg-indigo-500
                  cursor-pointer"
                accept=".pdf,.doc,.docx"
              />
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleCancel}
                disabled={!selectedFile && !uploadedFileLink}
                className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-500 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={!selectedFile || uploading}
                className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>

            {uploadedFileLink && (
              <div className="text-gray-300 text-sm">
                Uploaded File:{" "}
                <a
                  href={uploadedFileLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-indigo-400 hover:text-indigo-300"
                >
                  View Employment Form
                </a>
              </div>
            )}

            <button
              onClick={handleSendMail}
              disabled={!uploadedFileLink}
              className="mt-4 rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
            >
              Send Mail
            </button>
          </div>
        )}
      </section>

      {/* Follow Up Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">Follow Up</h2>
        <div className="bg-gray-800 p-6 rounded-2xl shadow max-w-3xl space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Follow Up Remark</label>
            <textarea
              value={followUpRemark}
              onChange={(e) => setFollowUpRemark(e.target.value)}
              rows={3}
              className="w-full rounded-md border border-gray-600 bg-gray-900 p-2 text-white resize-none"
              placeholder="Enter follow up remark"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Follow Up Date</label>
              <input
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="w-full rounded-md border border-gray-600 bg-gray-900 p-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Next Follow Up Date (Optional)</label>
              <input
                type="date"
                value={nextFollowUpDate}
                onChange={(e) => setNextFollowUpDate(e.target.value)}
                className="w-full rounded-md border border-gray-600 bg-gray-900 p-2 text-white"
              />
            </div>
          </div>

          <button
            onClick={handleFollowUpSubmit}
            className="rounded bg-yellow-600 px-6 py-2 text-white hover:bg-yellow-500"
          >
            Submit Follow Up
          </button>

          {followUps.length > 0 && (
            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full table-auto border-collapse border border-gray-700">
                <thead>
                  <tr className="bg-yellow-700 text-white">
                    <th className="border border-gray-600 px-4 py-2 text-left">Remark</th>
                    <th className="border border-gray-600 px-4 py-2 text-left">Follow Up Date</th>
                    <th className="border border-gray-600 px-4 py-2 text-left">Next Follow Up Date</th>
                    <th className="border border-gray-600 px-4 py-2 text-left">Follow Up By</th>
                  </tr>
                </thead>
                <tbody>
                  {followUps.map((fu, idx) => (
                    <tr key={idx} className="even:bg-gray-700 odd:bg-gray-800">
                      <td className="border border-gray-600 px-4 py-2">{fu.remark}</td>
                      <td className="border border-gray-600 px-4 py-2">{fu.followUpDate}</td>
                      <td className="border border-gray-600 px-4 py-2">{fu.nextFollowUpDate}</td>
                      <td className="border border-gray-600 px-4 py-2">{fu.followUpBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { FaUserCircle } from "react-icons/fa";

// function EditableCell({ value, type = "text", options = [], onChange }) {
//   const [isEditing, setIsEditing] = useState(false);
//   const [tempValue, setTempValue] = useState(value || "");

//   const handleBlur = () => {
//     setIsEditing(false);
//     onChange(tempValue);
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       setIsEditing(false);
//       onChange(tempValue);
//     }
//   };

//   return (
//     <td
//       className="px-4 py-2 border text-sm text-gray-700 cursor-pointer hover:bg-gray-100"
//       onClick={() => setIsEditing(true)}
//     >
//       {isEditing ? (
//         type === "select" ? (
//           <select
//             className="w-full border p-1 rounded"
//             value={tempValue}
//             onChange={(e) => setTempValue(e.target.value)}
//             onBlur={handleBlur}
//             autoFocus
//           >
//             <option value="">Select</option>
//             {options.map((opt) => (
//               <option key={opt} value={opt}>
//                 {opt}
//               </option>
//             ))}
//           </select>
//         ) : (
//           <input
//             type={type}
//             className="w-full border p-1 rounded"
//             value={tempValue}
//             onChange={(e) => setTempValue(e.target.value)}
//             onBlur={handleBlur}
//             onKeyDown={handleKeyDown}
//             autoFocus
//           />
//         )
//       ) : (
//         <div className="flex justify-between items-center">
//           <span className={tempValue ? "text-gray-800" : "text-gray-400"}>
//             {tempValue || "Click to edit"}
//           </span>
//           {type === "select" && <span className="ml-2 text-gray-400">▾</span>}
//         </div>
//       )}
//     </td>
//   );
// }

// function EditableGrid({ data }) {
//   return (
//     <div className="overflow-auto h-full">
//       <table className="min-w-full border border-gray-200 bg-white">
//         <thead className="bg-gray-100 text-xs text-gray-600 uppercase sticky top-0 z-10">
//           <tr>
//             <th className="px-4 py-2 border">ID</th>
//             <th className="px-4 py-2 border">Enrolled Date</th>
//             <th className="px-4 py-2 border">Company</th>
//             <th className="px-4 py-2 border">Name</th>
//             <th className="px-4 py-2 border">Email</th>
//             <th className="px-4 py-2 border">Mobile</th>
//             <th className="px-4 py-2 border">Location</th>
//             <th className="px-4 py-2 border">Follow-up</th>
//             <th className="px-4 py-2 border">Visa</th>
//             <th className="px-4 py-2 border">Recruitment</th>
//             <th className="px-4 py-2 border">Visa Start Date</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((formData, index) => (
//             <tr key={index}>
//               <EditableCell value={formData.id} onChange={() => {}} />
//               <EditableCell type="date" value={formData.enrolledDate} onChange={() => {}} />
//               <EditableCell
//                 type="select"
//                 value={formData.company}
//                 options={["Company A", "Company B", "Company C"]}
//                 onChange={() => {}}
//               />
//               <EditableCell value={formData.name} onChange={() => {}} />
//               <EditableCell type="email" value={formData.email} onChange={() => {}} />
//               <EditableCell type="tel" value={formData.mobile} onChange={() => {}} />
//               <EditableCell value={formData.location} onChange={() => {}} />
//               <EditableCell type="datetime-local" value={formData.followUp} onChange={() => {}} />
//               <EditableCell
//                 type="select"
//                 value={formData.visa}
//                 options={["H1B", "OPT", "L2", "GC"]}
//                 onChange={() => {}}
//               />
//               <EditableCell
//                 type="select"
//                 value={formData.recruitment}
//                 options={["Direct", "Agency", "Referral"]}
//                 onChange={() => {}}
//               />
//               <EditableCell type="date" value={formData.visaStart} onChange={() => {}} />
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default function UserPage() {
//   const router = useRouter();
  
//   const [showSearchModal, setShowSearchModal] = useState(false);
//   const [searchField, setSearchField] = useState("name");
//   const [searchValue, setSearchValue] = useState("");
//   const [showFreePoolSection, setShowFreePoolSection] = useState(false);
//   const [showAllProfilesSection, setShowAllProfilesSection] = useState(true);

//   const [allCandidates, setAllCandidates] = useState([]);
//   const [freePoolCandidates, setFreePoolCandidates] = useState([]);

//   // Toggle group state
//   const toggleOptions = [
//     { id: "showAll", label: "Show All" },
//     { id: "freePool", label: "Free Pool" },
//     { id: "search", label: "Search" },
//   ];

//   const [selectedToggle, setSelectedToggle] = useState("showAll");

//   // Fetch candidates from backend on mount
//   useEffect(() => {
//     // TODO: Replace with actual API call
//     // Example:
//     // fetch('/api/candidates')
//     //   .then(res => res.json())
//     //   .then(data => setAllCandidates(data));
//   }, []);

//   const searchResults = allCandidates.filter((item) =>
//     item[searchField]?.toLowerCase().includes(searchValue.toLowerCase())
//   );

//   const handleShowAllProfilesClick = () => {
//     setShowAllProfilesSection(true);
//     setShowFreePoolSection(false);
//     setShowSearchModal(false);
//   };

//   const handleFreePoolClick = () => {
//     setShowFreePoolSection(true);
//     setShowSearchModal(false);
//     setShowAllProfilesSection(false);
//   };

//   const handleSearchClick = () => {
//     setShowSearchModal(true);
//     setShowFreePoolSection(false);
//     setShowAllProfilesSection(false);
//   };

//   const handleToggleClick = (id) => {
//     setSelectedToggle(id);
//     if (id === "showAll") {
//       handleShowAllProfilesClick();
//     } else if (id === "freePool") {
//       handleFreePoolClick();
//     } else if (id === "search") {
//       handleSearchClick();
//     }
//   };

//   let gridData = [];
//   if (showAllProfilesSection) gridData = allCandidates;
//   else if (showFreePoolSection) gridData = freePoolCandidates;
//   else if (showSearchModal) gridData = searchResults;

//   return (
//     <div className="min-h-screen bg-blue-50 flex flex-col">
//       <nav className="bg-white shadow-md p-4 flex justify-between items-center flex-shrink-0">
//         <div
//           className="flex items-center space-x-2 hover:bg-blue-100 p-2 rounded cursor-pointer"
//           onClick={() => navigate("/profile")}
//         >
//           <FaUserCircle className="text-blue-600 text-2xl" />
//           <span className="text-blue-700 font-semibold text-lg">Profile</span>
//         </div>
//         <button
//           onClick={() => navigate("/add-candidate")}
//           className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Add New Candidate
//         </button>
//       </nav>

//       <main className="p-6 flex flex-col flex-grow">
//         <div className="w-full max-w-full flex flex-col h-full">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-2xl font-bold text-blue-900">User Dashboard</h2>
//             <div className="inline-flex rounded-md bg-gray-700 p-1">
//               {toggleOptions.map(({ id, label }, i) => {
//                 const isSelected = selectedToggle === id;
//                 return (
//                   <button
//                     key={id}
//                     type="button"
//                     onClick={() => handleToggleClick(id)}
//                     className={`px-4 py-2 text-sm font-semibold transition-colors
//                       ${
//                         isSelected
//                           ? "bg-gray-900 text-white"
//                           : "text-gray-300 hover:bg-gray-800 hover:text-white"
//                       }
//                       ${
//                         i === 0
//                           ? "rounded-l-md"
//                           : i === toggleOptions.length - 1
//                           ? "rounded-r-md"
//                           : ""
//                       }
//                     `}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Grid container grows and scrolls */}
//           <div className="bg-white p-4 shadow rounded flex-grow min-h-0">
//             <EditableGrid data={gridData} />
//           </div>
//         </div>
//       </main>

//       {showSearchModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//           <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
//             <h2 className="text-lg font-semibold mb-4">Search Candidates</h2>
//             <div className="flex space-x-2 mb-4">
//               <select
//                 value={searchField}
//                 onChange={(e) => setSearchField(e.target.value)}
//                 className="border px-2 py-1 rounded w-1/3"
//               >
//                 <option value="name">Name</option>
//                 <option value="email">Email</option>
//                 <option value="id">ID</option>
//               </select>
//               <input
//                 type="text"
//                 placeholder="Enter value"
//                 value={searchValue}
//                 onChange={(e) => setSearchValue(e.target.value)}
//                 className="border px-2 py-1 rounded w-2/3"
//               />
//             </div>
//             <div className="flex justify-end">
//               <button
//                 className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                 onClick={() => setShowSearchModal(false)}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaUserCircle } from "react-icons/fa";

// Editable Cell Component
function EditableCell({ value, type = "text", options = [] }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value || "");

  const handleBlur = () => setIsEditing(false);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") setIsEditing(false);
  };

  return (
    <td
      className="px-4 py-2 border text-sm text-gray-700 cursor-pointer hover:bg-gray-100"
      onClick={() => setIsEditing(true)}
    >
      {isEditing ? (
        type === "select" ? (
          <select
            className="w-full border p-1 rounded"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleBlur}
            autoFocus
          >
            <option value="">Select</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            className="w-full border p-1 rounded"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        )
      ) : (
        <div className="flex justify-between items-center">
          <span className={tempValue ? "text-gray-800" : "text-gray-400"}>
            {tempValue || "Click to edit"}
          </span>
          {type === "select" && <span className="ml-2 text-gray-400">▾</span>}
        </div>
      )}
    </td>
  );
}

export default function UserPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Login protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "user") {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, []);

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchField, setSearchField] = useState("name");
  const [searchValue, setSearchValue] = useState("");
  const [showFreePoolSection, setShowFreePoolSection] = useState(false);
  const [showAllProfilesSection, setShowAllProfilesSection] = useState(true);

  const [allCandidates, setAllCandidates] = useState([]);
  const [freePoolCandidates, setFreePoolCandidates] = useState([]);

  const toggleOptions = [
    { id: "showAll", label: "Show All" },
    { id: "freePool", label: "Free Pool" },
    { id: "search", label: "Search" },
  ];

  const [selectedToggle, setSelectedToggle] = useState("showAll");

  useEffect(() => {
    // TODO: Fetch candidates from API
  }, []);

  const searchResults = allCandidates.filter((item) =>
    item[searchField]?.toLowerCase().includes(searchValue.toLowerCase())
  );

  const handleToggleClick = (id) => {
    setSelectedToggle(id);
    if (id === "showAll") {
      setShowAllProfilesSection(true);
      setShowFreePoolSection(false);
      setShowSearchModal(false);
    } else if (id === "freePool") {
      setShowAllProfilesSection(false);
      setShowFreePoolSection(true);
      setShowSearchModal(false);
    } else if (id === "search") {
      setShowAllProfilesSection(false);
      setShowFreePoolSection(false);
      setShowSearchModal(true);
    }
  };

  let gridData = [];
  if (showAllProfilesSection) gridData = allCandidates;
  else if (showFreePoolSection) gridData = freePoolCandidates;
  else if (showSearchModal) gridData = searchResults;

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center flex-shrink-0">
        <div
          className="flex items-center space-x-2 hover:bg-blue-100 p-2 rounded cursor-pointer"
          onClick={() => router.push("/profile")}
        >
          <FaUserCircle className="text-blue-600 text-2xl" />
          <span className="text-blue-700 font-semibold text-lg">Profile</span>
        </div>
        <button
          onClick={() => router.push("/add-candidate")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add New Candidate
        </button>
      </nav>

      {/* Main Content */}
      <main className="p-6 flex flex-col flex-grow">
        <div className="w-full max-w-full flex flex-col h-full">
          {/* Toggle Buttons */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-blue-900">User Dashboard</h2>
            <div className="inline-flex rounded-md bg-gray-700 p-1">
              {toggleOptions.map(({ id, label }, i) => {
                const isSelected = selectedToggle === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleToggleClick(id)}
                    className={`px-4 py-2 text-sm font-semibold transition-colors
                      ${
                        isSelected
                          ? "bg-gray-900 text-white"
                          : "text-gray-300 hover:bg-gray-800 hover:text-white"
                      }
                      ${
                        i === 0
                          ? "rounded-l-md"
                          : i === toggleOptions.length - 1
                          ? "rounded-r-md"
                          : ""
                      }
                    `}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <div className="bg-white p-4 shadow rounded flex-grow min-h-0 overflow-auto">
            <table className="min-w-full border border-gray-200 bg-white">
              <thead className="bg-gray-100 text-xs text-gray-600 uppercase sticky top-0 z-10">
                <tr>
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
                </tr>
              </thead>
              <tbody>
                {gridData.map((formData, rowIndex) => (
                  <tr key={rowIndex}>
                    <EditableCell value={formData.id} />
                    <EditableCell value={formData.enrolledDate} type="date" />
                    <EditableCell
                      value={formData.company}
                      type="select"
                      options={["Company A", "Company B", "Company C"]}
                    />
                    <EditableCell value={formData.name} />
                    <EditableCell value={formData.email} type="email" />
                    <EditableCell value={formData.mobile} type="tel" />
                    <EditableCell value={formData.location} />
                    <EditableCell value={formData.followUp} type="datetime-local" />
                    <EditableCell
                      value={formData.visa}
                      type="select"
                      options={["H1B", "OPT", "L2", "GC"]}
                    />
                    <EditableCell
                      value={formData.recruitment}
                      type="select"
                      options={["Direct", "Agency", "Referral"]}
                    />
                    <EditableCell value={formData.visaStart} type="date" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Search Candidates</h2>
            <div className="flex space-x-2 mb-4">
              <select
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
                className="border px-2 py-1 rounded w-1/3"
              >
                <option value="name">Name</option>
                <option value="email">Email</option>
                <option value="id">ID</option>
              </select>
              <input
                type="text"
                placeholder="Enter value"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="border px-2 py-1 rounded w-2/3"
              />
            </div>
            <div className="flex justify-end">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={() => setShowSearchModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

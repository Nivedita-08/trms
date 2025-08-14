// "use client";
// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
  
// export default function Login() {
//   const [role, setRole] = useState("user");
//   const [adminType, setAdminType] = useState("hr");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();

//   const credentials = {
//     user: { username: "user", password: "user123" },
//     admin: {
//       hr: { username: "hradmin", password: "hr123" },
//       master: { username: "masteradmin", password: "master123" },
//     },
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (role === "admin") {
//       const validAdmin = credentials.admin[adminType];
//       if (username === validAdmin.username && password === validAdmin.password) {
//         localStorage.setItem("token", "12345");
//         localStorage.setItem("role", `admin-${adminType}`);
//         alert(`Logged in as ${adminType === "hr" ? "HR Admin" : "Admin Master"}`);
//         router.push(`/admin/${adminType}`);
//       } else {
//         alert("Invalid admin credentials");
//       }
//     } else {
//       const validUser = credentials.user;
//       if (username === validUser.username && password === validUser.password) {
//         localStorage.setItem("token", "12345");
//         localStorage.setItem("role", "user");
//         alert("Logged in as User");
//         router.push("/user");
//       } else {
//         alert("Invalid user credentials");
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center px-6 py-12 bg-gray-900">
//       {/* Back Button */}
//       <div className="absolute top-6 left-6">
//         <button
//           onClick={() => router.push("/")}
//           className="text-white bg-indigo-500 px-3 py-1 rounded hover:bg-indigo-400"
//         >
//           ⬅ Back to Basic Page
//         </button>
//       </div>

//       <div className="sm:mx-auto sm:w-full sm:max-w-sm">
//         <img
//           alt="Your Company"
//           src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
//           className="mx-auto h-10 w-auto"
//         />
//         <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
//           Sign in to your account
//         </h2>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
//         {/* Role Switch */}
//         <div className="flex justify-center mb-4 space-x-4">
//           <button
//             type="button"
//             className={`px-4 py-2 rounded ${
//               role === "user"
//                 ? "bg-indigo-500 text-white"
//                 : "bg-gray-700 text-gray-300"
//             }`}
//             onClick={() => setRole("user")}
//           >
//             User
//           </button>
//           <button
//             type="button"
//             className={`px-4 py-2 rounded ${
//               role === "admin"
//                 ? "bg-indigo-500 text-white"
//                 : "bg-gray-700 text-gray-300"
//             }`}
//             onClick={() => setRole("admin")}
//           >
//             Admin
//           </button>
//         </div>

//         {/* Admin Type Selector */}
//         {role === "admin" && (
//           <div className="mb-4">
//             <label className="block text-gray-300 mb-1 text-sm">Admin Type</label>
//             <select
//               className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
//               value={adminType}
//               onChange={(e) => setAdminType(e.target.value)}
//             >
//               <option value="hr">HR</option>
//               <option value="master">Admin Master</option>
//             </select>
//           </div>
//         )}

//         {/* Login Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label htmlFor="username" className="block text-sm font-medium text-gray-100">
//               Username
//             </label>
//             <div className="mt-2">
//               <input
//                 id="username"
//                 name="username"
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//                 className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
//               />
//             </div>
//           </div>

//           <div>
//             <label htmlFor="password" className="block text-sm font-medium text-gray-100">
//               Password
//             </label>
//             <div className="mt-2">
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm"
//               />
//             </div>
//           </div>

//           <div>
//             <button
//               type="submit"
//               className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
//             >
//               Sign in
//             </button>
//           </div>
//         </form>

//         <p className="mt-10 text-center text-sm text-gray-400">
//           Not a member?{" "}
//           <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
//             Start a 14 day free trial
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }


// componentes/Login.jsx
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [role, setRole] = useState("user");
  const [adminType, setAdminType] = useState("hr");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const credentials = {
    user: { username: "user", password: "user123" },
    admin: {
      hr: { username: "hradmin", password: "hr123" },
      master: { username: "masteradmin", password: "master123" },
    },
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const roleStored = localStorage.getItem("role");
    if (token && roleStored?.startsWith("user")) router.replace("/user");
    else if (token && roleStored?.startsWith("admin"))
      router.replace(`/admin/${roleStored.split("-")[1]}`);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === "admin") {
      const validAdmin = credentials.admin[adminType];
      if (username === validAdmin.username && password === validAdmin.password) {
        localStorage.setItem("token", "12345");
        localStorage.setItem("role", `admin-${adminType}`);
        alert(`Logged in as ${adminType === "hr" ? "HR Admin" : "Admin Master"}`);
        router.replace(`/admin/${adminType}`);
      } else alert("Invalid admin credentials");
    } else {
      const validUser = credentials.user;
      if (username === validUser.username && password === validUser.password) {
        localStorage.setItem("token", "12345");
        localStorage.setItem("role", "user");
        alert("Logged in as User");
        router.replace("/user");
      } else alert("Invalid user credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 py-12 bg-gray-900">
      <h2 className="text-center text-2xl font-bold text-white mb-6">Sign in to your account</h2>
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-sm">
        {/* Role Switch */}
        <div className="flex justify-center space-x-4">
          <button
            type="button"
            className={`px-4 py-2 rounded ${role === "user" ? "bg-indigo-500 text-white" : "bg-gray-700 text-gray-300"}`}
            onClick={() => setRole("user")}
          >
            User
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded ${role === "admin" ? "bg-indigo-500 text-white" : "bg-gray-700 text-gray-300"}`}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        {/* Admin Type Selector */}
        {role === "admin" && (
          <select
            className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-white"
            value={adminType}
            onChange={(e) => setAdminType(e.target.value)}
          >
            <option value="hr">HR</option>
            <option value="master">Admin Master</option>
          </select>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="block w-full rounded-md px-3 py-1.5"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="block w-full rounded-md px-3 py-1.5"
        />

        <button
          type="submit"
          className="w-full bg-indigo-500 text-white py-2 rounded hover:bg-indigo-400"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}

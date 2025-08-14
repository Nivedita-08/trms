"use client"; // Must be at the top

import { useRouter } from "next/navigation";

export default function BasicPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-6">
        {/* Logo */}
        <div className="flex items-center">
          <svg
            className="h-8 w-8 text-indigo-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 0L24 6v6c0 6.627-5.373 12-12 12S0 18.627 0 12V6l12-6z" />
          </svg>
        </div>

        {/* Login */}
        <button
          className="text-sm font-medium hover:text-indigo-400 flex items-center"
          onClick={() => router.push("/login")}
        >
          Log in <span className="ml-1">→</span>
        </button>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-28 px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Welcome to TRMS PORTAL
        </h1>
      </header>
    </div>
  );
}

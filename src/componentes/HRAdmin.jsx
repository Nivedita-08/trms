import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogPanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, PencilIcon, UserCircleIcon, BriefcaseIcon, CalendarIcon } from '@heroicons/react/20/solid';
import { FaUsers, FaUserPlus } from 'react-icons/fa';

const navigation = [
  
];

export default function HRDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleListCandidates = () => navigate('/list-candidate');
  const handleAddCandidate = () => navigate('/add-candidate1');
  const handleProfileClick = () => navigate('/hr/profile');

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      {/* HEADER */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1">
            <a onClick={() => navigate('/basic')} className="-m-1.5 p-1.5 cursor-pointer">
              <span className="sr-only">Your Company</span>
              <img
                alt="Logo"
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                className="h-8 w-auto"
              />
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-300 hover:text-white"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a
                key={item.name}
                onClick={() => navigate(item.href)}
                className="text-sm font-semibold text-gray-300 hover:text-white cursor-pointer"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <button onClick={handleProfileClick} className="text-sm font-semibold text-gray-300 hover:text-white">
              Profile →
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-800 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-700">
            <div className="flex items-center justify-between">
              <a onClick={() => navigate('/basic')} className="-m-1.5 p-1.5 cursor-pointer">
                <img
                  alt="Logo"
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  className="h-8 w-auto"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-300 hover:text-white"
              >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  onClick={() => navigate(item.href)}
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-300 hover:bg-gray-700 hover:text-white cursor-pointer"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      {/* MAIN CONTENT */}
      <main className="pt-28 px-6">
        <div className="max-w-7xl mx-auto lg:flex lg:items-center lg:justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">HR Dashboard</h2>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center">
                <UserCircleIcon className="mr-1.5 h-5 w-5 text-gray-500" /> HR Name
              </span>
              <span className="flex items-center">
                <BriefcaseIcon className="mr-1.5 h-5 w-5 text-gray-500" /> HR Department
              </span>
              <span className="flex items-center">
                <CalendarIcon className="mr-1.5 h-5 w-5 text-gray-500" /> August 2025
              </span>
            </div>
          </div>
          <button
            onClick={handleProfileClick}
            className="mt-4 lg:mt-0 flex items-center rounded-md bg-gray-800 px-4 py-2 text-sm font-semibold text-white shadow ring-1 ring-gray-700 hover:bg-gray-700"
          >
            <PencilIcon className="mr-2 h-5 w-5 text-gray-400" /> Profile
          </button>
        </div>

        {/* ACTION CARDS */}
        <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2">
          {/* List Candidates */}
          <div
            onClick={handleListCandidates}
            className="cursor-pointer bg-gray-800 p-6 rounded-3xl shadow hover:shadow-lg hover:bg-gray-700 transition"
          >
            <div className="flex items-center space-x-3 text-blue-400 mb-4">
              <FaUsers className="text-2xl" />
              <h2 className="text-xl font-semibold">List Candidates</h2>
            </div>
            <p className="text-gray-400">
              View and manage the list of candidates in the recruitment process.
            </p>
          </div>

          {/* Add Candidate */}
          <div
            onClick={handleAddCandidate}
            className="cursor-pointer bg-gray-800 p-6 rounded-3xl shadow hover:shadow-lg hover:bg-gray-700 transition"
          >
            <div className="flex items-center space-x-3 text-green-400 mb-4">
              <FaUserPlus className="text-2xl" />
              <h2 className="text-xl font-semibold">Add Candidate</h2>
            </div>
            <p className="text-gray-400">
              Add a new candidate to the recruitment system.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

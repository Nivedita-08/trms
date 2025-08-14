import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaClipboardList,
  FaBriefcase
} from "react-icons/fa";
import {
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  LinkIcon,
  PencilIcon,
  UserCircleIcon
} from "@heroicons/react/20/solid";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Dialog
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";

const user = {
  name: "Admin Name",
  email: "admin@example.com",
  imageUrl:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
};

const navigation = [
  { name: "Dashboard", href: "#", current: true },
  { name: "Recruitment", href: "#", current: false },
  { name: "Sales", href: "#", current: false }
];

const userNavigation = [
  { name: "Your profile", href: "#" },
  { name: "Settings", href: "#" },
  { name: "Sign out", href: "#" }
];

const users = [
  { name: "Lindsay Walton", title: "Front-end Developer", email: "lindsay.walton@example.com", role: "Member" },
  { name: "Courtney Henry", title: "Designer", email: "courtney.henry@example.com", role: "Admin" },
  { name: "Tom Cook", title: "Director of Product", email: "tom.cook@example.com", role: "Member" },
  { name: "Whitney Francis", title: "Copywriter", email: "whitney.francis@example.com", role: "Admin" },
  { name: "Leonard Krasner", title: "Senior Designer", email: "leonard.krasner@example.com", role: "Owner" },
  { name: "Floyd Miles", title: "Principal Designer", email: "floyd.miles@example.com", role: "Member" }
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AdminMaster() {
  const navigate = useNavigate();
  const [isUsersOpen, setIsUsersOpen] = useState(false);

  const handleAddRecruitment = () => navigate("/add-candidate", { state: { from: "admin" } });
  const handleAddSales = () => alert("Redirect to Sales Employee form (to be implemented)");
  const handleProfileClick = () => navigate("/admin/profile");

  return (
    <div className="min-h-full bg-gray-900">
      {/* Top Navigation */}
      <Disclosure as="nav" className="bg-gray-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <img
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="Logo"
                className="size-8"
              />
              <div className="hidden md:block ml-10 flex items-baseline space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className={classNames(
                      item.current
                        ? "bg-gray-950/50 text-white"
                        : "text-gray-300 hover:bg-white/5 hover:text-white",
                      "rounded-md px-3 py-2 text-sm font-medium"
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <button className="relative rounded-full p-1 text-gray-400 hover:text-white focus:outline-none">
                  <BellIcon className="size-6" />
                </button>

                {/* Profile dropdown */}
                <Menu as="div" className="relative ml-3">
                  <MenuButton className="relative flex max-w-xs items-center rounded-full">
                    <img
                      src={user.imageUrl}
                      alt=""
                      className="size-8 rounded-full outline -outline-offset-1 outline-white/10"
                    />
                  </MenuButton>
                  <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-gray-800 py-1">
                    {userNavigation.map((item) => (
                      <MenuItem key={item.name}>
                        <a
                          href={item.href}
                          className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                        >
                          {item.name}
                        </a>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              </div>
            </div>

            <div className="-mr-2 flex md:hidden">
              <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white">
                <Bars3Icon className="block size-6" />
              </DisclosureButton>
            </div>
          </div>
        </div>

        <DisclosurePanel className="md:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
            {navigation.map((item) => (
              <DisclosureButton
                key={item.name}
                as="a"
                href={item.href}
                className={classNames(
                  item.current
                    ? "bg-gray-950/50 text-white"
                    : "text-gray-300 hover:bg-white/5 hover:text-white",
                  "block rounded-md px-3 py-2 text-base font-medium"
                )}
              >
                {item.name}
              </DisclosureButton>
            ))}
          </div>
        </DisclosurePanel>
      </Disclosure>

      {/* Header */}
      <header className="bg-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-white">Admin Dashboard</h1>
          <div className="mt-2 flex flex-wrap space-x-6 text-sm text-gray-400">
            <span className="flex items-center"><UserCircleIcon className="h-5 w-5 mr-1" /> {user.name}</span>
            <span className="flex items-center"><BriefcaseIcon className="h-5 w-5 mr-1" /> HR Department</span>
            <span className="flex items-center"><CalendarIcon className="h-5 w-5 mr-1" /> August 2025</span>
          </div>
          <div className="mt-4 flex space-x-3">
            <button onClick={handleProfileClick} className="bg-white text-gray-900 px-3 py-2 rounded-md text-sm font-semibold shadow-sm">
              <PencilIcon className="h-5 w-5 mr-1 inline" /> Profile
            </button>
            <button onClick={handleAddRecruitment} className="bg-white text-gray-900 px-3 py-2 rounded-md text-sm font-semibold shadow-sm">
              <LinkIcon className="h-5 w-5 mr-1 inline" /> Add Recruitment
            </button>
            <button onClick={handleAddSales} className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-semibold shadow-sm">
              <CheckIcon className="h-5 w-5 mr-1 inline" /> Add Sales
            </button>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <main className="mx-auto max-w-7xl px-4 py-6 grid gap-6 lg:grid-cols-3 lg:grid-rows-2">
        <div onClick={() => setIsUsersOpen(true)} className="bg-white p-6 rounded-3xl shadow cursor-pointer">
          <div className="flex items-center space-x-3 mb-4">
            <FaClipboardList className="text-2xl" />
            <h2 className="text-2xl font-semibold">Leave Requests</h2>
          </div>
          <p className="text-gray-600">All pending and approved leave requests will appear here.</p>
        </div>

        <div onClick={() => setIsUsersOpen(true)} className="bg-white p-6 rounded-3xl shadow cursor-pointer">
          <div className="flex items-center space-x-3 mb-4">
            <FaUsers className="text-2xl" />
            <h2 className="text-2xl font-semibold">Recruitment Employees</h2>
          </div>
          <p className="text-gray-600">Manage recruitment department employees.</p>
        </div>

        <div onClick={() => setIsUsersOpen(true)} className="bg-white p-6 rounded-3xl shadow cursor-pointer lg:row-span-2">
          <div className="flex items-center space-x-3 mb-4">
            <FaBriefcase className="text-2xl" />
            <h2 className="text-2xl font-semibold">Sales Employees</h2>
          </div>
          <p className="text-gray-600">Manage sales department employees.</p>
        </div>
      </main>

      {/* Popup Modal */}
      <Dialog open={isUsersOpen} onClose={() => setIsUsersOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/40" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-[#0f172a] rounded-xl shadow-lg max-w-5xl w-full p-6 text-white">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold">Users</h2>
                <p className="text-sm text-gray-400">
                  A list of all the users in your account including their name, title, email and role.
                </p>
              </div>
              <button onClick={() => setIsUsersOpen(false)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700">
                <thead>
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Title</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {users.map((u, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 text-sm font-medium">{u.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-400">{u.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-400">{u.email}</td>
                      <td className="px-6 py-4 text-sm text-gray-400">{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}

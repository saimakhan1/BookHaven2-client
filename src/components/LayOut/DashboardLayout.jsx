import React from 'react';
import Dashboard from '../Dashboard/Dashboard';
import Navbar from '../Navbar/Navbar'
import { Link, NavLink, Outlet } from 'react-router';
import { FaBook, FaChartBar, FaCog, FaRegUser } from 'react-icons/fa';
import { FaBookTanakh } from "react-icons/fa6";

const DashboardLayout = () => {
  return (
   <div>
    <Navbar></Navbar>
     <div className="mt-10 flex h-screen bg-blue-50 dark:bg-gray-900 dark:text-white">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5 dark:bg-gray-700 dark:text-white">
        <Link to={'/'} className="text-2xl font-bold mb-8 text-indigo-300">
          BookHaven
        </Link>

        <nav className="flex flex-col gap-4">
          {/* <NavLink
            to="/dashboard/all-books"
             className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
          >
            <FaBook /> All Books
          </NavLink> */}

          <NavLink
            to="/dashboard/addBook"
             className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
          >
            ➕ Add Book
          </NavLink>
          <NavLink
          to="/dashboard/chart"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
        >
          <FaChartBar />
          Analytics
        </NavLink>

        {/* Settings */}
        <NavLink
          to="/dashboard/my-books"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
        >
          <FaBookTanakh />

          My Books
        </NavLink>

        <NavLink
          to="/dashboard/my-profile"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
        >
          <FaRegUser />

          My Profile
        </NavLink>

                <NavLink
          to="/dashboard/dashboard-insights"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded transition-colors
             hover:bg-indigo-100 dark:hover:bg-gray-700
             ${
               isActive
                 ? "bg-indigo-400 text-white"
                 : "text-gray-700 dark:text-gray-200"
             }`
          }
        >
          <FaRegUser />

          Dashboard Insights 
        </NavLink>
          
        </nav>
      </aside>

      {/* Page Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>

    </div>
   </div>
  );
};

export default DashboardLayout;
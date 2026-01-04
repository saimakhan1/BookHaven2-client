import { FaUser, FaLock, FaPalette, FaBell } from "react-icons/fa";
import DarkLight from "../DarkLight/DarkLight";

const Set1 = () => {
  return (
    <div className="max-w-4xl mx-auto">
<DarkLight></DarkLight>
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Settings (Static Page)
      </h2>

      {/* Profile Settings */}
      <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 mb-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
          <FaUser /> Profile Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="input"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="input"
          />
        </div>
      </div>

      {/* Account Preferences */}
      <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 mb-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
          <FaBell /> Preferences
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-300">
            Email Notifications
          </span>
          <input type="checkbox" className="toggle" />
        </div>
      </div>

      {/* Theme Settings */}
      <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 mb-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
          <FaPalette /> Appearance
        </h3>

        <select className="input">
          <option>Light Mode</option>
          <option>Dark Mode</option>
          <option>System Default</option>
        </select>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 mb-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
          <FaLock /> Security
        </h3>

        <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded">
          Change Password
        </button>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg">
          Save Changes
        </button>
      </div>

    </div>
  );
};

export default Set1;

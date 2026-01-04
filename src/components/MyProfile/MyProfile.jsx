import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import { updateProfile } from "firebase/auth";
import { AuthContext } from "../../Contexts/AuthContext";
import DarkLight from "../DarkLight/DarkLight";

const MyProfile = () => {
  const { user } = useContext(AuthContext);

  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        text: "Your profile information has been updated successfully.",
        confirmButtonColor: "#4f46e5",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indigo-100 dark:bg-gray-900 py-16">
      <DarkLight></DarkLight>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-indigo-700 dark:text-indigo-400 mb-10">
          👤 My Profile
        </h2>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          {/* Profile Image */}
          <div className="flex flex-col items-center mb-8">
            <img
              src={photo || "https://i.ibb.co/2kR9kZB/user.png"}
              alt="User"
              className="w-28 h-28 rounded-full border-4 border-indigo-500 object-cover"
            />
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Logged in as
            </p>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              {user.email}
            </p>
          </div>

          {/* Update Form */}
          <form onSubmit={handleUpdateProfile} className="space-y-5">
            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                User Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block font-medium text-gray-700 dark:text-gray-300 mb-1">
                Photo URL
              </label>
              <input
                type="text"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                required
                className="w-full p-3 rounded-lg border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;

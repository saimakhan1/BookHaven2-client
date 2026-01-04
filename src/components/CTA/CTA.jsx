import React from "react";
import { FaBookOpen, FaStar, FaComments } from "react-icons/fa";
import { Link } from "react-router";

const CTA = () => {
  return (
    <div className="bg-indigo-100 dark:bg-gray-700 py-24">
      <div className="max-w-5xl mx-auto text-center px-4">
        {/* Main CTA Text */}
        <h2 className="text-4xl sm:text-5xl font-bold text-[#0abde3] dark:text-[#38d3f8] mb-4">
          🚀 Start Your Book Journey Now!
        </h2>
        <p className="text-[#0abde3] dark:text-[#38d3f8] mb-8 text-lg sm:text-xl">
          Join <span className="font-semibold">Book Haven</span> today and manage, explore, and rate amazing books from around the world.
        </p>

        {/* CTA Button */}
        <Link to={'/register'} className="btn bg-[#0a8bbf] hover:bg-[#096c99] text-white border-none px-8 py-3 text-lg">
          Register Now
        </Link>

        {/* Mini Features */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300 flex flex-col items-center">
            <FaBookOpen className="text-[#0abde3] dark:text-[#38d3f8] text-3xl mb-3" />
            <h3 className="font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-2">Add Your Books</h3>
            <p className=" text-center">Upload your favorite books and share them with the community.</p>
          </div>
          <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300 flex flex-col items-center">
            <FaStar className="text-[#0abde3] dark:text-[#38d3f8] text-3xl mb-3" />
            <h3 className="font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-2">Rate & Review</h3>
            <p className=" text-center">Give ratings, leave comments, and help others find the best books.</p>
          </div>
          <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow duration-300 flex flex-col items-center">
            <FaComments className="text-[#0abde3] dark:text-[#38d3f8] text-3xl mb-3" />
            <h3 className="font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-2">Engage & Discuss</h3>
            <p className=" text-center">Connect with other readers, share insights, and discuss your favorite stories.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;

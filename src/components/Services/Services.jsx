import React from 'react';

const Services = () => {
    return (
        <div className="bg-purple-50 dark:bg-gray-700 py-16">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-[#0abde3] dark:text-[#38d3f8] mb-10">🛠 Our Services</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2 text-[#0abde3] dark:text-[#38d3f8]">Book Upload</h3>
        <p>Quickly add your favorite books to the library.</p>
      </div>
      <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2 text-[#0abde3] dark:text-[#38d3f8]">Rating & Reviews</h3>
        <p>Rate books and leave meaningful feedback.</p>
      </div>
      <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2 text-[#0abde3] dark:text-[#38d3f8]">Analytics</h3>
        <p>Check which books are trending and popular.</p>
      </div>
      <div className="bg-white dark:bg-gray-600 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold mb-2 text-[#0abde3] dark:text-[#38d3f8]">Secure Login</h3>
        <p>Login with Google or Email, keeping your data safe.</p>
      </div>
    </div>
  </div>
</div>

    );
};

export default Services;
import React from 'react';

const Features = () => {
    return (
        <div className="bg-indigo-100 py-16 dark:bg-gray-800">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-[#0abde3] dark:text-[#38d3f8] mb-12 mb-10">📚 Features of Book Haven</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-xl mb-2 text-[#0abde3] dark:text-[#38d3f8] mb-12">Easy Book Management</h3>
        <p>Upload, update, or delete your books with just a few clicks.</p>
      </div>
      <div className="bg-white dark:bg-gray-700  rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-xl mb-2 text-[#0abde3] dark:text-[#38d3f8] mb-12">Top Rated Books</h3>
        <p>Discover the highest-rated books added by our community.</p>
      </div>
      <div className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-xl mb-2 text-[#0abde3] dark:text-[#38d3f8] mb-12">User Comments</h3>
        <p>Engage with book reviews and share your thoughts freely.</p>
      </div>
    </div>
  </div>
</div>

    );
};

export default Features;
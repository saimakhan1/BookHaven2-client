import React from 'react';

const Categories = () => {
    return (
       <div className="bg-indigo-50 py-16 dark:bg-gray-800">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-[#0abde3] dark:text-[#38d3f8] mb-10">📂 Book Categories</h2>
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {["Fantasy", "Mystery", "Non-Fiction", "Romance", "Science", "Biography", "Horror", "Self-Help"].map((category) => (
        <div key={category} className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow hover:shadow-lg transition-shadow text-center">
          <h3 className="font-semibold  text-lg">{category}</h3>
        </div>
      ))}
    </div>
  </div>
</div>

    );
};

export default Categories;
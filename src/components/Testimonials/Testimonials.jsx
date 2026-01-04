import React from 'react';

const Testimonials = () => {
    return (
       <div className="bg-blue-100 dark:bg-gray-700 py-16">
  <div className="max-w-5xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-[#0abde3] dark:text-[#38d3f8] mb-10">💬 What Our Users Say</h2>
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
      {[
        { name: "Alice", comment: "Book Haven helped me discover amazing books!" },
        { name: "John", comment: "Uploading and managing my books is so easy!" },
      ].map((t, idx) => (
        <div key={idx} className="bg-white dark:bg-gray-600 p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
          <p className="text-gray-700 dark:text-white mb-4">"{t.comment}"</p>
          <h4 className="text-[#0abde3] dark:text-[#38d3f8] font-semibold">- {t.name}</h4>
        </div>
      ))}
    </div>
  </div>
</div>

    );
};

export default Testimonials;
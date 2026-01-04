import React from 'react';

const FAQSection = () => {
    return (
        <div className="bg-purple-100 dark:bg-gray-800 py-16">
  <div className="max-w-5xl mx-auto px-4">
    <h2 className="text-3xl font-bold text-center text-[#0abde3] dark:text-[#38d3f8] mb-10">❓ Frequently Asked Questions</h2>
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-2">Can I add my own books?</h3>
        <p>Yes! Registered users can add, update, or delete their own books.</p>
      </div>
      <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
        <h3 className="font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-2">Do I need an account to rate books?</h3>
        <p>Yes, only logged-in users can rate and comment on books.</p>
      </div>
    </div>
  </div>
</div>

    );
};

export default FAQSection;
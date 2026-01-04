import React from "react";
import Swal from "sweetalert2";

const Newsletter = () => {
  const handleSubscribe = () => {
    // Show SweetAlert
    Swal.fire({
      title: "Subscribed!",
      text: "You will receive our latest updates in your inbox.",
      icon: "success",
      confirmButtonColor: "#2563EB", // Tailwind blue-700
      confirmButtonText: "OK",
    });
  };

  return (
    <div className="bg-blue-200 dark:bg-gray-800 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-[#0abde3] dark:text-[#38d3f8] mb-6">
          📬 Subscribe to Our Newsletter
        </h2>
        <p className="text-gray-500 dark:text-gray-100 mb-6">
          Get the latest books, reviews, and updates directly in your inbox.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 rounded-lg w-full sm:w-2/3 border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSubscribe}
            className="btn bg-[#0a8bbf] hover:bg-[#096c99] text-white border-none px-8 py-3 text-lg"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;

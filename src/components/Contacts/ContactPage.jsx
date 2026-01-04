import React, { useState } from "react";
import Swal from "sweetalert2";
import DarkLight from "../DarkLight/DarkLight";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Show SweetAlert
    Swal.fire({
      title: "Message Sent!",
      text: "Thank you for contacting Book Haven. We'll get back to you soon.",
      icon: "success",
      confirmButtonColor: "#7c3aed", // purple-700
      confirmButtonText: "OK",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
   <div>
     <div className="bg-blue-100 dark:bg-gray-900 min-h-screen py-16">
        
    <DarkLight></DarkLight>
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <h2 className="text-4xl font-bold text-[#0abde3] dark:text-[#38d3f8] text-center mb-8">
          📬 Contact Book Haven
        </h2>
        <p className="text-center  dark:text-gray-300 mb-12">
          Have questions, suggestions, or feedback? We'd love to hear from you!
        </p>

        {/* Grid Layout: Form + Contact Info */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md"
          >
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                rows="5"
                className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-gray-700 dark:text-gray-200"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-[#0a8bbf] hover:bg-[#096c99] text-white px-6 py-3 rounded-lg transition-colors w-full mt-2 shadow-md"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info Sidebar */}
          <div className="flex flex-col justify-center bg-indigo-200 dark:bg-gray-800 p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-semibold text-[#0abde3] dark:text-[#38d3f8] mb-4">
              Reach Us
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <span className="font-semibold">Email:</span> support@bookhaven.com
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <span className="font-semibold">Phone:</span> +880 1234 567890
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <span className="font-semibold">Address:</span> 123 Book Street, Dhaka, Bangladesh
            </p>
            <p className="text-gray-700 dark:text-gray-300 mt-4">
              Follow us on social media for latest updates!
            </p>
          </div>
        </div>
      </div>
    </div>
   </div>
  );
};

export default ContactPage;

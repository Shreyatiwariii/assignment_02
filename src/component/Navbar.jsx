import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-[#0f2942] text-white text-sm">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center py-2 px-4">
          {/* Left side info */}
          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span>Call us anytime <b>01375 802762</b></span>
            </div>
            <div className="flex items-center gap-2">
              <span>📧</span>
              <span>sales@csjroofing.com</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>16 Camden Road, Grays, Essex, RM16 6PY</span>
            </div>
          </div>

          {/* Right side social icons */}
          <div className="flex gap-3 mt-2 md:mt-0">
            <a href="#" className="hover:text-gray-300">🌐</a>
            <a href="#" className="hover:text-gray-300">📸</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-[#f2fbea] shadow relative">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {/* Left links */}
          <nav className="hidden md:flex space-x-6 text-[#0f2942] font-medium">
            <a href="#about" className="hover:text-red-500">About Us</a>
            <a href="#roof" className="hover:text-red-500">Roof Installation</a>
            <a href="#services" className="hover:text-red-500">Services</a>
          </nav>

          {/* Logo Center */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-4 bg-[#e1f1d3] rounded-full px-4 py-2 ">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/logo.png"
              alt="CSJ Roofing Logo"
              className="h-20 w-auto mx-auto border-rose-300 "
            />
          </div>

          {/* Right links + Button */}
          <div className="hidden md:flex items-center space-x-6 text-[#0f2942] font-medium">
            <a href="#areas" className="hover:text-red-500">Service Areas</a>
            <a href="#reviews" className="hover:text-red-500">Reviews</a>
            <a href="#contact" className="hover:text-red-500">Contact</a>
            <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold">
              GET A FREE QUOTE
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[#0f2942] focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-[#f2fbea] px-4 pb-4 space-y-2 text-[#0f2942]">
            <a href="#about" className="block">About Us</a>
            <a href="#roof" className="block">Roof Installation</a>
            <a href="#services" className="block">Services</a>
            <a href="#areas" className="block">Service Areas</a>
            <a href="#reviews" className="block">Reviews</a>
            <a href="#contact" className="block">Contact</a>
            <button className="w-full bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold">
              GET A FREE QUOTE
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

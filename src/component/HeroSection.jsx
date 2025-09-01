import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage:
          "url('https://csjroofing.com/wp-content/uploads/2025/04/bg_banner_section.jpg')",
      }}
    >
      <div className="container mx-auto px-4 py-16 flex flex-col items-center text-center">
        {/* Subheading */}
        <p className="text-lg font-medium text-white mt-6">
          NHBC-Registered Roofers Covering Essex
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mt-2 drop-shadow-lg">
          Reliable Roofing Solutions
        </h1>

        {/* Description */}
        <p className="text-gray-200 mt-4 max-w-2xl mx-auto">
          Click the button below to get a FREE quote or speak one of our
          qualified experts!
        </p>

        {/* Buttons with arrows */}
        <div className="flex items-center justify-center gap-4 mt-6">
          {/* Left Arrow */}
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/08/arrow_left.png"
            alt="Left Arrow"
            className="w-20 md:w-28"
          />

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href="/quote/"
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow"
            >
              Roofing Calculator
            </a>
            <a
              href="/contact-us/"
              className="bg-[#0f2942] hover:bg-[#12395d] text-white px-6 py-3 rounded-lg font-semibold shadow"
            >
              Speak to Our Experts
            </a>
          </div>

          {/* Right Arrow */}
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/08/arrow_right.png"
            alt="Right Arrow"
            className="w-20 md:w-28"
          />
        </div>

        {/* Hero Image + Scroll Down */}
        <div className="relative mt-10 flex justify-center">
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/08/csj-hero-img.webp"
            alt="Hero"
            className="w-full max-w-5xl mx-auto rounded-lg "
          />

          
        </div>
      </div>
    </section>
  );
}

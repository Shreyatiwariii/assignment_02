import React from "react";

export default function RoofingSpecialists() {
  return (
    <section className="w-full bg-white py-16 m-auto">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Column */}
        <div>
          <h2 id="scroll_down" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Your Essex Based Roofing Specialists
          </h2>

          <p className="text-gray-700 mb-4">
            At CSJ Roofing, we provide expert roofing services for homes and businesses across Grays
            and the wider Essex area. Whether you need a brand new roof, urgent repairs, or
            long-lasting upgrades, our experienced team delivers quality craftsmanship you can rely
            on.
          </p>

          <p className="text-gray-700 mb-4">
            We’re proud to be NHBC-registered, giving you peace of mind that our work meets the
            highest industry standards.
          </p>

          <p className="text-gray-700 mb-6">
            Get in touch today for a free, no-pressure quote — we’re here to help with honest advice
            and dependable service. And for NHS workers and elderly homeowners, we offer a 10%
            discount.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <a
              href="/quote/"
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow"
            >
              Get a Free Quote
            </a>
            <a
              href="/contact-us/"
              className="bg-[#0f2942] hover:bg-[#12395d] text-white px-6 py-3 rounded-lg font-semibold shadow"
            >
              Speak to Our Experts
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col items-center">
          {/* Main Image */}
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/07/new_roof.webp"
            alt="New Roof"
            className="w-full max-w-lg rounded-lg shadow-lg mb-6"
          />

          {/* Info Boxes */}
          <div className="space-y-4 w-full">
            {/* Experience Box */}
            <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-sm">
              <img
                src="https://csjroofing.com/wp-content/uploads/2025/04/experience.png"
                alt="Experience"
                className="w-14 h-14"
              />
              <p className="text-gray-700 font-medium">
                We have more than 40 years of experience.
              </p>
            </div>

            {/* Professionals Box */}
            <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-lg shadow-sm">
              <img
                src="https://csjroofing.com/wp-content/uploads/2025/04/professionals.png"
                alt="Professionals"
                className="w-14 h-14"
              />
              <p className="text-gray-700 font-medium">
                Our team are knowledgeable and professional with an eye for detail.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

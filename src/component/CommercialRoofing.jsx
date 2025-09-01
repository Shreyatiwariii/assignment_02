import React from "react";

export default function CommercialRoofing() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/05/roof_com_section.webp"
            alt="Commercial Roofing"
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Commercial Roofing Specialists
          </h2>
          <p className="mb-4 text-blue-950">
            We offer tailored solutions for commercial and industrial roofing,
            including full metal and steel roof replacements and expert repairs.
          </p>
          <p className="mb-4 text-blue-950">
            Whether you manage a warehouse, office building or retail space, our
            team works to tight deadlines and high standards — with minimal
            disruption to your operations.
          </p>
          <p className="mb-6 text-blue-950">
            We’re equipped to handle large-scale roofing projects across Essex,
            always delivering professional service and compliance with health
            and safety regulations.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/quote/"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Get a Free Quote
            </a>
            <a
              href="/contact-us/"
              className="bg-transparent border border-white hover:bg-white hover:text-blue-900 text-white px-6 py-3 rounded-lg font-medium transition"
            >
              Speak to Our Experts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

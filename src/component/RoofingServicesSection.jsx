import React, { useState } from 'react';

const accordionItems = [
  {
    title: 'Pitched & Flat Roof Replacements',
    content: `We specialise in complete roof replacements and upgrades for both pitched and flat roofing systems. Whether you’re dealing with age-related wear or planning a property renovation, we install durable, weather-resistant roofing using premium materials. From tiled roofs to rubber coating, we tailor each project to your property’s needs with minimal disruption and guaranteed results.`,
  },
  {
    title: 'Professional Roof Repairs',
    content: `Leaks, missing tiles, storm damage or sagging areas? No problem. Our team provides swift and effective roof repairs, restoring the condition and integrity of your roof without delay. We tackle everything from minor issues to major structural fixes, with transparent pricing and long-lasting workmanship.`,
  },
  {
    title: 'Roofline Services – Fascias Soffits and Guttering',
    content: `Protect your property with fully fitted or upgraded fascias, soffits, cladding and guttering systems. We install modern, low-maintenance uPVC roofline solutions that enhance both the appearance and performance of your home.`,
  },
];

const RoofingServicesSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section style={{background:'url("https://csjroofing.com/wp-content/uploads/2025/04/replacement_bg.jpg")'}}>
      {/* Top Section: Heading + Buttons */}
      <div  className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-8 items-center mb-12 animate-fade-in">
        <h2 className="text-3xl font-bold text-gray-100">
          Expert Roofing Services From Repairs to Full Replacements
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 sm:justify-end">
          <a
            href="/quote/"
            className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
          >
            Get a Free Quote
          </a>
          <a
            href="/contact-us/"
            className="bg-gray-200 text-gray-800 px-6 py-3 rounded font-semibold hover:bg-gray-300 transition"
          >
            Speak to Our Experts
          </a>
        </div>
      </div>

      {/* Main Content: Image + Accordion */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="w-full transition-transform duration-1000 ease-in-out transform hover:scale-105">
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/05/rq_roof_replacement.webp"
            alt="Roof Replacement"
            className="rounded-lg w-full h-auto shadow-md"
          />
        </div>

        {/* Accordion */}
        <div>
          {accordionItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="mb-4 shadow-xl   rounded overflow-hidden">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-5 py-4  hover:bg-gray-200 transition flex justify-between items-center font-semibold"
                >
                  <span>{item.title}</span>
                  <span className="text-xl">{isOpen ? '−' : '+'}</span>
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-[500px] px-5 py-4' : 'max-h-0 px-5 py-0'
                  }  text-gray-100 text-sm`}
                >
                  {isOpen && <p>{item.content}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile-Only Buttons */}
      <div className="block lg:hidden mt-12 text-center space-y-4">
        <a
          href="/quote/"
          className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition block"
        >
          Get a Free Quote
        </a>
        <a
          href="/contact-us/"
          className="bg-gray-200 text-gray-100 px-6 py-3 rounded font-semibold hover:bg-gray-300 transition block"
        >
          Speak to Our Experts
        </a>
      </div>
      </div>
    </section>
  );
};

export default RoofingServicesSection;

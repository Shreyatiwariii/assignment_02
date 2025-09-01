import React from "react";

const WhyUs = () => {
  return (
    <section className="why-us py-16 px-4 bg-white">
      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Why Our Roofing Services Beat The Competition
      </h2>

      {/* 3 Column Layout */}
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left Column */}
        <div className="flex flex-col gap-8 flex-1 text-center">
          {/* Box 1 */}
          <div className="p-6 rounded-lg border shadow-sm">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/05/honest_roofers.png"
              alt="Friendly, Honest Roofers"
              className="mx-auto mb-4 w-16 h-16"
            />
            <h5 className="text-lg font-semibold">Friendly, Honest Roofers</h5>
            <p className="text-gray-600 text-sm mt-2">
              At CSJ Roofing, we believe in transparent communication, always
              taking the time to explain our services and processes clearly. Our
              team is approachable and courteous, ensuring every customer feels
              valued, from the initial consultation to project completion.
            </p>
          </div>

          {/* Box 2 */}
          <div className="p-6 rounded-lg border shadow-sm">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/05/knowledgeable.png"
              alt="Experienced and Knowledgeable"
              className="mx-auto mb-4 w-16 h-16"
            />
            <h5 className="text-lg font-semibold">Experienced and Knowledgeable</h5>
            <p className="text-gray-600 text-sm mt-2">
              Our team has worked on a wide variety of roofs across Essex and
              Kent, so we can confidently tackle even the most complex roofing
              challenges. We’ve built a reputation for delivering high-quality
              craftsmanship and exceptional service.
            </p>
          </div>
        </div>

        {/* Center Image */}
        <div className="flex-1">
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/05/why_us_section.png"
            alt="Why Us Section"
            className="w-full rounded-lg"
          />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-8 flex-1 text-center">
          {/* Box 3 */}
          <div className="p-6 rounded-lg border shadow-sm">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/05/tailored_solutions.png"
              alt="Tailored Solutions"
              className="mx-auto mb-4 w-16 h-16"
            />
            <h5 className="text-lg font-semibold">Tailored Solutions</h5>
            <p className="text-gray-600 text-sm mt-2">
              We offer personalised solutions to meet the specific needs of each
              customer. After an in-person inspection of your roof, we can
              customise the services to specifically suit the property.
            </p>
          </div>

          {/* Box 4 */}
          <div className="p-6 rounded-lg border shadow-sm">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/05/business.png"
              alt="Family Run Business"
              className="mx-auto mb-4 w-16 h-16"
            />
            <h5 className="text-lg font-semibold">Family Run Business</h5>
            <p className="text-gray-600 text-sm mt-2">
              CSJ Roofing is a proud family-run business, providing a personal,
              hands-on approach ensuring that each job is completed to the
              highest standards. From offering honest advice to providing
              exceptional customer service, we treat every client like part of
              our extended family.
            </p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center gap-6 mt-12">
        <a
          href="/quote/"
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
          Get a Free Quote
        </a>
        <a
          href="/contact-us/"
          className="px-6 py-3 bg-gray-800 text-white rounded-lg shadow hover:bg-gray-900 transition"
        >
          Speak to Our Experts
        </a>
      </div>
    </section>
  );
};

export default WhyUs;

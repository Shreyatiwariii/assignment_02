import React from "react";

const ContactSection = () => {
  return (
    <section className="bg-transparent py-16">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 px-4">
        {/* Left: Contact Info */}
        <div>
          <h3 className="text-3xl font-bold text-blue-600 mb-8">Get in Touch!</h3>

          {/* Address */}
          <div className="flex items-start mb-6">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/icon_address.png"
              alt="Address"
              className="w-12 h-12 mr-4"
            />
            <div>
              <h4 className="text-xl font-semibold">Address</h4>
              <p className="text-gray-700">
                16 Camden Road, Grays, Essex, RM16 6PY
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start mb-6">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/icon_phone.png"
              alt="Phone"
              className="w-12 h-12 mr-4"
            />
            <div>
              <h4 className="text-xl font-semibold">Phone</h4>
              <a
                href="tel:01375802762"
                className="text-blue-600 hover:underline"
              >
                01375 802762
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start mb-6">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/icon_mail.png"
              alt="Email"
              className="w-12 h-12 mr-4"
            />
            <div>
              <h4 className="text-xl font-semibold">Email</h4>
              <a
                href="mailto:sales@csjroofing.com"
                className="text-blue-600 hover:underline"
              >
                sales@csjroofing.com
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/icon_hours.png"
              alt="Hours"
              className="w-12 h-12 mr-4"
            />
            <div>
              <h4 className="text-xl font-semibold">Opening Hours</h4>
              <p className="text-gray-700">
                Monday – Friday: 07:00 AM to 07:00 PM <br />
                Saturday: 08:00 AM to 05:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
          <iframe
            title="CSJ Roofing Location"
            src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBAM2o7PiQqwk15LC1XRH2e_KJ-jUa7KYk&zoom=11&maptype=roadmap&q=CSJ+Roofing+Ltd,+16+Camden+Road,+Grays,+Essex,+RM16+6PY,+United+Kingdom"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

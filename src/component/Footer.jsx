import React from "react";
import ContactSection from "./ContactSection";

export default function Footer() {
  return (
    <footer className="bg-transparent    text-white py-12" style={{
        background:'url("https://csjroofing.com/wp-content/uploads/2025/04/map_section_bg.jpg")'
    }}>
        <ContactSection/>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo */}
        <div className="flex flex-col items-center md:items-start">
          <a href="/">
            <img
              src="https://csjroofing.com/wp-content/uploads/2025/04/footer_logo.png"
              alt="CSJ Roofing"
              className="w-44"
            />
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="https://csjroofing.com/about-us/" className="hover:text-blue-400">About Us</a></li>
            <li><a href="https://csjroofing.com/roof-installation/" className="hover:text-blue-400">Roof Installation</a></li>
            <li><a href="https://csjroofing.com/reviews/" className="hover:text-blue-400">Reviews</a></li>
            <li><a href="https://csjroofing.com/contact-us/" className="hover:text-blue-400">Contact Us</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Our Services</h4>
          <ul className="space-y-2">
            <li><a href="https://csjroofing.com/pitched-roof-installation/" className="hover:text-blue-400">Pitched Roof Installation</a></li>
            <li><a href="https://csjroofing.com/flat-roof-installation/" className="hover:text-blue-400">Flat Roof Installation</a></li>
            <li><a href="https://csjroofing.com/industrial-roofing/" className="hover:text-blue-400">Industrial Roofing</a></li>
            <li><a href="https://csjroofing.com/cladding/" className="hover:text-blue-400">Cladding</a></li>
            <li><a href="https://csjroofing.com/fascia-soffits-and-gutters/" className="hover:text-blue-400">Fascia, Soffits and Gutters</a></li>
            <li><a href="https://csjroofing.com/garden-rooms/" className="hover:text-blue-400">Garden Rooms</a></li>
          </ul>
        </div>

        {/* Payments + Socials */}
        <div>
          <h4 className="text-lg font-semibold mb-4">We Accept</h4>
          <img
            src="https://csjroofing.com/wp-content/uploads/2025/04/card_payment.png"
            alt="Payments"
            className="mb-6"
          />

          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 mb-6">
            <a
              href="https://www.facebook.com/profile.php?id=61574848756117"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500"
            >
            </a>
            <a
              href="https://www.instagram.com/csj_roofingltd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-500"
            >
            </a>
          </div>

          <a
            href="https://buy.stripe.com/fZedSUbvs6Vt7pS000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-white hover:text-blue-600 border border-blue-600 transition"
          >
            Make a Payment
          </a>
        </div>
      </div>
      
    </footer>
  );
}

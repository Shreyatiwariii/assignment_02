import React from "react";

export default function FooterBottom() {
  return (
    <div className="bg-red-600 text-gray-300 text-sm py-4">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
        {/* Links */}
        <div className="space-x-4 text-center md:text-left">
          <a href="/terms-conditions" className="hover:text-white">
            Terms & Conditions
          </a>
          <span>|</span>
          <a href="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="/sitemap" className="hover:text-white">
            Sitemap
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right">
          <p>
            © {new Date().getFullYear()} CSJ Roofing Ltd | Powered By{" "}
            <a
              href="https://webuildtrades.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white font-medium"
            >
              We Build Trades
            </a>{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}

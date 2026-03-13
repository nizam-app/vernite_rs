import { useState } from "react";
import { Phone, Mail, Menu, X, Search } from "lucide-react";
import { Hero } from "@/app/components/Hero";
import { Services } from "@/app/components/Services";
import { About } from "@/app/components/About";
import { InquiryForms } from "@/app/components/InquiryForms";
import { FeaturedProperties } from "@/app/components/FeaturedProperties";
import { Blog } from "@/app/components/Blog";
import { Affiliates } from "@/app/components/Affiliates";
import { Contact } from "@/app/components/Contact";
// import logo from "figma:asset/0f3f052b5925ac1cc882d6a49aedbd30115b325a.png";
import logo from "../assets/logo.png";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-[100px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src={logo}
                alt="Thornton Realty & Property Solutions"
                className="h-8 sm:h-10 md:h-[250px]"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-[#544444] transition"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-[#544444] transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-[#544444] transition"
              >
                About
              </button>
              <a
                href="https://www.realtor.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#544444] text-white rounded-lg hover:bg-[#988F8F] transition"
              >
                <Search className="h-4 w-4" />
                Property Search
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-[#544444] transition"
              >
                Contact
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-[#544444]"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Property Search
              </button>
              {/* <button>
                <a
                  href="https://www.realtor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#544444] text-white rounded-lg hover:bg-[#988F8F] transition"
                >
                  <Search className="h-4 w-4" />
                  Property Search
                </a>
              </button> */}
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
              >
                Contact
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-[100px]">
        <Hero />
        <Services />
        <About />
        <InquiryForms />
        <FeaturedProperties />
        <Blog />
        <Affiliates />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <img
                src={logo}
                alt="Thornton Realty & Property Solutions"
                className="h-8 sm:h-10 md:h-[150px] mb-4 brightness-0 invert"
              />
              <p className="text-gray-400 text-sm">
                Your trusted partner in real estate.
                Specializing in seller representation and
                helping clients achieve their property goals.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => scrollToSection("home")}
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                   
                    className="text-gray-400 hover:text-white transition text-sm"
                  >
                  <a href="https://www.realtor.com/"  target="_blank"
                    rel="noopener noreferrer">
                     Property Search
                  </a>
                  </button>
                 
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Contact
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Office: 901-969-4578</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Cell: 901-485-9655</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>Info@thorntonrealtyandps.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="mt-8 pt-8 border-t border-gray-800 flex justify-center gap-6">
            <a
              href="https://www.facebook.com/ThorntonRealtyAndPS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#988F8F] transition-colors"
              aria-label="Facebook"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/ThorntonRealtyPS"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#988F8F] transition-colors"
              aria-label="X (Twitter)"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/thornton-realty-and-property-solutions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#988F8F] transition-colors"
              aria-label="LinkedIn"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} Thornton Realty
              and Property Solutions, LLC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
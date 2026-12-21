"use client";

import { useState, useEffect } from "react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "ABOUT" },
    { href: "#skills", label: "SKILLS" },
    { href: "#projects", label: "WORK" },
    { href: "#contact", label: "CONTACT" },
  ];

  const handleMobileMenuClick = (href: string) => {
    setIsMobileMenuOpen(false);
    // Smooth scroll to section
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/95 dark:bg-black/95 [data-theme='light']:bg-white/95 backdrop-blur-lg shadow-lg shadow-white/5 dark:shadow-white/5 [data-theme='light']:shadow-black/5"
          : "bg-black/30 dark:bg-black/30 [data-theme='light']:bg-white/30 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a
            href="#home"
            className="text-2xl font-bold text-white dark:text-white [data-theme='light']:text-black hover:text-gray-300 dark:hover:text-gray-300 [data-theme='light']:hover:text-gray-700 transition-colors tracking-wider z-50"
            onClick={(e) => {
              e.preventDefault();
              handleMobileMenuClick('#home');
            }}
          >
            &lt;JPL/&gt;
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-200 dark:text-gray-200 [data-theme='light']:text-gray-800 hover:text-white dark:hover:text-white [data-theme='light']:hover:text-black transition-colors font-medium text-sm tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-white dark:text-white [data-theme='light']:text-black z-50 p-2 hover:bg-white/10 dark:hover:bg-white/10 [data-theme='light']:hover:bg-black/10 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? "max-h-screen opacity-100" 
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 bg-gradient-to-b from-transparent to-black/90 dark:to-black/90 [data-theme='light']:to-white/90 backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleMobileMenuClick(link.href);
              }}
              className="block px-4 py-3 text-gray-200 dark:text-gray-200 [data-theme='light']:text-gray-800 hover:text-white dark:hover:text-white [data-theme='light']:hover:text-black hover:bg-white/5 dark:hover:bg-white/5 [data-theme='light']:hover:bg-black/5 transition-all font-medium text-sm tracking-wide uppercase rounded-lg"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

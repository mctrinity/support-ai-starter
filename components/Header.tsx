"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all duration-300">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold text-blue-600 tracking-tight hover:opacity-80 transition-opacity cursor-pointer">
          AI Customer Service
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a
            href="/"
            className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="#demo"
            className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
          >
            Demo
          </a>
          <a
            href="https://scidyllics.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
          >
            Portfolio
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 space-y-3 bg-white border-t border-gray-100 shadow-inner text-sm font-medium">
          <a
            href="/"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Home
          </a>
          <a
            href="#demo"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Demo
          </a>
          <a
            href="https://yourdomain.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Portfolio
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block text-center rounded-lg bg-blue-600 text-white py-2 hover:bg-blue-700 transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

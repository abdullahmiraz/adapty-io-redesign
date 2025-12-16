"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-[#6720FF]">Adapty</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#product"
              className="text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
            >
              Product
            </Link>
            <Link
              href="#cases"
              className="text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
            >
              Cases
            </Link>
            <Link
              href="#resources"
              className="text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
            >
              Resources
            </Link>
            <Link
              href="#docs"
              className="text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
            >
              Docs
            </Link>
            <Link
              href="#pricing"
              className="text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
            >
              Pricing
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="#login"
              className="text-gray-700 hover:text-[#6720FF] transition-colors hidden sm:block font-semibold"
            >
              Log in
            </Link>
            <Button href="#signup" size="sm" className="hidden sm:inline-flex">
              Sign up
            </Button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-[#6720FF]"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <Link
              href="#product"
              className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Product
            </Link>
            <Link
              href="#cases"
              className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cases
            </Link>
            <Link
              href="#resources"
              className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Resources
            </Link>
            <Link
              href="#docs"
              className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Docs
            </Link>
            <Link
              href="#pricing"
              className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <Link
                href="#login"
                className="block text-gray-700 hover:text-[#6720FF] transition-colors font-semibold"
                onClick={() => setMobileMenuOpen(false)}
              >
                Log in
              </Link>
              <Button
                href="#signup"
                size="sm"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign up
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

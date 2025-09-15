"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";

// Mobile menu toggle button component
const MobileMenuToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => (
  <button
    className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 p-1 rounded-md hover:bg-gray-100 transition-colors"
    onClick={onClick}
    aria-label="Toggle navigation"
    aria-expanded={isOpen}
  >
    <span
      className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
        isOpen ? "rotate-45 translate-y-2" : ""
      }`}
    ></span>
    <span
      className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
        isOpen ? "opacity-0" : ""
      }`}
    ></span>
    <span
      className={`block w-5 h-0.5 bg-gray-800 transition-all duration-300 ${
        isOpen ? "-rotate-45 -translate-y-2" : ""
      }`}
    ></span>
  </button>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Memoized callbacks for better performance
  // Fix the toggleMenu callback
  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
    // This logic is redundant
    if (!isMenuOpen) {
      setIsMenuOpen(false); // This will never execute
    }
  }, [isMenuOpen]);
  // Consolidate navigation items
  const navigationItems = [
    { href: "/", label: "Home", isActive: true },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  // Memoized background style
  const heroBackgroundStyle = useMemo(
    () => ({
      backgroundImage: `url(/images/header-hero.jpg)`,
    }),
    []
  );

  return (
    <header className=" relative">
      {/* Navbar Area */}
      <div className="backdrop-blur-sm  sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="navbar-brand flex-shrink-0">
              <Image
                src="/images/logo.webp"
                alt="CreativeAtrix Logo"
                width={120}
                height={60}
                className="h-auto w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              <ul className="flex items-center space-x-8">
                {navigationItems.map((item) => (
                  <li key={item.href} className="nav-item">
                    <Link
                      href={item.href}
                      className={`block py-2 font-semibold transition-colors ${
                        item.isActive
                          ? "text-sky-600 border-b-2 border-sky-600"
                          : "text-gray-800 hover:text-sky-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop User Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/sign-in"
                className="text-gray-800 hover:text-sky-600 font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="text-gray-800 hover:text-sky-600 font-medium transition-colors"
              >
                Sign Up
              </Link>
              <Link
                href="#"
                className="bg-sky-400 text-white px-6 py-2 rounded-md hover:bg-sky-500 transition-colors font-medium"
              >
                Hire Us
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <MobileMenuToggle isOpen={isMenuOpen} onClick={toggleMenu} />
          </nav>

          {/* Mobile Navigation Menu */}
          <div
            className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
              isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="py-4 border-t border-gray-200">
              <ul className="space-y-2">
                {navigationItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block py-3 px-4 rounded-md font-medium transition-colors ${
                        item.isActive
                          ? "text-sky-600 bg-sky-50"
                          : "text-gray-800 hover:text-sky-600 hover:bg-gray-50"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mobile User Actions */}
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
                <Link
                  href="/sign-in"
                  className="block py-3 px-4 text-center text-gray-800 hover:text-sky-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="block py-3 px-4 text-center text-gray-800 hover:text-sky-600 font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
                <Link
                  href="#"
                  className="block py-3 px-4 text-center bg-sky-600 text-white rounded-md hover:bg-sky-700 transition-colors font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hire Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="header-hero bg-cover bg-center bg-no-repeat min-h-screen flex items-center relative"
        style={heroBackgroundStyle}
      >
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="header-hero-content py-10 lg:py-0">
                <h1 className="hero-title text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                  <span className="font-bold">A Digital</span>{" "}
                  <span className="text-sky-600 font-light">Generative </span>
                  <span className="font-light">Marketing</span>
                  <span className="font-bold">Agency.</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-lg">
                  We help businesses of all sizes to reach their full potential
                  through digital marketing.
                </p>
                <div className="header-signup flex flex-col sm:flex-row gap-4 max-w-lg">
                  <input
                    type="email"
                    placeholder="Enter your email....."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-transparent transition-all"
                    aria-label="Email address"
                  />
                  <button className="bg-sky-600 text-white px-8 py-3 rounded-md hover:bg-sky-700 transition-colors font-medium whitespace-nowrap">
                    Sign Up 
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="flex justify-center lg:justify-end">
                <Image
                  src="/images/hero-image.png"
                  alt="Digital Marketing Hero Image"
                  width={500}
                  height={400}
                  className="h-auto w-full max-w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

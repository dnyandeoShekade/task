"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IoLanguage, IoChevronDown } from "react-icons/io5";
import { MdFavorite } from "react-icons/md";

const Header = ({
  logo = "Heavenly",
  navItems = [
    { label: "Buy", href: "#", hasDropdown: false },
    { label: "Rent", href: "#", hasDropdown: false },
    { label: "Sell", href: "#", hasDropdown: false },
    { label: "Home Loans", href: "#", hasDropdown: false },
    { label: "Agents", href: "#", hasDropdown: true },
  ],
  userAvatar = "/images/avatar-default.png",
  showFavorites = true,
  language = "EN",
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold text-[#2D2D2D]">
              <span className="text-[#8B1538]">H</span>eavenly
            </h1>
          </div>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium flex items-center gap-1 py-5 border-b-2 border-transparent"
              >
                {item.label}
                {item.hasDropdown && <IoChevronDown className="text-xs" />}
              </a>
            ))}
          </nav>

          {/* Right Side Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {showFavorites && (
              <button className="text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
                <MdFavorite className="text-xl" />
              </button>
            )}

            <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <IoLanguage className="text-xl" />
              <span className="text-sm font-medium">{language}</span>
            </button>

            <button className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200 hover:border-[#8B1538] transition-colors">
              <div className="relative w-full h-full">
                <Image
                  src={userAvatar}
                  alt="User"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-[#5A5A5A] hover:text-[#2D2D2D] focus:outline-none"
            >
              {menuOpen ? (
                // Close icon
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block px-3 py-2 text-[#5A5A5A] hover:bg-gray-100 rounded-md text-base font-medium"
              >
                {item.label}
              </a>
            ))}
            {showFavorites && (
              <a
                href="#"
                className="block px-3 py-2 text-[#5A5A5A] hover:bg-gray-100 rounded-md text-base font-medium"
              >
                Favourite
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

"use client";
import React, { useState, useEffect } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { FaRegBuilding } from "react-icons/fa";
import { MdStars } from "react-icons/md";

const categories = [
  { label: "Pay on credit", icon: "💳" },
  { label: "Rent Agreement", icon: "📄" },
  { label: "Quick Cash", icon: "💸" },
  { label: "Housing protect", icon: "🛡️" },
  { label: "Home interiors", icon: "🛋️" },
  { label: "Personal loans", icon: "🏦" },
  { label: "Rent Now, Pay Later", icon: "🕒" },
  { label: "Housing Premium", icon: "💎" },
];

const CategorySlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = categories.length;

  // Responsive slides to show
  const getSlideToShow = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth < 640) return 2; // mobile
      if (window.innerWidth < 768) return 3; // tablet small
      if (window.innerWidth < 1024) return 4; // tablet
      return 6; // desktop
    }
    return 6;
  };

  const [slidesToShow, setSlidesToShow] = useState(getSlideToShow());
  const maxIndex = totalSlides - slidesToShow;

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlideToShow());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => {
      return prevIndex >= maxIndex ? 0 : prevIndex + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => {
      return prevIndex <= 0 ? maxIndex : prevIndex - 1;
    });
  };

  return (
    <section className="relative max-w-10/12 mx-auto px-4 sm:px-6  lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-medium mb-4 flex items-center justify-center gap-2 flex-wrap">
          Navigate the{" "}
          <span role="img" aria-label="compass" className="inline-block">
            🧭
          </span>{" "}
          real estate landscape with confidence and discover a seamless{" "}
          <span role="img" aria-label="building" className="inline-block">
            🏢
          </span>{" "}
          home hunting experience using our{" "}
          <span role="img" aria-label="scroll" className="inline-block">
            📜
          </span>{" "}
          exclusive services.
        </h2>
      </div>

      {/* Slider container */}
      <div className="relative">
        {/* Left arrow */}
        <button
          aria-label="Previous slide"
          onClick={prevSlide}
          className="flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow border border-gray-200 hover:shadow-md"
        >
          <HiChevronLeft className="w-6 h-6 text-gray-600" />
        </button>

        {/* Slider content */}
        <div className="relative overflow-hidden w-full">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
              width: `${(100 * categories.length) / slidesToShow}%`,
              gap: "1rem",
            }}
          >
            {categories.map((c, i) => (
              <div
                key={i}
                style={{
                  width: `calc(${100 / slidesToShow}% - ${
                    (16 * (slidesToShow - 1)) / slidesToShow
                  }px)`,
                  marginRight: i < categories.length - 1 ? "1rem" : "0",
                }}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer h-[180px] flex flex-col items-center justify-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#F8F6FF] flex items-center justify-center text-2xl">
                  <span aria-hidden>{c.icon}</span>
                </div>
                <p className="text-sm font-medium text-gray-800 text-center">
                  {c.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right arrow */}
        <button
          aria-label="Next slide"
          onClick={nextSlide}
          className="flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow border border-gray-200 hover:shadow-md"
        >
          <HiChevronRight className="w-6 h-6 text-gray-600" />
        </button>
      </div>
    </section>
  );
};

export default CategorySlider;

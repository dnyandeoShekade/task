"use client";
import React from "react";
import {  FaChevronRight } from "react-icons/fa6";
import { HiChevronLeft } from "react-icons/hi";
import { FaRegBuilding } from "react-icons/fa";
import { MdStars } from "react-icons/md";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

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
  return (
    <section className="relative max-w-10/12 mx-auto px-4 sm:px-6  lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium mb-4 flex items-center justify-center gap-1 sm:gap-2 flex-wrap leading-relaxed">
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

      {/* Carousel container */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        className="w-full"
      >
        <div className="relative">
          <CarouselContent className="-ml-4">
            {categories.map((c, i) => (
              <CarouselItem
                key={i}
                className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
              >
                <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer h-[180px] flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F8F6FF] flex items-center justify-center text-2xl">
                    <span aria-hidden>{c.icon}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 text-center">
                    {c.label}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Custom styled navigation buttons to match original design */}
          <CarouselPrevious className="flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow border border-gray-200 hover:shadow-md">
            <HiChevronLeft className="w-4 h-4 text-gray-600" />
          </CarouselPrevious>

          <CarouselNext className="flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow border border-gray-200 hover:shadow-md">
            <FaChevronRight className="w-4 h-4 text-gray-600" />
          </CarouselNext>
        </div>
      </Carousel>
    </section>
  );
};

export default CategorySlider;

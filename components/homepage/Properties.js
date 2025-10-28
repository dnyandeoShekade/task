"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import Image from "next/image";

const propertyData = [
  {
    id: 1,
    title: "Flats",
    description: "300 Available flats",
    image: "/images/flats.png",
  },
  {
    id: 2,
    title: "Plots",
    description: "150 Available plots",
    image: "/images/agriculture.webp",
  },
  {
    id: 3,
    title: "Agricultural Lands",
    description: "75 Available agricultural lands",
    image: "/images/agriculture.webp",
  },
  {
    id: 4,
    title: "Houses",
    description: "124 Available property",
    image: "/images/house.jpg",
  },
  {
    id: 5,
    title: "Luxury Villas",
    description: "45 Premium villas",
    image: "/images/house.jpg",
  },
];

const Properties = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const totalSlides = propertyData.length;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1); // For mobile
      } else if (window.innerWidth < 768) {
        setSlidesToShow(2); // For small tablets
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(3); // For tablets/small laptops
      } else {
        setSlidesToShow(4); // For larger screens
      }
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, totalSlides - slidesToShow);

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
    <section className="py-8 sm:py-12 md:py-16 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4 sm:gap-0">
        <h2 className="text-2xl sm:text-3xl font-bold">Properties</h2>
        <div className="flex gap-2 self-end sm:self-auto">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <MdKeyboardArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <MdKeyboardArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
          }}
        >
          {propertyData.map((property) => (
            <motion.div
              key={property.id}
              className="flex-shrink-0 w-full relative group [perspective:1000px]"
              style={{ flex: `0 0 ${100 / slidesToShow}%` }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] rounded-xl overflow-hidden transform-gpu transition-all duration-500 group-hover:rotate-y-180 preserve-3d">
                {/* Front of card */}
                <div className="absolute inset-0 backface-hidden">
                  <div className="relative h-full">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-all duration-300 group-hover:blur-sm"
                    />
                    <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:opacity-70" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-xl font-semibold">
                        {property.title}
                      </h3>
                      <p className="text-sm opacity-90">
                        {property.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Back of card (View button) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backface-hidden">
                  <button className="px-6 py-2 bg-white text-black rounded-md hover:bg-white/90 transition-colors duration-300 font-medium transform -rotate-y-180">
                    View Properties
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;

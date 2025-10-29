"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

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
  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4 sm:gap-0">
        <h2 className="text-2xl sm:text-3xl font-bold">Properties</h2>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        className="w-full"
      >
        <div className="relative">
          <CarouselContent className="-ml-6">
            {propertyData.map((property) => (
              <CarouselItem
                key={property.id}
                className="pl-6 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
              >
                <motion.div
                  className="relative group [perspective:1000px]"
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
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Custom styled navigation buttons to match your original design */}
          <div className="flex gap-2 absolute -top-16 right-0">
            <CarouselPrevious className="static translate-y-0 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors border-0 h-auto w-auto">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
              </svg>
            </CarouselPrevious>
            <CarouselNext className="static translate-y-0 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors border-0 h-auto w-auto">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
              </svg>
            </CarouselNext>
          </div>
        </div>
      </Carousel>
    </section>
  );
};

export default Properties;

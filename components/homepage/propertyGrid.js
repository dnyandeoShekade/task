import React from 'react';
import { MdLocationOn } from 'react-icons/md';

const PropertyGrid = ({ 
  title = "Property to buy in top 8 cities",
  properties = [
    {
      id: 1,
      name: "Manhattan",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 2,
      name: "Brooklyn",
      image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 3,
      name: "The Bronx",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 4,
      name: "Staten Island",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 5,
      name: "Long Island City",
      image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 6,
      name: "Jackson Heights",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 7,
      name: "Queens Village",
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=300&fit=crop",
      hasLocation: true
    },
    {
      id: 8,
      name: "Bedford-Stuyvesant",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      hasLocation: true
    }
  ]
}) => {
  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-2xl font-bold text-[#2D2D2D] mb-6">
          {title}
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {properties.map((property) => (
            <div
              key={property.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Property Image */}
              <div className="relative h-32 sm:h-36 lg:h-32 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Location Name */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1">
                  <span className="text-white font-semibold text-sm">
                    {property.name}
                  </span>
                  {property.hasLocation && (
                    <MdLocationOn className="text-white text-base" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGrid;

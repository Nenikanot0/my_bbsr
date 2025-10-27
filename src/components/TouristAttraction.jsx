import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { touristAttractions } from "../data/touristAttractions";

const TouristAttraction = () => {
  const [currentCarousel, setCurrentCarousel] = useState(0);
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  const prevAttraction = () => {
    setCurrentCarousel(prev =>
      prev === 0 ? touristAttractions.length - 1 : prev - 1
    );
  };

  const nextAttraction = () => {
    setCurrentCarousel(prev =>
      prev === touristAttractions.length - 1 ? 0 : prev + 1
    );
  };

  // Smooth auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCarousel(prev =>
        prev === touristAttractions.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = touristAttractions[currentCarousel];

  return (
    <section id="touristAttractions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            Tourist Attractions
          </h2>
          <p className="text-lg text-stone-600">
            Must-visit destinations in and around the city
          </p>
        </div>

        {/* Carousel */}
        <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
          {/* Left Arrow */}
          <button
            onClick={prevAttraction}
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 hover:bg-white/90 text-stone-800 rounded-full p-2 z-10 shadow-md"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextAttraction}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 hover:bg-white/90 text-stone-800 rounded-full p-2 z-10 shadow-md"
          >
            <ChevronRight size={24} />
          </button>

          {/* AnimatePresence for smooth fade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'tween', duration: 1 }}
              className="w-full h-full relative cursor-pointer"
              onClick={() => setSelectedAttraction(current)}
            >
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                  {current.name}
                </h3>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Dots */}
          <div className="absolute bottom-8 right-8 flex space-x-2 z-10">
            {touristAttractions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentCarousel(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentCarousel === index ? 'bg-amber-500 w-8' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Split view modal */}
        {selectedAttraction && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6 md:p-20"
            onClick={() => setSelectedAttraction(null)}
          >
            <div
              className="bg-white w-full max-w-6xl h-96 md:h-auto flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 z-50 text-stone-800 hover:text-amber-700"
                onClick={() => setSelectedAttraction(null)}
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left: Image */}
              <div className="md:w-1/2 h-64 md:h-auto">
                <img
                  src={selectedAttraction.image}
                  alt={selectedAttraction.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right: Info */}
              <div className="md:w-1/2 p-6 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-4">
                  {selectedAttraction.name}
                </h3>
                <p className="text-lg mb-2">{selectedAttraction.description}</p>
                <p className="text-sm text-gray-500 font-medium">
                  Location: {selectedAttraction.location}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TouristAttraction;

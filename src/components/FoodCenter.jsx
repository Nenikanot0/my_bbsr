import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { foodCenters } from '@/data/foodCentersData';

const FoodCenter = () => {
  const [activeTab, setActiveTab] = useState('veg'); // 'veg' or 'nonVeg'
  const [selectedFood, setSelectedFood] = useState(null); // clicked food for modal

  const currentData = activeTab === 'veg' ? foodCenters.veg : foodCenters.nonVeg;

  const renderFoodCards = (data) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {data.map((food, index) => (
        <motion.div
          key={food.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <Card
            className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            onClick={() => setSelectedFood(food)}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            </div>
            <CardHeader>
              <CardTitle className="text-amber-800">{food.name}</CardTitle>
              <CardDescription>{food.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-stone-600">
                <MapPin className="w-4 h-4 mr-2 text-amber-700" />
                <span className="text-sm">{food.location}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  return (
    <section id="food" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex justify-center mb-10 space-x-6">
          <button
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              activeTab === 'veg' ? 'bg-green-600 text-white' : 'bg-gray-200 text-stone-700'
            }`}
            onClick={() => setActiveTab('veg')}
          >
            Veg
          </button>
          <button
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              activeTab === 'nonVeg' ? 'bg-red-600 text-white' : 'bg-gray-200 text-stone-700'
            }`}
            onClick={() => setActiveTab('nonVeg')}
          >
            Non-Veg
          </button>
        </div>

        {/* Food Cards */}
        {renderFoodCards(currentData)}
      </div>

      {/* Modal for Selected Food */}
      {selectedFood && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-6 md:p-20"
          onClick={() => setSelectedFood(null)}
        >
          <div
            className="bg-white w-full max-w-4xl flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 z-50 text-stone-800 hover:text-amber-700"
              onClick={() => setSelectedFood(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left: Image */}
            <div className="md:w-1/2 h-64 md:h-auto">
              <img
                src={selectedFood.image}
                alt={selectedFood.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right: Info */}
            <div className="md:w-1/2 p-6 flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">{selectedFood.name}</h3>
              <p className="text-lg mb-2">{selectedFood.description}</p>
              <p className="text-sm text-gray-500 font-medium">
                Location: {selectedFood.location}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FoodCenter;

import React, { useState } from 'react'
import {motion} from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
const Temple = () => {
      const [selectedTemple, setSelectedTemple] = useState(null);
      const temples = [
    {
      name: "Lingaraj Temple",
      image: "https://static.toiimg.com/photo/47158773/.jpg",
      history: "Built in 11th century, this magnificent temple is dedicated to Lord Shiva and showcases the grandeur of Kalinga architecture.",
      timing: "5:30 AM - 9:30 PM",
      location: "Old Town, Bhubaneswar"
    },
    {
      name: "Mukteswar Temple",
      image: "https://kevinstandagephotography.wordpress.com/wp-content/uploads/2020/03/ksp_9784.jpg?w=1024",
      history: "Known as the 'Gem of Odisha architecture', built in 10th century with intricate carvings and a beautiful torana.",
      timing: "6:00 AM - 8:00 PM",
      location: "Old Town, Bhubaneswar"
    },
    {
      name: "Rajarani Temple",
      image: "https://data.agatetravel.com/images/photogallery/2019/rajarani-temple.jpg",
      history: "Famous for its erotic sculptures and ornate carvings, built in 11th century with red and gold sandstone.",
      timing: "6:00 AM - 6:00 PM",
      location: "Tankapani Road"
    },
    {
      name: "Ram Mandir",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Ram_Mandir%2C_Bhubaneswar._Odisha.jpg",
      history: "Modern temple complex with beautiful gardens and peaceful atmosphere, dedicated to Lord Rama.",
      timing: "5:00 AM - 10:00 PM",
      location: "Jharpada"
    },
    {
      name: "Parasurameswara Temple",
      image: "https://kevinstandagephotography.wordpress.com/wp-content/uploads/2020/03/ksp_8046.jpg",
      history: "One of the oldest temples in Bhubaneswar, dating back to 7th century with rich sculptural heritage.",
      timing: "6:00 AM - 8:00 PM",
      location: "Old Town"
    },
    {
      name: "Ananta Vasudeva Temple",
      image: "https://www.shutterstock.com/image-photo/ananta-vasudeva-temple-bhubaneshwar-india-600nw-1978962392.jpg",
      history: "The only temple in Bhubaneswar where Lord Vishnu, Krishna, and Balarama are worshipped together.",
      timing: "6:00 AM - 9:00 PM",
      location: "Old Town"
    }
  ];
  return (
    <section id="temples" className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">Sacred Temples</h2>
            <p className="text-lg text-stone-600">Discover the spiritual heritage of Bhubaneswar</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {temples.map((temple, index) => (
              <motion.div
                key={temple.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedTemple(temple)}
                className="cursor-pointer"
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={temple.image}
                      alt={temple.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white">{temple.name}</h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

  )
}

export default Temple
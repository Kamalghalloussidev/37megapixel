'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const categories = ['Tous', 'Mariages', 'Corporate', 'Famille', 'Événements']

const portfolioItems = [
  { id: 1, category: 'Mariages', title: 'Mariage château', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800' },
  { id: 2, category: 'Corporate', title: 'Event entreprise', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800' },
  { id: 3, category: 'Famille', title: 'Portrait famille', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800' },
  { id: 4, category: 'Événements', title: 'Anniversaire', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800' },
  { id: 5, category: 'Mariages', title: 'Cérémonie', image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800' },
  { id: 6, category: 'Corporate', title: 'Team building', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800' },
  { id: 7, category: 'Famille', title: 'Nouveau-né', image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800' },
  { id: 8, category: 'Événements', title: 'Photo booth', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800' },
]

export default function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState('Tous')

  const filteredItems = activeCategory === 'Tous' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9]
      }
    }
  }

  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-4 md:mb-6">
            Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl">
            Découvrez nos réalisations à travers la région du 37
          </p>
        </motion.div>

        {/* Filtres */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grille */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              variants={itemVariants}
              className="group relative aspect-[4/5] overflow-hidden bg-gray-900 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-sm text-green-400 font-semibold mb-2">{item.category}</span>
                <h3 className="text-2xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <a
            href="#contact"
            className="inline-block px-8 md:px-10 py-4 md:py-5 bg-green-600 text-white font-bold text-base md:text-lg hover:bg-green-700 transition-colors duration-300"
          >
            Créons votre projet ensemble
          </a>
        </motion.div>
      </div>
    </section>
  )
}

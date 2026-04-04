'use client'

import { motion } from 'framer-motion'
import { clients } from '@/constants/clientsData'

export default function ClientsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-4">
            Ils nous font <span className="text-green-600">confiance</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Plus de 200 événements réalisés • 100+ entreprises clientes
          </p>
        </motion.div>
      </div>

      {/* Grille de logos */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative aspect-square bg-white border border-gray-200 hover:border-green-600 transition-all duration-300 flex items-center justify-center p-6 hover:shadow-xl"
            >
              {/* Placeholder pour le logo - en production, remplacer par <img> */}
              <div className="text-center">
                <div className="text-3xl font-black text-gray-300 group-hover:text-green-600 transition-colors mb-2">
                  {client.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                </div>
                <div className="text-xs font-semibold text-gray-500 group-hover:text-black transition-colors line-clamp-2">
                  {client.name}
                </div>
              </div>

              {/* Tooltip au hover */}
              <div className="absolute inset-0 bg-black/95 text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center">
                <p className="text-sm font-bold mb-2">{client.name}</p>
                <p className="text-xs text-gray-400 mb-2">{client.category}</p>
                <p className="text-xs italic line-clamp-3">"{client.testimonial}"</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
        >
          <div className="text-center p-6 bg-white">
            <div className="text-4xl md:text-5xl font-black text-green-600 mb-2">200+</div>
            <div className="text-sm md:text-base font-medium text-gray-600">Événements réalisés</div>
          </div>
          <div className="text-center p-6 bg-white">
            <div className="text-4xl md:text-5xl font-black text-green-600 mb-2">100+</div>
            <div className="text-sm md:text-base font-medium text-gray-600">Entreprises clientes</div>
          </div>
          <div className="text-center p-6 bg-white">
            <div className="text-4xl md:text-5xl font-black text-green-600 mb-2">10K+</div>
            <div className="text-sm md:text-base font-medium text-gray-600">Photos livrées</div>
          </div>
          <div className="text-center p-6 bg-white">
            <div className="text-4xl md:text-5xl font-black text-green-600 mb-2">98%</div>
            <div className="text-sm md:text-base font-medium text-gray-600">Clients satisfaits</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'

export default function MapSection() {
  // Coordonnées centrées sur l'Indre-et-Loire (Tours)
  const latitude = 47.394
  const longitude = 0.690
  const zoom = 10

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="w-full h-full min-h-[400px] relative bg-gray-100"
    >
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.2}%2C${latitude - 0.15}%2C${longitude + 0.2}%2C${latitude + 0.15}&layer=mapnik&marker=${latitude}%2C${longitude}`}
        style={{ border: 0, minHeight: '400px' }}
        title="Carte Indre-et-Loire (37)"
      />
      
      {/* Lien vers OpenStreetMap */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm text-white text-xs p-2 text-center">
        <a
          href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition-colors"
        >
          📍 Voir une carte plus grande sur OpenStreetMap
        </a>
      </div>
    </motion.div>
  )
}

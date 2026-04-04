'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Error({
  error,
  reset,
}) {
  useEffect(() => {
    // Log l'erreur pour le monitoring
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block mb-8"
        >
          <div className="w-32 h-32 mx-auto rounded-full bg-red-100 flex items-center justify-center">
            <svg 
              className="w-16 h-16 text-red-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
              />
            </svg>
          </div>
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Oups !
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Une erreur inattendue s'est produite. Nous sommes désolés pour la gêne occasionnée.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => reset()}
            className="px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors"
          >
            Réessayer
          </motion.button>
          
          <motion.a
            href="/"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-black font-bold text-lg hover:bg-black hover:text-white transition-all"
          >
            Retour à l'accueil
          </motion.a>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Si le problème persiste, n'hésitez pas à{' '}
          <a href="#contact" className="text-green-600 hover:underline">
            nous contacter
          </a>
        </p>
      </motion.div>
    </div>
  )
}

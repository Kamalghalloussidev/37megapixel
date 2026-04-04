import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] px-6">
      <div className="text-center max-w-2xl">
        {/* Grand 404 animé */}
        <div className="mb-8">
          <h1 className="text-[150px] md:text-[250px] font-black leading-none tracking-tighter text-gray-200 select-none">
            404
          </h1>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold mb-4 -mt-16 md:-mt-24">
          Page introuvable
        </h2>
        
        <p className="text-lg md:text-xl text-gray-600 mb-12">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors text-center"
          >
            Retour à l'accueil
          </Link>
          
          <Link
            href="#contact"
            className="inline-block px-8 py-4 border-2 border-black font-bold text-lg hover:bg-black hover:text-white transition-all text-center"
          >
            Nous contacter
          </Link>
        </div>

        {/* Suggestions de navigation */}
        <div className="mt-16 pt-8 border-t border-gray-300">
          <p className="text-sm text-gray-500 mb-4">Peut-être cherchiez-vous :</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/#services" className="text-sm text-green-600 hover:underline">
              Nos prestations
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/#portfolio" className="text-sm text-green-600 hover:underline">
              Portfolio
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/#tarifs" className="text-sm text-green-600 hover:underline">
              Tarifs
            </Link>
            <span className="text-gray-300">•</span>
            <Link href="/#contact" className="text-sm text-green-600 hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

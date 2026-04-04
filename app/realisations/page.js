'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { blogArticles, blogCategories } from '@/constants/blogData'

export default function RealisationsPage() {
  const [activeCategory, setActiveCategory] = useState('Tous')

  const filteredArticles = activeCategory === 'Tous' 
    ? blogArticles 
    : blogArticles.filter(article => article.category === activeCategory)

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
    <main className="min-h-screen bg-[#FAFAFA]">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <Link 
              href="/"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Retour à l'accueil
            </Link>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight mb-6">
              Réalisations
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl">
              Découvrez nos projets, interviews et conseils pour immortaliser vos moments précieux
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filtres */}
      <section className="py-8 lg:py-12 sticky top-20 bg-[#FAFAFA]/95 backdrop-blur-sm z-40 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 md:gap-3"
          >
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-black border border-gray-300 hover:border-green-600'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grille d'articles */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredArticles.map((article) => (
              <motion.article
                key={article.id}
                variants={itemVariants}
                layout
              >
                <Link 
                  href={`/realisations/${article.slug}`}
                  className="group block bg-white overflow-hidden hover:shadow-2xl transition-shadow duration-500"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {article.featured && (
                      <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 text-xs font-bold">
                        À LA UNE
                      </div>
                    )}
                  </div>

                  {/* Contenu */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                      <span className="font-semibold text-green-600">{article.category}</span>
                      <span>•</span>
                      <span>{new Date(article.date).toLocaleDateString('fr-FR', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-green-600 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center text-green-600 font-semibold group-hover:gap-2 transition-all">
                      Lire l'article
                      <svg className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">Aucun article dans cette catégorie pour le moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Prêt à créer vos propres souvenirs ?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Contactez-nous pour un devis gratuit
            </p>
            <Link
              href="/#contact"
              className="inline-block px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors"
            >
              Obtenir un devis
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

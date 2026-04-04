'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getArticleBySlug, getSimilarArticles } from '@/constants/blogData'

export default function ArticlePage() {
  const params = useParams()
  const article = getArticleBySlug(params.slug)

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article non trouvé</h1>
          <Link href="/realisations" className="text-green-600 hover:underline">
            Retour aux réalisations
          </Link>
        </div>
      </main>
    )
  }

  const similarArticles = getSimilarArticles(article.id, article.category)

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      {/* Hero de l'article */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <Link 
              href="/realisations"
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Retour aux réalisations
            </Link>

            <div className="flex items-center gap-3 text-sm text-gray-400 mb-6">
              <span className="font-semibold text-green-500">{article.category}</span>
              <span>•</span>
              <span>{new Date(article.date).toLocaleDateString('fr-FR', { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
              })}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              {article.title}
            </h1>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center font-bold text-xl">
                {article.author.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">{article.author}</p>
                <p className="text-sm text-gray-400">Photographe</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image principale */}
      <section className="relative -mt-8">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-[16/9] overflow-hidden bg-gray-900"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Contenu de l'article */}
      <article className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="prose prose-lg max-w-none"
          >
            <div 
              className="article-content"
              dangerouslySetInnerHTML={{ 
                __html: article.content
                  .split('\n')
                  .map(line => {
                    // Titres
                    if (line.startsWith('# ')) return `<h1 class="text-4xl font-bold mt-12 mb-6">${line.substring(2)}</h1>`
                    if (line.startsWith('## ')) return `<h2 class="text-3xl font-bold mt-10 mb-4">${line.substring(3)}</h2>`
                    if (line.startsWith('### ')) return `<h3 class="text-2xl font-bold mt-8 mb-3">${line.substring(4)}</h3>`
                    
                    // Listes
                    if (line.startsWith('- ')) return `<li class="ml-6 mb-2">${line.substring(2)}</li>`
                    
                    // Citations
                    if (line.startsWith('> ')) return `<blockquote class="border-l-4 border-green-600 pl-6 py-4 my-8 bg-white text-xl italic">${line.substring(2)}</blockquote>`
                    
                    // Gras
                    const boldMatch = line.match(/\*\*(.*?)\*\*/g)
                    if (boldMatch) {
                      let formattedLine = line
                      boldMatch.forEach(match => {
                        const text = match.replace(/\*\*/g, '')
                        formattedLine = formattedLine.replace(match, `<strong class="font-bold">${text}</strong>`)
                      })
                      return `<p class="mb-4 text-gray-700 leading-relaxed">${formattedLine}</p>`
                    }
                    
                    // Paragraphes normaux
                    if (line.trim()) return `<p class="mb-4 text-gray-700 leading-relaxed">${line}</p>`
                    
                    return ''
                  })
                  .join('')
              }}
            />
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 pt-8 border-t border-gray-300"
          >
            <h3 className="text-sm font-semibold text-gray-500 mb-3">TAGS</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-4 py-2 bg-white border border-gray-300 text-sm font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </article>

      {/* Articles similaires */}
      {similarArticles.length > 0 && (
        <section className="py-16 lg:py-24 bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Articles similaires
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {similarArticles.map(similarArticle => (
                <Link 
                  key={similarArticle.id}
                  href={`/realisations/${similarArticle.slug}`}
                  className="group block bg-[#FAFAFA] overflow-hidden hover:shadow-xl transition-shadow duration-500"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
                    <img
                      src={similarArticle.image}
                      alt={similarArticle.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-semibold text-green-600">
                      {similarArticle.category}
                    </span>
                    <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-green-600 transition-colors">
                      {similarArticle.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {similarArticle.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Besoin d'un photographe ?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Discutons de votre projet
          </p>
          <Link
            href="/#contact"
            className="inline-block px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </main>
  )
}

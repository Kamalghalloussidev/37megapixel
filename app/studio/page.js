'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function StudioPage() {
  const process = [
    {
      number: '01',
      title: 'Prise de contact',
      description: 'Échange téléphonique ou visio pour comprendre vos besoins et définir l\'événement.',
      duration: '15-30 min'
    },
    {
      number: '02',
      title: 'Devis personnalisé',
      description: 'Proposition détaillée avec offre sur-mesure adaptée à votre budget et vos attentes.',
      duration: '24-48h'
    },
    {
      number: '03',
      title: 'Préparation',
      description: 'Validation des détails logistiques : espace, timing, thématique, accessoires personnalisés.',
      duration: '1 semaine avant'
    },
    {
      number: '04',
      title: 'Installation',
      description: 'Arrivée sur site 1-2h avant pour installer le studio mobile : éclairages, fonds, décors.',
      duration: '1-2h'
    },
    {
      number: '05',
      title: 'Shooting',
      description: 'Captation des moments pendant toute la durée convenue, avec professionnalisme et discrétion.',
      duration: '2-6h selon formule'
    },
    {
      number: '06',
      title: 'Livraison',
      description: 'Galerie privée en ligne avec toutes les photos retouchées et téléchargeables.',
      duration: '5-7 jours'
    }
  ]

  const equipment = [
    {
      icon: '📸',
      title: 'Appareils professionnels',
      items: ['Canon EOS R5', 'Canon 5D Mark IV', 'Objectifs 24-70mm & 70-200mm']
    },
    {
      icon: '💡',
      title: 'Éclairage studio',
      items: ['Flashs Godox', 'Softboxes & parapluies', 'Éclairage continu LED']
    },
    {
      icon: '🎨',
      title: 'Fonds variés',
      items: ['Blanc classique', 'Noir élégant', 'Couleurs personnalisées']
    },
    {
      icon: '🎭',
      title: 'Accessoires',
      items: ['Props photo booth', 'Pancartes personnalisées', 'Décors thématiques']
    }
  ]

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      {/* Hero */}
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
              Le Studio
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl">
              Un studio photo professionnel qui vient à vous dans tout l'Indre-et-Loire
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Notre vision
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                Chez 37 MEGAPIXELS, nous croyons que chaque moment mérite d'être capturé avec 
                professionnalisme et créativité, sans les contraintes d'un studio fixe.
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                C'est pourquoi nous avons créé le premier studio photo mobile de Touraine, 
                apportant équipement professionnel et expertise directement chez vous ou sur 
                le lieu de votre événement.
              </p>
            </motion.div>

            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Notre mission
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                Rendre la photographie professionnelle accessible à tous, que ce soit pour 
                un mariage, un événement d'entreprise, une séance en famille ou un portrait.
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Nous nous adaptons à vos besoins, votre budget et votre vision pour créer 
                des souvenirs authentiques et émouvants qui racontent votre histoire.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Notre processus */}
      <section className="py-20 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Notre processus
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl">
              De la première prise de contact à la livraison finale, voici comment nous travaillons
            </p>
          </motion.div>

          <div className="space-y-6">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ x: -60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white p-6 lg:p-8 border-l-4 border-green-600 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-green-600 text-white flex items-center justify-center text-2xl font-black">
                      {step.number}
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-lg">{step.description}</p>
                  </div>

                  <div className="flex-shrink-0 text-right">
                    <span className="inline-block px-4 py-2 bg-gray-100 text-sm font-semibold">
                      {step.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipement */}
      <section className="py-20 lg:py-32 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Notre équipement
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl">
              Matériel professionnel haut de gamme pour des résultats impeccables
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {equipment.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white/5 p-6 hover:bg-white/10 transition-colors"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map(equip => (
                    <li key={equip} className="text-gray-400 flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{equip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Le photographe */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <div className="aspect-[3/4] bg-gray-200 relative overflow-hidden">
                {/* Placeholder photo - Remplacer par une vraie photo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl font-black text-gray-300 mb-4">EO</div>
                    <p className="text-gray-400">Photo du photographe</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-3"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                À propos d'Emre
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                Passionné de photographie depuis plus de 10 ans, j'ai créé 37 MEGAPIXELS avec 
                une vision simple : rendre la photographie professionnelle accessible à tous.
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6">
                Formé aux techniques de studio et de reportage, je combine expertise technique 
                et sens du relationnel pour capturer l'essence de chaque moment.
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
                Basé en Touraine, j'interviens dans tout le département de l'Indre-et-Loire et 
                au-delà pour vos événements exceptionnels.
              </p>

              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors"
              >
                Discutons de votre projet
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Créons ensemble vos souvenirs
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Devis gratuit sous 24h • Disponible 7j/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-block px-8 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors"
              >
                Obtenir un devis
              </Link>
              <Link
                href="/realisations"
                className="inline-block px-8 py-4 border-2 border-black font-bold text-lg hover:bg-black hover:text-white transition-all"
              >
                Voir nos réalisations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

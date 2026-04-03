'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
  {
    number: '01',
    title: 'Identité Visuelle',
    description: 'Création de logos, chartes graphiques et systèmes de design complets pour des marques qui se démarquent.',
    tags: ['Logo', 'Branding', 'Charte graphique']
  },
  {
    number: '02',
    title: 'Design Digital',
    description: 'Conception d\'interfaces utilisateur élégantes et intuitives pour sites web et applications mobiles.',
    tags: ['UI/UX', 'Web Design', 'Mobile']
  },
  {
    number: '03',
    title: 'Développement',
    description: 'Transformation de vos designs en sites web performants avec les dernières technologies.',
    tags: ['React', 'Next.js', 'Animation']
  },
  {
    number: '04',
    title: 'Stratégie Créative',
    description: 'Conseil et accompagnement stratégique pour définir votre positionnement et votre image de marque.',
    tags: ['Consulting', 'Stratégie', 'Direction artistique']
  }
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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
    <section id="services" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="mb-16 lg:mb-24"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            Nos services
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-0"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              variants={itemVariants}
              className="border-t border-gray-200 py-10 lg:py-12 group hover:bg-white transition-colors duration-500 px-0 lg:px-8 -mx-0 lg:-mx-8"
            >
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                {/* Numéro */}
                <div className="lg:col-span-2">
                  <span className="text-4xl lg:text-5xl font-bold text-gray-300 group-hover:text-black transition-colors duration-500">
                    {service.number}
                  </span>
                </div>

                {/* Titre */}
                <div className="lg:col-span-4">
                  <h3 className="text-3xl lg:text-4xl font-bold">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-base lg:text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs lg:text-sm px-3 py-1.5 bg-gray-100 group-hover:bg-gray-200 transition-colors duration-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="lg:col-span-2 flex lg:justify-end">
                  <button className="text-sm font-semibold underline underline-offset-4 hover:no-underline transition-all">
                    En savoir plus →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Sophie & Julien',
    event: 'Mariage à Tours',
    text: 'Super expérience ! Le studio installé directement à notre domicile, c\'est top. Les photos sont magnifiques.',
    rating: 5
  },
  {
    name: 'Entreprise TechCorp',
    event: 'Séminaire annuel',
    text: 'Photos magnifiques et ambiance très pro mais détendue. Nos équipes ont adoré !',
    rating: 5
  },
  {
    name: 'Marie L.',
    event: 'Anniversaire 30 ans',
    text: 'Parfait pour notre événement ! Installation rapide, équipe sympathique et résultat au top.',
    rating: 5
  },
  {
    name: 'Famille Dubois',
    event: 'Séance famille',
    text: 'Un moment magique à la maison. Les enfants étaient à l\'aise et les photos sont superbes.',
    rating: 5
  },
  {
    name: 'Claire & Thomas',
    event: 'EVJF + EVG',
    text: 'Le photo booth était l\'animation star de la soirée ! Tout le monde a adoré.',
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-20 bg-[#FAFAFA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-3 md:mb-4">
            Ils nous font <span className="text-green-600">confiance</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Plus de 200 événements réalisés dans le 37
          </p>
        </motion.div>
      </div>

      {/* Marquee horizontal */}
      <div className="relative">
        <motion.div
          className="flex gap-6"
          animate={{
            x: [0, -1920]
          }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        >
          {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[400px] p-8 bg-white border border-gray-200 hover:border-green-600 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <div className="font-bold text-lg">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.event}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

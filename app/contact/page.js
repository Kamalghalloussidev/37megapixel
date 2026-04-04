'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus('sending')
    
    // Simulation d'envoi - À remplacer par votre endpoint
    setTimeout(() => {
      setFormStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        date: '',
        message: ''
      })
    }, 1500)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactMethods = [
    {
      icon: '📞',
      title: 'Téléphone',
      value: '+33 6 XX XX XX XX',
      href: 'tel:+33XXXXXXXXX',
      description: 'Lun-Dim 9h-20h'
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'contact@37megapixels.fr',
      href: 'mailto:contact@37megapixels.fr',
      description: 'Réponse sous 24h'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: 'Message direct',
      href: 'https://wa.me/33XXXXXXXXX',
      description: 'Chat en temps réel'
    },
    {
      icon: '📅',
      title: 'Calendly',
      value: 'Prendre RDV',
      href: '#calendly',
      description: 'Visio ou téléphone',
      calendly: true
    }
  ]

  const eventTypes = [
    'Mariage',
    'Anniversaire',
    'Événement d\'entreprise',
    'Portrait',
    'Séance famille',
    'Photo booth',
    'Autre'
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
              Contactez-nous
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl">
              Discutons de votre projet • Devis gratuit sous 24h
            </p>
          </motion.div>
        </div>
      </section>

      {/* Méthodes de contact */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
          >
            Comment nous joindre ?
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.href}
                onClick={(e) => {
                  if (method.calendly) {
                    e.preventDefault()
                    document.getElementById('calendly-section').scrollIntoView({ 
                      behavior: 'smooth' 
                    })
                  }
                }}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group bg-[#FAFAFA] p-8 hover:bg-green-600 hover:text-white transition-all duration-300 hover:shadow-2xl text-center"
              >
                <div className="text-5xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                <p className="text-lg font-semibold mb-1 group-hover:text-white">
                  {method.value}
                </p>
                <p className="text-sm text-gray-500 group-hover:text-white/80">
                  {method.description}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section className="py-20 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 lg:p-12 shadow-xl"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Demandez votre devis
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Remplissez le formulaire ci-dessous et recevez une réponse sous 24h
            </p>

            {formStatus === 'success' && (
              <div className="mb-8 p-4 bg-green-100 border border-green-600 text-green-800">
                ✓ Message envoyé avec succès ! Nous vous répondrons dans les 24h.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors"
                    placeholder="Jean Dupont"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors"
                    placeholder="jean.dupont@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors"
                    placeholder="06 XX XX XX XX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Type d'événement *
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors"
                  >
                    <option value="">Sélectionnez...</option>
                    {eventTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Date souhaitée
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:border-green-600 focus:outline-none transition-colors resize-none"
                  placeholder="Parlez-nous de votre projet, de vos attentes, du nombre d'invités..."
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full md:w-auto px-12 py-4 bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
              >
                {formStatus === 'sending' ? 'Envoi en cours...' : 'Envoyer ma demande'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Section Calendly */}
      <section id="calendly-section" className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Réservez un créneau
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Préférez échanger de vive voix ? Réservez directement un créneau de 30 minutes pour discuter de votre projet
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#FAFAFA] p-8 lg:p-12"
          >
            {/* Intégration Calendly */}
            <div className="aspect-[4/3] lg:aspect-[16/9] bg-white border-2 border-gray-300 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-2xl font-bold mb-4">Widget Calendly</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Pour activer la prise de RDV, créez votre compte Calendly gratuit et ajoutez votre lien personnalisé
                </p>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
                >
                  Créer mon compte Calendly →
                </a>
                <p className="text-sm text-gray-500 mt-4">
                  Une fois créé, remplacez ce placeholder par votre widget Calendly
                </p>
              </div>
            </div>

            {/* Instructions d'intégration (à supprimer en production) */}
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-300 text-sm">
              <p className="font-semibold mb-2">📝 Instructions d'intégration Calendly :</p>
              <ol className="list-decimal list-inside space-y-1 text-gray-700">
                <li>Créez votre compte sur calendly.com</li>
                <li>Configurez vos disponibilités</li>
                <li>Copiez le code d'intégration depuis votre tableau de bord</li>
                <li>Remplacez le contenu de cette div par le script Calendly</li>
              </ol>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Zone de couverture */}
      <section className="py-20 lg:py-32 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ x: -60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Zone de couverture
              </h2>
              <p className="text-lg md:text-xl text-gray-400 mb-8">
                Nous intervenons dans tout le département de l'Indre-et-Loire (37) et ses environs
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-lg">Tours et agglomération</p>
                    <p className="text-gray-400">Déplacement gratuit</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-lg">Tout le département 37</p>
                    <p className="text-gray-400">Frais de déplacement inclus dans nos formules</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500 text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-lg">Départements limitrophes</p>
                    <p className="text-gray-400">Sur demande, nous établissons un devis</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 60, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-square bg-white/10 flex items-center justify-center"
            >
              {/* Placeholder carte - En production, intégrer Google Maps */}
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-gray-400">Carte interactive</p>
                <p className="text-sm text-gray-500 mt-2">Indre-et-Loire (37)</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section className="py-20 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
          >
            Questions fréquentes
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                q: "Combien de temps à l'avance dois-je réserver ?",
                a: "Idéalement 2-4 semaines pour plus de flexibilité, mais nous pouvons souvent nous adapter pour des demandes plus urgentes."
              },
              {
                q: "Quel espace est nécessaire pour le studio mobile ?",
                a: "Un espace de 3x3 mètres minimum suffit. Nous nous adaptons à votre configuration."
              },
              {
                q: "Combien de temps dure une prestation ?",
                a: "Selon la formule : de 2h (Essentiel) à 6h+ (Premium/Sur mesure). Nous restons flexibles."
              },
              {
                q: "Quand recevrai-je mes photos ?",
                a: "Galerie en ligne avec toutes les photos retouchées sous 5-7 jours ouvrés."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 lg:p-8 border-l-4 border-green-600"
              >
                <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

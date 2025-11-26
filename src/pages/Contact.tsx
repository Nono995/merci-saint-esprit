import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Youtube, Music } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div>
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Nous Contacter</h1>
          <p className="text-base sm:text-lg md:text-xl opacity-90">Nous serions heureux de vous entendre et de répondre à vos questions</p>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-dots">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Nos Coordonnées</h2>

              <div className="space-y-4 sm:space-y-6 mb-8">
                <div className="flex space-x-3 sm:space-x-4">
                  <div className="bg-primary-100 p-3 sm:p-4 rounded-lg flex-shrink-0">
                    <MapPin className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg mb-1">Adresse</h3>
                    <p className="text-gray-600 text-sm sm:text-base">123 Rue de la Paix</p>
                    <p className="text-gray-600 text-sm sm:text-base">75001 Paris, France</p>
                  </div>
                </div>

                <div className="flex space-x-3 sm:space-x-4">
                  <div className="bg-primary-100 p-3 sm:p-4 rounded-lg flex-shrink-0">
                    <Phone className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg mb-1">Téléphone</h3>
                    <p className="text-gray-600 text-sm sm:text-base">+33 (0) 1 23 45 67 89</p>
                    <p className="text-gray-600 text-sm sm:text-base">+33 (0) 1 98 76 54 32</p>
                  </div>
                </div>

                <div className="flex space-x-3 sm:space-x-4">
                  <div className="bg-primary-100 p-3 sm:p-4 rounded-lg flex-shrink-0">
                    <Mail className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg mb-1">Email</h3>
                    <p className="text-gray-600 text-sm sm:text-base">contact@merci-saint-esprit.fr</p>
                    <p className="text-gray-600 text-sm sm:text-base">info@merci-saint-esprit.fr</p>
                  </div>
                </div>

                <div className="flex space-x-3 sm:space-x-4">
                  <div className="bg-primary-100 p-3 sm:p-4 rounded-lg flex-shrink-0">
                    <Clock className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg mb-1">Horaires</h3>
                    <p className="text-gray-600 text-sm sm:text-base">Lundi-Vendredi: 09h00 - 17h00</p>
                    <p className="text-gray-600 text-sm sm:text-base">Samedi-Dimanche: Fermé</p>
                  </div>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold mb-4">Nous Suivre</h3>
              <div className="flex space-x-3 sm:space-x-4 items-center">
                <a href="#" className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors hover:scale-110">
                  <Facebook size={20} className="sm:w-5 sm:h-5" />
                </a>
                <a href="#" className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors hover:scale-110">
                  <Instagram size={20} className="sm:w-5 sm:h-5" />
                </a>
                <a href="#" className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors hover:scale-110">
                  <Youtube size={24} className="sm:w-7 sm:h-7" />
                </a>
                <a href="#" className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors hover:scale-110">
                  <Music size={24} className="sm:w-7 sm:h-7" />
                </a>
                <a href="#" className="bg-primary-600 text-white p-2 sm:p-3 rounded-full hover:bg-primary-700 transition-colors hover:scale-110">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="sm:w-6 sm:h-6">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.17-6.763-5.91 6.763h-3.308l7.73-8.835L2.42 2.25h6.76l4.694 6.207 5.37-6.207zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Envoyez-nous un Message</h2>

              {submitted && (
                <div className="mb-6 p-3 sm:p-4 bg-green-100 border-l-4 border-green-600 text-green-700 rounded text-sm sm:text-base">
                  <p className="font-bold">Merci pour votre message!</p>
                  <p>Nous vous répondrons dans les meilleurs délais.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Nom Complet</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm sm:text-base"
                    placeholder="Votre nom"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm sm:text-base"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Téléphone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm sm:text-base"
                      placeholder="+33 (0) ..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Sujet</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm sm:text-base"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="visite">Je veux visiter l'église</option>
                    <option value="information">Demande d'information</option>
                    <option value="service">Service spécial</option>
                    <option value="volontaire">Je veux devenir volontaire</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-600 text-sm sm:text-base"
                    placeholder="Votre message..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full text-sm sm:text-base">
                  Envoyer le Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-light bg-pattern-diagonal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl mb-8 sm:mb-12">Questions Fréquemment Posées</h2>

          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {[
              {
                question: "Quelle est l'adresse exacte de l'église?",
                answer: "Nous sommes situés à 123 Rue de la Paix, 75001 Paris. Le bâtiment est facile à trouver avec un grand parking à proximité."
              },
              {
                question: "Qui peut assister aux services?",
                answer: "Tous sont les bienvenus! Peu importe votre foi, votre arrière-plan ou votre situation. Nous accueillons chacun avec amour et respect."
              },
              {
                question: "Dois-je réserver une place?",
                answer: "Les réservations ne sont pas nécessaires pour les services réguliers. Cependant, pour les grands événements, une pré-inscription est recommandée."
              },
              {
                question: "Y a-t-il une garderie pour les enfants?",
                answer: "Oui! Nous proposons une garderie gratuite pour les enfants de 0 à 3 ans pendant les services. Des activités spéciales sont disponibles pour les enfants de 4 à 12 ans."
              },
              {
                question: "Comment puis-je contribuer à l'église?",
                answer: "Vous pouvez contribuer par offrande en ligne, par chèque ou en espèces pendant les services. Contactez-nous pour plus de détails sur les donations."
              },
              {
                question: "Y a-t-il un moyen de rester informé?",
                answer: "Oui! Vous pouvez vous inscrire à notre newsletter, nous suivre sur les réseaux sociaux ou consulter notre site web régulièrement."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-4 sm:p-6 shadow-md">
                <h3 className="font-bold text-base sm:text-lg text-primary-600 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

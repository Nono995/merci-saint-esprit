import { useState } from 'react'

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'culte', 'events', 'service', 'jeunesse']

  const images = [
    { id: 1, category: 'culte', title: 'Culte Dimanche Matin', image: 'bg-primary-400' },
    { id: 2, category: 'culte', title: 'Louange et Adoration', image: 'bg-primary-500' },
    { id: 3, category: 'events', title: 'Fête de l\'Avent', image: 'bg-gold-400' },
    { id: 4, category: 'events', title: 'Concert de Noël', image: 'bg-primary-300' },
    { id: 5, category: 'service', title: 'Service Communautaire', image: 'bg-green-400' },
    { id: 6, category: 'service', title: 'Aide aux Démunis', image: 'bg-green-500' },
    { id: 7, category: 'jeunesse', title: 'Groupe de Jeunes', image: 'bg-blue-400' },
    { id: 8, category: 'jeunesse', title: 'Activités Jeunesse', image: 'bg-blue-500' },
    { id: 9, category: 'culte', title: 'Communion Sainte', image: 'bg-primary-600' },
  ]

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory)

  return (
    <div>
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Galerie Photos</h1>
          <p className="text-base sm:text-lg md:text-xl opacity-90">Découvrez la vie de notre communauté en images</p>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-waves">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 sm:px-6 py-2 text-sm sm:text-base rounded-full font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category === 'all' ? 'Tous' : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`${image.image} rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 h-64 cursor-pointer relative group`}
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <h3 className="text-lg font-bold">{image.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-dark bg-pattern-diagonal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title text-3xl sm:text-4xl">Partagez Vos Photos</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8">
            Vous avez des photos de nos événements? Envoyez-les nous et nous les ajouterons à notre galerie!
          </p>
          <div className="bg-white rounded-lg p-8 shadow-md inline-block">
            <p className="text-gray-700 mb-4">
              📧 Envoyez vos photos à: <span className="font-bold text-primary-600">photos@merci-saint-esprit.fr</span>
            </p>
            <p className="text-sm text-gray-600">
              Formats acceptés: JPG, PNG | Taille max: 10 MB
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-gold-light bg-pattern-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl mb-8 sm:mb-12">Quelques Moments Mémorables</h2>

          <div className="space-y-8 sm:space-y-12">
            {[
              {
                title: "Célébration de Pâques 2024",
                description: "Une magnifique célébration de la Résurrection avec plus de 500 fidèles. Un moment d'espoir et de joie partagée.",
                image: "bg-primary-300"
              },
              {
                title: "Service Communautaire",
                description: "Notre équipe de 60 volontaires a distribué des repas à 200 personnes dans le besoin. L'amour du Christ en action!",
                image: "bg-green-300"
              },
              {
                title: "Retraite Spirituelle Annuelle",
                description: "Un week-end de prière, de réflexion et de restauration spirituelle dans un cadre paisible à la campagne.",
                image: "bg-blue-300"
              }
            ].map((moment, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-center">
                {index % 2 === 0 ? (
                  <>
                    <div className={`${moment.image} h-48 sm:h-64 md:h-96 rounded-lg shadow-lg`}></div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{moment.title}</h3>
                      <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">{moment.description}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{moment.title}</h3>
                      <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">{moment.description}</p>
                    </div>
                    <div className={`${moment.image} h-48 sm:h-64 md:h-96 rounded-lg shadow-lg`}></div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

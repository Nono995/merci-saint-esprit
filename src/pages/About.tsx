import { CheckCircle } from 'lucide-react'

export default function About() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">À Propos de Nous</h1>
          <p className="text-base sm:text-lg md:text-xl opacity-90">Découvrez qui nous sommes et ce qui nous motive</p>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-dots">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-3xl sm:text-4xl">Notre Mission</h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
            Merci Saint-Esprit existe pour partager l'amour de Jésus-Christ à travers le culte, l'enseignement biblique, 
            et le service aux autres. Nous croyons que chaque personne a une valeur inestimable aux yeux de Dieu, et nous 
            nous engageons à créer un environnement accueillant où tous peuvent croître spirituellement.
          </p>

          <h2 className="section-title text-3xl sm:text-4xl mt-12 sm:mt-16">Notre Vision</h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
            Nous aspirons à être une église qui transforme des vies, qui inspire la foi, qui construit des ponts dans 
            notre communauté, et qui incarne les valeurs de compassion, d'inclusivité et d'excellence dans tout ce que nous faisons.
          </p>

          <h2 className="section-title text-3xl sm:text-4xl mt-12 sm:mt-16">Nos Valeurs Fondamentales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8">
            {[
              {
                title: "Amour du Christ",
                description: "Nous plaçons Jésus-Christ au centre de tout ce que nous faisons",
                icon: "❤️"
              },
              {
                title: "Inclusivité",
                description: "Nous accueillons tous, indépendamment de leur passé ou de leur situation",
                icon: "🤝"
              },
              {
                title: "Excellence",
                description: "Nous cherchons l'excellence dans notre culte, notre enseignement et notre service",
                icon: "⭐"
              },
              {
                title: "Service",
                description: "Nous servons notre communauté avec générosité et compassion",
                icon: "🙌"
              },
              {
                title: "Croissance Spirituelle",
                description: "Nous encourageons chacun à approfondir sa relation avec Dieu",
                icon: "🌱"
              },
              {
                title: "Transparence",
                description: "Nous opérons avec honnêteté, intégrité et responsabilité",
                icon: "💎"
              }
            ].map((value, index) => (
              <div key={index} className="flex space-x-4 fade-in-up hover:translate-x-2 transition-transform duration-300" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="text-3xl flex-shrink-0">{value.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-primary-600">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-dark bg-pattern-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-3xl sm:text-4xl">Notre Leadership</h2>
          <p className="text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg">
            Nos leaders sont des pasteurs expérimentés et des mentors spirituels dédiés à servir notre communauté.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                name: "Pasteur Jean Dupont",
                title: "Pasteur Principal",
                image: "bg-primary-300"
              },
              {
                name: "Pasteur Marie Leclerc",
                title: "Pasteur Associé",
                image: "bg-primary-300"
              },
              {
                name: "Pasteur Pierre Bernard",
                title: "Pasteur des Jeunes",
                image: "bg-primary-300"
              }
            ].map((leader, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className={`${leader.image} h-48 w-full`}></div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-gold-600 font-semibold">{leader.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-gold-light bg-pattern-diagonal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl">Statistiques</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 mt-12">
            {[
              { number: "1985", label: "Fondée" },
              { number: "2500+", label: "Membres" },
              { number: "12", label: "Ministères" },
              { number: "5000+", label: "Personnes Aidées par An" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 sm:p-6 bg-primary-50 rounded-lg">
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-600 mb-2">{stat.number}</p>
                <p className="text-xs sm:text-sm text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { Heart, Users, BookOpen, Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      message: "La foi est la confiance en ce que nous n'avons pas vu.",
      author: "Hébreux 11:1",
      emoji: "✨"
    },
    {
      message: "Dieu nous aime d'un amour éternel et inconditionnel.",
      author: "Jean 3:16",
      emoji: "❤️"
    },
    {
      message: "Dans la communauté, nous trouvons la force et l'espoir.",
      author: "1 Thessaloniciens 5:11",
      emoji: "🤝"
    },
    {
      message: "Servir avec humilité, c'est servir Dieu lui-même.",
      author: "Matthieu 25:35-40",
      emoji: "🙏"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6">
          <div className="text-center text-white mb-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 drop-shadow-lg">Merci Saint-Esprit</h1>
            <p className="text-xl sm:text-2xl md:text-3xl mb-6 sm:mb-8 font-light drop-shadow-md">Bienvenue dans notre communauté de foi</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/services" className="btn-primary text-sm sm:text-base hover:scale-105 hover:-translate-y-1">
                Nos Services
              </Link>
              <Link to="/contact" className="btn-secondary text-sm sm:text-base hover:scale-105 hover:-translate-y-1">
                Nous Visiter
              </Link>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={prevSlide}
                className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Slide précédent"
              >
                <ChevronLeft size={28} />
              </button>
              
              <div className="flex-1 text-center px-4">
                <p className="text-xl sm:text-2xl font-serif text-white mb-4 leading-relaxed">
                  "{slides[currentSlide].message}"
                </p>
                <p className="text-gold-300 font-semibold text-lg">{slides[currentSlide].author}</p>
              </div>

              <button
                onClick={nextSlide}
                className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Slide suivant"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            <div className="flex justify-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'bg-gold-500 w-8' : 'bg-white/40 w-2 hover:bg-white/60'
                  }`}
                  aria-label={`Aller au slide ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl">Bienvenue à Merci Saint-Esprit</h2>
          <p className="section-subtitle text-center text-base sm:text-lg">Découvrez notre mission et nos valeurs</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Heart, title: 'Foi', description: 'Une foi vivante et profonde en Jésus-Christ', color: 'primary' },
              { icon: Users, title: 'Communauté', description: 'Un lieu de rencontre et d\'entraide spirituelle', color: 'gold' },
              { icon: BookOpen, title: 'Enseignement', description: 'Un enseignement biblique solide et pertinent', color: 'primary' },
              { icon: Calendar, title: 'Actions', description: 'Un engagement auprès des plus démunis', color: 'gold' }
            ].map((item, idx) => {
              const Icon = item.icon
              const bgColor = item.color === 'primary' ? 'card-primary' : 'card-gold'
              return (
                <div key={idx} className={`${bgColor} p-8 text-center scale-in hover:scale-105 transition-transform duration-300`} style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className={item.color === 'primary' ? 'icon-box-primary' : 'icon-box-gold'}>
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 mt-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-dark bg-pattern-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1 slide-in-left">
              <h2 className="section-title text-3xl sm:text-4xl">Notre Histoire</h2>
              <p className="text-gray-600 mb-4 text-base sm:text-lg leading-relaxed">
                Fondée en 1985, l'église Merci Saint-Esprit est née du désir de créer une communauté accueillante et inclusive, centrée sur l'amour du Christ et le partage de l'Évangile.
              </p>
              <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
                Au fil des décennies, nous avons grandi en tant que communauté spirituelle, servant les pauvres, nourrissant les affamés, et proclamant la bonne nouvelle à tous ceux qui nous entourent.
              </p>
              <Link to="/about" className="btn-primary inline-block text-sm sm:text-base hover:scale-105 transition-transform">
                En Savoir Plus
              </Link>
            </div>
            <div className="order-1 md:order-2 relative slide-in-right">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-gold-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative bg-gradient-to-br from-primary-300 to-primary-500 h-64 sm:h-80 md:h-96 rounded-lg shadow-2xl hover:shadow-3xl transition-shadow duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-gold-light bg-pattern-diagonal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl">Prochains Événements</h2>
          <p className="section-subtitle text-center text-base sm:text-lg">Rejoignez-nous pour vivre ensemble</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "Culte du Dimanche",
                date: "Chaque dimanche - 9h00",
                description: "Une célébration musicale et spirituelle pour toute la famille.",
                icon: "🙏"
              },
              {
                title: "Groupe de Prière",
                date: "Mercredi - 19h00",
                description: "Un moment d'intercession et de partage fraternel.",
                icon: "💫"
              },
              {
                title: "École du Dimanche",
                date: "Chaque dimanche - 10h30",
                description: "Un enseignement biblique adapté pour tous les enfants.",
                icon: "📚"
              }
            ].map((event, index) => (
              <div key={index} className="card bg-gradient-to-br from-white to-primary-50 border-2 border-primary-100 p-6 sm:p-8 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl mb-3">{event.icon}</div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent mb-2">{event.title}</h3>
                <p className="text-gold-600 font-semibold mb-4 flex items-center">
                  <span className="text-gold-500 mr-2">⏰</span>
                  {event.date}
                </p>
                <p className="text-gray-600">{event.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/events" className="btn-primary">
              Voir Tous les Événements
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

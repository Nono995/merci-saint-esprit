import { Clock, Users, Music, BookOpen } from 'lucide-react'

export default function Services() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Nos Services Religieux</h1>
          <p className="text-base sm:text-lg md:text-xl opacity-90">Rejoignez-nous pour célébrer ensemble notre foi</p>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-waves">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl">Services Réguliers</h2>
          <p className="section-subtitle text-center text-base sm:text-lg">Découvrez nos services hebdomadaires</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: Music,
                title: "Culte du Dimanche Matin",
                time: "Chaque dimanche à 9h00",
                duration: "Durée: 90 minutes",
                description: "Notre service principal avec musique live, prédication inspirante et communion",
                details: [
                  "Louange et adoration",
                  "Prédication biblique",
                  "Temps de prière",
                  "Communion"
                ]
              },
              {
                icon: BookOpen,
                title: "Étude Biblique du Mercredi",
                time: "Chaque mercredi à 19h00",
                duration: "Durée: 60 minutes",
                description: "Un enseignement approfondi des Écritures en petits groupes",
                details: [
                  "Étude thématique",
                  "Questions et réponses",
                  "Discussion en groupe",
                  "Prière collective"
                ]
              },
              {
                icon: Users,
                title: "Groupe de Prière",
                time: "Vendredi à 18h30",
                duration: "Durée: 75 minutes",
                description: "Un moment d'intercession et de partage fraternel profond",
                details: [
                  "Prière d'intercession",
                  "Partage de témoignages",
                  "Prière personnelle",
                  "Fellowship"
                ]
              },
              {
                icon: Clock,
                title: "École du Dimanche",
                time: "Dimanche à 10h30",
                duration: "Durée: 60 minutes",
                description: "Enseignement biblique adapté pour les enfants et les adolescents",
                details: [
                  "Classes par âge",
                  "Activités interactives",
                  "Histoires bibliques",
                  "Craft time"
                ]
              }
            ].map((service, index) => {
              const Icon = service.icon
              return (
                <div key={index} className="bg-white border-2 border-primary-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="bg-gold-500 p-3 rounded-lg mr-4">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                    </div>
                  </div>
                  <p className="text-primary-600 font-semibold mb-1">{service.time}</p>
                  <p className="text-gray-600 text-sm mb-4">{service.duration}</p>
                  <p className="text-gray-700 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <span className="text-gold-500 mr-2">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-dark bg-pattern-dots">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl">Ministères Spécialisés</h2>
          <p className="section-subtitle text-center text-base sm:text-lg">Des services adaptés à vos besoins</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "Ministère des Jeunes",
                description: "Programme spécial pour les jeunes de 13 à 25 ans avec activités modernes et enseignement pertinent"
              },
              {
                title: "Groupe de Femmes",
                description: "Un espace de soutien, d'apprentissage et de fraternité pour les femmes de tous âges"
              },
              {
                title: "Groupe d'Hommes",
                description: "Réunions régulières pour la croissance spirituelle et le mentorat entre hommes"
              },
              {
                title: "Ministère Famille",
                description: "Soutien et conseil pour les familles à travers des ateliers et des sessions de mentorat"
              },
              {
                title: "Ministère de Louange",
                description: "Rejoignez notre équipe de chanteurs et musiciens pour servir dans le culte"
              },
              {
                title: "Groupe d'Intercession",
                description: "Priez avec d'autres pour les besoins de l'église et du monde"
              }
            ].map((ministry, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-primary-600 mb-3">{ministry.title}</h3>
                <p className="text-gray-600">{ministry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-light bg-pattern-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title text-3xl sm:text-4xl">Comment Nous Rejoindre</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8">
            Merci Saint-Esprit est une communauté accueillante. Si vous avez des questions ou besoin d'aide, n'hésitez pas à nous contacter.
          </p>
          <div className="bg-primary-50 rounded-lg p-8 mb-8">
            <p className="text-lg mb-6">
              📍 123 Rue de la Paix, Paris<br />
              📞 +33 (0) 1 23 45 67 89<br />
              ✉️ contact@merci-saint-esprit.fr
            </p>
          </div>
          <a href="/contact" className="btn-primary">
            Nous Contacter
          </a>
        </div>
      </section>
    </div>
  )
}

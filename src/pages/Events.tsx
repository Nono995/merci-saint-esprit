import { Calendar, Users, MapPin, Clock } from 'lucide-react'

export default function Events() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary-600 to-primary-400 text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Nos Événements</h1>
          <p className="text-base sm:text-lg md:text-xl opacity-90">Restez connectés à notre vie communautaire</p>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-section-light bg-pattern-diagonal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl mb-8 sm:mb-12">Événements à Venir</h2>

          <div className="space-y-6">
            {[
              {
                date: "Dimanche 1er Décembre",
                title: "Fête de l'Avent",
                time: "Dimanche 9h00 - 12h00",
                location: "Salle Principale",
                attendees: "200+ personnes attendues",
                description: "Célébration spéciale avec décorations festives, musique de Noël et partage fraternelle. Les enfants participeront à des activités créatives."
              },
              {
                date: "Mercredi 4 Décembre",
                time: "19h00 - 20h30",
                title: "Concert de Louange",
                location: "Sanctuaire Principal",
                attendees: "Accès gratuit",
                description: "Une soirée extraordinaire de musique gospel et contemporaine avec nos musiciens locaux talentueux."
              },
              {
                date: "Samedi 7 Décembre",
                title: "Journée de Service Communautaire",
                time: "08h00 - 14h00",
                location: "Soupe Populaire",
                attendees: "50+ volontaires",
                description: "Rejoignez-nous pour servir les pauvres et les sans-abri avec amour et compassion. Gratuit et ouvert à tous."
              },
              {
                date: "Dimanche 8 Décembre",
                title: "Culte de Noël",
                time: "09h00 - 11h00",
                location: "Sanctuaire Principal",
                attendees: "300+ places disponibles",
                description: "Nous célébrons la naissance de Jésus avec une liturgie spéciale, une prédication significative et une communion sainte."
              },
              {
                date: "Mercredi 11 Décembre",
                title: "Atelier: Trouver la Paix Intérieure",
                time: "19h00 - 20h30",
                location: "Salle de Conférence",
                attendees: "Inscription gratuite",
                description: "Un atelier interactif sur comment trouver la paix et la sérénité en Jésus-Christ. Animé par nos pasteurs."
              },
              {
                date: "Samedi 14 Décembre",
                title: "Réunion de Famille",
                time: "17h00 - 20h00",
                location: "Salle Principale",
                attendees: "Repas offert",
                description: "Un moment de convivialité en famille avec repas gratuit, jeux, musique et activités pour tous les âges."
              }
            ].map((event, index) => (
              <div key={index} className="bg-gradient-to-r from-white to-primary-50 border-l-4 border-gold-500 rounded-lg p-8 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <p className="text-gold-600 font-bold text-sm mb-2">{event.date}</p>
                    <h3 className="text-2xl font-bold text-primary-600 mb-3">{event.title}</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
                  <div className="flex items-center space-x-2 text-gray-700 text-sm sm:text-base">
                    <Clock size={18} className="text-primary-600 flex-shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-700 text-sm sm:text-base">
                    <MapPin size={18} className="text-primary-600 flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-700 text-sm sm:text-base">
                    <Users size={18} className="text-primary-600 flex-shrink-0" />
                    <span>{event.attendees}</span>
                  </div>
                </div>

                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">{event.description}</p>

                <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                  En Savoir Plus →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-section-dark bg-pattern-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-3xl sm:text-4xl mb-8 sm:mb-12">Calendrier Annuel</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-primary-600 mb-4">Événements Réguliers</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Culte dimanche 9h00</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Étude biblique mercredi 19h00</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Prière vendredi 18h30</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Service jeunesse samedi 19h00</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-primary-600 mb-4">Événements Spéciaux</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Pâques - Messe spéciale</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Noël - Célébration festive</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Retraite spirituelle annuelle</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Calendar className="text-gold-500" size={20} />
                  <span>Fête de l'église - Juillet</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gradient-gold-light bg-pattern-waves">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-title text-3xl sm:text-4xl">Vous Avez des Questions?</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8">
            Pour plus d'informations sur nos événements ou pour vous inscrire, veuillez nous contacter.
          </p>
          <a href="/contact" className="btn-primary">
            Nous Contacter
          </a>
        </div>
      </section>
    </div>
  )
}

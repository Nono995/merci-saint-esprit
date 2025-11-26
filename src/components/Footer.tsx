import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Music } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 text-white mt-12 sm:mt-16 md:mt-20 border-t-2 border-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mb-8 fade-in-up">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <div className="opacity-90">
              <Logo size="default" showText={true} isDark={true} />
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="font-serif text-gold-500 text-base font-bold mb-3">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start space-x-3 justify-center md:justify-start">
                <Phone size={18} className="flex-shrink-0 text-gold-400 mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <p className="font-medium">Téléphone</p>
                  <p>+33 (0) 1 23 45 67 89</p>
                </div>
              </li>
              <li className="flex items-start space-x-3 justify-center md:justify-start">
                <Mail size={18} className="flex-shrink-0 text-gold-400 mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <p className="font-medium">Email</p>
                  <p>contact@merci-saint-esprit.fr</p>
                </div>
              </li>

            </ul>
          </div>

          {/* Réseaux Sociaux */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
            <h4 className="font-serif text-gold-500 text-base font-bold mb-3">Nous Suivre</h4>
            <div className="flex space-x-3 items-center justify-center md:justify-start">
              {[
                { icon: Facebook, name: 'Facebook', size: 22 },
                { icon: Instagram, name: 'Instagram', size: 22 },
                { icon: Youtube, name: 'YouTube', size: 26 },
                { icon: Music, name: 'TikTok', size: 26 }
              ].map((social, idx) => {
                const Icon = social.icon
                return (
                  <a 
                    key={idx}
                    href="#" 
                    className="w-12 h-12 bg-gradient-to-br from-primary-600/20 to-gold-500/20 rounded-lg flex items-center justify-center text-gold-400 hover:text-white hover:from-primary-600 hover:to-gold-500 transition-all duration-300 transform hover:scale-110"
                    aria-label={social.name}
                  >
                    <Icon size={social.size} />
                  </a>
                )
              })}
              <a 
                href="#" 
                className="w-12 h-12 bg-gradient-to-br from-primary-600/20 to-gold-500/20 rounded-lg flex items-center justify-center text-gold-400 hover:text-white hover:from-primary-600 hover:to-gold-500 transition-all duration-300 transform hover:scale-110"
                aria-label="X"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.17-6.763-5.91 6.763h-3.308l7.73-8.835L2.42 2.25h6.76l4.694 6.207 5.37-6.207zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700/50 pt-4 sm:pt-5">
          <p className="text-gray-400 text-xs sm:text-sm text-center leading-relaxed">
            &copy; 2024 Merci Saint-Esprit. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}

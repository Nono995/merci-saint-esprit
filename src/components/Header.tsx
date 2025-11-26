import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => setIsOpen(!isOpen)

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/about', label: 'À Propos' },
    { path: '/services', label: 'Services' },
    { path: '/events', label: 'Événements' },
    { path: '/gallery', label: 'Galerie' },
    { path: '/contact', label: 'Contact' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="bg-gradient-to-r from-white to-primary-50 shadow-lg shadow-primary-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex-shrink-0 hover:opacity-90 transition-opacity transform hover:scale-105 duration-300">
            <div className="hidden sm:block">
              <Logo size="default" showText={true} />
            </div>
            <div className="sm:hidden">
              <Logo size="small" showText={false} />
            </div>
          </Link>

          <nav className="hidden md:flex space-x-1 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-2 lg:px-0 py-2 font-medium transition-all duration-300 text-sm lg:text-base relative group ${
                  isActive(link.path)
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary-600 to-gold-500 group-hover:w-full transition-all duration-300 ${isActive(link.path) ? 'w-full' : ''}`}></span>
              </Link>
            ))}
          </nav>

          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-primary-100 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} className="text-primary-600" /> : <Menu size={24} className="text-primary-600" />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 space-y-1 border-t border-gray-200 animate-fade-in-down">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-gradient-to-r from-primary-100 to-primary-50 text-primary-600 font-semibold'
                    : 'text-gray-700 hover:bg-primary-50'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}

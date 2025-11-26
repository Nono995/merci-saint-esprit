interface LogoProps {
  size?: 'small' | 'default' | 'large' | 'xlarge'
  showText?: boolean
  isDark?: boolean
}

export default function Logo({ size = 'default', showText = true, isDark = false }: LogoProps) {
  const sizeMap = {
    small: { img: 'w-10 h-10 sm:w-12 sm:h-12', text: 'text-xs sm:text-sm' },
    default: { img: 'w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28', text: 'text-sm sm:text-base md:text-lg' },
    large: { img: 'w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36', text: 'text-base sm:text-lg md:text-xl' },
    xlarge: { img: 'w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44', text: 'text-lg sm:text-xl md:text-2xl' }
  }

  const config = sizeMap[size as keyof typeof sizeMap] || sizeMap.default

  return (
    <div className="flex items-center -space-x-1 sm:-space-x-0.5 md:gap-0">
      <img
        src="/assets/logos/logo.png"
        alt="Merci Saint-Esprit"
        className={`${config.img} flex-shrink-0 z-10 object-contain`}
      />

      {showText && (
        <span className={`font-serif font-bold ${config.text} whitespace-nowrap tracking-wide ${
          isDark 
            ? 'text-white' 
            : 'bg-gradient-to-r from-primary-600 to-gray-900 bg-clip-text text-transparent'
        } drop-shadow-sm`}>
          Merci Saint-Esprit
        </span>
      )}
    </div>
  )
}

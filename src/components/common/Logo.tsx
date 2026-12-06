import logoImg from '../../assets/logo.png'

interface LogoProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light'

  if (isLight) {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-white/95 px-3.5 py-2 shadow-sm ring-1 ring-white/20 select-none ${className}`}
      >
        <img
          src={logoImg}
          alt="HuurBaken Immobilien GmbH"
          className="h-11 sm:h-12 w-auto object-contain"
        />
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoImg}
        alt="HuurBaken Immobilien GmbH"
        className="h-12 sm:h-14 w-auto object-contain"
      />
    </span>
  )
}

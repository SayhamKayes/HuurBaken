interface LogoProps {
  variant?: 'dark' | 'light'
  className?: string
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light'

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isLight ? '#1E382F' : '#142620'}
          stroke={isLight ? 'rgba(213, 180, 112, 0.35)' : 'none'}
          strokeWidth="1.5"
        />
        <path
          d="M16 48V24L32 14L48 24V48"
          stroke="#C9A45C"
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M24 48V30H40V48"
          stroke="#F7F5F0"
          strokeWidth="2.5"
        />
        <line x1="32" y1="14" x2="32" y2="24" stroke="#C9A45C" strokeWidth="2.5" />
        <circle cx="32" cy="24" r="2.5" fill="#C9A45C" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-semibold tracking-[0.04em] ${
            isLight ? 'text-alabaster' : 'text-pine'
          }`}
        >
          Huurbaken
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.22em] mt-0.5 ${
            isLight ? 'text-brass-light' : 'text-brass'
          }`}
        >
          Immobilien GmbH
        </span>
      </span>
    </span>
  )
}


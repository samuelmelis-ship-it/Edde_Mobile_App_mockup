/* Edde AI logo mark — SVG recreation of the flowing-wave / fingerprint shape */
export default function Logo({ size = 40, showWordmark = false, wordmarkSize = 'text-2xl' }) {
  const s = size
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={s}
        height={s}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoG" x1="20" y1="90" x2="90" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#5B21B6" />
            <stop offset="40%"  stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
        </defs>

        {/* 8 parallel flowing curves — outer → inner */}
        <path d="M 22 72 C 22 28 62 12 68 38" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.65"/>
        <path d="M 28 76 C 28 32 67 16 72 44" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.72"/>
        <path d="M 33 79 C 33 35 71 19 75 50" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.78"/>
        <path d="M 38 81 C 38 39 74 23 76 56" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.83"/>
        <path d="M 43 82 C 43 43 76 27 76 62" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.88"/>
        <path d="M 47 83 C 47 46 77 31 75 67" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.93"/>
        <path d="M 51 83 C 51 50 78 35 73 72" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.97"/>
        <path d="M 55 83 C 55 53 78 39 70 76" stroke="url(#logoG)" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
      </svg>

      {showWordmark && (
        <span
          className={`font-bold tracking-tight text-white ${wordmarkSize}`}
          style={{ letterSpacing: '-0.02em' }}
        >
          edde
          <span className="grad-text"> ai</span>
        </span>
      )}
    </div>
  )
}

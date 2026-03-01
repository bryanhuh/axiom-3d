const navColumns = [
  ['Reels', 'Services'],
  ['Projects', 'Studio'],
  ['Careers', 'Contact'],
] as const

function ReelIcon() {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle cx="13.5" cy="13.5" r="13" stroke="white" strokeWidth="1.5" />
      {/* Center hub */}
      <circle cx="13.5" cy="13.5" r="2.5" fill="white" />
      {/* Film spokes */}
      <circle cx="13.5" cy="5" r="2.5" fill="white" />
      <circle cx="13.5" cy="22" r="2.5" fill="white" />
      <circle cx="5" cy="13.5" r="2.5" fill="white" />
      <circle cx="22" cy="13.5" r="2.5" fill="white" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <nav
      className="bg-black flex items-center justify-between"
      style={{ paddingLeft: 36, paddingRight: 36, paddingTop: 32, paddingBottom: 20 }}
    >
      {/* Logo */}
      <div className="flex-shrink-0">
        <img
          src="/logo.svg"
          alt="AXIOM"
          className="brightness-0 invert"
          style={{ height: 36 }}
        />
      </div>

      {/* Nav columns — hidden on mobile */}
      <div className="hidden md:flex items-center" style={{ gap: 64 }}>
        {navColumns.map((col, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            {col.map((link) => (
              <a
                key={link}
                href="#"
                className="text-white text-sm font-medium hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* Reel icon */}
      <div className="flex-shrink-0 flex items-center justify-center">
        <ReelIcon />
      </div>
    </nav>
  )
}

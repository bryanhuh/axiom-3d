const navColumns = [
  ['Reels', 'Services'],
  ['Projects', 'Pipeline'],
  ['Careers', 'Get In Touch'],
] as const

function TicketCartIcon() {
  return (
    <svg
      width="27"
      height="30"
      viewBox="0 0 27 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Coupon/ticket shape: rounded corners, concave notches on left & right sides */}
      <path
        d="
          M4 0
          Q0 0 0 4
          L0 11
          Q4 13.5 0 16
          L0 26
          Q0 30 4 30
          L23 30
          Q27 30 27 26
          L27 16
          Q23 13.5 27 11
          L27 4
          Q27 0 23 0
          Z
        "
        fill="white"
      />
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
          alt="Framelix 3D"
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

      {/* Cart icon with count */}
      <div className="flex-shrink-0 relative flex items-center justify-center">
        <TicketCartIcon />
        <span
          className="absolute inset-0 flex items-center justify-center text-black font-semibold select-none"
          style={{ fontSize: 11 }}
        >
          0
        </span>
      </div>
    </nav>
  )
}

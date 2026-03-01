import { motion } from 'framer-motion'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260223_060517_9feec9ab-18e4-477a-b034-de5903a67e91.mp4'

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Background video */}
      <video
        className="w-full h-auto object-cover"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Top overlay — brand name + tagline */}
      <motion.div
        className="absolute left-0 right-0 flex flex-col items-center text-center"
        style={{ top: 50 }}
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="text-white font-medium" style={{ fontSize: 26 }}>
          Framelix<sup style={{ fontSize: '0.55em', verticalAlign: 'super' }}>3D</sup>
        </p>
        <h1
          className="text-white font-medium leading-tight"
          style={{ fontSize: 'clamp(2rem, 5.5vw, 68px)' }}
        >
          Cinematic Motion Studios
        </h1>
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        className="absolute left-0 right-0 flex flex-col items-center gap-3"
        style={{ bottom: '12%' }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      >
        <button
          className="bg-white text-black font-medium rounded-full cursor-pointer hover:opacity-90 transition-opacity"
          style={{ fontSize: 22, paddingLeft: 56, paddingRight: 56, paddingTop: 16, paddingBottom: 16 }}
        >
          Explore Reel
        </button>
        <p className="text-white/50 text-sm font-medium">Ready in 24-48 hours</p>
      </motion.div>
    </section>
  )
}

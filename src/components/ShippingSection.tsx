const SHIPPING_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260223_063954_03a5f7ec-5f10-4acb-ba8d-dce4815217db.mp4'

export default function ShippingSection() {
  return (
    <section
      className="w-full text-black overflow-hidden"
      style={{
        backgroundColor: '#EAEAEA',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        paddingBottom: 128,
      }}
    >
      {/* Top: Brand + heading */}
      <div className="flex flex-col items-center text-center relative z-10" style={{ paddingTop: 64 }}>
        <p className="font-medium" style={{ fontSize: 20 }}>
          AXIOM<sup style={{ fontSize: '0.55em', verticalAlign: 'super' }}>3D</sup>
        </p>
        <h2
          className="font-medium leading-tight"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 52px)' }}
        >
          Rendering Now
        </h2>
      </div>

      {/* Center: Video with negative vertical margin */}
      <div className="flex justify-center">
        <video
          className="object-contain rounded-2xl"
          style={{
            width: 800,
            maxWidth: '100%',
            height: 800,
            marginTop: -96,
            marginBottom: -96,
          }}
          src={SHIPPING_VIDEO}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      {/* Bottom: CTA */}
      <div className="flex flex-col items-center gap-3 relative z-10">
        <button
          className="bg-black text-white rounded-full cursor-pointer hover:opacity-80 transition-opacity"
          style={{
            fontSize: 18,
            paddingLeft: '11.5rem',
            paddingRight: '11.5rem',
            paddingTop: 12,
            paddingBottom: 12,
          }}
        >
          Order Render
        </button>
        <p style={{ fontSize: 20, fontWeight: 450 }}>Explore the studio</p>
      </div>
    </section>
  )
}

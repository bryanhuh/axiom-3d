import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MarqueeBanner from './components/MarqueeBanner'
import ShippingSection from './components/ShippingSection'

export default function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <MarqueeBanner />
      <ShippingSection />
    </div>
  )
}

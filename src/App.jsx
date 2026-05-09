import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MainInterface from './components/MainInterface'
import FeaturesSection from './components/FeaturesSection'
import CTASection from './components/CTASection'
import FAQSection from './components/FAQSection'

function App() {
  const [showInterface, setShowInterface] = useState(false)

  return (
    <div className="w-full min-h-screen bg-background overflow-x-hidden">
      {!showInterface ? (
        <>
          <Navbar onGetStarted={() => setShowInterface(true)} />
          <HeroSection onUpload={() => setShowInterface(true)} />
          <FeaturesSection />
          <CTASection />
          <FAQSection />
          
          {/* Footer */}
          <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 bg-black/50">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-white/60 text-sm">
                © 2026 SENTINEL AI. All rights reserved. | Premium Cinematic AI Intelligence
              </p>
            </div>
          </footer>
        </>
      ) : (
        <>
          <div className="fixed top-0 left-0 z-10 w-full">
            <Navbar onGetStarted={() => setShowInterface(false)} showBack />
          </div>
          <MainInterface />
        </>
      )}
    </div>
  )
}

export default App

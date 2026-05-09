import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function Navbar({ onGetStarted, showBack = false }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/40 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="text-white font-medium tracking-tight text-sm sm:text-base">
              SENTINEL AI
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden md:flex items-center gap-8"
          >
            <div className="flex items-center gap-8 px-8 py-2 rounded-full glass">
              {['Features', 'AI Engine', 'Examples', 'Pricing', 'Contact'].map((link, i) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/80 hover:text-white text-sm transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onClick={onGetStarted}
            className="group px-6 py-2 rounded-full glass-hover flex items-center gap-2 text-white text-sm transition-smooth"
          >
            {showBack ? 'Back' : 'Generate Prompt'}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      </div>
    </nav>
  )
}

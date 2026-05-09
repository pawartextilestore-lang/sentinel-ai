import { motion } from 'framer-motion'
import { Sparkles, Zap, Eye, Layers } from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Advanced Vision AI',
    description: 'Powered by GPT-4 Vision and Claude for deep image understanding',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant analysis and prompt generation with optimized processing',
  },
  {
    icon: Eye,
    title: 'Cinematic Focus',
    description: 'Specialized in detecting visual storytelling and dramatic composition',
  },
  {
    icon: Layers,
    title: 'Rich Details',
    description: 'Comprehensive analysis of lighting, mood, textures, and atmosphere',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-white mb-4">
            Intelligent Analysis Engine
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            SENTINEL AI combines advanced vision intelligence with cinematic understanding
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-white/10 glass group hover:border-primary/50 transition-all"
            >
              <feature.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

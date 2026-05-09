import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Trash2 } from 'lucide-react'
import { useState } from 'react'

export default function PromptHistory({ prompts = [] }) {
  const [expandedId, setExpandedId] = useState(null)

  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
          <Clock className="w-6 h-6 text-primary" />
          Generation History
        </h2>
        <p className="text-white/60 mt-1">Your recent AI-generated prompts</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {prompts && prompts.length > 0 ? (
          <AnimatePresence>
            {prompts.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                className="group p-4 rounded-lg border border-white/10 glass-hover cursor-pointer transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-white/80 text-sm font-medium line-clamp-2">
                      {item.sceneType || 'Untitled'}
                    </p>
                    <p className="text-white/40 text-xs mt-1">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Trash2 className="w-4 h-4 text-white/40 group-hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all" />
                </div>

                <AnimatePresence>
                  {expandedId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 pt-3 border-t border-white/10"
                    >
                      <p className="text-white/70 text-xs leading-relaxed line-clamp-4">
                        {item.generatedPrompt}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex items-center justify-center text-center"
          >
            <div>
              <Clock className="w-8 h-8 text-white/20 mx-auto mb-2" />
              <p className="text-white/40 text-sm">No history yet</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

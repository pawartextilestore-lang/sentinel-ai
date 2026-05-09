import { motion } from 'framer-motion'
import { Copy, Download, Save, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function AIConsole({ response, isProcessing, hasImage }) {
  const [copied, setCopied] = useState(false)

  const handleCopyPrompt = () => {
    if (response?.generatedPrompt) {
      navigator.clipboard.writeText(response.generatedPrompt)
      setCopied(true)
      toast.success('Prompt copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleExport = () => {
    if (response?.generatedPrompt) {
      const element = document.createElement('a')
      const file = new Blob([response.generatedPrompt], { type: 'text/plain' })
      element.href = URL.createObjectURL(file)
      element.download = 'sentinel-prompt.txt'
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
      toast.success('Prompt exported!')
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-white">AI Intelligence Console</h2>
        <p className="text-white/60 mt-1">Advanced Vision Analysis</p>
      </div>

      {!hasImage ? (
        <motion.div
          className="flex-1 rounded-2xl border border-dashed border-white/20 glass flex items-center justify-center"
          animate={{ borderColor: ['rgba(255,255,255,0.2)', 'rgba(100,206,251,0.3)', 'rgba(255,255,255,0.2)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-center">
            <p className="text-white/60">Upload an image to begin analysis</p>
          </div>
        </motion.div>
      ) : isProcessing ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 rounded-2xl border border-white/10 glass p-6 flex items-center justify-center"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full mx-auto mb-4"
            />
            <p className="text-white font-medium mb-2">Analyzing Image...</p>
            <p className="text-white/60 text-sm">Processing with AI vision engine</p>
          </div>
        </motion.div>
      ) : response ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 rounded-2xl border border-white/10 glass overflow-hidden flex flex-col"
        >
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Scene Type */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Scene Type
                </h3>
              </div>
              <p className="text-white text-lg font-medium pl-4">{response.sceneType}</p>
            </motion.div>

            {/* Environment */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Environment
                </h3>
              </div>
              <p className="text-white/90 text-sm pl-4 leading-relaxed">{response.environment}</p>
            </motion.div>

            {/* Lighting */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Lighting
                </h3>
              </div>
              <p className="text-white/90 text-sm pl-4">{response.lighting}</p>
            </motion.div>

            {/* Mood & Style */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Mood & Style
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 pl-4">
                {response.mood.map((m) => (
                  <span
                    key={m}
                    className="px-3 py-1 rounded-full text-xs bg-primary/20 text-primary border border-primary/40"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Detected Objects */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Detected Elements
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-2 pl-4">
                {response.detectedObjects.map((obj) => (
                  <div
                    key={obj}
                    className="text-white/80 text-sm flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                    {obj}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Generated Prompt */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <h3 className="text-white/80 text-xs uppercase tracking-wider font-semibold">
                  Generated Prompt
                </h3>
              </div>
              <div className="pl-4 p-4 rounded-lg bg-black/50 border border-primary/20">
                <p className="text-white/90 text-sm leading-relaxed font-mono text-xs">
                  {response.generatedPrompt}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-white/10 p-4 bg-black/40 space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyPrompt}
              className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                copied
                  ? 'bg-green-500/20 text-green-400 border border-green-500/40'
                  : 'bg-primary/20 text-primary border border-primary/40 hover:bg-primary/30'
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Prompt
                </>
              )}
            </motion.button>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExport}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <Save className="w-4 h-4" />
                Save
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </div>
  )
}

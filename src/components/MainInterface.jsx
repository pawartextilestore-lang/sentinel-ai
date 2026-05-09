import { useState } from 'react'
import { motion } from 'framer-motion'
import ImageUpload from './ImageUpload'
import AIConsole from './AIConsole'

const getAverageColor = (imageBitmap) => {
  const canvas = document.createElement('canvas')
  const size = 120
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.drawImage(imageBitmap, 0, 0, size, size)
  const imageData = ctx.getImageData(0, 0, size, size).data

  let r = 0
  let g = 0
  let b = 0
  let brightness = 0
  let count = 0

  for (let i = 0; i < imageData.length; i += 4) {
    const red = imageData[i]
    const green = imageData[i + 1]
    const blue = imageData[i + 2]
    r += red
    g += green
    b += blue
    brightness += (red + green + blue) / 3
    count += 1
  }

  return {
    r: Math.round(r / count),
    g: Math.round(g / count),
    b: Math.round(b / count),
    brightness: Math.round(brightness / count),
  }
}

const pick = (items, seed) => items[seed % items.length]

const createPromptFromImage = (meta) => {
  const lightMood = meta.brightness > 180 ? 'bright and polished' : meta.brightness < 90 ? 'dark and moody' : 'softly lit'
  const aspect = meta.width / meta.height
  const layoutType = aspect > 1.4 ? 'wide cinematic panorama' : aspect < 0.8 ? 'vertical atmospheric frame' : 'balanced compositional structure'

  const sceneSets = [
    {
      type: 'Command Nexus',
      base: 'ultra-modern tactical operations center with sleek black monolithic architecture',
      objects: ['holographic command displays', 'panoramic data walls', 'touch-sensitive control arrays'],
    },
    {
      type: 'Aerial Surveillance Deck',
      base: 'high-tech observation chamber with brushed steel and polished glass',
      objects: ['jeweled sensor towers', 'augmented reality panels', 'digital telemetry maps'],
    },
    {
      type: 'Sensorium Lab',
      base: 'premium analytical environment with matte surfaces and deep shadows',
      objects: ['oscillating interface banks', 'ambient hologram layers', 'precision instrumentation'],
    },
    {
      type: 'Strategic Ops Hub',
      base: 'covert enterprise war room with layered metallic textures',
      objects: ['laser-cut consoles', 'reflective network grids', 'stealth control surfaces'],
    },
  ]

  const seed = Math.round((meta.r + meta.g + meta.b + meta.brightness + meta.width + meta.height) % 1000)
  const scene = pick(sceneSets, seed)

  const moodOptions = [
    'Cinematic',
    'Tactical',
    'Luxury',
    'Futuristic',
    'Atmospheric',
    'Precision-driven',
    'Immersive',
  ]
  const lightingOptions = [
    'cinematic ambient lighting',
    'volumetric haze',
    'dramatic directional light',
    'subtle neon accents',
    'high-contrast shadow play',
  ]
  const textureOptions = [
    'matte black surfaces',
    'reflective steel finishes',
    'etched glass panels',
    'industrial graphite textures',
    'polished carbon fiber details',
  ]

  const mood = [
    pick(moodOptions, seed + 1),
    pick(moodOptions, seed + 3),
    pick(moodOptions, seed + 5),
  ]

  const generatedPrompt = `${scene.base}, ${lightMood}, ${layoutType}, ${pick(lightingOptions, seed + 2)}, ${pick(textureOptions, seed + 4)}, ${scene.objects.join(', ')}, premium cinematic composition, ultra-high detail, 8k render quality, realistic reflections, atmospheric depth, dramatic color grading.`

  return {
    sceneType: scene.type,
    environment: `${lightMood} industrial environment with layered architectural volumes and premium metallic finishes.`,
    lighting: `${pick(lightingOptions, seed + 2)} with cinematic contrast.`,
    mood: Array.from(new Set(mood)),
    detectedObjects: scene.objects,
    generatedPrompt,
  }
}

export default function MainInterface() {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [aiResponse, setAiResponse] = useState(null)

  const handleImageUpload = async (file) => {
    setUploadedImage(URL.createObjectURL(file))
    setIsProcessing(true)

    try {
      const bitmap = await createImageBitmap(file)
      const average = getAverageColor(bitmap)
      const meta = {
        ...average,
        width: bitmap.width,
        height: bitmap.height,
      }
      const analysis = createPromptFromImage(meta)

      setTimeout(() => {
        setAiResponse(analysis)
        setIsProcessing(false)
      }, 1000)
    } catch (error) {
      console.error('Image analysis failed:', error)
      setAiResponse({
        sceneType: 'Tactical Intelligence Environment',
        environment: 'Premium command center atmosphere with modern architecture.',
        lighting: 'Cinematic ambient glow',
        mood: ['Cinematic', 'Tactical', 'Futuristic'],
        detectedObjects: ['advanced displays', 'control surfaces', 'architectural textures'],
        generatedPrompt: 'Futuristic luxury operations environment with premium metallic architecture, cinematic lighting, reflective surfaces, advanced display systems, atmospheric haze, and dramatic composition.'
      })
      setIsProcessing(false)
    }
  }

  return (
    <div className="relative w-full min-h-screen bg-background pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-black" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[calc(100vh-120px)]">
          {/* Left Panel - Upload */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ImageUpload
              onImageUpload={handleImageUpload}
              uploadedImage={uploadedImage}
              isProcessing={isProcessing}
            />
          </motion.div>

          {/* Right Panel - AI Console */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AIConsole
              response={aiResponse}
              isProcessing={isProcessing}
              hasImage={!!uploadedImage}
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

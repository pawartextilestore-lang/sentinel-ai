// Utility functions for prompt generation and formatting

export const formatPrompt = (analysis) => {
  return `${analysis.environment}. ${analysis.lighting}. ${analysis.detectedObjects.join(', ')}. ${analysis.generatedPrompt}`
}

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export const generateTimestamp = () => {
  return new Date().toISOString()
}

export const estimateReadingTime = (text) => {
  const wordsPerMinute = 200
  const words = text.split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} min read`
}

export const sanitizeFilename = (filename) => {
  return filename
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

import fastify from 'fastify'
import cors from '@fastify/cors'
import multipart from '@fastify/multipart'
import { config } from 'dotenv'

config()

const app = fastify({
  logger: true,
})

// Register plugins
await app.register(cors, {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
})

await app.register(multipart, {
  limits: {
    fileSize: 52428800, // 50MB
  },
})

// Health check
app.get('/api/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

// Image Analysis Route
app.post('/api/analyze', async (request, reply) => {
  try {
    const data = await request.file()

    if (!data) {
      return reply.code(400).send({ error: 'No file provided' })
    }

    // Process image with AI vision
    // This is a placeholder - actual implementation will use GPT-4 Vision or Claude
    const buffer = await data.toBuffer()

    const analysis = {
      sceneType: 'Detected Scene Type',
      environment: 'Environment description',
      lighting: 'Lighting analysis',
      mood: ['mood1', 'mood2'],
      detectedObjects: ['object1', 'object2'],
    }

    return { success: true, data: analysis }
  } catch (error) {
    console.error('Analysis error:', error)
    return reply.code(500).send({ error: 'Analysis failed' })
  }
})

// Prompt Generation Route
app.post('/api/generate-prompt', async (request, reply) => {
  try {
    const { analysis } = request.body

    // Generate detailed prompt using AI
    const prompt = `Ultra-detailed cinematic prompt based on analysis...`

    return { success: true, prompt }
  } catch (error) {
    console.error('Generation error:', error)
    return reply.code(500).send({ error: 'Generation failed' })
  }
})

// Start server
const start = async () => {
  try {
    await app.listen({ port: 3000, host: '0.0.0.0' })
    console.log('Server running at http://localhost:3000')
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()

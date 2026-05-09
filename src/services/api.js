// API service for backend integration
// This will be used to communicate with the Node.js/Fastify backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api'

export const analyzeImage = async (imageFile) => {
  const formData = new FormData()
  formData.append('image', imageFile)

  try {
    const response = await fetch(`${API_BASE_URL}/analyze`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Analysis error:', error)
    throw error
  }
}

export const generatePrompt = async (imageAnalysis) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-prompt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(imageAnalysis),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Prompt generation error:', error)
    throw error
  }
}

export const savePrompt = async (prompt, metadata) => {
  try {
    const response = await fetch(`${API_BASE_URL}/save-prompt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, metadata }),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Save prompt error:', error)
    throw error
  }
}

export const getUserPrompts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/prompts`, {
      method: 'GET',
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Fetch prompts error:', error)
    throw error
  }
}

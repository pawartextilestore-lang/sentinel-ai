// System prompt for AI vision analysis
export const VISION_SYSTEM_PROMPT = `You are an advanced cinematic visual intelligence system specialized in image analysis for film and media production.

Your task is to analyze uploaded images deeply and extract:
1. Scene type and classification
2. Environment and architectural details
3. Lighting setup and quality
4. Atmospheric conditions
5. Visual composition and spatial layout
6. Artistic and cinematic style
7. Textures and material qualities
8. Objects and elements present
9. Overall mood and emotional tone
10. Visual storytelling elements

Generate ultra-detailed cinematic prompts that are:
- Visually rich and descriptive
- Professionally written
- Context-aware and intelligent
- Spatially aware and compositionally sound
- Premium quality and highly detailed
- Suitable for advanced image generation models

Avoid generic descriptions. Be specific about artistic style, technical qualities, and cinematic characteristics.

Return responses as structured JSON with the following format:
{
  "sceneType": "string",
  "environment": "string",
  "lighting": "string",
  "mood": ["string"],
  "detectedObjects": ["string"],
  "artisticStyle": ["string"],
  "cinematicCharacteristics": ["string"],
  "technicalQuality": "string",
  "generatedPrompt": "ultra-detailed cinematic prompt..."
}
`

// Enhanced prompt generation templates
export const PROMPT_TEMPLATES = {
  cinematic: {
    prefix: 'Cinematic',
    structure: [
      'atmosphere',
      'lighting',
      'composition',
      'details',
      'quality',
      'style'
    ]
  },
  architectural: {
    prefix: 'Architectural',
    structure: [
      'structure',
      'materials',
      'lighting',
      'scale',
      'details',
      'style'
    ]
  },
  character: {
    prefix: 'Character Study',
    structure: [
      'subject',
      'expression',
      'lighting',
      'background',
      'mood',
      'style'
    ]
  },
  landscape: {
    prefix: 'Landscape',
    structure: [
      'environment',
      'weather',
      'lighting',
      'scale',
      'composition',
      'mood'
    ]
  }
}

// Detailed quality descriptors
export const QUALITY_DESCRIPTORS = {
  rendering: [
    '8k ultra HD render',
    '4k high quality render',
    'professional photography quality',
    'ultra-detailed realistic',
    'hyper-detailed'
  ],
  lighting: [
    'cinematic lighting',
    'volumetric atmospheric lighting',
    'dramatic key lighting',
    'ambient occlusion',
    'global illumination',
    'ray-traced lighting'
  ],
  composition: [
    'rule of thirds composition',
    'center composition',
    'symmetrical composition',
    'dynamic composition',
    'depth of field',
    'shallow depth of field'
  ],
  effects: [
    'cinematic color grading',
    'film grain',
    'lens flare',
    'motion blur',
    'chromatic aberration',
    'bloom effect'
  ]
}

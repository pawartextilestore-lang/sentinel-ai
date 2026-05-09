# SENTINEL AI - Premium Cinematic Image to Prompt Generator

> An intelligence-grade cinematic AI prompt generation engine that transforms uploaded images into ultra-detailed AI prompts using advanced vision intelligence.

## Features

✨ **Advanced Vision Intelligence**
- Powered by GPT-4 Vision and Claude Sonnet Vision
- Deep image analysis and scene understanding
- Cinematic-focused visual intelligence

🎬 **Premium Cinema Output**
- Ultra-detailed, professional prompts
- Spatially aware composition analysis
- Artistic style and mood detection

⚡ **Fast & Intuitive**
- Instant image analysis
- Drag-and-drop upload
- One-click copy/export

🎨 **Professional Design**
- Dark cinematic interface
- Glassmorphism effects
- Smooth animations and transitions

## Tech Stack

### Frontend
- React 18
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand (State Management)
- React Query

### Backend
- Node.js
- Fastify
- PostgreSQL
- Prisma ORM

### AI
- OpenAI GPT-4 Vision
- Anthropic Claude Sonnet Vision

## Quick Start

### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Visit http://localhost:5173
```

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Setup database
npm run migrate

# Start server
npm run dev
```

### Docker Deployment

```bash
# From the repository root
npm install
cp .env.example .env
cd backend
npm install
cd ..
docker-compose up --build
```

- Frontend will be available on `http://localhost:4173`
- Backend API will be available on `http://localhost:3000/api`

### Automated Deployment

#### GitHub Actions (Recommended)
1. Push to `main` branch to trigger automatic deployment
2. Configure these secrets in your GitHub repository:
   - `RENDER_SERVICE_ID`: Your Render service ID
   - `RENDER_API_KEY`: Your Render API key

#### Manual Deployment Scripts
- **Windows**: Double-click `deploy.bat`
- **Linux/Mac**: Run `./deploy.sh`

Both scripts will:
- Check for Docker installation
- Verify environment configuration
- Build and start containers
- Display access URLs

## Project Structure

```
sentinel-ai/
├── src/
│   ├── components/          # React components
│   ├── services/            # API services
│   ├── store/               # Zustand stores
│   ├── config/              # Configuration files
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development
```

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/sentinel_ai
JWT_SECRET=your-secret-key
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## API Endpoints

### Image Analysis
- `POST /api/analyze` - Analyze uploaded image
- `POST /api/analyze-url` - Analyze image from URL

### Prompt Generation
- `POST /api/generate-prompt` - Generate cinematic prompt

### Prompt Management
- `GET /api/prompts` - Get user prompts
- `POST /api/save-prompt` - Save prompt
- `DELETE /api/prompts/:id` - Delete prompt

### Health
- `GET /api/health` - Service status

## Supported Image Formats

- PNG
- JPG / JPEG
- WEBP
- HEIC

Maximum file size: 50MB

## Design System

### Colors
- **Primary Accent**: #64CEFB (Cyan)
- **Background**: #000000 (Pure Black)
- **Foreground**: #F5F5F5 (Off White)
- **Secondary**: #1A1A1A (Charcoal)

### Typography
- **Font**: Sora (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Glassmorphism effects
- Smooth animations
- Dark theme only
- Premium minimalism

## Build & Deploy

### Development
```bash
# Frontend
npm run dev

# Backend
cd backend && npm run dev
```

### Production Build
```bash
# Frontend
npm run build

# Backend
cd backend && npm run build
```

### Docker Deployment
```bash
# Quick deployment (Windows)
deploy.bat

# Quick deployment (Linux/Mac)
./deploy.sh

# Manual deployment
docker-compose up --build
```

## Contributing

This is a premium project. Please maintain the design standards and code quality.

## License

MIT License © 2026 SENTINEL AI

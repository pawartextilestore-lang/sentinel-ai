# SENTINEL AI Backend

Fast, intelligent API for image analysis and cinematic prompt generation.

## Setup

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Environment variables configured

### Installation

```bash
npm install
```

### Database Setup

1. Create `.env` file:
```
DATABASE_URL="postgresql://user:password@localhost:5432/sentinel_ai"
JWT_SECRET="your-secret-key"
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-anthropic-key"
```

2. Run migrations:
```bash
npm run migrate
```

### Development

```bash
npm run dev
```

Server starts at `http://localhost:3000`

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

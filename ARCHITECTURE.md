# SENTINEL AI - Architecture Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (React + Vite)                   │
├─────────────────────────────────────────────────────────────┤
│  - Hero Section                                             │
│  - Upload Interface                                         │
│  - AI Console (Output Display)                              │
│  - Features/FAQ/Landing                                     │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              API GATEWAY (Fastify)                          │
├─────────────────────────────────────────────────────────────┤
│  - Image Upload Handler                                     │
│  - Vision Analysis Router                                   │
│  - Prompt Generation Router                                 │
│  - User Management                                          │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
   ┌────────┐  ┌──────────┐  ┌──────────┐
   │Vision  │  │Database  │  │Storage   │
   │Models  │  │(Prisma)  │  │(R2/S3)   │
   │GPT-4/  │  │Postgres  │  │          │
   │Claude  │  │          │  │          │
   └────────┘  └──────────┘  └──────────┘
```

## Data Flow

```
1. User Upload Image
   ↓
2. Validate File (size, type, format)
   ↓
3. Upload to Cloud Storage (R2/S3)
   ↓
4. Send Image URL to Vision AI
   ↓
5. AI Analyzes and Extracts Features
   ↓
6. Generate Detailed Cinematic Prompt
   ↓
7. Store Analysis & Prompt in Database
   ↓
8. Return Formatted Response to Frontend
   ↓
9. Display in AI Console UI
   ↓
10. User Copies/Exports/Saves
```

## Component Architecture

### Frontend Components

```
App
├── Navbar
├── HeroSection
├── MainInterface
│   ├── ImageUpload
│   └── AIConsole
├── FeaturesSection
├── CTASection
├── FAQSection
└── Footer
```

### Backend Routes

```
/api
├── /health
├── /analyze (POST)
│   └── Image analysis with vision AI
├── /analyze-url (POST)
│   └── Analyze image from URL
├── /generate-prompt (POST)
│   └── Generate detailed cinematic prompt
├── /prompts (GET)
│   └── Get user prompts
├── /save-prompt (POST)
│   └── Save prompt to database
└── /prompts/:id (DELETE)
    └── Delete prompt
```

## State Management

### Frontend (Zustand Store)

```javascript
useSentinelStore
├── uploadedImage (state)
├── isProcessing (state)
├── aiResponse (state)
├── processingHistory (state)
├── setUploadedImage (action)
├── setIsProcessing (action)
├── setAiResponse (action)
├── clearAll (action)
└── getHistory (selector)
```

## Database Schema

```
Users
├── id (PK)
├── email (UNIQUE)
├── name
├── createdAt
└── updatedAt

Analyses
├── id (PK)
├── userId (FK)
├── imageUrl
├── sceneType
├── environment
├── lighting
├── mood (Array)
├── objects (Array)
├── createdAt
└── updatedAt

Prompts
├── id (PK)
├── userId (FK)
├── analysisId (FK UNIQUE)
├── content
├── title
├── isSaved
├── createdAt
└── updatedAt
```

## Security Layers

1. **Input Validation**
   - File type checking
   - File size limits
   - Content validation via Zod

2. **API Security**
   - CORS configuration
   - Rate limiting
   - JWT authentication (optional)

3. **Data Protection**
   - Encrypted storage
   - SQL injection prevention
   - XSS protection

4. **Infrastructure**
   - HTTPS enforced
   - Secure headers
   - Environment variable protection

## Performance Optimizations

1. **Frontend**
   - Code splitting
   - Lazy loading
   - Image optimization
   - CSS minification

2. **Backend**
   - Connection pooling
   - Query optimization
   - Caching strategies
   - Response compression

3. **Database**
   - Indexed queries
   - Prepared statements
   - Query optimization

## Scalability Considerations

1. **Horizontal Scaling**
   - Stateless API design
   - Load balancing ready
   - Database connection pooling

2. **Vertical Scaling**
   - Optimized resource usage
   - Efficient algorithms
   - Memory management

3. **Caching Strategy**
   - Redis for session cache
   - Browser caching
   - CDN for static assets

## AI Integration

### Vision Models

**GPT-4 Vision**
- Input: Image + system prompt
- Output: Detailed analysis JSON
- Rate limits: Plan dependent
- Cost: $0.01-0.03 per image

**Claude Sonnet Vision**
- Input: Image + detailed instructions
- Output: Structured analysis
- Rate limits: Plan dependent
- Cost: $0.003-0.015 per image

### Prompt Generation Flow

```
Image Upload
    ↓
Extract Features (Scene, Lighting, Objects)
    ↓
Analyze Artistic Style
    ↓
Detect Mood & Atmosphere
    ↓
Generate Base Prompt
    ↓
Enhance with Quality Descriptors
    ↓
Format for Output
```

## Error Handling

```
1. Validation Errors (400)
   - Invalid file format
   - File size exceeded
   - Missing required fields

2. Processing Errors (500)
   - Vision AI failure
   - Database error
   - Storage upload failure

3. Rate Limit Errors (429)
   - API rate limit exceeded
   - Too many requests

4. Authentication Errors (401)
   - Invalid token
   - Expired session
```

## Monitoring & Observability

1. **Metrics**
   - API response times
   - Error rates
   - Image processing times
   - Database query performance

2. **Logging**
   - Request logs
   - Error logs
   - Debug logs
   - Performance logs

3. **Alerting**
   - High error rate
   - Slow response times
   - Database connection issues
   - API key expiration

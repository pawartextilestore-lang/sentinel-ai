# SENTINEL AI - Complete Setup & Deployment Guide

## Table of Contents
1. [Development Setup](#development-setup)
2. [Production Build](#production-build)
3. [Deployment Options](#deployment-options)
4. [Environment Configuration](#environment-configuration)
5. [Troubleshooting](#troubleshooting)

---

## Development Setup

### Prerequisites
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher (or yarn/pnpm)
- PostgreSQL 14+ (for backend)
- Git

### Frontend Setup

1. **Clone and Navigate**
   ```bash
   cd sentinel-ai
   npm install
   ```

2. **Create Environment File**
   ```bash
   cp .env.example .env
   ```

3. **Update .env**
   ```
   VITE_API_URL=http://localhost:3000/api
   VITE_ENV=development
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   
   App will be available at `http://localhost:5173`

### Backend Setup

1. **Navigate to Backend**
   ```bash
   cd backend
   npm install
   ```

2. **Create Environment File**
   ```bash
   cp .env.example .env
   ```

3. **Configure Environment**
   ```bash
   DATABASE_URL="postgresql://user:password@localhost:5432/sentinel_ai"
   OPENAI_API_KEY="sk-..."
   ANTHROPIC_API_KEY="sk-ant-..."
   ```

4. **Database Setup**
   ```bash
   npm run migrate
   ```

5. **Start Backend Server**
   ```bash
   npm run dev
   ```
   
   API will be available at `http://localhost:3000/api`

---

## Production Build

### Frontend Build

```bash
npm run build
npm run preview  # Test production build locally
```

Output in `dist/` directory ready for deployment.

### Backend Build

```bash
cd backend
npm run migrate:deploy
```

---

## Deployment Options

### Option 1: Vercel (Recommended for Frontend)

1. **Connect Repository**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

2. **Environment Variables**
   Add in Vercel dashboard:
   - `VITE_API_URL` (production API URL)

### Option 2: Railway

1. **Connect GitHub Repository**
2. **Set Environment Variables**
3. **Deploy Frontend and Backend**

### Option 3: Docker (Full Stack)

1. **Frontend Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package.json .
   RUN npm ci
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "run", "preview"]
   ```

2. **Backend Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package.json .
   RUN npm ci
   COPY . .
   RUN npm run migrate:deploy
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

3. **Docker Compose**
   ```bash
   docker-compose up -d
   ```

---

## Environment Configuration

### Frontend Environment Variables

```env
# API Configuration
VITE_API_URL=https://api.yourdomain.com
VITE_ENV=production

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_SENTRY=true
```

### Backend Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@db.provider.com/sentinel_ai

# API Keys
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
JWT_SECRET=your-super-secret-key

# CORS
FRONTEND_URL=https://yourdomain.com

# Environment
NODE_ENV=production

# Optional: Storage
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

## Troubleshooting

### Issue: API Connection Failed

**Solution:**
1. Verify backend is running: `http://localhost:3000/api/health`
2. Check CORS configuration in backend
3. Verify `VITE_API_URL` environment variable

### Issue: Database Connection Error

**Solution:**
```bash
# Check PostgreSQL is running
psql -U user -d sentinel_ai

# Reset migrations
npm run db:push -- --force-reset

# Re-run migrations
npm run migrate
```

### Issue: Image Upload Fails

**Solution:**
1. Check file size (max 50MB)
2. Verify file format (PNG, JPG, WEBP, HEIC)
3. Check API logs for detailed error

### Issue: Vite Hot Reload Not Working

**Solution:**
```bash
# Kill and restart dev server
npm run dev

# Or clear cache
rm -rf node_modules/.vite
npm run dev
```

---

## Performance Optimization

### Frontend
- Images optimized with sharp
- Code splitting enabled
- CSS minified via Tailwind
- Production build: ~200KB gzipped

### Backend
- Connection pooling configured
- API response caching
- Database indexes optimized

---

## Security Best Practices

1. **Environment Secrets**
   - Never commit `.env` files
   - Use `.env.example` for reference
   - Rotate API keys regularly

2. **API Security**
   - CORS properly configured
   - Rate limiting enabled
   - Input validation on all endpoints

3. **Data Protection**
   - User data encrypted
   - HTTPS enforced
   - SQL injection prevention via Prisma

---

## Monitoring & Logging

### Frontend
- Use Sentry for error tracking
- Google Analytics for usage
- Console logging in development

### Backend
- Fastify built-in logging
- Database query logging
- Error tracking integration

---

## Support

For issues or questions:
1. Check documentation
2. Review troubleshooting section
3. Check GitHub issues
4. Contact support@sentinelai.com

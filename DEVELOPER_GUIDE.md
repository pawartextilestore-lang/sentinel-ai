# SENTINEL AI - Developer Quick Reference

## Quick Start

```bash
# Frontend
cd sentinel-ai
npm install
npm run dev

# Backend (in separate terminal)
cd backend
npm install
npm run migrate
npm run dev
```

## Project Structure Reference

```
sentinel-ai/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── MainInterface.jsx
│   │   ├── ImageUpload.jsx
│   │   ├── AIConsole.jsx
│   │   ├── FeaturesSection.jsx
│   │   ├── CTASection.jsx
│   │   ├── FAQSection.jsx
│   │   ├── PromptHistory.jsx
│   │   └── Common.jsx
│   ├── hooks/
│   │   ├── useImageUpload.js
│   │   └── useFileOperations.js
│   ├── services/
│   │   └── api.js
│   ├── store/
│   │   └── sentinelStore.js
│   ├── config/
│   │   └── prompts.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── src/
│   │   └── server.js
│   └── prisma/
│       └── schema.prisma
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── index.html
├── README.md
├── SETUP_GUIDE.md
├── ARCHITECTURE.md
└── DESIGN_SYSTEM.md
```

## Key Files & Their Purpose

| File | Purpose |
|------|---------|
| `App.jsx` | Main app component with routing logic |
| `index.css` | Global styles and CSS variables |
| `tailwind.config.js` | Tailwind CSS configuration |
| `sentinelStore.js` | Zustand state management |
| `api.js` | API service layer |
| `prompts.js` | AI prompt templates and configs |

## Common Tasks

### Add a New Component

```bash
# Create component file
touch src/components/NewComponent.jsx

# Template
import { motion } from 'framer-motion'

export default function NewComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Content */}
    </motion.div>
  )
}
```

### Add a New Hook

```bash
touch src/hooks/useNewHook.js

# Template
import { useState, useCallback } from 'react'

export const useNewHook = () => {
  const [state, setState] = useState(null)
  
  const handler = useCallback(() => {
    // Logic
  }, [])
  
  return { state, handler }
}
```

### Add API Endpoint

1. Update `backend/src/server.js`
2. Add route handler
3. Add to `services/api.js`
4. Update frontend components

### Update Design

1. Edit `index.css` for global styles
2. Edit `tailwind.config.js` for Tailwind config
3. Update `components/Common.jsx` for shared styles

## Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
VITE_ENV=development
```

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/sentinel_ai
JWT_SECRET=your-secret
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run lint         # Run ESLint
npm run lint:fix     # Fix lint issues

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Backend
npm run migrate      # Run database migrations
npm run studio       # Open Prisma Studio

# Git
git add .
git commit -m "message"
git push
```

## Debugging Tips

### Frontend
- React DevTools extension
- Console.log for debugging
- Network tab for API calls
- Elements tab for DOM inspection

### Backend
- Fastify logs in terminal
- Prisma Studio for database
- Console.error for errors
- Postman for API testing

### Database
```bash
# Open Prisma Studio
cd backend && npm run studio

# Reset database
npm run db:push -- --force-reset

# View logs
tail -f logs/db.log
```

## Performance Monitoring

### Frontend
- Lighthouse audit
- WebPageTest
- Chrome DevTools Performance tab

### Backend
- Response time tracking
- Database query logging
- API endpoint monitoring

## Testing

```bash
# Add test scripts to package.json
"test": "vitest"
"test:ui": "vitest --ui"

# Create test files
src/__tests__/Component.test.jsx
```

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Build completes without errors
- [ ] All tests passing
- [ ] API endpoints tested
- [ ] Security headers configured
- [ ] CORS properly set
- [ ] Error handling in place
- [ ] Monitoring configured
- [ ] Backup strategy established

## Code Style Guide

### JavaScript/React
- Use functional components
- Use hooks for state
- Prefer const over let
- Use arrow functions
- Destructure props
- Use semantic HTML

### CSS/Tailwind
- Use Tailwind classes primarily
- Organize utility classes
- Use custom CSS sparingly
- Follow BEM naming
- Keep CSS files minimal

### Naming Conventions
- Components: PascalCase (Button.jsx)
- Functions: camelCase (handleClick)
- Constants: UPPER_SNAKE_CASE
- CSS Classes: kebab-case
- Files: match export name

## Resources

- [React Docs](https://react.dev)
- [Tailwind Docs](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Fastify Docs](https://www.fastify.io/)
- [Prisma Docs](https://www.prisma.io/docs/)

## Getting Help

1. Check documentation files
2. Review component examples
3. Check git history for similar changes
4. Ask team members
5. Review external documentation

## Notes

- Keep commits small and focused
- Write clear commit messages
- Update documentation changes
- Test before pushing
- Follow code review feedback

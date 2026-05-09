# SENTINEL AI - Cinematic UI & UX Guide

## Design Philosophy

**Premium Minimalism with Cinematic Intelligence**

SENTINEL AI combines:
- Apple's product minimalism
- Tactical defense-tech systems aesthetic
- Interstellar sci-fi interfaces
- Linear/Vercel premium design
- Enterprise AI infrastructure visualization

## Visual Language

### Color Palette

#### Primary Colors
- **Accent Cyan**: `#64CEFB` (100% opacity)
- **Accent Cyan (60%)**: `rgba(100, 206, 251, 0.6)`
- **Black**: `#000000` (Background)
- **Off-White**: `#F5F5F5` (Foreground)

#### Semantic Colors
- **Success**: `#10B981`
- **Error**: `#EF4444`
- **Warning**: `#F59E0B`
- **Info**: `#3B82F6`

#### Grayscale
- **Charcoal**: `#1A1A1A` (Secondary)
- **Dark Gray**: `#262626` (Muted)
- **Light Gray**: `#999999` (Muted-Foreground)
- **Pale Gray**: `#E5E5E5` (Border)

### Typography

**Font Family**: Sora (Google Fonts)
- Weights: 300, 400, 500, 600, 700
- Letter Spacing: Tight to wide based on context

#### Type Scale

```
Hero Headline: 5xl-9xl (80-144px)
- Font Weight: 500-600
- Letter Spacing: -0.04em
- Line Height: 0.9

Section Heading: 4xl-5xl (36-48px)
- Font Weight: 600
- Letter Spacing: -0.02em

Subheading: 2xl-3xl (24-30px)
- Font Weight: 600

Body Text: base-lg (16-18px)
- Font Weight: 400
- Letter Spacing: normal

Small Text: sm-xs (12-14px)
- Font Weight: 400
- Letter Spacing: wide
```

### Spacing System

```
Base Unit: 4px

Scale:
xs: 2px (0.5rem)
sm: 4px (1rem)
md: 8px (2rem)
lg: 16px (4rem)
xl: 24px (6rem)
2xl: 32px (8rem)
3xl: 48px (12rem)
```

## Component Styles

### Glass Morphism

```css
.glass {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
}

.glass-hover {
  transition: all 0.3s ease;
}

.glass-hover:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}
```

### Buttons

**Primary Button**
- Background: Black
- Border: None
- Text: White
- Hover: Hover opacity increase
- Size: px-8 py-4
- Border Radius: full

**Secondary Button**
- Background: Glass (rgba(255, 255, 255, 0.1))
- Border: 1px solid rgba(255, 255, 255, 0.2)
- Text: White/80
- Hover: opacity increase

### Cards

**Standard Card**
- Background: rgba(0, 0, 0, 0.4)
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Border Radius: 0.75rem
- Padding: 1.5rem
- Backdrop: blur(10px)

## Animations

### Entrance Animations

```javascript
// Fade & Slide Up
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}

// Fade & Slide In (Left)
initial={{ opacity: 0, x: -30 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.6 }}
```

### Hover Interactions

```javascript
// Scale & Lift
whileHover={{ scale: 1.05, y: -4 }}

// Smooth Transitions
transition={{ type: "spring", stiffness: 400, damping: 10 }}

// Button Arrow Slide
group-hover:translate-x-1
```

### Loading States

```javascript
// Rotating Spinner
animate={{ rotate: 360 }}
transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}

// Pulsing Opacity
animate={{ opacity: [0.3, 0.6, 0.3] }}
transition={{ duration: 1.5, repeat: Infinity }}
```

### Scroll Animations

```javascript
// Scroll Triggered
whileInView={{ opacity: 1, y: 0 }}
initial={{ opacity: 0, y: 20 }}
transition={{ delay: index * 0.1 }}
```

## Layout Patterns

### Hero Section
- Full viewport height (h-screen)
- Centered content
- Background gradient overlay
- Animated elements

### Split Layout
- 2-column grid on desktop
- Single column on mobile
- Equal height panels
- Scroll independent

### Featured Content
- 4-column grid (desktop)
- 2-column grid (tablet)
- 1-column grid (mobile)
- Staggered animations

## Responsive Design

### Breakpoints (Tailwind)

```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### Mobile-First Approach

1. **Base Styles** (Mobile)
2. **md:** Tablet adjustments
3. **lg:** Desktop enhancements
4. **xl:** Large screen optimization

### Mobile Considerations

- Touch-friendly buttons (min 44px)
- Simplified animations
- Readable text hierarchy
- One-handed navigation
- Reduced video quality

## Accessibility

### Color Contrast
- WCAG AA minimum: 4.5:1
- All text meets standards
- Color not sole indicator

### Interactive Elements
- Focus states visible
- Keyboard navigable
- Semantic HTML
- ARIA labels where needed

### Motion
- Respects prefers-reduced-motion
- Animations optional
- Essential transitions only

## Dark Mode

- Primary theme (dark-only)
- No light mode variant
- High contrast colors
- Reduced eye strain

## Performance

### CSS
- Tailwind production build (~14KB)
- Minified CSS included
- No unused styles

### Images
- Optimized with sharp
- WebP format prioritized
- Responsive images
- Lazy loading

### Fonts
- Google Fonts (1 font family)
- Subset Latin + Extended
- System fallbacks
- FOUT prevention

## Brand Usage

### Logo
- Minimal "S" mark in circle
- Cyan accent color
- Used in top-left
- Minimum size: 32px

### Typography
- "SENTINEL AI" — spacing important
- All caps display
- Medium weight (500)
- Letter spacing: tight

### Imagery
- Premium cinematic shots
- Dark/moody tone
- Sharp focus
- High resolution (2x DPI minimum)

### Writing Style
- Technical but accessible
- Premium, not corporate
- Active voice
- Action-oriented CTAs

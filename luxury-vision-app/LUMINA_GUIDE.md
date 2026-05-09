# LUMINA - Visual Intelligence Suite

## Overview

LUMINA is a high-end, private Visual Intelligence Suite designed for creative directors and digital architects. It combines a stunning interface with powerful local AI processing to distill aesthetic intelligence from visual assets without compromising data privacy.

### Key Features

✨ **Neural Laboratory** - Secure workspace for ingesting visual assets
✨ **Aesthetic Distillation** - Local AI analysis of lighting, materials, and composition
✨ **Session Vault** - Encrypted storage of distilled intelligence
✨ **Zero-Trust Privacy** - All processing happens locally, no cloud storage
✨ **Glassmorphism UI** - Modern, professional interface with dark theme and neon-green accents

---

## Architecture

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 18 + Vite 5 | Lightning-fast UI delivery |
| **AI Engine** | Ollama (LLaVA model) | Local multimodal image analysis |
| **3D Rendering** | Spline (@splinetool) | Interactive background scenes |
| **Styling** | Tailwind CSS + HSL Variables | Dark theme with security aesthetic |
| **Icons** | Lucide React | Consistent UI iconography |
| **Storage** | LocalStorage | Session vault persistence |

### Application Structure

```
src/
├── components/
│   ├── Navbar.jsx              # Top navigation bar
│   ├── HeroSection.jsx         # Landing hero with Spline 3D
│   ├── LandingPage.jsx         # Landing page wrapper
│   ├── Sidebar.jsx             # Main navigation sidebar
│   ├── NeuralLab.jsx           # Image upload & analysis
│   └── Vault.jsx               # Distilled prompts storage
├── App.jsx                     # Main app logic & state
├── main.jsx                    # Entry point
├── index.css                   # Global styles & CSS variables
└── App.css                     # App-specific styles
```

### Color Scheme

All colors use HSL CSS custom properties for consistency:

```css
--background: 0 0% 10%           /* Dark charcoal */
--foreground: 0 0% 96%           /* Near-white */
--primary: 119 99% 46%           /* Vivid neon-green */
--secondary: 0 0% 18%            /* Darker charcoal */
--muted: 0 0% 16%                /* Muted dark gray */
--hero-bg: 0 0% 8%               /* Near-black background */
```

---

## Setup & Installation

### Prerequisites

- **Node.js** v16+ (with npm)
- **Ollama** (local AI engine) - Download from [ollama.ai](https://ollama.ai)
- **Modern browser** (Chrome, Safari, Firefox, Edge)

### Step 1: Install Dependencies

```bash
cd luxury-vision-app
npm install
```

### Step 2: Set Up Ollama (Local AI Engine)

LUMINA requires Ollama running locally to process images. Follow these steps:

#### Option A: Using Ollama Directly

1. **Download & Install Ollama** from [ollama.ai](https://ollama.ai)

2. **Start Ollama service:**
   ```bash
   ollama serve
   ```
   This starts the Ollama server on `http://localhost:11434`

3. **Pull the LLaVA model** (in a new terminal):
   ```bash
   ollama pull llava
   ```
   This downloads the multimodal AI model (~5-6 GB)

#### Option B: Using Docker (Alternative)

```bash
docker run -d -p 11434:11434 ollama/ollama
docker exec <container-id> ollama pull llava
```

### Step 3: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5174/`

---

## Usage Guide

### Landing Page

The entry point showcases LUMINA's vision with an interactive 3D Spline background.

**Navigation:**
- **Enter Neural Lab** → Go to image analysis workspace
- **View Vault** → See stored distilled prompts
- **Sidebar Icons** → Quick navigation between sections

### Neural Laboratory

Upload images to distill aesthetic intelligence.

**How to Use:**

1. Click the **"Upload Asset"** area to browse files
2. Select an image (JPG, PNG, WebP, etc.)
3. The app sends the image to your local Ollama engine
4. AI analysis generates a **Master Prompt** covering:
   - **Lighting Physics** - Temperature, direction, mood
   - **Material DNA** - Textures, surfaces, finishes
   - **Compositional Framing** - Focal length, perspective
5. Click **"Capture Master Prompt"** to copy to clipboard
6. The prompt is automatically saved to your **Session Vault**

### Session Vault

A local, encrypted storage of all distilled intelligence.

**Features:**
- View all previously analyzed images
- Image previews with timestamps
- Copy prompts with one click
- Persistent storage (survives page refresh)
- Counts total distilled items

**Privacy Note:** All data is stored locally in your browser's LocalStorage. Nothing is sent to external servers.

---

## API Integration

### Ollama API Endpoint

LUMINA communicates with Ollama's REST API:

```
POST http://localhost:11434/api/generate
```

**Request Format:**
```json
{
  "model": "llava",
  "prompt": "Analyze this image for aesthetic intelligence...",
  "stream": false,
  "images": ["base64_encoded_image"]
}
```

**Response Format:**
```json
{
  "response": "LIGHTING: Warm 3200K tungsten... | MATERIALS: Brushed aluminum... | COMPOSITION: Wide 35mm perspective..."
}
```

### Error Handling

If Ollama is offline, you'll see an error message:
```
Neural Engine Offline. Ensure Ollama is running: ollama serve
```

**Solutions:**
1. Ensure Ollama is running (`ollama serve`)
2. Verify the LLaVA model is installed (`ollama pull llava`)
3. Check Ollama is on port 11434 (default)
4. Reload the LUMINA app

---

## Build & Deployment

### Production Build

```bash
npm run build
```

Creates optimized files in `dist/` directory.

### Preview Build Locally

```bash
npm run preview
```

Serves the production build at `http://localhost:4173/`

### Important Note on Deployment

LUMINA is designed for **local-first usage**. When deployed:
- Users must have Ollama running locally
- The app connects to `http://localhost:11434`
- For enterprise deployments, you may want to:
  - Set up a private Ollama server
  - Update the API endpoint in `NeuralLab.jsx`
  - Implement authentication layers

---

## Configuration

### Tailwind Configuration

Located in `tailwind.config.js`:

```javascript
colors: {
  background: "hsl(var(--background))",
  primary: "hsl(var(--primary))",
  // ... all HSL-based colors
},
keyframes: {
  "fade-up": { /* animation */ },
  "fade-in": { /* animation */ }
},
animation: {
  "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
}
```

### Customizing Colors

Edit `src/index.css` to change the color scheme:

```css
:root {
  --primary: 119 99% 46%;  /* Change this for different primary color */
  --background: 0 0% 10%;  /* Change background darkness */
  /* ... other variables */
}
```

### Updating Spline Scene

To use a different 3D background:

1. Go to [spline.design](https://spline.design)
2. Create or export your 3D scene
3. Get the scene URL (format: `https://prod.spline.design/xxxxx/scene.splinecode`)
4. Update in `src/components/HeroSection.jsx`:
   ```jsx
   scene="YOUR_NEW_SPLINE_URL"
   ```

---

## AI Model Information

### LLaVA (Large Language and Vision Assistant)

- **Purpose:** Multimodal AI for image understanding and analysis
- **Size:** ~5-6 GB
- **Performance:** Runs on CPU or GPU (auto-detected by Ollama)
- **Privacy:** Runs entirely on your machine
- **License:** Apache 2.0

**Why LLaVA?**
- Understands images and generates coherent text analysis
- Fast inference on consumer hardware
- Highly accurate for aesthetic/compositional analysis
- Open-source and privacy-focused

---

## Troubleshooting

### Issue: "Neural Engine Offline" Error

**Solution:**
```bash
# Terminal 1: Start Ollama
ollama serve

# Terminal 2: Ensure LLaVA is installed
ollama pull llava

# Terminal 3: Start LUMINA dev server
npm run dev
```

### Issue: Large File Upload Fails

**Cause:** Browser memory limitation
**Solution:** Use images < 10 MB

### Issue: Slow Image Processing

**Cause:** Running on CPU (expected)
**Solution:** 
- Use GPU acceleration (install Ollama GPU drivers)
- Optimize image size (< 2 MB)
- Close other applications

### Issue: Vault Data Disappeared

**Cause:** Cleared browser storage
**Solution:** LUMINA stores data in LocalStorage. Clearing browser data will remove it. Consider exporting vault data before clearing.

---

## Performance Tips

1. **Image Size:** Use images under 2 MB for faster processing
2. **GPU Acceleration:** Install NVIDIA/Metal support for Ollama
3. **Browser:** Use Chrome/Edge for best performance
4. **Memory:** Ensure 8+ GB RAM available

---

## Privacy & Security

✅ **Zero-Trust Architecture**
- All image processing happens locally
- No images sent to cloud services
- No telemetry or tracking
- Open-source and auditable

✅ **Data Storage**
- Prompts stored in browser LocalStorage
- Encrypted session-based
- Survives page refresh
- No server-side storage

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `L` | Go to Landing page (sidebar) |
| `N` | Go to Neural Lab (sidebar) |
| `V` | Go to Vault (sidebar) |

---

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully supported |
| Safari | 15+ | ✅ Fully supported |
| Firefox | 88+ | ✅ Fully supported |
| Edge | 90+ | ✅ Fully supported |

---

## File Upload Formats Supported

- **JPEG** (.jpg, .jpeg)
- **PNG** (.png)
- **WebP** (.webp)
- **GIF** (.gif)
- **TIFF** (.tiff, .tif)

Maximum file size: ~10 MB

---

## Advanced Configuration

### Using a Remote Ollama Server

To connect to a remote Ollama instance instead of localhost:

Edit `src/components/NeuralLab.jsx`:

```javascript
const response = await fetch("http://your-ollama-server:11434/api/generate", {
  // ... rest of config
});
```

### Custom Analysis Prompt

Edit the analysis prompt in `src/components/NeuralLab.jsx`:

```javascript
prompt: "You are an elite visual intelligence system... [CUSTOMIZE HERE]"
```

---

## License & Attribution

- **LUMINA App:** Built with React, Vite, Tailwind CSS
- **AI Engine:** Ollama (open-source)
- **LLaVA Model:** Open-source multimodal AI
- **3D Background:** Spline (@splinetool)
- **Icons:** Lucide React

---

## Support & Feedback

For issues or feature requests:

1. Check the troubleshooting section above
2. Verify Ollama is running and LLaVA model is installed
3. Check browser console for error messages
4. Ensure you're using a supported browser

---

**LUMINA v1.0 - Enterprise-Grade Visual Intelligence for Creative Professionals**

*Built with security, privacy, and aesthetics in mind.*

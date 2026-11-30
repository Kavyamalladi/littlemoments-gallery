# Little Moments — A Daily Photo Gallery

A minimalist, editorial photography gallery built with React. Features infinite scrolling photo feeds, automatic fallback resiliency, interactive like counters with localStorage persistence, an interactive lightbox modal, real-time search, and a curated favorites filter.

## Live Demo & Repository
- **Vercel Production Deployment**: [https://little-moments-gallery-kavyas-projects-b5f3fef6.vercel.app](https://little-moments-gallery-kavyas-projects-b5f3fef6.vercel.app)
- **GitHub Repository**: [https://github.com/Kavyamalladi/littlemoments-gallery](https://github.com/Kavyamalladi/littlemoments-gallery)

## Project Structure

```
little-moments-gallery/
├── index.html          # Standalone, zero-setup runnable web app (opens directly in any browser)
├── run-server.py       # Python one-click HTTP server script
├── package.json        # Node.js / Vite package configuration
├── vite.config.js      # Vite build & dev configuration
├── src/
│   ├── App.jsx         # Full React GalleryApp (search, filters, modal, likes, infinite scroll)
│   ├── App.css         # Editorial styling, typography, modal, shimmer, responsive layout
│   ├── main.jsx        # React 18 root mount
│   └── index.css       # Global styles and font imports
└── README.md
```

## Features

- **Bulletproof Resiliency**: Tries the live Picsum feed, and automatically & seamlessly falls back to a high-resolution curated archive via Unsplash CDN if Picsum is down or blocked.
- **Toggle Likes & Persistence**: Heart any photo to toggle between liked and unliked states with animated pop effect; likes are automatically saved in `localStorage` across page refreshes.
- **Lightbox Photo Modal**: Click any photo to inspect it in a full-screen view with scene descriptions, author portfolio attribution, share link copier, and direct high-res download.
- **Smart Category & Tag Search**: Search through photos in real-time by photographer name, object, or scene (e.g. `laptop`, `coffee`, `mountain`, `desk`, `forest`, `city`).
- **Dynamic Jumble & Shuffle**: Photos are randomized on load with an interactive "Jumble" button to reshuffle moments in real time.
- **Favorites Filter**: Switch between "All Moments" and "Liked" to view your personal curated gallery.
- **Infinite Scrolling**: IntersectionObserver sentinel dynamically loads additional photo batches as you scroll.
- **Editorial Design**: Warm cream paper palette (`#fcfbf9`), custom serif titles (*Playfair Display*), skeleton shimmer placeholders, and a responsive grid.

## How to Run

### Method 1: Python Server (Active & Recommended)
The app is currently running on port 8000. You can restart or run it anytime with:

```powershell
cd C:\Users\pc\.gemini\antigravity\scratch\little-moments-gallery
python run-server.py
```
Or:
```powershell
python -m http.server 8000
```
Then visit: [http://localhost:8000](http://localhost:8000)

---

### Method 2: Open in Chrome or Firefox
Double-click `index.html` or run:
```powershell
Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" "C:\Users\pc\.gemini\antigravity\scratch\little-moments-gallery\index.html"
```

---

### Method 3: Run with Vite & Node.js
If you have Node.js installed:
```powershell
cd C:\Users\pc\.gemini\antigravity\scratch\little-moments-gallery
npm install
npm run dev
```

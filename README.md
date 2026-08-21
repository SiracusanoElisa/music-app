# 🎧 Music App

A responsive music search and preview app built with React and Vite, featuring real track search via the Deezer API, a full-featured audio player, and a dark, neon-inspired UI.

## Features

- 🔍 **Track & artist search** — search Deezer's catalog by track title or artist name
- 🎵 **Track list** — results shown with cover art, title, and artist
- ▶️ **Audio player** with:
  - Play / pause
  - Stop (resets playback to the start)
  - Loop (repeats the current track)
  - Next / previous track navigation
  - Seekable progress bar with elapsed/total time
  - Volume control
- 🌈 **Now-playing indicator** — the currently playing track is highlighted in the results list
- ⚠️ **Error handling** — clear feedback when a search fails
- 🔄 **Clear/reset button** — resets the search, results, and player with one click
- 🌌 **Animated neon background** — soft, glowing organic "smoke" shapes in yellow, cyan, lime, pink, and orange, blended with a screen effect for a soft dark techno atmosphere
- 🧊 **Glassmorphism UI** — frosted-glass search bar with neon accents
- 📱 **Fully responsive** — adapts smoothly from mobile to desktop

## Tech Stack

- **React** + **Vite**
- **CSS Modules** for scoped, component-based styling
- **[Deezer API](https://developers.deezer.com/api)** for track search and 30-second preview streaming
- A public CORS proxy to enable direct browser requests to the Deezer API

## Project Structure

```
src/
├── components/
│   ├── searchBar/
│   ├── trackList/
│   ├── trackCard/
│   ├── player/
│   ├── errorMessage/
│   ├── loading/
│   └── backgroundGlow/
├── services/
│   └── musicApi.js
├── App.jsx
├── App.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js installed

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd app-musica
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm run dev
   ```

No API key is required — the Deezer API is publicly accessible for search queries.

## How It Works

The app queries the Deezer API for tracks matching the search term and displays the results as a scrollable list, each with cover art and artist info. Selecting a track loads it into a persistent player fixed at the bottom of the screen, where playback state (play/pause, current time, volume, loop) is managed via a native HTML `<audio>` element controlled through a React ref. Since Deezer's public API doesn't support direct browser requests due to CORS restrictions, requests are routed through a public CORS proxy.

## Notes

Deezer's public API provides 30-second track previews rather than full songs — this is an intentional limitation of their free, unauthenticated access tier, not a bug. This project was built as part of a personal React learning path, focusing on working with real external APIs, audio playback with the HTML5 Audio API, and creating an animated, richly styled interface with vanilla CSS.
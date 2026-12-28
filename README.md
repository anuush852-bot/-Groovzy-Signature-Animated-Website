# Groovzy Tech — Signature Animated Website

A responsive, single-page corporate website for Groovzy Tech Private Limited.

## Requirements
- Node.js 18 or newer (only needed for the local server)
- npm

## Run locally
Open PowerShell in this folder and run:

```powershell
npm install
npm start
```

Then open http://localhost:3000.

You can also open `index.html` directly, but the local server is recommended because it enables the service worker/offline support.

## Project files
- `index.html` — page structure and company content
- `styles.css` — responsive styling and animations
- `script.js` — navigation, reveal effects, particles, scroll progress and offline registration
- `sw.js` — offline cache
- `manifest.webmanifest` — installable web app metadata
- `assets/gt-logo.svg` — bundled GT logo

Google Fonts is used when an internet connection is available; system fonts are used as fallback.

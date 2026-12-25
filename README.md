# Roba Graphics — One-Page Portfolio

A clean, responsive one-page portfolio website for **Roba Graphics**, built using only HTML, CSS, and vanilla JavaScript.

## Features
- Sticky top navigation with active scroll highlighting, mobile menu toggle, and **Dark / Light mode** switcher (persists via `localStorage` and respects system preference)
- Brand palette extracted from the Roba Graphics logo (`#00156A`, `#0033B3`, `#FFFFFF`)
- SEO **meta tags**, **Open Graph (OG)** tags, **Twitter Card** tags, and favicon
- Sections: **Home**, **About**, **Portfolio** (All / Logos / Posters filter), and **Contact**
- Clean image-only portfolio grid: displays **2 columns side-by-side on mobile screens**
- Interactive fullscreen **Lightbox** preview with keyboard arrow and Escape support

## Project Structure
```text
roba-graphics/
├── src/
│   ├── logo.png
│   ├── profile.png
│   ├── (16 logo images)
│   └── (13 poster & mockup images)
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Running Locally
Extract the ZIP folder and open `index.html` directly in any web browser. No build tools or dependencies required.

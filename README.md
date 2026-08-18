# 🗺️ El Cajon GPS Art Running Route Generator

> **Design, snap, and export GPS art running routes on the El Cajon, CA street grid.**  
> Create heart shapes, running dogs, stars, crowns, letters, and custom figures on real walkable roads and export standard `.gpx` files to Strava, Garmin, Apple Watch, and Nike Run Club.

![El Cajon GPS Art Generator](public/favicon.svg)

---

## ✨ Features

- **📍 El Cajon City Grid Centered**: Pre-configured on Downtown El Cajon, CA (`32.7948° N, 116.9625° W`) highlighting Main St, Broadway, N/S Magnolia Ave, Fletcher Pkwy, Cuyamaca St, and Mollison Ave.
- **🎨 Interactive Map Canvas**: Switch between Dark Grid (Strava aesthetic), Satellite Imagery, and Clean Voyager maps powered by Leaflet.js.
- **🐕 Pre-Designed Preset Catalog**:
  - *El Cajon Downtown Heart* (~3.42 miles)
  - *The El Cajon Valley Dog* (~5.15 miles)
  - *El Cajon Valley 5-Star* (~4.18 miles)
  - *Spell 'RUN' on El Cajon Grid* (~6.85 miles)
- **📐 Shape Stencil Engine**: Project stencils (**Heart**, **Running Dog**, **Star**, **Crown**, **Spell RUN**, **T-Rex**) onto any neighborhood with real-time size scaling (0.3 - 3.0 mi radius) and rotation (0° - 360°).
- **⚡ OSRM Road Snapping**: Automatically converts freehand drawings or vector shape stencils into continuous, walkable road paths using Open Source Routing Machine foot routing.
- **🧭 Turn-by-Turn Directions**: Step-by-step cue sheet with street names, distance milestones, pace calculator (5:00 - 15:00 min/mi), and calorie burn estimation.
- **📱 Strava & Watch Export**: Native `.gpx` file download ready for Strava, Garmin Connect, Nike Run Club, and Apple Watch, plus downloadable **Strava-style Art Poster Cards**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/el-cajon-gps-art-app.git
   cd el-cajon-gps-art-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS, Lucide React Icons, Glassmorphism UI
- **Maps & GIS**: Leaflet.js, Turf.js, OSRM Pedestrian Routing API
- **Exporting**: GPX / KML Generator, `html-to-image`, `canvas-confetti`

---

## 📄 License

MIT License. Feel free to use, modify, and distribute for your running adventures!

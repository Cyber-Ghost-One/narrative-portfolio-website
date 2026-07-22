<img width="1919" height="1079" alt="narrative-portfolio-website" src="https://github.com/user-attachments/assets/22a28240-b371-4e78-aa83-7a2a1d2a94b4" />

# Alex Mercer — Narrative Portfolio

A premium, highly interactive portfolio built for **Alex Mercer**, a hybrid product designer and frontend engineer. The application features elegant typography, rich dark-mode aesthetics, fluid micro-interactions, smooth scrolling, and dynamic layout systems.

---

## 🛠️ Technology Stack

- **Core**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Vanilla CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Optimization**: Vite Plugin SingleFile (bundles the entire app, assets, and styles into a single self-contained HTML file for seamless sharing and lightning-fast load times)

---

## ✨ Features

- **Interactive Side Navigation**: A custom scroll-spy navigation panel with a hysteresis buffer (15px) that maps the user's viewport position to navigation anchors without flickering. Buttons feature absolute pseudo-elements (`32x32px`) to maximize click usability while preserving layout spacing.
- **Hero Header**: Parallax title layouts, subtle noise overlays, and beautiful floating background orbs with radial glow animations. Includes a responsive key statistics summary.
- **Marquee Banners**: Endless multi-directional text tickers highlighting core expertise.
- **About & Timeline Section**: Detailed overview, a clean interactive skill matrix card layout, and an animated professional career timeline.
- **Project Case Studies**: Multi-device image galleries, sliding pull-quotes, numeric metric counters, and rich UX challenge/solution case studies.
- **Scroll Progress & Cursor Glow**: A progress bar tracking scroll status and a custom glow spotlight following the user's cursor.
- **Mobile Menu**: Responsive full-screen slide-out mobile navigation layout.

---

## 📂 Project Structure

```text
├── src/
│   ├── components/            # Interactive layout & section components
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CursorGlow.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ImageGallery.tsx
│   │   ├── MarqueeBanner.tsx
│   │   ├── MetricCounter.tsx
│   │   ├── Nav.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── ProjectCaseStudy.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── SideNav.tsx
│   ├── data/                  # Mock case study and project details data
│   │   └── projects.ts
│   ├── hooks/                 # Scroll helpers & custom hooks
│   │   └── useScrollBackground.ts
│   ├── utils/                 # Utility helpers
│   ├── App.tsx                # Main application wrapper
│   ├── index.css              # CSS imports (Tailwind v4 directive)
│   ├── main.tsx               # Client entrypoint
│   └── profile.png            # Premium avatar image asset
├── index.html                 # HTML template root
├── package.json               # Package dependencies & scripts configuration
├── tsconfig.json              # TypeScript compilation rules
└── vite.config.ts             # Vite server & bundler configuration
```

---

## 🚀 Getting Started

Follow these steps to run the portfolio on your local machine:

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) (or the port specified in the console) to view the live site in your browser.

### 3. Build for Production
```bash
npm run build
```
Vite will compile the code and inline all CSS, JavaScript, and assets into a single self-contained HTML file located in the `dist/` directory.

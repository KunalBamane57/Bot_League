# BotMakers Full-Stack Assignment - Landing Page

Welcome to the BotMakers Full-Stack Assignment repository! This project features a highly interactive and visually stunning landing page built from a Figma design, incorporating modern web technologies and immersive 3D animations.

## 🚀 Overview

This assignment focuses on creating a responsive, dynamic, and engaging user interface. It translates design concepts into functional, maintainable code, showcasing best practices in modern web development. The landing page is enhanced with custom scroll reveals, a 3D particle canvas background, a CSS-based 3D floating robot, and various micro-interactions like card tilt effects and ambient glows.

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## ✨ Key Features

- **Responsive Figma Implementation:** Pixel-perfect translation of the provided Figma design into a fully responsive layout that works seamlessly across desktop, tablet, and mobile devices.
- **Scroll-Triggered Reveals:** Utilizing a custom `useScrollReveal` intersection observer hook to trigger elegant animations as elements enter the viewport.
- **Immersive 3D Animations:**
  - Dynamic 3D particle canvas background.
  - CSS-based 3D floating robot animation.
- **Modern Micro-interactions:**
  - Card tilt effects.
  - Ambient glowing UI elements.
  - Smooth hover transitions and responsive states.

## 📦 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18+ recommended) and npm installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd BotMakers-Full-Stack-Assignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

To start the local development server:

```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) with your browser to see the result.

### Building for Production

To build the app for production:

```bash
npm run build
```
This will compile TypeScript and generate a production-ready bundle in the `dist` folder. You can preview the production build using:

```bash
npm run preview
```

## 📁 Project Structure

```
├── public/               # Static assets
├── src/
│   ├── assets/           # Images and SVG icons
│   ├── components/       # Reusable React components (e.g., GlowingOrb, Robot3D, etc.)
│   ├── hooks/            # Custom React hooks (e.g., useScrollReveal)
│   ├── pages/            # Application views/pages
│   ├── App.tsx           # Main application component
│   ├── index.css         # Global styles and Tailwind configuration
│   └── main.tsx          # Application entry point
├── package.json          # Project metadata and dependencies
├── vite.config.ts        # Vite configuration
└── ...
```

## 📝 License

This project is created for the BotMakers assignment. All rights reserved to the respective design and code authors.
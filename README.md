# College Society Management System

Production-ready frontend for a College Society Management SaaS built with **React + Vite + TypeScript**.

## Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** v3.4+ (theme, glassmorphism, neon accents)
- **Framer Motion** (page transitions, hover, 3D tilt, theme toggle)
- **React Router** v6.4+ (lazy routes)
- **Recharts** (line + doughnut on dashboard)
- **lucide-react** for icons
- **Context API** (Theme + Sidebar), no Redux
- **clsx** for class names

## Features

- **Theme**: Light/Dark with `dark` class on `<html>`, persisted in localStorage; animated sun/moon toggle
- **Layout**: Collapsible glass sidebar (desktop), bottom nav (mobile), navbar with search, notifications, profile, theme toggle
- **Pages**: Dashboard (stats, Recharts, activity, events), Societies (3D tilt cards), Events (capacity bars, status badges), AI (recommendations + floating chatbot)
- **Design**: 8px grid, rounded-3xl, glassmorphism, neon cyan/purple, Inter font
- **Animations**: Route fade/slide, card hover lift, sidebar collapse, button hover, floating chatbot bounce + ring pulse

## Setup

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   # ThemeToggle, GlassCard, StatCard, SocietyCard, EventCard, Sidebar, Navbar
  context/     # ThemeContext, SidebarContext
  layout/      # MainLayout
  pages/       # Dashboard, Societies, Events, AI
  hooks/       # (optional)
  index.css
  main.tsx
  App.tsx
```

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

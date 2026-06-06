# 3D Creator Portfolio - Monika

A beautiful, modern portfolio landing page for 3D creator "Monika" built with React, Tailwind CSS, and Framer Motion.

## Features

- **Dark Theme**: Professional #0C0C0C background
- **Custom Typography**: Google Fonts "Kanit" (weights 300-900)
- **Smooth Animations**: Framer Motion transitions and scroll-driven effects
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Interactive Elements**:
  - Magnetic hover effects on the hero image
  - Parallax marquee section with scrolling portfolio previews
  - Character-by-character text reveal animation in About section
  - Sticky card stacking effect in Projects section
  - Gradient text effects

## Sections

1. **Hero Section**: Full viewport with navigation, large heading, and magnetic portrait
2. **Marquee Section**: Horizontally scrolling portfolio preview images
3. **About Section**: Personal introduction with decorative 3D elements
4. **Services Section**: 5 core services listed with descriptions
5. **Projects Section**: 3 project cards with sticky stacking animation

## Tech Stack

- **React** 18.3.1
- **Framer Motion** 12.38.0 (animations)
- **Tailwind CSS** 3.4.1 (styling)
- **Lucide React** 0.344.0 (icons)
- **Vite** (build tool)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── HeroSection.jsx
│   ├── MarqueeSection.jsx
│   ├── AboutSection.jsx
│   ├── ServicesSection.jsx
│   ├── ProjectsSection.jsx
│   ├── ContactButton.jsx
│   ├── LiveProjectButton.jsx
│   ├── FadeIn.jsx
│   ├── Magnet.jsx
│   └── AnimatedText.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

- Edit project data in `ProjectsSection.jsx`
- Modify service items in `ServicesSection.jsx`
- Update hero text and portfolio in `HeroSection.jsx`
- Adjust animation timing in individual components
- Customize colors in `tailwind.config.js`

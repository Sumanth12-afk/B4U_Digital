# B4U Digital — Premium Agency Website

A production-grade, single-page digital agency website built with **React + Vite**, powered by **GSAP** for all animations and **Lenis** for smooth scrolling. Designed for B4U Digital, a performance-driven marketing agency operating across the US and India.

> This is not a template. Every motion, spacing decision, and interaction is intentional — engineered to feel like a high-end creative studio built it.

---

## ✨ Features

- **Cinematic ScrollReveal** — Word-by-word blur + opacity + rotation reveal on scroll for all section headings
- **ScrollStack** — Desktop sections pin and stack with `scale(0.96)` recession and darkening overlay (disabled on mobile)
- **Dual Navigation System** — Full-screen StaggeredMenu overlay + desktop CardNav mega menu, managed by a state machine to prevent conflicts
- **Smooth Scrolling** — Lenis integrated with GSAP ScrollTrigger via shared `requestAnimationFrame` loop
- **Anchor Navigation** — All nav links smooth-scroll to page sections with proper scroll-lock/unlock sequencing
- **Responsive** — Mobile-first CSS with systematic breakpoints, simplified animations on low-end devices
- **Accessibility** — Focus trapping, keyboard nav, `aria-*` attributes, `prefers-reduced-motion` support
- **Design Token System** — 8px spacing scale, restrained color palette, centralized motion config

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite |
| Animation | GSAP (ScrollTrigger, Timelines) |
| Smooth Scroll | Lenis |
| Styling | Vanilla CSS with custom properties |
| Typography | Syne (display) + Inter (body) + Playfair Display (accent) |

---

## 📁 Folder Structure

```
src/
├── main.jsx                          # Entry point, global style imports
├── App.jsx                           # Root component, wires all sections + nav
│
├── components/
│   ├── layout/
│   │   ├── Header.jsx / .css         # Fixed header with logo, inline links, hamburger
│   │   └── Footer.jsx / .css         # 4-column footer grid
│   │
│   ├── nav/
│   │   ├── NavStateProvider.jsx       # State machine context (idle → opening → open → closing)
│   │   ├── StaggeredMenu.jsx / .css   # Full-screen overlay nav with GSAP stagger
│   │   ├── CardNav.jsx / .css         # Desktop mega menu (grid-based, pushes content)
│   │   └── HamburgerIcon.jsx / .css   # CSS-based 2-line → X morph
│   │
│   ├── sections/
│   │   ├── Hero.jsx                   # Cinematic hero with full-bleed BG image
│   │   ├── Services.jsx               # Numbered 3-column service grid
│   │   ├── Work.jsx                   # Editorial project list with atmospheric BG
│   │   ├── Testimonials.jsx           # Italic serif quotes with accent borders
│   │   ├── About.jsx                  # Stats + body copy with workspace BG
│   │   └── Contact.jsx                # Form with underline inputs
│   │
│   └── ui/
│       ├── ScrollReveal.jsx / .css    # Word-by-word opacity/blur/rotation scroll effect
│
├── systems/
│   ├── animation/
│   │   ├── motion.config.js           # Single source of truth: easing, durations, stagger, limits
│   │   ├── useGSAPContext.js           # Scoped GSAP context hook with auto-cleanup
│   │   ├── useReducedMotion.js         # prefers-reduced-motion detection
│   │   └── useViewportBreakpoint.js    # Debounced breakpoint hook (mobile/tablet/desktop)
│   │
│   ├── performance/
│   │   ├── useCachedDimensions.js      # Dimension caching (no reads during scroll)
│   │   └── useDeviceCapability.js      # Device tier detection (low/standard/high)
│   │
│   └── scroll/
│       ├── PageWrapper.jsx             # Lenis initialization + GSAP ticker sync
│       ├── ScrollStack.jsx / .css      # Stacking sections system (desktop pinning)
│       └── useScrollProgress.js        # Normalized scroll progress (0–1, rAF-based)
│
├── styles/
│   ├── tokens.css                     # Design tokens: spacing, color, typography, layout
│   ├── global.css                     # Reset, base styles, scroll-lock, reduced-motion
│   └── sections.css                   # Section-specific layout, backgrounds, buttons
│
├── lib/
│   └── utils.js                       # Math helpers: clamp, lerp, mapRange
│
└── public/
    └── images/
        ├── hero-bg.png                # Cinematic abstract hero background
        ├── work-bg.png                # Subtle network pattern for Work section
        └── about-bg.png               # Workspace photo for About section
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
```

The dev server runs at `http://localhost:5173/`.

---

## 🎨 Design Philosophy

**Motion is communication, not decoration.** Every animation exists to convey spatial relationships or guide attention. If removing an animation causes no loss of clarity, it gets removed.

- **Restrained palette** — Near-black base (`#0C0C0C`), single acid accent (`#D4FF00`), max 3 accented elements per viewport
- **Typography hierarchy** — Syne 700 for hero, 600 for section heads, Inter 400 for body. No more than 3 weights on screen
- **Spacing system** — 8px base unit, consistent section padding (`120px` desktop / `80px` tablet / `56px` mobile)
- **Animation limits** — Max 3 simultaneous animations on desktop, 2 on mobile. No animation exceeds 0.9s
- **Border radius** — Capped at `4px`. No pills, no circles on containers

---

## 📄 License

Private — B4U Digital.

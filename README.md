<<<<<<< HEAD
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/0b17fcfe-b775-4d89-b2ab-6445c5902fa2

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
=======
# PathForge AI — Potential to Readiness

A responsive single-page presentation website for **PathForge AI**, showcasing the platform's purpose, student challenges and solutions, entry workflow, all nine implemented modules, walkthrough demonstration video, filterable screenshot gallery, technology stack, future scope, FAQ, and developer profile.

> **Note:** This repository contains the frontend presentation website for PathForge AI, separate from the live full-stack application.

---

## Project Links

- **Live Application:** https://pathforge-ai-2uxf.onrender.com/
- **GitHub Repository:** https://github.com/abishajustinjose04-ctrl/PathForge-AI.git
- **Developer Portfolio:** https://abisha-portfolio-woad.vercel.app/
- **Contact:** [abishajustinjose04@gmail.com](mailto:abishajustinjose04@gmail.com)

---

## Implemented Modules Presented

1. **Dashboard** — Central workspace overview and module navigation.
2. **Student Management** — Student profile details, academic stage, skills, and target goals.
3. **Performance Analysis** — Academic performance and progress indicators.
4. **Resume Analyzer** — Resume evaluation and professional preparation support.
5. **Career Recommendation** — Career direction exploration and comparisons.
6. **Learning Roadmap** — Structured learning stages and milestone guidance.
7. **Admission Assistant** — Admission planning Q&A, eligibility info, and checklists.
8. **Interview Coach** — Role-relevant interview practice and feedback.
9. **Career Trust & Simulation** — Skill Passport claims and What-If career fit simulation.

---

## Tech Stack (Presentation Website)

- **Frontend & Language:** React 19, TypeScript
- **Build Tool:** Vite
- **Styling & Fonts:** Tailwind CSS v4, Google Fonts (`Manrope`, `Plus Jakarta Sans`, `Fraunces`, `JetBrains Mono`)
- **Scroll & UI Animations:** AOS (Animate On Scroll), Framer Motion
- **Carousels:** Swiper (`swiper/react`)
- **Icons:** Lucide React

*(The PathForge AI application itself is built with React, TypeScript, Tailwind CSS, Express.js, Firebase, and the Google Gemini API.)*

---

## Project Structure

```text
├── index.html
├── package.json
├── public/
│   └── assets/aistudio/         # Application screenshots and walkthrough video
└── src/
    ├── assets/images/           # Editorial student photography assets
    ├── components/
    │   ├── Navbar.tsx
    │   ├── HeroSection.tsx
    │   ├── AboutSection.tsx
    │   ├── ChallengesAndSolutions.tsx
    │   ├── CtaBanner.tsx
    │   ├── HowItWorksSection.tsx
    │   ├── ModulesEcosystem.tsx
    │   ├── PortfolioShowcase.tsx
    │   ├── TechStackSection.tsx
    │   ├── FutureScopeSection.tsx
    │   ├── DeveloperSection.tsx
    │   ├── FaqSection.tsx
    │   ├── ContactAndFooter.tsx
    │   ├── ScreenshotLightbox.tsx
    │   ├── FactualCounter.tsx
    │   └── ScrollToTopButton.tsx
    ├── data/
    │   └── pathforgeData.ts     # Centralized copy, links, modules, gallery & FAQ data
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

---

## Updating Screenshots & Demo Video

All project URLs, module metadata, gallery categories, screenshot paths, and the demo video path are centralized in `src/data/pathforgeData.ts`:

- Update `MEDIA_ASSETS.demoVideo` to point to a new walkthrough `.mp4` file in `public/assets/`.
- Update `MODULES` and `GALLERY_ITEMS` entries to add or replace application screenshots.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build for production
npm run build
```

---

## Developer

Created by **Abisha J.** — Computer Science Engineering Student (Class of 2028), St. Xavier's Catholic College of Engineering, Kanyakumari, India.
>>>>>>> adab6eb2cccda1c7685f7eacfd64a8b6f14689e2

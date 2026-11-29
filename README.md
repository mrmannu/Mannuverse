# MANNU® DIGITAL — Portfolio Website

A responsive multi-page portfolio / creative developer site built with React, Vite, Tailwind CSS v4, Framer Motion, React Router, Lenis and Lucide.

## Requirements
- Node.js LTS (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL Vite prints (normally http://localhost:5173).

## Build and preview production version
```bash
npm run build
npm run preview
```

## Pages
- `/` — landing page
- `/work` — projects
- `/about` — developer profile and stack
- `/contact` — project inquiry form

## Personalize before launch
1. Update brand name, biography and availability in `src/pages` and `src/components`.
2. Replace project descriptions, images, and links in `src/data/projects.jsx`.
3. Change email and social URLs in `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
4. For the contact form, create a Formspree form and copy its endpoint. Copy `.env.example` to `.env`, then set `VITE_FORMSPREE_ENDPOINT`. Restart the Vite server after changing environment variables. The contact page explains when the form is not connected.
5. Add your own favicon/brand assets to `public/` and link them from `index.html` if desired.


## Deploy on Vercel
1. Push this project to GitHub.
2. Log in to Vercel and choose **Add New → Project**.
3. Import your repository.
4. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
5. Add `VITE_FORMSPREE_ENDPOINT` in Vercel Project → Settings → Environment Variables (if using Formspree).
6. Deploy. For future changes, push to the connected GitHub branch; Vercel builds and deploys automatically.

## Deploy on Netlify (alternative)
- Build command: `npm run build`
- Publish directory: `dist`
- Add `VITE_FORMSPREE_ENDPOINT` in Site settings → Environment variables.

## Notes
- Project cards use remote Unsplash image URLs as placeholder artwork. Replace them with licensed images or your own assets before production.
- Example project URLs are placeholders.
- Contact email is a placeholder. Replace with your actual email.
- React Router routes are included; if deploying to a different host, ensure SPA fallback routing is configured.

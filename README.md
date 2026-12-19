# Evenkeel: React accounting firm website template

A one-page React website for an accounting and bookkeeping firm that works for small businesses. It uses React 19, TypeScript, Vite, Tailwind CSS v4, GSAP with ScrollTrigger and Lenis, and Lucide React icons. The existing section components and template styles are kept intact.

## Run it

```bash
npm install
npm run dev       # Vite development server
npm run build     # Type-checks and writes the static site to dist/
npm run preview   # Preview the production build
```

## Where things are

| Path | What |
|---|---|
| `app/main.tsx` | React entry point |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per page section |
| `components/ui/` | Navigation, spirit level and contact form |
| `lib/motion/gsap.ts` | GSAP and ScrollTrigger scenes |
| `styles/tokens.css` | Colours, fonts and sizes |
| `styles/` | Section layout and visual styles |
| `index.html` | Page metadata and Vite entry |

Page copy lives in the section components as JSX. To drop a section, remove it from `app/page.tsx` and its link from `components/ui/NavBar.tsx`.

## Motion

Scroll motion is driven by GSAP and ScrollTrigger, with Lenis smoothing mouse-wheel scrolling. It is disabled when reduced motion is requested. The same finished page remains visible without motion. The section elements and their `data-8b-*` attributes are used by both the animation code and styles; keep them intact.

## Tailwind CSS

Tailwind CSS v4 is configured without its Preflight reset. The page design itself stays in `styles/`, and Tailwind utility classes can be used for new elements. The design colours and fonts are available in `styles/tailwind-theme.css`.

## Before you publish

Replace the demo facts, contact details, favicon and Open Graph image. The form currently validates and shows a thank-you line but does not send its data. See `AGENTS.md` for the full list of placeholders and demo text.

## License

MIT (see `LICENSE`). Photos: Unsplash License (see `CREDITS.md`). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).

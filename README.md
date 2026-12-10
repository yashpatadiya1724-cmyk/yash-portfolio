# Yash Patadiya — Portfolio 2026

Personal developer portfolio for **Yash Patadiya** — Full-Stack, AI & Security Engineer, Founder & CEO at [Mansitra](https://www.mansitra.in/), and Web Developer at Udaan Works.

**Live Site:** [yash-portfolio-puce-one.vercel.app](https://yash-portfolio-puce-one.vercel.app/)

---

## Highlights

- **Design Token System**: Built on `:root` CSS variables using **Milano Red (`#BB080B`)**, **Cararra (`#F0EDE8`)**, **Chalk (`#E8E5DF`)**, **Slate (`#C9C5BE`)**, and **Carbon Black (`#191919`)** with **Plus Jakarta Sans** & **Inter** typography.
- **Interactive 3D Hero Coin**: Custom 3D flip coin in `PORTF[●]LIO` switching between the monochrome camera-eye robot mascot and Yash's portrait on sweep, swipe, or click.
- **Custom Cursor & Micro-Interactions**: Geometric arrow pointer + trailing micro-square, magnetic buttons (`data-magnetic`), 3D project card tilt + radial spotlight glow, desktop-only hover polish (`@media (hover: hover)`), and full `prefers-reduced-motion` support.
- **Scroll Choreography**: Top `3px` progress bar, `IntersectionObserver` navbar scrollspy, split-word heading reveals (`SplitHeading`), scroll-velocity-reactive marquee strips, and a floating Back-to-Top button.
- **SEO & Resume**: Full Open Graph & Twitter preview (`og-preview-v2.png`), JSON-LD `@graph` (`Person`, `Organization`, `FAQPage`, `SoftwareApplication` list), `sitemap.xml`, `robots.txt`, and direct `Yash_Patadiya_Resume.pdf` download.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion & Icons**: Framer Motion 12 + Lucide React

## Project Structure

```text
public/
  favicon.svg / favicon.ico     # Milano Red origami Y favicon suite
  og-preview-v2.png             # 1200x630 social link preview
  Yash_Patadiya_Resume.pdf      # Downloadable resume
  mascot-logo.png               # Camera-eye robot mascot
  yash-photo.jpg                # About section portrait
  yash-coin-photo.jpg           # 512x512 Hero coin portrait
  robots.txt & sitemap.xml      # Search engine indexing
src/
  components/
    Navbar.tsx                  # Scroll progress bar + scrollspy nav
    Hero.tsx                    # Parallax hero + 3D coin flip
    AboutSection.tsx            # CV grid, real SVG tech logos, torn-paper portrait
    BuilderLabSection.tsx       # Studio Polaroid snapshots
    ProjectsSection.tsx         # Filterable 3D-tilt + spotlight project cards
    SkillsSection.tsx           # Hairline technical matrix
    CertificatesSection.tsx     # Filterable credentials & detail modal
    ContactSection.tsx          # Email CTA, socials & resume download
    CustomCursor.tsx            # Geometric pointer + magnetic pull
    Reveal.tsx                  # Reveal, RevealStagger & SplitHeading
    DesignMotifs.tsx            # GeometricTrio, SelectionBox & velocity MarqueeStrip
    BackToTop.tsx               # Floating scroll-to-top button
  data/
    portfolio.ts                # Profile, experience, projects, skills & credentials
  index.css                     # Design tokens, graph-paper surfaces & hover rules
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## License

MIT © 2026 [Yash Patadiya](https://github.com/yashpatadiya1724-cmyk)

## SEO, AEO and GEO

`npm run build` runs `scripts/prerender.mjs`, which writes everything search engines and AI assistants read, all generated from `src/data/portfolio.ts`:

- static HTML with title, description, canonical, Open Graph and JSON-LD for every route (`/`, `/about`, `/hire`, `/projects/:slug`)
- `sitemap.xml` and `robots.txt` (AI search crawlers such as GPTBot, ClaudeBot and PerplexityBot are allowed explicitly)
- `llms.txt`, `llms-full.txt` and a Markdown copy of each page (`/about.md`, `/hire.md`, `/projects/:slug.md`)
- a visible FAQ with matching `FAQPage` JSON-LD (edit `FAQS` in `src/data/portfolio.ts`)

To change the domain, set `VITE_SITE_URL` in Vercel and redeploy; every URL above follows it.

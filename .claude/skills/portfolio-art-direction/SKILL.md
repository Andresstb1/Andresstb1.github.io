---
name: "portfolio-art-direction"
description: "Art direction and motion rules for Andrés Sanchez-Toril's GitHub Pages portfolio (andresstb1.github.io). Use whenever designing, building or restyling that site, alongside frontend-design."
---

# Portfolio art direction

Use this skill together with the built-in `frontend-design` skill whenever you design, build, restyle or review the portfolio. Where the two disagree, this file wins for this project.

## 1. Art direction
- Start from a written concept of 2–3 sentences that ties the look to who Andrés Sanchez-Toril is: an Engineering Physics graduate (UPV) doing an MSc at DTU, working on secure communication from two sides, post-quantum cryptography and quantum/photonic communication. The site is aimed at PhD supervisors, research groups and quantum/photonics industry recruiters, and is written in English only.
- Direction: **sophisticated dark**. It should feel calm and precise, like an optics lab with the lights off. The visual language comes from his own work: interference fringes, waveguide and GDS layout geometry, lattice points, measured histograms from real hardware runs, and figure captions. Do not borrow the look of a generic tech startup, a crypto exchange or a sci-fi "quantum" glow.
- The BSc thesis ("Introduction to Post-Quantum Cryptography", ML-KEM / FIPS 203, runs on IBM ibm_fez) must be clearly visible as a flagship item, not buried in a list.
- Use one dominant idea per page and one accent colour. Every other choice supports that idea.
- Keep the layout editorial: an asymmetric grid, deliberate white space, varied section rhythm, large type set against small precise details such as captions, coordinates and figure numbers.
- Content comes first. Use real projects, real numbers and real images. Never ship Lorem ipsum, invented metrics or stock filler.

## 2. Typography system
- Pair a characterful display face (a serif or an expressive grotesk) with a highly legible text face. Add a mono or tabular face only for data and labels.
- Use a fluid type scale with `clamp()`, at least 6 steps and a ratio of about 1.25–1.333. Set body text at 17–19 px on desktop, with a line length of 60–75 characters.
- Self-host fonts as `woff2`, subset them, use `font-display: swap` and preload only the display face. Use at most 2 families and 4 font files.
- Build hierarchy with size, weight, spacing and position before you reach for colour.

## 3. Colour and surfaces
- Build the palette as CSS custom properties: background, surface, ink, muted ink, one accent and one data colour. The site is dark-first: use a near-black that is slightly warm or slightly cool, never pure #000, with off-white ink rather than pure white. A light theme is optional; if one exists, check it for contrast too.
- In dark mode, create depth with luminance steps between surfaces and hairline borders, not with glow or coloured shadows.
- Text must meet WCAG AA contrast (4.5:1 for body text, 3:1 for large text and UI).
- Prefer flat colour, paper-like texture or subtle grain over gradients.

## 3b. Brand palette (agreed with the client, December 2026)
- Colours come from the Quantum Computing Solutions mark, a vertical gradient from `#4A0254` to `#E351FA`. Site tokens: background `#140B1A`, surface `#1E1126` and `#281833`, lines `#3B2648` and `#56396A`, ink `#F3ECF6`, muted text `#B3A2BD`, lavender `#E7A6F8`, brand gradient `#A63BC4` to `#E351FA` on dark backgrounds.
- One complementary colour: yellow `#F5C84C`. It is used only for light (the beam in the hero), the lit keyhole, and measured hardware data. Lavender is used for links, the lattice and ideal data.
- Purple is the client's brand, so it is allowed despite section 4. The brand gradient appears only on the padlock and the thin experience timeline line: never as a background wash, a glow or text fill.
- Typography: Archivo (self-hosted variable font, width axis 62–125%). Headlines at 118–125% width, body at 100%. No monospace labels and no all-caps labels.

## 4. Banned: generic AI aesthetics
Do not use any of these unless Vicky explicitly asks for them:
- purple, blue or pink "AI" gradients, mesh-gradient blobs and aurora backgrounds
- glow, neon outlines, heavy glassmorphism and stacked drop shadows
- grids of identical rounded cards with an icon, a title and two lines of text
- emoji as icons, sparkle icons, or "✨ Hi, I'm…" heroes
- default Tailwind or shadcn look-alike styling left unchanged
- Inter, Poppins or Montserrat as the display face
- centred hero, three feature cards, CTA band: the template landing page
- filler phrases such as "passionate about", "cutting-edge" or "innovative solutions"

## 5. Motion
- Every animation needs a reason: guiding attention, showing a relationship, or giving feedback. Motion that only decorates is removed.
- Animate only `transform` and `opacity` (plus `clip-path` and filters used sparingly). Never animate layout properties such as width, height, top or margin. The target is 60 fps on a mid-range phone.
- Preferred tools, in order: CSS transitions and keyframes; CSS scroll-driven animations (`animation-timeline: view()` and `scroll()`) with an IntersectionObserver fallback; the View Transitions API for page transitions; GSAP with ScrollTrigger only when choreography really needs it, and loaded only on the pages that use it.
- Timing: micro-interactions 150–250 ms; reveals 400–700 ms; custom easing such as `cubic-bezier(0.2, 0.7, 0.1, 1)`. Stagger by 40–80 ms and stop at about 8 items.
- Never hijack scrolling: no scroll-jacking, no smooth-scroll libraries that take over the wheel, no pinned sections taller than about 1.5 viewports on mobile. Content must be readable even if JavaScript fails.
- `prefers-reduced-motion: reduce` is mandatory. With it on, all transforms, parallax and auto-playing motion are removed and replaced with instant changes or simple opacity fades of 150 ms or less. Test it every time.

## 6. Performance and accessibility budget
- Lighthouse scores of at least 95 for Performance, Accessibility, Best Practices and SEO on mobile.
- LCP under 2.0 s, CLS under 0.05, INP under 200 ms. Initial JavaScript under 80 KB gzipped on the home page.
- Images: AVIF or WebP, responsive `srcset`, explicit width and height, lazy loading below the fold.
- Use semantic HTML, a logical heading order, visible `:focus-visible` styles, full keyboard navigation, alt text on every meaningful image and a skip link.
- Design mobile-first, and check at 360, 768, 1280 and 1920 px wide.

## 7. Verification before calling work done
1. Build the site and serve it locally.
2. Take screenshots with Playwright at 390 px and 1440 px, both light and dark if dark mode exists, and look at them.
3. Run again with reduced motion emulated and confirm nothing moves that should not.
4. Check the console for errors, and check for horizontal overflow on mobile.
5. Fix anything that breaks this file before reporting back.
# kuna94.site — Portfolio (Next.js + Tailwind)

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3 (ScrollTrigger, Flip, SplitText) · Lenis.

## Commands
```bash
npm install        # once
npm run dev        # http://localhost:3000 with live reload
npm run build      # static site → ./out  (upload this folder anywhere)
npm run preview    # serve ./out locally
npm run lint
```
The scripts use Next's webpack builder (`--webpack`). On this PC, Microsoft Defender locks Turbopack's temporary files on drive G:, which makes Turbopack builds fail with `EBUSY` / `os error 32`.

## Edit content — no markup needed
| What | File |
|---|---|
| Name, email, phone, Upwork/GitHub/LinkedIn links, nav, SEO | `src/data/site.ts` |
| Projects (text, tags, links, filters, screenshot galleries) | `src/data/projects.ts` |
| Hero words, stats, services, AI features, stack, process, FAQ | `src/data/content.ts` |
| Images | `public/assets/` (`real/` = assets from your live apps) |

Empty profile links are hidden automatically. To give ZunaBet or SPEC Aviation a live URL, add it to `links` in `projects.ts`.

## Structure
```
src/
  app/            layout.tsx (fonts, SEO, pre-paint script) · page.tsx (section order) · globals.css (design tokens)
  data/           site.ts · projects.ts · content.ts
  lib/            gsap.ts (plugin setup) · motion.ts (smooth scroll, ready signal) · lightbox.ts
  components/
    hero/         Hero · Rotator · PhoneStage (Zefy screens, live chat, WD Live room) · DotCanvas
    work/         Work (filters + Flip) · visuals (per-project artwork)
    Header · Loader · Cursor · Marquee · Services · AiFeatures · Process · Faq · Contact · Lightbox
    Interactions  page-wide motion from data attributes (data-split, data-reveal, data-magnetic, data-spot …)
    ui.tsx        Button / Eyebrow / H2 · Icon.tsx
```
**Design tokens** live in `src/app/globals.css` under `@theme`: colours (`ink`, `soft`, `line`, `mute`), fonts (`font-head`, `font-sans`, `font-mono`), easings and animations. Use them as Tailwind classes, e.g. `bg-ink text-white font-head animate-float`.

**Responsive** layout uses Tailwind breakpoints: `xs` 420 · `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. On narrower screens the phone mockups in the hero scale down instead of reflowing.

**Accessibility:** "reduce motion" turns off the loader, smooth scrolling and all animations. Keyboard focus is visible, and the lightbox closes with Esc and pages with the arrow keys.

---

## Deploy to kuna94.site (Namecheap)

### Option A — Vercel (recommended for Next.js)
1. Push this `web/` folder to a GitHub repo, then go to https://vercel.com/new and import it. Vercel detects Next.js automatically.
2. Under **Settings → Domains**, add `kuna94.site` and `www.kuna94.site`.
3. In Namecheap **Advanced DNS**, delete the parking records and add:
   - `A` · `@` · `76.76.21.21`
   - `CNAME` · `www` · `cname.vercel-dns.com`

### Option B — Netlify (no Git needed)
1. Run `npm run build`.
2. Drag the `out/` folder onto https://app.netlify.com/drop.
3. Add the domain `kuna94.site`, then in Namecheap set:
   - `A` · `@` · `75.2.60.5`
   - `CNAME` · `www` · `<your-site>.netlify.app`

HTTPS turns on automatically once DNS propagates (usually under an hour). The previous plain HTML/CSS version is kept in `../legacy-static/`.

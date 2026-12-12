# Dev — Personal Portfolio (`mdev.co.in`)

Personal portfolio for **M. Devanand Rao ("Dev")**, designed around **"The Route"** — a continuous scroll-linked SVG path with numbered waypoints (`WAYPOINT 01` – `06`), Bone (light) and Pit Lane (dark) themes, variable-axis display typography, and strict separation between content and code.

## Stack

- **Framework:** Next.js (App Router, React 19, TypeScript strict)
- **Styling:** Tailwind CSS v4 + CSS custom properties
- **Typography:** Self-hosted via `next/font/google` (`Bricolage Grotesque`, `Instrument Serif`, `Geist`, `JetBrains Mono`)
- **Motion:** `motion` (Framer Motion) + `lenis` smooth scroll (automatically disabled for `prefers-reduced-motion` and touch devices)

---

## 1. Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

- `npm run check:content` — Lists every `[ADD: ...]` / `[CONFIRM: ...]` placeholder and missing asset; exits with code `1` if any **required** field is still unfilled.
- `npm run typecheck` — Runs `tsc --noEmit`.
- `npm run lint` — Runs ESLint (`eslint-config-next`).
- `npm run format` / `npm run format:check` — Runs Prettier with Tailwind class sorting.
- `npm run build` — Production build.

In development, visit [`/dev/content-checklist`](http://localhost:3000/dev/content-checklist) for a live visual audit of every placeholder and asset slot. This route returns `404` in production.

---

## 2. Editing Content

All copy, links, projects, skills, and timeline entries live under `/content/`:

| File                               | Purpose                                                                                                                                       |
| :--------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/site.ts`                  | Name, taglines (`tagline` & `taglineAlt`), status dot text, location & timezone, email, social links, portrait path, résumé path, SEO strings |
| `content/projects/orbit.ts`        | Featured project 01 (`ORBIT / DEV-LOCAL-AI`) case study & media slots                                                                         |
| `content/projects/riderentlink.ts` | Featured project 02 (`RideRentLink`) case study & media slots                                                                                 |
| `content/projects/index.ts`        | Exports `featuredProjects` and `alsoBuiltProjects`                                                                                            |
| `content/skills.ts`                | Six skill groups, each item tagged `Building with` or `Exploring`, plus project cross-links                                                   |
| `content/journey.ts`               | Vertical route timeline milestones & open `Next chapter` waypoint                                                                             |
| `content/beyond.ts`                | Five "Beyond the Screen" contact sheet frames                                                                                                 |

### Placeholder Rules

Any string starting with `[ADD: ...]` or `[CONFIRM: ...]` is detected automatically by `isPlaceholder()` (`lib/placeholders.ts`):

- **Development (`npm run dev`):** Highlighted visually with links to `/dev/content-checklist`.
- **Production (`npm run build && npm start`):** Optional unfilled links/fields are hidden cleanly so visitors never see dead links or placeholder text.

---

## 3. Adding a Project

### To "Also built"

Add an entry to `alsoBuiltProjects` in `content/projects/index.ts`:

```ts
{
  id: 'my-project',
  name: 'Project Name',
  stack: ['Kotlin', 'Python'],
  status: 'Built',
  summary: 'One-sentence description.',
  link: 'https://github.com/...',
}
```

### As a Featured Spread + Case Study (`/projects/[slug]`)

1. Copy `content/projects/orbit.ts` to `content/projects/<slug>.ts` and update its fields.
2. Import and add it to `featuredProjects` in `content/projects/index.ts`.
3. Next.js `generateStaticParams()` automatically generates `/projects/<slug>` at build time and includes it in `sitemap.xml`.

---

## 4. Replacing Images & Résumé PDF

### Images

See `public/images/README.md` for exact file paths and aspect ratios (`4:5` for portrait and Beyond tiles, `16:10` for project screenshots).

1. Place optimized `.webp` or `.avif` files in `public/images/...`.
2. Update the matching `src` string in `content/site.ts`, `content/projects/*.ts`, or `content/beyond.ts` from `"[ADD: ...]"` to `"/images/..."`.

### Résumé PDF

1. Place your PDF at `public/resume/Devanand_Madhavaram_CV.pdf`.
2. While missing, the Résumé block is flagged in development and hidden automatically in production. Once the file exists, both **Download CV** and **View in browser** activate automatically.

---

## 5. Deploying to Vercel & Connecting `mdev.co.in`

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Import the repository in **Vercel** (framework preset: **Next.js** — no custom build command required).
3. Run `npm run check:content` locally before production deployment to confirm all required placeholders (email, location, portrait, résumé PDF) are filled.
4. In Vercel **Project Settings → Domains**, add:
   - `mdev.co.in`
   - `www.mdev.co.in` (redirect to `mdev.co.in`)
5. Update DNS records at your domain registrar as instructed by Vercel:
   - `A` record for `@` → `76.76.21.21` (or current Vercel IP shown in dashboard)
   - `CNAME` record for `www` → `cname.vercel-dns.com`
6. Wait for automatic TLS certificate issuance. Canonical URLs, `sitemap.xml`, `robots.txt`, and Open Graph metadata are already configured for `https://mdev.co.in`.

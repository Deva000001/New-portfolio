# Dev — Personal Portfolio

Personal portfolio for M. Devanand Rao, built with Next.js, React, TypeScript, and Tailwind CSS. Its visual language pairs Bone and Pit Lane themes with orange accents, editorial serif details, mono labels, and a continuous route motif.

## Run locally

```bash
npm install
npm run dev
```

Available checks:

- `npm run typecheck`
- `npm run lint`
- `npm run format:check`
- `npm run build`

## Content

| File                  | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| `content/site.ts`     | Site identity, copy, contact details, and metadata      |
| `content/projects.ts` | Project descriptions, tags, status, and repository URLs |
| `content/skills.ts`   | Skill categories and project-derived usage              |
| `content/beyond.ts`   | Optional local images for the Beyond section            |
| `content/journey.ts`  | Timeline entries                                        |

Add a project repository URL to its `githubUrl` field in `content/projects.ts`. Skills and project cross-links update from project tags automatically; projects marked `pending` are excluded from that index.

To add a Beyond image, place the image under `public/images/beyond/`, then add its path, alt text, dimensions, and optional caption to `content/beyond.ts`. The image carousel appears only when that array contains images.

The résumé section appears only when `public/resume/Devanand_Madhavaram_CV.pdf` is available at build time.

## Deploy

Deploy with a Next.js-compatible host. The site metadata, canonical URL, sitemap, and robots rules use the domain configured in `content/site.ts`.

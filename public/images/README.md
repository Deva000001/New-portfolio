# Image Assets Guide

Place your real photographs and screenshots in the paths below. Until a file is added (and the corresponding path in `/content/` is updated if needed), the site renders an editorial placeholder slot instead of a broken image.

## Expected Files & Recommended Dimensions

| Purpose                    | Path                                                                 | Aspect / Size         | Notes                                                                               |
| :------------------------- | :------------------------------------------------------------------- | :-------------------- | :---------------------------------------------------------------------------------- |
| Portrait photo             | `/public/images/portrait.webp`                                       | `4:5` (`1200x1500`)   | Used in the About section (`content/site.ts` -> `portrait`)                         |
| ORBIT cover                | `/public/images/projects/orbit-cover.webp`                           | `16:10` (`1600x1000`) | Featured spread & case study hero                                                   |
| ORBIT gallery 1–2          | `/public/images/projects/orbit-1.webp`, `orbit-2.webp`               | `16:10` (`1600x1000`) | Case study gallery                                                                  |
| RideRentLink cover         | `/public/images/projects/riderentlink-cover.webp`                    | `16:10` (`1600x1000`) | Featured spread & case study hero                                                   |
| RideRentLink gallery 1–2   | `/public/images/projects/riderentlink-1.webp`, `riderentlink-2.webp` | `16:10` (`1600x1000`) | Case study gallery                                                                  |
| Beyond: Travel             | `/public/images/beyond/travel.webp`                                  | `4:5` (`1000x1250`)   | Contact sheet tile 01                                                               |
| Beyond: Formula 1          | `/public/images/beyond/f1.webp`                                      | `4:5` (`1000x1250`)   | Contact sheet tile 02                                                               |
| Beyond: Guitar             | `/public/images/beyond/guitar.webp`                                  | `4:5` (`1000x1250`)   | Contact sheet tile 03                                                               |
| Beyond: Content            | `/public/images/beyond/content.webp`                                 | `4:5` (`1000x1250`)   | Contact sheet tile 04                                                               |
| Beyond: Community          | `/public/images/beyond/community.webp`                               | `4:5` (`1000x1250`)   | Contact sheet tile 05                                                               |
| Custom OG image (optional) | `/public/images/og-cover.png`                                        | `1200x630`            | Dynamic OG image is generated automatically at `/opengraph-image` if not overridden |

## Naming & Format Conventions

- Prefer `.webp` or `.avif` for photographic assets (`.png` for crisp UI screenshots if text clarity matters).
- Use lowercase kebab-case filenames without spaces.
- Keep file sizes under ~350 KB where possible so mobile LCP stays fast.

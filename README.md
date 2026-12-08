# KINETIC ATELIER — Season 26 Showroom & Archive

Architectural Next.js App Router luxury footwear and atelier garment showroom featuring:
- **Basalt Facade Entrance (`/`)**: Unblurred architectural threshold (`Form. Craft. Motion.`) with wall-stick pan physics (`0.0 -> 0.22`) scrubbing `130` `delogo`-cleaned WebP frames at `1:1` Lenis + GSAP `ScrollTrigger` sync (`scrub: true`, eager `img.decode()`).
- **Brushed-Aluminum Wall Rack & Garment Rail**: 12 luxury footwear silhouettes (`KA-01`–`KA-12`) seated onto 3 aluminum shelves (`[27.0, 46.4, 66.9]`) paired with a **`FOOTWEAR` | `GARMENTS (4)`** toggle revealing 4 dresses on matte-black hangers (`GA-01`–`GA-04`).
- **Editorial Archive (`/archive`)**: 20-item catalog filterable by `COLLECTOR`, `ATELIER LOWS`, `TAILORED FOOTWEAR`, and `ATELIER GARMENTS`, sharing the wobble-free vertical `InspectionStage` and simulated allocation HUD.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build the static production export (`./out`):

```bash
npx tsc --noEmit && npm run lint && npm run build
```

---

## Deployment (GitHub Pages via GitHub Actions)

Live site once pushed and enabled on GitHub Pages:
**`https://salman5900.github.io/<repo-name>/`**

1. **CI Quality Gate** (`.github/workflows/ci.yml`): Runs `npm ci`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` on every pull request and push to `main`.
2. **Automated GitHub Pages Deploy** (`.github/workflows/deploy.yml`): Automatically sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>`, builds the static Next.js export (`output: "export"` -> `out/`), adds `out/.nojekyll`, and publishes to the `gh-pages` branch on every push to `main`.
3. In your GitHub repository settings, set **Settings → Pages → Build and deployment → Source** to **Deploy from a branch** → **`gh-pages`** (`/ (root)`).

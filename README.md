# Alfin Jaison · Portfolio

Personal portfolio built with React and Tailwind CSS on the **Aurora design system**: glass surfaces, mouse-tracked `GlowCard`s, an animated aurora backdrop and scroll-triggered motion.

## Run locally

```sh
npm install
npm start        # http://localhost:3000
npm run build    # production build in build/
```

## Editing content

All copy lives in [`src/data/profile.js`](src/data/profile.js): profile, stats, experience, projects, skills, education and awards. Static files live in `public/`: the demo videos in `public/Assets/` and the résumé at `public/Alfin-CV.pdf`. To update your CV, replace that file and push.

## Aurora design system

`src/design-system/`

| Piece | What it does |
|---|---|
| `AuroraBackground` | Fixed, blurred light bands. Animates only `transform`, and stops under reduced motion. |
| `GlassCard` / `.glass` | Translucent `backdrop-blur` surface, with a solid fallback where `backdrop-filter` isn't supported. |
| `GlowCard` | Glass card with a pointer-following spotlight and lit border. Pointer moves are batched into one CSS-variable write per frame, with no React re-renders. Turned off for touch input and reduced motion. |
| `Reveal` | Fade-up on first view through one shared `IntersectionObserver`. Each element is unobserved after it reveals. |
| `useActiveSection` | IntersectionObserver scroll-spy for the nav. |
| `useReducedMotion` | Follows `prefers-reduced-motion` live. The CSS also turns off every animation and transition. |

Performance notes: demo videos load only when you click to play them. The FinSight GIF loads only once it's near the viewport. Nothing listens to scroll events.

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main` and publishes the site with GitHub Pages. This one repo holds the code, the assets and the deploy, so no second repo or access token is needed.

### One-time switch to the root URL

To serve the site at `https://alfinjaison.github.io/`:

1. Rename or archive the old `AlfinJaison.github.io` repo on GitHub, for example to `old-site`. The name has to be free before step 2.
2. Rename this repo to `AlfinJaison.github.io` in **Settings → General**.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Push to `main`, or run the workflow from the **Actions** tab.

The old links keep working: `/Alfin-CV.pdf` and `/Assets/*.mp4` are at the same paths. Other project sites, such as `/rift-duel/`, are served from their own repos and aren't affected.

`"homepage": "."` in `package.json` keeps all paths relative, so the same build also works under a sub-path if the repo keeps a different name.

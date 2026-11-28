# Website Image Assets

All imagery is stored in `src/assets/` and imported through `src/assets/index.ts`, which is consumed solely by `src/data/doctorData.ts`. To swap any image, replace the corresponding `.webp` file in `src/assets/` (keep the same filename) or update its import in `src/assets/index.ts`.

| File | Dimensions | File Size | Used In | Notes |
|---|---|---|---|---|
| `src/assets/hero-bg.webp` | `1920 × 1080` (16:9) | Under 250 KB | Hero section background (`Hero.tsx` via `doctorData.assets.heroBg`) | Quiet specialist urology consultation and ultrasound room photograph in natural daylight. Loaded with `loading="eager"` and `fetchPriority="high"`. |
| `src/assets/doctor-portrait-placeholder.webp` | `800 × 1000` (4:5) | ~9.5 KB | About section portrait frame (`About.tsx` via `doctorData.profile.portrait`) | Minimalist geometric silhouette placeholder. Replace with the doctor's verified studio portrait (`4:5` ratio, `< 150 KB`). Loaded with `loading="lazy"`. |
| `src/assets/dark-band-texture.webp` | `1600 × 900` (16:9) | ~26.2 KB | Dark Consultation Locations section (`Contact.tsx` via `doctorData.assets.darkBandTexture`) | Subtle low-contrast Deep Forest texture. Loaded with `loading="lazy"`. |

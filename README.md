# Indian Urologist Portfolio Website

Static portfolio website built with React 19, TypeScript, Tailwind CSS v4, Lucide React, and Vite, configured for Vercel deployment.

## Development & Build

```bash
npm install
npm run dev
npm run build
```

## How to replace the placeholder details

All text placeholders, schedules, links, and media references are centralized so you do not need to edit component files.

### 1. Replace text & links in `src/data/doctorData.ts`
Update these fields in `doctorData`:
- **`profile`**: `name`, `shortName`, `monogram`, `qualificationsLine`, `registrationNumber`, `heroIntro`, and `trustChips` (replace `[Visiting hospitals – to be added]`).
- **`about`**: `quotePlaceholder`, `quoteAttribution`, and the three `paragraphs`.
- **`specializations.items`**: Confirm which specialties apply (`confirmed: true`) and remove or edit unconfirmed items.
- **`conditionsTreatments.conditions` & `treatmentsCatalog`**: Retain only conditions and care options confirmed by the doctor.
- **`credentials`**: Update `qualifications` (`degree`, `institution`, `year`, `detail`), `experience` (`role`, `hospital`, `period`, `summary`), and `membershipsPlaceholder`.
- **`achievements.items`**: Add genuine awards/publications/conferences, or set `items: []` to hide the section automatically.
- **`consultationLocations`**:
  - Replace each entry in `locations` (`hospitalName`, `areaCity`, `days`, `timings`, `mapsHref`).
  - Update `phoneDisplay` & `phoneHref` (`tel:+91...`), `whatsappDisplay` & `whatsappHref` (`https://wa.me/91...`), and `emailDisplay` & `emailHref` (`mailto:...`).
- **`footer`**: Update `copyrightPlaceholder` (`[Year]`, `[Doctor Name]`).

### 2. Swap image files in `src/assets/`
See [IMAGES.md](./IMAGES.md) for dimensions and targets. Replace the files directly in `src/assets/` keeping the same filenames (or update `src/assets/index.ts`):
- `src/assets/doctor-portrait-placeholder.webp` — replace with the doctor's actual portrait (`4:5` aspect ratio, `< 150 KB`).
- `src/assets/hero-bg.webp` — optional hero background (`1920×1080`, `< 250 KB`).
- `src/assets/dark-band-texture.webp` — optional dark consultation section texture (`< 100 KB`).

### 3. Update SEO & structured metadata
- Update `<title>`, `<meta name="description">`, Open Graph tags, `url`, and JSON-LD `Physician` fields in `index.html`.
- Replace `https://example.com/` in `public/robots.txt` and `public/sitemap.xml` with the live domain.

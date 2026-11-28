import heroBgSrc from './hero-bg.webp';
import heroBgMobileSrc from './hero-bg-mobile.webp';
import doctorPortraitPlaceholderSrc from './doctor-portrait-placeholder.webp';
import darkBandTextureSrc from './dark-band-texture.webp';

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const siteAssets = {
  heroBg: {
    src: heroBgSrc,
    width: 1920,
    height: 1080,
    alt: 'Specialist urology consultation suite with renal CT scan monitor, kidney anatomical model, and ultrasound unit',
  },
  heroBgMobile: {
    src: heroBgMobileSrc,
    width: 1080,
    height: 1920,
    alt: 'Vertical specialist urology consultation suite with coronal CT urogram monitor, renal ultrasound, and kidney-ureter-bladder model',
  },
  doctorPortraitPlaceholder: {
    src: doctorPortraitPlaceholderSrc,
    width: 800,
    height: 1000,
    alt: 'Placeholder portrait frame for Dr. [Doctor Name] — to be replaced with verified photograph',
  },
  darkBandTexture: {
    src: darkBandTextureSrc,
    width: 1600,
    height: 900,
    alt: 'Subtle deep forest background texture with organic curves',
  },
} as const satisfies Record<string, ImageAsset>;

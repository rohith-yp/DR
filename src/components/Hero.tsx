import { ArrowRight, Calendar, CalendarCheck, MapPin, Phone } from 'lucide-react';
import { doctorData } from '../data/doctorData';
import { Reveal } from './Reveal';

const chipIcons = [CalendarCheck, MapPin, Phone] as const;

export function Hero() {
  const { assets, profile } = doctorData;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end lg:items-center bg-deep pt-28 pb-24 sm:pb-24 lg:pt-32 lg:pb-20 overflow-hidden"
    >
      {/* Full-Screen Responsive Background Image (9:16 Portrait on Mobile, 16:9 Wide on Desktop) */}
      <picture className="absolute inset-0 w-full h-full pointer-events-none">
        <source media="(max-width: 1023px)" srcSet={assets.heroBgMobile.src} />
        <img
          src={assets.heroBg.src}
          width={assets.heroBg.width}
          height={assets.heroBg.height}
          alt=""
          aria-hidden="true"
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover object-[35%_top] lg:object-left"
        />
      </picture>

      {/* Directional Overlay Keeping Urology Monitors & Models Clear While Ensuring Text Legibility */}
      <div className="hero-overlay absolute inset-0" aria-hidden="true" />

      <div className="section-container relative z-10 mt-48 sm:mt-64 lg:mt-0">
        <div className="max-w-[27.5rem] flex flex-col items-start">
          <Reveal direction="left" delayMs={0}>
            <p className="section-eyebrow-dark mb-2 sm:mb-3.5">{profile.designation}</p>
            <h1 className="hero-heading text-on-deep mb-2 sm:mb-3.5">{profile.name}</h1>
            <p className="text-[0.9375rem] sm:text-[1.0625rem] font-medium text-warm-light mb-2.5 sm:mb-4">
              {profile.qualificationsLine}
            </p>
          </Reveal>

          <Reveal direction="left" delayMs={90}>
            <p className="text-[0.9375rem] sm:text-[1.03125rem] leading-[1.55] sm:leading-[1.65] text-on-deep/90 max-w-[38ch] mb-4 lg:mb-7">
              {profile.heroIntro}
            </p>
          </Reveal>

          <Reveal direction="left" delayMs={150} className="w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 w-full sm:w-auto mb-4 lg:mb-7">
              <a href="#consultation" className="btn-warm">
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </a>
              <a href="#about" className="btn-ghost-on-dark">
                <span>About the Doctor</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delayMs={210}>
            <ul
              aria-label="Practice highlights"
              className="flex flex-wrap gap-2 m-0 p-0 list-none"
            >
              {profile.trustChips.map((chip, index) => {
                const ChipIcon = chipIcons[index % chipIcons.length];
                return (
                  <li
                    key={chip}
                    className="glass-card-dark inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[0.8125rem] font-normal text-on-deep whitespace-nowrap"
                  >
                    <ChipIcon className="w-3.5 h-3.5 text-warm-light shrink-0" aria-hidden="true" />
                    <span>{chip}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

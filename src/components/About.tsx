import { useEffect, useRef, useState } from 'react';
import { doctorData } from '../data/doctorData';
import { Reveal } from './Reveal';

export function About() {
  const { about, credentials, profile } = doctorData;
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const [timelineActive, setTimelineActive] = useState(false);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimelineActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setTimelineActive(entry.isIntersecting);
      },
      {
        threshold: 0.12,
        rootMargin: '-72px 0px -36px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-alt section-padding overflow-x-clip">
      <div className="section-container">
        {/* Top Row: Doctor Portrait + Biography & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-14 border-b border-border-line">
          <div className="lg:col-span-4">
            <Reveal direction="left">
              <figure className="m-0 bg-page border border-border-line rounded-3xl p-2.5 max-w-[24rem] mx-auto lg:max-w-none">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-warm/45 bg-surface">
                  <img
                    src={profile.portrait.src}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    alt={profile.portrait.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-3 pt-3 pb-1.5 text-center">
                  <span className="block font-serif text-[1.0625rem] font-medium text-ink">
                    {profile.name}
                  </span>
                  <span className="block text-[0.8125rem] text-ink-muted mt-0.5">
                    {profile.portraitPlaceholderHint}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal direction="right">
              <p className="section-eyebrow mb-3">Profile &amp; Credentials</p>
              <h2 className="section-heading mb-6">{about.sectionTitle}</h2>

              <blockquote className="m-0 mb-8 bg-surface border border-border-line border-l-4 border-l-warm rounded-r-2xl p-6 sm:p-7">
                <p className="font-serif text-[1.125rem] sm:text-[1.25rem] leading-[1.6] text-ink mb-3">
                  {about.quotePlaceholder}
                </p>
                <footer className="text-[0.875rem] font-medium text-ink-muted">
                  {about.quoteAttribution}
                </footer>
              </blockquote>
            </Reveal>

            <div className="space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} direction="right" delayMs={index * 70}>
                  <p className="body-text max-w-[62ch] m-0">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Qualifications + Experience Timeline */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <Reveal direction="left">
              <h3 className="subsection-heading text-[1.375rem] mb-2">
                {credentials.qualificationsHeading}
              </h3>
              <p className="secondary-text text-[0.9375rem] mb-6">{credentials.subtitle}</p>
            </Reveal>

            <div className="space-y-4">
              {credentials.qualifications.map((item, idx) => (
                <Reveal key={item.id} direction="left" delayMs={idx * 60}>
                  <article className="bg-surface border border-border-line border-l-4 border-l-warm rounded-xl p-5">
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="font-serif text-[1.0625rem] font-medium text-ink m-0">
                        {item.degree}
                      </h4>
                      <span className="text-[0.8125rem] font-medium text-accent shrink-0 tabular-nums">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-[0.9375rem] font-medium text-ink m-0 mb-1">
                      {item.institution}
                    </p>
                    <p className="secondary-text text-[0.875rem] m-0">{item.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal direction="right">
              <h3 className="subsection-heading text-[1.375rem] mb-2">
                {credentials.experienceHeading}
              </h3>
              <p className="secondary-text text-[0.9375rem] mb-6">
                Hospital roles and clinical training history (to be added).
              </p>
            </Reveal>

            <ol
              ref={timelineRef}
              className="relative flex flex-col gap-8 p-0 m-0 list-none"
            >
              {credentials.experience.map((item, idx) => {
                const isLast = idx === credentials.experience.length - 1;
                const dotDelayMs = idx * 420;
                const lineDelayMs = dotDelayMs + 200;

                return (
                  <li key={item.id} className="relative pl-9 sm:pl-10">
                    {/* Track & Animated Joining Line between consecutive timeline dots */}
                    {!isLast && (
                      <>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[12px] top-[13px] -bottom-[45px] w-[2px] bg-border-line z-0"
                        />
                        <span
                          aria-hidden="true"
                          style={{ transitionDelay: timelineActive ? `${lineDelayMs}ms` : '0ms' }}
                          className={`timeline-line-progress pointer-events-none absolute left-[12px] top-[13px] -bottom-[45px] w-[2px] bg-accent z-0 ${
                            timelineActive ? 'is-active' : ''
                          }`}
                        />
                      </>
                    )}

                    {/* Milestone Dot */}
                    <span
                      style={{ transitionDelay: timelineActive ? `${dotDelayMs}ms` : '0ms' }}
                      className={`timeline-dot absolute left-[6px] top-1.5 z-10 w-3.5 h-3.5 rounded-full bg-accent ring-2 ring-warm ring-offset-2 ring-offset-alt ${
                        timelineActive ? 'is-active' : ''
                      }`}
                      aria-hidden="true"
                    />

                    <Reveal direction="right" delayMs={idx * 120}>
                      <span className="inline-block rounded-md bg-surface border border-border-line px-3 py-1 text-[0.8125rem] font-medium text-accent mb-2">
                        {item.period}
                      </span>
                      <h4 className="font-serif text-[1.0625rem] font-medium text-ink mb-1">
                        {item.role}
                      </h4>
                      <p className="text-[0.9375rem] font-medium text-ink m-0 mb-1">
                        {item.hospital}
                      </p>
                      <p className="secondary-text text-[0.875rem] m-0">{item.summary}</p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

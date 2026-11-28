import { Award } from 'lucide-react';
import { doctorData } from '../data/doctorData';
import { Reveal } from './Reveal';

export function Achievements() {
  const { achievements } = doctorData;

  if (achievements.items.length === 0) {
    return null;
  }

  return (
    <section id="achievements" className="bg-page section-padding overflow-x-clip">
      <div className="section-container">
        <Reveal direction="left">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-12">
            <div>
              <p className="section-eyebrow mb-3">Academic Contributions</p>
              <h2 className="section-heading">{achievements.sectionTitle}</h2>
            </div>
            <p className="secondary-text text-[1rem] max-w-[34rem] lg:text-right">
              {achievements.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {achievements.items.map((item, idx) => (
            <Reveal
              key={item.id}
              direction="right"
              delayMs={idx * 75}
              className="h-full"
            >
              <article className="h-full bg-surface border border-border-line border-t-2 border-t-warm rounded-2xl p-6 sm:p-7 flex flex-col justify-between card-hover-lift">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-accent">
                      <Award className="w-4 h-4 text-warm shrink-0" aria-hidden="true" />
                      <span>{item.category}</span>
                    </span>
                    <span className="text-[0.8125rem] font-medium text-ink-muted tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="subsection-heading mb-2">{item.title}</h3>
                </div>
                <p className="secondary-text m-0">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

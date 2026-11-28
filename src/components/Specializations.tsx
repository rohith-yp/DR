import {
  Activity,
  ClipboardCheck,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { doctorData, type SpecializationIconKey } from '../data/doctorData';
import { Reveal } from './Reveal';

const iconMap: Record<SpecializationIconKey, typeof Stethoscope> = {
  stethoscope: Stethoscope,
  shieldCheck: ShieldCheck,
  activity: Activity,
  heartPulse: HeartPulse,
  microscope: Microscope,
  clipboardCheck: ClipboardCheck,
};

export function Specializations() {
  const { specializations } = doctorData;

  const confirmedItems = specializations.items.filter((item) => item.confirmed);
  const displayedItems =
    confirmedItems.length > 0 ? confirmedItems : specializations.items;

  return (
    <section id="specializations" className="bg-page section-padding overflow-x-clip">
      <div className="section-container">
        <Reveal direction="left">
          <div className="max-w-[44rem] mb-12">
            <p className="section-eyebrow mb-3">Clinical Focus</p>
            <h2 className="section-heading mb-4">{specializations.sectionTitle}</h2>
            <p className="secondary-text text-[1rem] m-0">{specializations.subtitle}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedItems.map((item, idx) => {
            const IconComponent = iconMap[item.icon];
            return (
              <Reveal
                key={item.id}
                direction="right"
                delayMs={(idx % 3) * 70}
                className="h-full"
              >
                <article className="h-full bg-surface border border-border-line rounded-2xl p-6 sm:p-7 flex flex-col items-start card-hover-lift">
                  <div
                    className="w-12 h-12 rounded-xl bg-alt border border-warm/45 text-accent flex items-center justify-center mb-5 shrink-0"
                    aria-hidden="true"
                  >
                    <IconComponent className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <h3 className="subsection-heading mb-2.5">{item.title}</h3>
                  <p className="secondary-text m-0">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

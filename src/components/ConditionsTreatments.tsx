import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  ArrowRight,
  ClipboardList,
  Droplets,
  HeartPulse,
  Info,
  RotateCw,
  Shield,
  Stethoscope,
  UserCheck,
  X,
} from 'lucide-react';
import {
  doctorData,
  type ConditionCategory,
  type ConditionFlipItem,
  type ConditionIconKey,
} from '../data/doctorData';
import { Reveal } from './Reveal';

const conditionIconMap: Record<ConditionIconKey, typeof Stethoscope> = {
  droplets: Droplets,
  shield: Shield,
  activity: Activity,
  heartPulse: HeartPulse,
  stethoscope: Stethoscope,
  clipboardList: ClipboardList,
  userCheck: UserCheck,
};

export function ConditionsTreatments() {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { conditionsTreatments } = doctorData;
  const [selectedCategory, setSelectedCategory] = useState<'All' | ConditionCategory>('All');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [suppressedHoverIds, setSuppressedHoverIds] = useState<Record<string, boolean>>({});
  const [activeCondition, setActiveCondition] = useState<ConditionFlipItem | null>(null);

  const visibleConditions =
    selectedCategory === 'All'
      ? conditionsTreatments.conditions
      : conditionsTreatments.conditions.filter((c) => c.category === selectedCategory);

  const toggleCard = (id: string) => {
    setSuppressedHoverIds((prev) => ({ ...prev, [id]: false }));
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const closeCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: false }));
    setSuppressedHoverIds((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!activeCondition) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCondition(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCondition]);

  const activeTreatments = activeCondition
    ? activeCondition.careOptionIds
        .map((id) => conditionsTreatments.treatmentsCatalog[id])
        .filter(Boolean)
    : [];

  const ActiveIcon = activeCondition
    ? conditionIconMap[activeCondition.icon]
    : Stethoscope;

  return (
    <section id="conditions-treatments" className="bg-alt section-padding overflow-x-clip">
      <div className="section-container">
        <Reveal direction="left">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-9">
            <div className="max-w-[44rem]">
              <p className="section-eyebrow mb-3">Patient Care Guide</p>
              <h2 className="section-heading mb-3">{conditionsTreatments.sectionTitle}</h2>
              <p className="secondary-text text-[1rem] m-0">{conditionsTreatments.subtitle}</p>
            </div>
          </div>

          {/* Segmented Category Filter */}
          <div
            role="group"
            aria-label="Filter conditions by urology area"
            className="inline-flex flex-wrap gap-2 rounded-2xl bg-page border border-border-line p-1.5 mb-10"
          >
            {conditionsTreatments.categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-[0.9375rem] font-medium transition-colors duration-200 cursor-pointer border-0 ${
                    active
                      ? 'bg-accent text-accent-ink'
                      : 'bg-transparent text-ink hover:bg-alt'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 4-Column Desktop / 2-Col Tablet / 1-Col Mobile Flip Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 transition-opacity duration-200">
          {visibleConditions.map((item, idx) => {
            const IconComponent = conditionIconMap[item.icon];
            const isFlipped = Boolean(flippedIds[item.id]);
            const relatedTreatments = item.careOptionIds
              .map((id) => conditionsTreatments.treatmentsCatalog[id])
              .filter(Boolean);

            return (
              <Reveal
                key={item.id}
                direction="right"
                delayMs={(idx % 4) * 55}
              >
                <div className="flip-card-perspective h-[19rem]">
                  <div
                    className="flip-card-trigger relative w-full h-full rounded-2xl"
                    data-flipped={isFlipped ? 'true' : 'false'}
                    data-hover-suppressed={suppressedHoverIds[item.id] ? 'true' : 'false'}
                    onMouseLeave={() => {
                      if (suppressedHoverIds[item.id]) {
                        setSuppressedHoverIds((prev) => ({ ...prev, [item.id]: false }));
                      }
                    }}
                  >
                    {/* Accessible Flip Card Trigger Button */}
                    <button
                      type="button"
                      onClick={() => toggleCard(item.id)}
                      aria-pressed={isFlipped}
                      aria-label={`${item.name} (${item.category}). ${
                        isFlipped
                          ? 'Showing care options. Activate to flip back.'
                          : 'Activate to view care options.'
                      }`}
                      className="absolute inset-0 z-10 w-full h-full bg-transparent border-0 p-0 m-0 cursor-pointer rounded-2xl text-left"
                    >
                      <span className="sr-only">
                        {item.name}: {item.shortDescription}. Care options:{' '}
                        {relatedTreatments.map((t) => t.title).join(', ')}.
                      </span>
                    </button>

                    <div className="flip-card-inner pointer-events-none">
                      {/* Front Face */}
                      <div className="flip-card-face flip-card-front bg-surface border border-border-line rounded-2xl p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span
                              className="w-10 h-10 rounded-xl bg-alt border border-warm/45 text-accent flex items-center justify-center shrink-0"
                              aria-hidden="true"
                            >
                              <IconComponent className="w-5 h-5" />
                            </span>
                            <span className="text-[0.75rem] font-medium uppercase tracking-[0.07em] text-accent">
                              {item.category}
                            </span>
                          </div>
                          <h3 className="font-serif text-[1.2rem] leading-snug font-medium text-ink mb-2">
                            {item.name}
                          </h3>
                          <p className="secondary-text text-[0.9375rem] leading-[1.55] m-0">
                            {item.shortDescription}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-border-line flex items-center justify-between text-[0.8125rem] font-medium text-accent">
                          <span>Tap to see care options</span>
                          <RotateCw className="w-3.5 h-3.5 text-warm" aria-hidden="true" />
                        </div>
                      </div>

                      {/* Back Face with Direct Close Button, View Information & Book */}
                      <div className="flip-card-face flip-card-back bg-deep border border-warm/50 rounded-2xl p-5 flex flex-col justify-between text-on-deep">
                        <div>
                          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-warm/40">
                            <span className="text-[0.75rem] font-medium uppercase tracking-[0.1em] text-warm-light">
                              Care options
                            </span>
                            <button
                              type="button"
                              aria-label={`Close ${item.name} care options`}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.currentTarget.blur();
                                closeCard(item.id);
                              }}
                              className="flip-card-close flip-close-btn relative z-30 inline-flex items-center justify-center w-8 h-8 rounded-lg border border-on-deep/25 bg-on-deep/10 text-on-deep hover:border-warm-light hover:bg-warm-light hover:text-deep transition-all duration-200 cursor-pointer shrink-0"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <ul className="space-y-2 m-0 p-0 list-none">
                            {relatedTreatments.map((treatment) => (
                              <li
                                key={treatment.id}
                                className="text-[0.875rem] leading-[1.4] text-on-deep/95 flex items-start gap-2"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-warm-light mt-1.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{treatment.title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flip-card-actions pt-3 border-t border-warm/30 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCondition(item);
                            }}
                            className="relative z-30 inline-flex items-center gap-1.5 rounded-lg bg-warm-light text-deep px-3 py-1.5 text-[0.8125rem] font-semibold hover:bg-on-deep transition-colors cursor-pointer border-0"
                          >
                            <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>View Information</span>
                          </button>

                          <a
                            href="#consultation"
                            onClick={(e) => e.stopPropagation()}
                            className="relative z-30 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-warm-light hover:text-on-deep transition-colors whitespace-nowrap"
                          >
                            <span>Book</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Centered Zoom-In Condition Information Dialog */}
      {activeCondition &&
        createPortal(
          <div
            id="condition-info-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="condition-modal-title"
            onClick={() => setActiveCondition(null)}
            className="zoom-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="zoom-modal-card w-full max-w-[46rem] max-h-[90vh] overflow-y-auto bg-surface border border-warm rounded-3xl p-6 sm:p-9 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-border-line">
                <div className="flex items-start gap-4">
                  <span
                    className="w-12 h-12 rounded-xl bg-alt border border-warm/45 text-accent flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    <ActiveIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="section-eyebrow mb-1.5">
                      {activeCondition.category} | Care Information
                    </p>
                    <h3
                      id="condition-modal-title"
                      className="subsection-heading text-[1.5rem] sm:text-[1.75rem] text-ink m-0"
                    >
                      {activeCondition.name}
                    </h3>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveCondition(null)}
                  aria-label="Close condition information"
                  className="w-11 h-11 rounded-xl border border-border-line bg-alt text-ink hover:border-warm flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="body-text mb-6">
                {activeCondition.shortDescription} Evaluation and treatment options depend on test reports and examination, confirmed during consultation.
              </p>

              <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-accent mb-3">
                Related Care Options (Confirmed by Doctor)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                {activeTreatments.map((treatment) => (
                  <div
                    key={treatment.id}
                    className="bg-alt border border-border-line rounded-xl p-4"
                  >
                    <h4 className="font-serif text-[1.0625rem] font-medium text-ink mb-1">
                      {treatment.title}
                    </h4>
                    <p className="secondary-text text-[0.9rem] m-0">{treatment.summary}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveCondition(null)}
                  className="min-h-[44px] px-4 py-2 rounded-lg border border-border-line bg-alt text-ink text-[0.9375rem] font-medium hover:border-warm cursor-pointer"
                >
                  Close
                </button>

                <a
                  href="#consultation"
                  onClick={() => setActiveCondition(null)}
                  className="btn-primary"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

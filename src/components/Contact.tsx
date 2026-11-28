import {
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { doctorData } from '../data/doctorData';
import { Reveal } from './Reveal';

export function Contact() {
  const { assets, consultationLocations } = doctorData;

  return (
    <section
      id="consultation"
      className="relative bg-deep text-on-deep section-padding overflow-hidden"
    >
      <img
        src={assets.darkBandTexture.src}
        width={assets.darkBandTexture.width}
        height={assets.darkBandTexture.height}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />

      <div className="section-container relative z-10">
        <Reveal direction="left">
          <div className="max-w-[44rem] mb-12">
            <p className="section-eyebrow-dark mb-3">Visiting Hospitals</p>
            <h2 className="section-heading text-on-deep mb-4">
              {consultationLocations.sectionTitle}
            </h2>
            <p className="text-[1rem] leading-[1.65] text-on-deep/85 m-0">
              {consultationLocations.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Visiting / Consulting Hospital Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {consultationLocations.locations.map((loc, idx) => (
              <Reveal key={loc.id} direction="left" delayMs={idx * 70}>
                <article className="bg-surface border border-border-line rounded-2xl p-6 text-ink flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-accent">
                      <Building2 className="w-4 h-4 text-warm shrink-0" aria-hidden="true" />
                      <span className="text-[0.75rem] font-medium uppercase tracking-[0.08em]">
                        Visiting Hospital
                      </span>
                    </div>
                    <h3 className="subsection-heading text-ink m-0">{loc.hospitalName}</h3>
                    <p className="secondary-text text-[0.9375rem] flex items-center gap-1.5 m-0">
                      <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>{loc.areaCity}</span>
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-[0.875rem] text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                        <span>{loc.days}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                        <span>{loc.timings}</span>
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <a
                      href={loc.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-accent text-accent text-[0.875rem] font-medium hover:bg-alt transition-colors whitespace-nowrap"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Right 5 Cols: Book a Consultation */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <div className="bg-on-deep/8 border border-warm/45 rounded-2xl p-7 sm:p-9">
                <p className="section-eyebrow-dark mb-3">Appointments</p>
                <h3 className="font-serif text-[1.625rem] sm:text-[1.875rem] leading-tight font-medium text-on-deep mb-3">
                  {consultationLocations.bookingHeading}
                </h3>
                <p className="text-[1rem] leading-[1.65] text-on-deep/90 mb-7">
                  {consultationLocations.bookingSubtext}
                </p>

                <div className="space-y-3.5 mb-7">
                  <a
                    href={consultationLocations.phoneHref}
                    className="btn-warm w-full justify-center text-[1rem]"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call Now ({consultationLocations.phoneDisplay})</span>
                  </a>

                  <a
                    href={consultationLocations.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-on-dark w-full justify-center text-[1rem]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-warm-light" aria-hidden="true" />
                    <span>WhatsApp ({consultationLocations.whatsappDisplay})</span>
                  </a>
                </div>

                <div className="pt-5 border-t border-warm/30 mb-6">
                  <p className="text-[0.75rem] font-medium uppercase tracking-[0.08em] text-warm-light mb-1.5">
                    Email Enquiry
                  </p>
                  <a
                    href={consultationLocations.emailHref}
                    className="inline-flex items-center gap-2 text-[0.96875rem] text-on-deep hover:text-warm-light transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-warm-light shrink-0" aria-hidden="true" />
                    <span>{consultationLocations.emailDisplay}</span>
                  </a>
                </div>

                <p className="rounded-xl bg-deep/75 border border-on-deep/20 px-4 py-3 text-[0.9rem] leading-relaxed text-on-deep/95 m-0">
                  {consultationLocations.reportNote}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

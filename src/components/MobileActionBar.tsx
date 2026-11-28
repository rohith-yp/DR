import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { doctorData } from '../data/doctorData';

export function MobileActionBar() {
  const { consultationLocations } = doctorData;

  return (
    <div
      role="region"
      aria-label="Quick consultation actions"
      className="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl glass-mobile-bar p-2"
    >
      <div className="flex items-center gap-2 max-w-[34rem] mx-auto">
        <a
          href={consultationLocations.phoneHref}
          className="btn-primary flex-1 min-h-[48px] py-2.5 px-3 text-[0.9375rem] rounded-xl"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={consultationLocations.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] py-2.5 px-3 rounded-xl bg-surface border border-accent text-accent text-[0.9375rem] font-medium hover:bg-alt transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-surface border border-border-line text-ink hover:bg-alt transition-colors shrink-0"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

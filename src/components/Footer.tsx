import { ArrowUp } from 'lucide-react';
import { doctorData } from '../data/doctorData';

export function Footer() {
  const { profile, navigation, footer } = doctorData;

  return (
    <footer className="bg-deep text-on-deep border-t border-warm/20 pt-10 pb-24 lg:py-10">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-on-deep/12">
          {/* Compact Brand Mark */}
          <div className="flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-xl bg-on-deep/10 border border-warm-light/35 flex items-center justify-center font-serif text-sm font-medium text-warm-light shrink-0"
              aria-hidden="true"
            >
              {profile.monogram}
            </span>
            <div>
              <p className="font-serif text-[1.125rem] font-medium text-on-deep m-0 leading-tight">
                {profile.name}
              </p>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-warm-light m-0 mt-0.5">
                {profile.designation}
              </p>
            </div>
          </div>

          {/* Concise Section Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#home"
              className="text-[0.875rem] text-on-deep/85 hover:text-warm-light transition-colors no-underline"
            >
              Home
            </a>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.875rem] text-on-deep/85 hover:text-warm-light transition-colors no-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <a
            href="#home"
            className="hidden lg:inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg border border-warm/35 text-[0.8125rem] font-medium text-warm-light hover:bg-on-deep/10 transition-colors shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>

        {/* Clean Single-Line Copyright */}
        <div className="pt-6 text-[0.8125rem] text-on-deep/70">
          <p className="m-0">{footer.copyrightPlaceholder}</p>
        </div>
      </div>
    </footer>
  );
}

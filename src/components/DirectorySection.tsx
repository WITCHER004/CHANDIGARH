import { ArrowUpRight, Globe, PhoneCall } from 'lucide-react';
import { VISITOR_LINKS_SECTION } from '../data/guideContent.ts';

export function DirectorySection() {
  return (
    <section
      id={VISITOR_LINKS_SECTION.id}
      aria-labelledby="links-heading"
      className="section-anchor pt-8 pb-4 sm:pt-10"
    >
      <div className="border-b border-[#D8D2C7] pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="links-heading"
            className="font-serif text-[1.45rem] font-semibold tracking-[-0.01em] text-[#1B4332] sm:text-[1.75rem]"
          >
            {VISITOR_LINKS_SECTION.heading}
          </h2>
          <span className="tabular-nums rounded-full border border-[#E5E0D8] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4A5056]">
            {VISITOR_LINKS_SECTION.items.length}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <a
          href={VISITOR_LINKS_SECTION.helplineHref}
          className="group flex flex-col gap-3.5 rounded-xl bg-[#1B4332] p-4 text-white shadow-sm transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C86D51] text-white">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-[0.95rem] font-medium leading-relaxed text-white sm:text-base">
              {VISITOR_LINKS_SECTION.helplineText}
            </p>
          </div>
          <span className="inline-flex min-h-[40px] shrink-0 items-center justify-center self-start rounded-lg border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors duration-150 group-hover:bg-white group-hover:text-[#1B4332] sm:self-center">
            1800 180 2116
          </span>
        </a>

        <div className="overflow-hidden rounded-xl border border-[#E5E0D8] bg-white divide-y divide-[#ECE7DF]">
          {VISITOR_LINKS_SECTION.items.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[54px] items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-[#F7FAF8] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B4332] sm:px-5"
            >
              <div className="flex min-w-0 items-start gap-3 sm:items-center">
                <Globe
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C86D51] sm:mt-0"
                  aria-hidden="true"
                />
                <span className="text-[0.9375rem] font-medium leading-snug text-[#1A1D1F] group-hover:text-[#1B4332]">
                  {link.label}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="hidden rounded-md border border-[#E5E0D8] bg-[#FAF8F5] px-2 py-0.5 text-xs font-medium text-[#4A5056] sm:inline-block">
                  {link.domain}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#1B4332] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

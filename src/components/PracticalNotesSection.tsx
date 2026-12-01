import { CheckSquare } from 'lucide-react';
import { PRACTICAL_NOTES_SECTION } from '../data/guideContent.ts';

export function PracticalNotesSection() {
  return (
    <section
      id={PRACTICAL_NOTES_SECTION.id}
      aria-labelledby="notes-heading"
      className="section-anchor pt-8 pb-10 sm:pt-10 sm:pb-14"
    >
      <div className="border-b border-[#D8D2C7] pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="notes-heading"
            className="font-serif text-[1.45rem] font-semibold tracking-[-0.01em] text-[#1B4332] sm:text-[1.75rem]"
          >
            {PRACTICAL_NOTES_SECTION.heading}
          </h2>
          <span className="tabular-nums rounded-full border border-[#E5E0D8] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4A5056]">
            {PRACTICAL_NOTES_SECTION.notes.length}
          </span>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-[#D8D2C7] border-t-[3px] border-t-[#1B4332] bg-white p-4 shadow-[0_2px_10px_rgba(26,29,31,0.03)] sm:p-6">
        <ul className="divide-y divide-[#EFEBE3]">
          {PRACTICAL_NOTES_SECTION.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-3 py-3.5 first:pt-1 last:pb-1"
            >
              <CheckSquare
                className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1B4332]"
                aria-hidden="true"
              />
              <span className="text-[0.9375rem] leading-[1.64] text-[#1A1D1F]">
                {note}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="mt-8 border-t border-[#D8D2C7] pt-5 text-center sm:text-left">
        <p className="text-xs leading-relaxed font-medium text-[#4A5056] sm:text-[0.8125rem]">
          {PRACTICAL_NOTES_SECTION.footerDisclaimer}
        </p>
      </footer>
    </section>
  );
}

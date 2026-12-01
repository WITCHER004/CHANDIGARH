import type { ReactNode } from 'react';
import type { GuideItem } from '../data/guideContent.ts';
import { GuideCard } from './GuideCard.tsx';

interface GuideSectionProps {
  id: string;
  heading: string;
  subIntro?: string;
  footerNote?: string;
  items: readonly GuideItem[];
  totalCount: number;
  filterControls?: ReactNode;
  isFiltered: boolean;
  onResetFilters: () => void;
}

export function GuideSection({
  id,
  heading,
  subIntro,
  footerNote,
  items,
  totalCount,
  filterControls,
  isFiltered,
  onResetFilters,
}: GuideSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="section-anchor pt-8 pb-4 sm:pt-10"
    >
      <div className="border-b border-[#D8D2C7] pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id={`${id}-heading`}
            className="font-serif text-[1.45rem] font-semibold tracking-[-0.01em] text-[#1B4332] sm:text-[1.75rem]"
          >
            {heading}
          </h2>
          <span className="tabular-nums rounded-full border border-[#E5E0D8] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4A5056]">
            {isFiltered ? `${items.length} of ${totalCount}` : `${totalCount}`}
          </span>
        </div>

        {subIntro && (
          <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-[#3E444A]">
            {subIntro}
          </p>
        )}

        {filterControls && <div className="mt-3.5">{filterControls}</div>}
      </div>

      {items.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {items.map((item) => (
            <GuideCard key={`${id}-${item.number}`} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed border-[#D6CFC3] bg-white/75 p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[#4A5056]">
            No entries in this section match the active filter.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-[#1B4332]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors duration-150 hover:bg-[#1B4332] hover:text-white"
          >
            Show all entries
          </button>
        </div>
      )}

      {footerNote && (
        <aside className="mt-5 rounded-xl border border-[#E5E0D8] bg-[#F3EFE7] px-4 py-3.5 sm:px-5">
          <p className="text-[0.9rem] leading-[1.6] text-[#2C3135]">
            {footerNote}
          </p>
        </aside>
      )}
    </section>
  );
}

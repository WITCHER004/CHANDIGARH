import { Search, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CATEGORY_TABS } from '../data/guideContent.ts';

interface StickyNavAndSearchProps {
  activeSectionId: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectSection: (sectionId: string) => void;
  totalFilteredCount: number;
  isSearchActive: boolean;
}

export function StickyNavAndSearch({
  activeSectionId,
  searchQuery,
  onSearchChange,
  onSelectSection,
  totalFilteredCount,
  isSearchActive,
}: StickyNavAndSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="sticky top-0 z-30 border-y border-[#E5E0D8] bg-[#FAF8F5]/95 shadow-[0_2px_12px_-6px_rgba(26,29,31,0.08)] backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 py-2.5 sm:px-6">
        <nav
          aria-label="Guide sections"
          className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-2"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeSectionId === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelectSection(tab.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:text-[0.8125rem] ${
                  isActive
                    ? 'bg-[#1B4332] text-white shadow-xs'
                    : 'border border-[#E5E0D8] bg-white text-[#1A1D1F] hover:border-[#1B4332]/40 hover:bg-[#F3EFE7]'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5B6166] sm:left-3.5"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && searchQuery) {
                  onSearchChange('');
                }
              }}
              aria-label="Filter by place, sector, sport, or distance"
              placeholder="Filter by place, sector, sport, or distance..."
              className="min-h-[44px] w-full rounded-lg border border-[#D8D2C7] bg-white pr-10 pl-9 text-base text-[#1A1D1F] placeholder:text-[13px] placeholder:text-[#666D73] transition-colors duration-150 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none sm:min-h-[40px] sm:pr-11 sm:pl-10 sm:text-sm sm:placeholder:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search filter"
                className="absolute top-1/2 right-1 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md text-[#5B6166] transition-colors duration-150 hover:bg-[#F3EFE7] hover:text-[#1A1D1F] focus-visible:outline-2 focus-visible:outline-[#1B4332]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {isSearchActive && (
            <div className="flex shrink-0 items-center justify-between gap-3 px-0.5 text-xs text-[#4A5056] sm:justify-end">
              <span className="tabular-nums font-medium">
                {totalFilteredCount}{' '}
                {totalFilteredCount === 1 ? 'entry matched' : 'entries matched'}
              </span>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="font-semibold text-[#1B4332] underline underline-offset-2 hover:text-[#143326]"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

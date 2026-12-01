import { useEffect, useMemo, useState } from 'react';
import { DirectorySection } from './components/DirectorySection.tsx';
import { GuideSection } from './components/GuideSection.tsx';
import { Masthead } from './components/Masthead.tsx';
import { PracticalNotesSection } from './components/PracticalNotesSection.tsx';
import { StickyNavAndSearch } from './components/StickyNavAndSearch.tsx';
import { UtilityBar } from './components/UtilityBar.tsx';
import {
  CATEGORY_TABS,
  GETAWAYS_SECTION,
  PLACES_SECTION,
  SPORTS_SECTION,
  type DistanceCategory,
  type GuideItem,
} from './data/guideContent.ts';
import { useServiceWorkerStatus } from './hooks/useServiceWorkerStatus.ts';

type DistanceFilter = 'all' | DistanceCategory;

const DISTANCE_FILTERS: readonly { id: DistanceFilter; label: string }[] = [
  { id: 'all', label: 'All (10)' },
  { id: 'under-50', label: 'Under 50 km (Day Trips)' },
  { id: 'over-100', label: '100+ km (Hill & Pilgrimage Trips)' },
] as const;

function matchesQuery(item: GuideItem, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const locationText = item.mapLocations
    .map((loc) => `${loc.label} ${loc.lat.toFixed(4)} ${loc.lng.toFixed(4)}`)
    .join(' ');
  const haystack = `${item.number}. ${item.title} ${item.meta} ${item.description} ${locationText}`.toLowerCase();
  return haystack.includes(normalizedQuery);
}

export function App() {
  const offlineStatus = useServiceWorkerStatus();
  const [searchQuery, setSearchQuery] = useState('');
  const [distanceFilter, setDistanceFilter] = useState<DistanceFilter>('all');
  const [activeSectionId, setActiveSectionId] = useState<string>('places');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearchActive = normalizedQuery.length > 0;

  const filteredPlaces = useMemo(
    () => PLACES_SECTION.items.filter((item) => matchesQuery(item, normalizedQuery)),
    [normalizedQuery],
  );

  const filteredSports = useMemo(
    () => SPORTS_SECTION.items.filter((item) => matchesQuery(item, normalizedQuery)),
    [normalizedQuery],
  );

  const filteredGetaways = useMemo(
    () =>
      GETAWAYS_SECTION.items.filter((item) => {
        if (distanceFilter !== 'all' && item.distanceCategory !== distanceFilter) {
          return false;
        }
        return matchesQuery(item, normalizedQuery);
      }),
    [distanceFilter, normalizedQuery],
  );

  const totalFilteredCount =
    filteredPlaces.length + filteredSports.length + filteredGetaways.length;

  useEffect(() => {
    const sectionIds = CATEGORY_TABS.map((tab) => tab.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        const topMost = visible[0];
        if (topMost?.target.id) {
          setActiveSectionId(topMost.target.id);
        }
      },
      {
        rootMargin: '-22% 0px -65% 0px',
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const handleSelectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResetAll = () => {
    setSearchQuery('');
    setDistanceFilter('all');
  };

  const getawayFilterControls = (
    <div
      role="group"
      aria-label="Filter nearby destinations by approximate distance"
      className="flex flex-wrap gap-2"
    >
      {DISTANCE_FILTERS.map((filter) => {
        const active = distanceFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => setDistanceFilter(filter.id)}
            aria-pressed={active}
            className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
              active
                ? 'bg-[#1B4332] text-white shadow-xs'
                : 'border border-[#D6CFC3] bg-white text-[#1A1D1F] hover:border-[#1B4332]/40 hover:bg-[#F3EFE7]'
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1D1F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1B4332] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to visitor guide content
      </a>

      <UtilityBar offlineStatus={offlineStatus} />
      <Masthead />

      <StickyNavAndSearch
        activeSectionId={activeSectionId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectSection={handleSelectSection}
        totalFilteredCount={totalFilteredCount}
        isSearchActive={isSearchActive}
      />

      <main id="main-content" className="mx-auto max-w-5xl px-4 sm:px-6">
        <GuideSection
          id={PLACES_SECTION.id}
          heading={PLACES_SECTION.heading}
          items={filteredPlaces}
          totalCount={PLACES_SECTION.items.length}
          isFiltered={isSearchActive}
          onResetFilters={handleResetAll}
        />

        <GuideSection
          id={SPORTS_SECTION.id}
          heading={SPORTS_SECTION.heading}
          subIntro={SPORTS_SECTION.subIntro}
          footerNote={SPORTS_SECTION.footerNote}
          items={filteredSports}
          totalCount={SPORTS_SECTION.items.length}
          isFiltered={isSearchActive}
          onResetFilters={handleResetAll}
        />

        <GuideSection
          id={GETAWAYS_SECTION.id}
          heading={GETAWAYS_SECTION.heading}
          subIntro={GETAWAYS_SECTION.subIntro}
          items={filteredGetaways}
          totalCount={GETAWAYS_SECTION.items.length}
          filterControls={getawayFilterControls}
          isFiltered={isSearchActive || distanceFilter !== 'all'}
          onResetFilters={handleResetAll}
        />

        <DirectorySection />
        <PracticalNotesSection />
      </main>
    </div>
  );
}

export default App;

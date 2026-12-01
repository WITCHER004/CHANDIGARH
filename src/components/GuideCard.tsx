import { ArrowUpRight, ExternalLink, MapPin } from 'lucide-react';
import {
  buildMapUrl,
  formatCoordinates,
  type GuideItem,
} from '../data/guideContent.ts';

interface GuideCardProps {
  item: GuideItem;
}

export function GuideCard({ item }: GuideCardProps) {
  const hasMultipleLocations = item.mapLocations.length > 1;

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E0D8] bg-white p-4 shadow-[0_1px_3px_rgba(26,29,31,0.03)] transition-[border-color,box-shadow] duration-150 hover:border-[#1B4332]/40 hover:shadow-[0_6px_22px_-8px_rgba(27,67,50,0.12)] sm:p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="flex min-w-[min(100%,11rem)] flex-1 items-baseline gap-2.5">
            <span className="tabular-nums inline-flex h-7 min-w-[1.75rem] shrink-0 items-center justify-center rounded-md bg-[#F3EFE7] px-1.5 text-xs font-bold text-[#1B4332] ring-1 ring-[#1B4332]/15">
              {item.number}.
            </span>
            <h3 className="min-w-0 text-[1.0625rem] font-semibold leading-snug text-[#1A1D1F]">
              {item.title}
            </h3>
          </div>

          <span className="inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-full border border-[#C86D51]/40 bg-[#FDF3EF] px-2.5 py-1 text-xs font-semibold leading-snug text-[#8F3F27]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C86D51]"
              aria-hidden="true"
            />
            <span>{item.meta}</span>
          </span>
        </div>

        <p className="mt-3 text-[0.9375rem] leading-[1.62] text-[#2F353A]">
          {item.description}
        </p>
      </div>

      <div className="mt-4 space-y-2 border-t border-[#F0ECE4] pt-3.5">
        <div
          className="space-y-1.5"
          aria-label={`Exact map locations for ${item.title}`}
        >
          {item.mapLocations.map((loc) => {
            const coords = formatCoordinates(loc.lat, loc.lng);
            const mapUrl = buildMapUrl(loc.lat, loc.lng);
            return (
              <a
                key={`${loc.label}-${coords}`}
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open exact map location for ${loc.label} (${coords})`}
                className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg border border-[#E5E0D8] bg-[#FAF8F5] px-3 py-2 text-xs transition-[background-color,border-color] duration-150 hover:border-[#C86D51]/55 hover:bg-[#FDF3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#C86D51]"
                    aria-hidden="true"
                  />
                  <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    {hasMultipleLocations && (
                      <span className="font-semibold text-[#1A1D1F]">
                        {loc.label}
                      </span>
                    )}
                    <span className="tabular-nums font-semibold text-[#1A1D1F]">
                      {hasMultipleLocations ? `(${coords})` : coords}
                    </span>
                    {!hasMultipleLocations && (
                      <span className="text-[#4A5056]">· {loc.label}</span>
                    )}
                  </span>
                </span>

                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#8F3F27]">
                  <span>Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

        <a
          href={item.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#1B4332]/20 bg-[#F7FAF8] px-3.5 py-2 text-[0.8125rem] font-semibold text-[#1B4332] transition-[background-color,color,border-color] duration-150 hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        >
          <span>{item.linkLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

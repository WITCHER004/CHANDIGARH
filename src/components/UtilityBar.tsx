import { CheckCircle2, Compass, Loader2 } from 'lucide-react';
import type { OfflineStatus } from '../hooks/useServiceWorkerStatus.ts';

interface UtilityBarProps {
  offlineStatus: OfflineStatus;
}

export function UtilityBar({ offlineStatus }: UtilityBarProps) {
  return (
    <div className="border-b border-[#E5E0D8] bg-[#F3EFE7]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 text-[11px] sm:gap-3 sm:px-6 sm:text-xs">
        <a
          href="#top"
          className="inline-flex min-h-[28px] min-w-0 items-center gap-1.5 font-medium text-[#1B4332] transition-colors duration-150 hover:text-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:gap-2"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-[#C86D51]" aria-hidden="true" />
          <span className="tracking-wide uppercase">
            City Beautiful<span className="hidden sm:inline"> · Visitor Reference</span>
          </span>
        </a>

        <div className="flex shrink-0 items-center">
          {offlineStatus === 'ready' && (
            <span
              data-testid="offline-status-badge"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1B4332]/20 bg-[#1B4332]/10 px-2.5 py-0.5 font-semibold whitespace-nowrap text-[#1B4332]"
              aria-live="polite"
            >
              <CheckCircle2
                className="h-3.5 w-3.5 shrink-0 text-[#1B4332]"
                aria-hidden="true"
              />
              <span>Offline Ready</span>
            </span>
          )}

          {offlineStatus === 'caching' && (
            <span
              data-testid="offline-status-badge"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C86D51]/30 bg-[#FDF3EF] px-2.5 py-0.5 font-medium whitespace-nowrap text-[#8F3F27]"
              aria-live="polite"
            >
              <Loader2
                className="h-3 w-3 shrink-0 animate-spin"
                aria-hidden="true"
              />
              <span>Caching offline</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

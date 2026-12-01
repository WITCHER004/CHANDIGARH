import { GUIDE_HEADER } from '../data/guideContent.ts';

function OpenHandEmblem() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 shrink-0 sm:h-20 sm:w-20"
    >
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="16"
        fill="#FFFFFF"
        stroke="#E5E0D8"
        strokeWidth="1.5"
      />
      <path
        d="M24 94H96"
        stroke="#C86D51"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M60 94V68"
        stroke="#1B4332"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M60 68C47 68 37 60 34 49C32 42 35 36 39 35C43 34 46 39 47 45L49 29C50 24 54 24 55 28L58 43L62 24C63 19 68 20 68 25L69 43L75 29C77 25 82 27 81 31L76 49C81 44 87 44 88 49C90 54 85 63 72 67C68 68 64 68 60 68Z"
        fill="#1B4332"
      />
      <path
        d="M44 82H76"
        stroke="#1B4332"
        strokeOpacity="0.35"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Masthead() {
  return (
    <header
      id="top"
      className="mx-auto max-w-5xl px-4 pt-6 pb-6 sm:px-6 sm:pt-10 sm:pb-8"
    >
      <div className="border-t-[3px] border-[#1B4332] pt-5 sm:pt-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C86D51]/35 bg-[#FDF3EF] px-3 py-1 text-xs font-semibold tracking-wide text-[#8F3F27]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#C86D51]"
                aria-hidden="true"
              />
              <span>{GUIDE_HEADER.tagline}</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-bold tracking-[-0.02em] text-[#1B4332] sm:text-5xl">
              {GUIDE_HEADER.title}
            </h1>

            <p className="mt-1.5 font-serif text-xl font-medium text-[#1A1D1F] sm:text-2xl">
              {GUIDE_HEADER.subtitle}
            </p>
          </div>

          <div className="hidden sm:block">
            <OpenHandEmblem />
          </div>
        </div>

        <div className="mt-5 border-t border-[#E5E0D8] pt-4">
          <p className="max-w-3xl text-[0.975rem] leading-[1.68] text-[#2C3135] sm:text-[1.035rem]">
            {GUIDE_HEADER.intro}
          </p>
        </div>
      </div>
    </header>
  );
}

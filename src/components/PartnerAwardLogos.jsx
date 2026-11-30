export function AdobePartnerLogo() {
  return (
    <div className="flex flex-col items-center text-center">
      <svg className="h-7 w-7" viewBox="0 0 32 32" fill="none" aria-label="Adobe">
        <path d="M19.8 4H28v24L19.8 4z" fill="#FA0F00" />
        <path d="M12.2 4H4v24L12.2 4z" fill="#FA0F00" />
        <path d="M16 12.8L21.3 28h-3.6l-1.6-4.8h-3.9L16 12.8z" fill="#FA0F00" />
      </svg>
      <div className="mt-1.5 text-[11px] font-bold leading-none text-[#131314]">
        Adobe
      </div>
      <div className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-wider text-[#5f6368]">
        Solution Partner
      </div>
    </div>
  )
}

export function GoogleAgencyLogo() {
  return (
    <div className="flex flex-col items-center text-center">
      <svg className="h-12 w-12" viewBox="0 0 48 52" fill="none" aria-label="Google Agency Program">
        <path
          d="M24 2L45 14V38L24 50L3 38V14L24 2Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />
        <path d="M24 38L45 26V38L24 50L3 38V26L24 38Z" fill="#4285F4" fillOpacity="0.14" />
        <path d="M21 15.5l7.5 4.3-7.5 4.3v-8.6z" fill="#4285F4" />
        <path d="M21 15.5l4.2 2.4-4.2 2.4v-4.8z" fill="#34A853" />
        <path d="M21 20.3l4.2 2.4-4.2 2.4v-4.8z" fill="#FBBC05" />
        <text
          x="24"
          y="33.5"
          textAnchor="middle"
          fill="#1F2937"
          fontSize="4.6"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
        >
          Agency Program
        </text>
        <text
          x="24"
          y="41.5"
          textAnchor="middle"
          fill="#2563EB"
          fontSize="4"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          Certified Agency
        </text>
      </svg>
    </div>
  )
}

export function MicrosoftPartnerLogo() {
  return (
    <div className="flex flex-col items-center text-center">
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-label="Microsoft">
        <rect x="1" y="1" width="10" height="10" fill="#F25022" />
        <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
        <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
        <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
      </svg>
      <div className="mt-1.5 text-[11.5px] font-semibold leading-none text-[#131314]">
        Microsoft
      </div>
      <div className="mt-0.5 text-[7.5px] font-semibold uppercase tracking-wide text-[#5f6368]">
        Certified Partner
      </div>
    </div>
  )
}

export function AwsPartnerLogo() {
  return (
    <div className="flex flex-col items-center text-center">
      <svg className="h-7 w-16" viewBox="0 0 68 28" fill="none" aria-label="Amazon Web Services">
        <text
          x="34"
          y="10"
          textAnchor="middle"
          fill="#232F3E"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          amazon
        </text>
        <text
          x="34"
          y="18.5"
          textAnchor="middle"
          fill="#232F3E"
          fontSize="6.5"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          web services
        </text>
        <path
          d="M16 21.5c9.5 4.5 26.5 4.5 36 0"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M49 19.5l4.2 1.4-2 3.6"
          stroke="#FF9900"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-0.5 text-[8.5px] font-semibold text-[#5f6368]">
        Partner Network
      </div>
    </div>
  )
}

export function GoodFirmsAwardBadge() {
  return (
    <svg className="h-14 w-14" viewBox="0 0 56 56" fill="none" aria-label="GoodFirms Top Developers">
      <circle cx="28" cy="28" r="24" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
      <circle cx="28" cy="28" r="19" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1" />
      <rect x="22" y="13" width="12" height="12" rx="2" fill="#2563EB" />
      <path d="M25.5 22v-6h5v1.6h-3v1.1h2.5v1.5h-2.5V22h-2z" fill="#FFFFFF" />
      <rect x="10" y="27" width="36" height="9" rx="2" fill="#2563EB" />
      <text
        x="28"
        y="33"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        GoodFirms
      </text>
      <text
        x="28"
        y="42"
        textAnchor="middle"
        fill="#1E3A8A"
        fontSize="4.2"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        TOP DEVELOPERS
      </text>
    </svg>
  )
}

export function TechReviewerAwardBadge() {
  return (
    <svg className="h-14 w-14" viewBox="0 0 56 56" fill="none" aria-label="TechReviewer Top App Development Companies 2026">
      <path
        d="M12 6h32v34L28 50 12 40V6z"
        fill="#FFFFFF"
        stroke="#B91C1C"
        strokeWidth="2"
      />
      <path d="M16 10h24v27l-12 7.5L16 37V10z" fill="#FEF2F2" />
      <path d="M28 12l1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5L28 12z" fill="#DC2626" />
      <text
        x="28"
        y="29"
        textAnchor="middle"
        fill="#111827"
        fontSize="5.4"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        TOP APP
      </text>
      <text
        x="28"
        y="35"
        textAnchor="middle"
        fill="#4B5563"
        fontSize="4.2"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
      >
        COMPANIES
      </text>
      <text
        x="28"
        y="41.5"
        textAnchor="middle"
        fill="#DC2626"
        fontSize="4.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        2026
      </text>
    </svg>
  )
}

export function ClutchAwardBadge() {
  return (
    <svg className="h-14 w-14" viewBox="0 0 56 56" fill="none" aria-label="Clutch Top Mobile App Developers">
      <path
        d="M28 4L49 16V40L28 52L7 40V16L28 4Z"
        fill="#1E293B"
        stroke="#475569"
        strokeWidth="1.8"
      />
      <path
        d="M28 8L45 18V38L28 48L11 38V18L28 8Z"
        fill="#0F172A"
        stroke="#94A3B8"
        strokeWidth="0.8"
      />
      <text
        x="28"
        y="19"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="4.2"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        TOP MOBILE APP
      </text>
      <rect x="13" y="22.5" width="30" height="11" rx="2" fill="#334155" />
      <text
        x="28"
        y="30"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="7.2"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        Clutch
      </text>
      <text
        x="28"
        y="40.5"
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="4.2"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        DEVELOPERS
      </text>
    </svg>
  )
}

export function TopAgencyAwardBadge() {
  return (
    <svg className="h-14 w-14" viewBox="0 0 56 56" fill="none" aria-label="Top Software Development Agency">
      <path
        d="M28 4L48 15.5V40.5L28 52L8 40.5V15.5L28 4Z"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <path d="M28 11l2.8 5.2L28 20l-2.8-3.8L28 11z" fill="#06B6D4" />
      <text
        x="28"
        y="27"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        TOP SOFTWARE
      </text>
      <text
        x="28"
        y="33"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="4.4"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        DEVELOPMENT
      </text>
      <rect x="14" y="36" width="28" height="6.5" rx="1.5" fill="#0F172A" />
      <text
        x="28"
        y="40.8"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="3.8"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        GLOBAL 2026
      </text>
    </svg>
  )
}

export function ClutchReviewMark() {
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-label="Clutch">
      <path
        d="M19.8 20.3A8.5 8.5 0 1119.8 7.7"
        stroke="#1F2937"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="14" r="2.6" fill="#EF4444" />
    </svg>
  )
}

export function GoodFirmsReviewMark() {
  return (
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 28 28" fill="none" aria-label="GoodFirms">
      <rect x="2" y="2" width="24" height="24" rx="5" fill="#2563EB" />
      <path d="M10 20V8h9v2.8h-5.7v2.4h4.8v2.7h-4.8V20H10z" fill="#FFFFFF" />
    </svg>
  )
}

import React from 'react';

export function RoyalCrownEmblem({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 24L2 9L11.5 16.5L20 4L28.5 16.5L38 9L36 24H4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path d="M5 28H35" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="20" cy="3" r="1.75" fill="currentColor" />
      <circle cx="2" cy="7.5" r="1.5" fill="currentColor" />
      <circle cx="38" cy="7.5" r="1.5" fill="currentColor" />
      <circle cx="20" cy="18.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function RoyalOrnamentDivider({
  className = '',
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const strokeColor = dark ? 'text-[#C99A3E]/65' : 'text-[#9B7222]/65';
  const lineColor = dark ? 'bg-[#C99A3E]/30' : 'bg-[#9B7222]/25';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        viewBox="0 0 36 20"
        fill="none"
        className={`w-8 h-4 shrink-0 ${strokeColor}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 2C20.5 6 24 8.5 29 10C24 11.5 20.5 14 18 18C15.5 14 12 11.5 7 10C12 8.5 15.5 6 18 2Z"
          stroke="currentColor"
          strokeWidth="1.25"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <circle cx="3" cy="10" r="1.25" fill="currentColor" />
        <circle cx="33" cy="10" r="1.25" fill="currentColor" />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.82 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

import React from 'react';
import { buildWhatsAppUrl } from '../data/decorData';
import { WhatsAppIcon } from './RoyalMotifs';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello Darbari Decoration! I would like to enquire about event decoration in Indore.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Darbari Decoration on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1F8A4C] hover:bg-[#19743F] text-white shadow-lg border border-white/20 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}

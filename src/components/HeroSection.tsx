import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/decorData';
import { RoyalCrownEmblem, RoyalOrnamentDivider } from './RoyalMotifs';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-between bg-[#0A0908] text-[#FAF6EE] overflow-hidden pt-16"
    >
      {/* Background Real Stage Photograph with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Royal black and gold stage decoration by Darbari Decoration Indore"
          title="Darbari Decoration Royal Stage"
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A0908]/92 via-[#0A0908]/72 to-[#0A0908]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-[#0A0908]/55"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Royal Corner Framing */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#C99A3E]/20 rounded-xl z-10 hidden sm:block"
        aria-hidden="true"
      />

      {/* Main Centered/Editorial Hero Content */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 text-xs sm:text-sm tracking-wide text-[#E4C275] mb-5">
            <RoyalCrownEmblem className="w-5 h-4 text-[#C99A3E] shrink-0" />
            <span>Indore, Madhya Pradesh</span>
            <span aria-hidden="true">·</span>
            <span>Bespoke Event &amp; Wedding Decor</span>
          </div>

          <h1
            className="font-display font-semibold tracking-[0.03em] text-[#FAF6EE] leading-[1.06] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
          >
            {BUSINESS_INFO.brandName}
          </h1>

          <p className="font-display italic text-xl sm:text-2xl md:text-3xl text-[#E4C275] mt-3 leading-snug">
            {BUSINESS_INFO.tagline}
          </p>

          <RoyalOrnamentDivider dark className="!justify-start my-6" />

          <p className="text-base sm:text-lg text-[#FAF6EE]/85 leading-relaxed max-w-xl">
            {BUSINESS_INFO.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#C99A3E] text-[#0A0908] hover:bg-[#E4C275] transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Book Your Decoration</span>
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium border border-[#C99A3E]/55 text-[#FAF6EE] hover:border-[#E4C275] hover:text-[#E4C275] bg-[#0A0908]/45 backdrop-blur-sm transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A3E]"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Trust Strip */}
      <div className="relative z-20 border-t border-[#C99A3E]/20 bg-[#0A0908]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-[#FAF6EE]/80">
          <div>
            <span className="block text-[#E4C275] font-display text-lg font-semibold tabular-nums">
              10+ Event Categories
            </span>
            <span>Haldi, Mehndi, Weddings &amp; Parties</span>
          </div>
          <div>
            <span className="block text-[#E4C275] font-display text-lg font-semibold">
              Local Indore Team
            </span>
            <span>Kelod Hala, Dewas Naka &amp; Nearby</span>
          </div>
          <div>
            <span className="block text-[#E4C275] font-display text-lg font-semibold">
              Custom Themes
            </span>
            <span>Tailored to Home, Hall or Garden</span>
          </div>
          <div>
            <span className="block text-[#E4C275] font-display text-lg font-semibold tabular-nums">
              Direct WhatsApp · {BUSINESS_INFO.phoneDisplay}
            </span>
            <span>Fast Quotes &amp; On-Time Setup</span>
          </div>
        </div>
      </div>
    </section>
  );
}

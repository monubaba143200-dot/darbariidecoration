import React from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_US } from '../data/decorData';
import { RoyalCrownEmblem, RoyalOrnamentDivider } from './RoyalMotifs';
import { SafeImage } from './SafeImage';

export function AboutWhySection() {
  return (
    <>
      {/* About Us Section */}
      <section id="about" className="bg-[#FAF6EE] text-[#16130F] py-20 sm:py-24 border-t border-[#9B7222]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#9B7222]">
                <RoyalCrownEmblem className="w-5 h-4 shrink-0" />
                <span>Indore&apos;s Trusted Celebration Stylists</span>
              </div>

              <h2
                className="font-display font-semibold text-[#16130F] mt-3 [text-wrap:balance]"
                style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
              >
                {BUSINESS_INFO.aboutHeading}
              </h2>

              <RoyalOrnamentDivider className="!justify-start my-5" />

              <p className="text-base sm:text-lg text-[#3F372C] leading-relaxed">
                {BUSINESS_INFO.aboutParagraph}
              </p>

              <p className="text-sm sm:text-base text-[#5C5245] leading-relaxed mt-4">
                Based near Kelod Hala, Parkash Pump, Dewas Naka in Indore, our dedicated team brings
                fresh marigold florals, draped canopies, balloon artistry, and cold pyro special
                effects straight to your home, banquet hall, or marriage garden.
              </p>

              <div className="mt-8 pt-6 border-t border-[#9B7222]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="block text-xs text-[#9B7222] font-medium">Service Area</span>
                  <span className="mt-1 inline-flex items-start gap-1.5 text-[#16130F] font-medium">
                    <MapPin className="w-4 h-4 text-[#9B7222] mt-0.5 shrink-0" />
                    <span>{BUSINESS_INFO.serviceArea}</span>
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#9B7222] font-medium">Direct Booking</span>
                  <span className="mt-1 block text-[#16130F] font-medium tabular-nums">
                    Call or WhatsApp: {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* Balanced Visual Pair Column */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch min-h-[320px]">
              <div className="rounded-xl overflow-hidden border border-[#9B7222]/25 bg-[#14120E]">
                <SafeImage
                  src="/src/assets/images/welcome_flower_rangoli_1797155605723.jpg"
                  alt="Traditional Indian flower rangoli and marigold entrance decoration in Indore"
                  title="Welcome Flower Rangoli"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-[#9B7222]/25 bg-[#14120E]">
                <SafeImage
                  src="/assets/decor/mehndi_drapes.jpg"
                  alt="Traditional Mehndi ceremony pink and yellow fabric drapes with cushions"
                  title="Traditional Mehndi Setup"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section (Royal Obsidian & Gold) */}
      <section id="why-us" className="bg-[#0A0908] text-[#FAF6EE] py-20 sm:py-24 border-t border-[#C99A3E]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E4C275]">
              The Darbari Promise
            </p>
            <h2
              className="font-display font-semibold text-[#FAF6EE] mt-2 [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Why Choose Us
            </h2>
            <RoyalOrnamentDivider dark className="my-5" />
            <p className="text-sm sm:text-base text-[#FAF6EE]/80 leading-relaxed">
              Thoughtful decoration backed by punctual execution, honest local pricing, and genuine
              care for every family milestone.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="bg-[#14120E] border border-[#C99A3E]/25 rounded-xl p-7 hover:border-[#C99A3E]/55 transition-colors"
              >
                <span className="font-display text-3xl font-semibold text-[#C99A3E] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6EE] mt-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#FAF6EE]/75 leading-relaxed mt-2.5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

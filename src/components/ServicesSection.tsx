import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DECORATION_SERVICES,
  DecorationService,
  ServiceCategory,
  buildWhatsAppUrl,
} from '../data/decorData';
import { RoyalOrnamentDivider, WhatsAppIcon } from './RoyalMotifs';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All 10 Services' },
  { id: 'wedding-rituals', label: 'Wedding & Rituals' },
  { id: 'parties-milestones', label: 'Birthdays & Anniversaries' },
  { id: 'entrances-effects', label: 'Welcome & Pyro' },
];

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? DECORATION_SERVICES
      : DECORATION_SERVICES.filter((item) => item.category === activeCategory);

  const handleBookClick = (service: DecorationService) => {
    onSelectServiceForBooking(service.name);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-[#FAF6EE] text-[#16130F] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B7222]">
            Crafted for Indore Celebrations
          </p>
          <h2
            className="font-display font-semibold text-[#16130F] mt-2 [text-wrap:balance]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            Our Decoration Services
          </h2>
          <RoyalOrnamentDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#4A4237] leading-relaxed">
            From traditional Haldi and Mehndi ceremonies at home to wedding stages, balloon gates,
            romantic anniversary rooms, and cold pyro entries — every setup is thoughtfully styled by
            our Indore team.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter decoration services"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-[#EFE6D4] border border-[#9B7222]/20 rounded-lg"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222] ${
                    isActive
                      ? 'bg-[#0A0908] text-[#E4C275]'
                      : 'text-[#3F372C] hover:text-[#16130F] hover:bg-[#FAF6EE]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => {
            const whatsappEnquiryHref = buildWhatsAppUrl(
              `Hello Darbari Decoration! I would like to enquire about *${service.name}* in Indore. Please share available designs and pricing.`
            );

            return (
              <article
                key={service.id}
                className="group flex flex-col bg-[#F5EFE2] border border-[#9B7222]/20 rounded-xl overflow-hidden transition-colors hover:border-[#9B7222]/55"
              >
                {/* Photo Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1A1611]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    title={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0908]/55 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Content */}
                <div className="flex-1 flex flex-col p-6">
                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex items-center gap-2 text-xs text-[#7B5B1B] font-medium">
                    <span className="tabular-nums font-semibold">{service.number}.</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{service.categoryLabel}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#16130F] mt-2 leading-snug">
                    {service.displayTitle}
                  </h3>

                  <p className="text-sm text-[#4A4237] leading-relaxed mt-2.5 flex-1">
                    {service.description}
                  </p>

                  {/* Clean Hairline Highlights */}
                  <ul className="mt-4 pt-4 border-t border-[#9B7222]/15 space-y-1.5 text-xs text-[#3F372C]">
                    {service.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-baseline gap-2">
                        <span className="text-[#9B7222]" aria-hidden="true">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={whatsappEnquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#0A0908] text-[#FAF6EE] hover:bg-[#1E1A14] hover:text-[#E4C275] transition-colors rounded-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222]"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#E4C275] shrink-0" />
                      <span>Enquire Now</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleBookClick(service)}
                      className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 text-xs sm:text-sm font-medium border border-[#9B7222]/40 text-[#16130F] hover:border-[#9B7222] hover:bg-[#EFE6D4] transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222]"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

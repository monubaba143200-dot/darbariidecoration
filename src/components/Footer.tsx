import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/decorData';
import {
  InstagramIcon,
  RoyalCrownEmblem,
  RoyalOrnamentDivider,
  WhatsAppIcon,
} from './RoyalMotifs';

export function Footer() {
  return (
    <footer className="bg-[#0A0908] text-[#FAF6EE] border-t border-[#C99A3E]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-[#E4C275]">
              <RoyalCrownEmblem className="w-7 h-6 shrink-0" />
              <span className="font-display text-2xl font-semibold tracking-wide text-[#FAF6EE]">
                DARBARI DECORATION 👑
              </span>
            </div>
            <p className="font-display italic text-xl text-[#E4C275] mt-2">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-sm text-[#FAF6EE]/75 leading-relaxed mt-4 max-w-md">
              Services: Haldi | Mehndi | Birthday | Anniversary | Welcome Decor | Pyro
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Darbari Decoration"
                className="w-10 h-10 rounded-md bg-[#14120E] border border-[#C99A3E]/35 text-[#E4C275] hover:bg-[#C99A3E] hover:text-[#0A0908] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Darbari Decoration"
                className="w-10 h-10 rounded-md bg-[#14120E] border border-[#C99A3E]/35 text-[#E4C275] hover:bg-[#C99A3E] hover:text-[#0A0908] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Darbari Decoration"
                className="w-10 h-10 rounded-md bg-[#14120E] border border-[#C99A3E]/35 text-[#E4C275] hover:bg-[#C99A3E] hover:text-[#0A0908] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#E4C275]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF6EE]/80">
              <li>
                <a href="#services" className="hover:text-[#E4C275] transition-colors">
                  Decoration Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E4C275] transition-colors">
                  Our Work Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E4C275] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#E4C275] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#E4C275] transition-colors">
                  Book Your Decoration
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[#E4C275]">
              Visit &amp; Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#FAF6EE]/80">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#C99A3E] mt-1 shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C99A3E] shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#E4C275] transition-colors">
                  +91 {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <RoyalOrnamentDivider dark className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/65 text-center sm:text-left">
          <p>{BUSINESS_INFO.copyright}</p>
          <p>Indore, Madhya Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}

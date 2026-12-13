/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { AboutWhySection } from './components/AboutWhySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DECORATION_SERVICES } from './data/decorData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    DECORATION_SERVICES[0].name
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#16130F]">
      <Header />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectServiceForBooking={setSelectedService} />
        <GallerySection onSelectServiceForBooking={setSelectedService} />
        <AboutWhySection />
        <BookingSection selectedService={selectedService} />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

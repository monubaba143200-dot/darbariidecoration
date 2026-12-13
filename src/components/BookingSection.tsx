import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, MapPin, Phone, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  DECORATION_SERVICES,
  buildWhatsAppUrl,
} from '../data/decorData';
import { InstagramIcon, RoyalOrnamentDivider, WhatsAppIcon } from './RoyalMotifs';

interface BookingSectionProps {
  selectedService: string;
}

interface FormState {
  customerName: string;
  mobileNumber: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  requirements: string;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
}

export function BookingSection({ selectedService }: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    customerName: '',
    mobileNumber: '',
    eventType: selectedService || DECORATION_SERVICES[0].name,
    eventDate: '',
    eventLocation: '',
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, eventType: selectedService }));
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name.';
    }

    const digits = form.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!form.eventType.trim()) {
      nextErrors.eventType = 'Please select an event type.';
    }

    if (!form.eventDate) {
      nextErrors.eventDate = 'Please choose your event date.';
    }

    if (!form.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter your event area or venue in Indore.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello *DARBARI DECORATION*!`,
      `I would like to book event decoration:`,
      ``,
      `*Customer Name:* ${form.customerName.trim()}`,
      `*Mobile Number:* ${form.mobileNumber.trim()}`,
      `*Event Type:* ${form.eventType}`,
      `*Event Date:* ${form.eventDate}`,
      `*Event Location:* ${form.eventLocation.trim()}`,
      `*Decoration Requirements:* ${
        form.requirements.trim() || 'Please share suitable theme options and package details.'
      }`,
    ];

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);

    // Trigger anchor navigation synchronously within the user submit interaction
    requestAnimationFrame(() => {
      hiddenLinkRef.current?.click();
    });
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  return (
    <section
      id="booking"
      className="bg-[#FAF6EE] text-[#16130F] py-20 sm:py-24 border-t border-[#9B7222]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B7222]">
            Direct WhatsApp Enquiry &amp; Consultation
          </p>
          <h2
            className="font-display font-semibold text-[#16130F] mt-2 [text-wrap:balance]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Let&apos;s Make Your Celebration Special!
          </h2>
          <RoyalOrnamentDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#4A4237] leading-relaxed">
            Share your event date, Indore location, and preferred decoration style. Your enquiry
            opens directly in WhatsApp so our team can respond promptly with designs and package
            details.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Contact Details Column (#contact) */}
          <div
            id="contact"
            className="lg:col-span-5 bg-[#0A0908] text-[#FAF6EE] border border-[#C99A3E]/30 rounded-xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#E4C275]">
                Contact Details
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#FAF6EE] mt-2">
                {BUSINESS_INFO.brandName}
              </h3>
              <p className="font-display italic text-lg text-[#E4C275] mt-1">
                {BUSINESS_INFO.tagline}
              </p>

              <div className="mt-8 space-y-6 border-t border-[#C99A3E]/20 pt-6 text-sm">
                <div>
                  <span className="block text-xs text-[#C99A3E] font-medium">
                    WhatsApp &amp; Call
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2.5 text-lg font-semibold text-[#FAF6EE] hover:text-[#E4C275] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C99A3E] shrink-0" />
                    <span>+91 {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <span className="block text-xs text-[#C99A3E] font-medium">Address</span>
                  <p className="mt-1.5 flex items-start gap-2.5 text-[#FAF6EE]/85 leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#C99A3E] mt-1 shrink-0" />
                    <span>{BUSINESS_INFO.address}</span>
                  </p>
                </div>

                <div>
                  <span className="block text-xs text-[#C99A3E] font-medium">Instagram</span>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2.5 text-[#FAF6EE]/90 hover:text-[#E4C275] transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#C99A3E] shrink-0" />
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Clickable Call, WhatsApp & Instagram Action Buttons */}
            <div className="mt-10 pt-6 border-t border-[#C99A3E]/20 flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold bg-[#C99A3E] text-[#0A0908] hover:bg-[#E4C275] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C275]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#C99A3E]/40 text-[#FAF6EE] hover:border-[#E4C275] hover:text-[#E4C275] rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium border border-[#C99A3E]/40 text-[#FAF6EE] hover:border-[#E4C275] hover:text-[#E4C275] rounded-md transition-colors whitespace-nowrap"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Booking Enquiry Form Column */}
          <div className="lg:col-span-7 bg-[#F3ECE0] border border-[#9B7222]/25 rounded-xl p-7 sm:p-9">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#16130F]">
              Booking &amp; Decoration Enquiry
            </h3>
            <p className="text-sm text-[#4A4237] mt-1">
              Fill in your celebration details below and submit directly to WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                  >
                    Customer Name <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.customerName}
                    onChange={(e) => handleChange('customerName', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] placeholder:text-[#7A6F60] focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                  >
                    Mobile Number <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="e.g., 9876543210"
                    value={form.mobileNumber}
                    onChange={(e) => handleChange('mobileNumber', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] placeholder:text-[#7A6F60] tabular-nums focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Event Type */}
                <div>
                  <label
                    htmlFor="eventType"
                    className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                  >
                    Event Type <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    required
                    value={form.eventType}
                    onChange={(e) => handleChange('eventType', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40"
                  >
                    {DECORATION_SERVICES.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.eventType}
                    </p>
                  )}
                </div>

                {/* Event Date */}
                <div>
                  <label
                    htmlFor="eventDate"
                    className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                  >
                    Event Date <span className="text-[#9B2C2C]">*</span>
                  </label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    required
                    value={form.eventDate}
                    onChange={(e) => handleChange('eventDate', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] tabular-nums focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40"
                  />
                  {errors.eventDate && (
                    <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                      {errors.eventDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Event Location */}
              <div>
                <label
                  htmlFor="eventLocation"
                  className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                >
                  Event Location <span className="text-[#9B2C2C]">*</span>
                </label>
                <input
                  id="eventLocation"
                  name="eventLocation"
                  type="text"
                  required
                  placeholder="Area / Venue name (e.g., Kelod Hala, Dewas Naka, Vijay Nagar, Indore)"
                  value={form.eventLocation}
                  onChange={(e) => handleChange('eventLocation', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] placeholder:text-[#7A6F60] focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40"
                />
                {errors.eventLocation && (
                  <p className="mt-1 text-xs text-[#9B2C2C]" role="alert">
                    {errors.eventLocation}
                  </p>
                )}
              </div>

              {/* Decoration Requirements */}
              <div>
                <label
                  htmlFor="requirements"
                  className="block text-xs sm:text-sm font-semibold text-[#16130F] mb-1.5"
                >
                  Decoration Requirements
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows={4}
                  placeholder="Tell us about colors, flower or balloon preferences, home/hall setup, or any special requests..."
                  value={form.requirements}
                  onChange={(e) => handleChange('requirements', e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF6EE] border border-[#9B7222]/30 rounded-md text-[#16130F] placeholder:text-[#7A6F60] focus:outline-none focus:border-[#0A0908] focus:ring-2 focus:ring-[#C99A3E]/40 resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#0A0908] text-[#E4C275] hover:bg-[#1E1A14] border border-[#C99A3E]/45 rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7222]"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Submit Enquiry on WhatsApp</span>
              </button>

              {/* Hidden anchor triggered cleanly on valid form submission */}
              <a
                ref={hiddenLinkRef}
                href={submittedUrl || BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              >
                Launch WhatsApp
              </a>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-4 p-4 rounded-lg bg-[#FAF6EE] border border-[#9B7222]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#16130F]">
                    <CheckCircle2 className="w-5 h-5 text-[#7B5B1B] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Enquiry message prepared for WhatsApp.</p>
                      <p className="text-xs text-[#4A4237] mt-0.5">
                        If WhatsApp did not open automatically, click the button to send your details.
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold bg-[#0A0908] text-[#E4C275] rounded-md whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

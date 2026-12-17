"use client";

import React from "react";

export default function VisitUsSection() {
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Unit+5+Station+Road+Cippenham+Slough+SL1+6JJ";

  return (
    <section
      id="visit-us"
      className="w-full bg-[#E8B4B0]/40 text-[#1F4D3A] font-sans py-16 sm:py-24 border-t border-[#1F4D3A]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Shop Details (No Box) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Eyebrow Label */}
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1F4D3A]">
              Visit Us
            </p>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-[#1F4D3A]">
              Come and taste before you buy
            </h2>

            {/* Details Directly on Background (No White Card) */}
            <div className="space-y-5 pt-2">
              {/* Address */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#1F4D3A]/70 mb-1">
                  Address
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#1F4D3A] leading-relaxed">
                  Chhappan Bhog, Unit 5 Station Road
                  <br />
                  Cippenham, Slough SL1 6JJ
                </p>
              </div>

              {/* Phone */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#1F4D3A]/70 mb-1">
                  Phone
                </h3>
                <a
                  href="tel:01753202388"
                  className="text-sm sm:text-base font-semibold text-[#1F4D3A] hover:text-[#C9A24A] transition-colors"
                >
                  01753 202388
                </a>
              </div>

              {/* Opening Hours */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#1F4D3A]/70 mb-1.5">
                  Opening hours
                </h3>
                <div className="max-w-xs space-y-1 text-sm sm:text-base text-[#1F4D3A]/90">
                  <div className="flex items-center justify-between gap-4">
                    <span>Monday</span>
                    <span className="font-semibold text-[#1F4D3A]">Closed</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Tuesday–Sunday</span>
                    <span className="font-semibold text-[#1F4D3A]">
                      11:00am–8:00pm
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Get Directions Button */}
            <div className="pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#1F4D3A] text-[#F7EDDC] hover:bg-[#173b2c] transition-all text-sm font-semibold px-7 py-3.5 rounded-full shadow-sm"
              >
                Get directions
              </a>
            </div>
          </div>

          {/* Right Column: Google Map Embed */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden bg-[#CFE3D2]/80 border border-[#1F4D3A]/15 aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center shadow-sm">
              {/* Replace this placeholder div with your live Google Maps iframe */}
              <div className="text-center p-8">
                <p className="font-serif text-lg sm:text-xl text-[#1F4D3A] font-medium">
                  Google Map embed
                </p>
                <p className="text-xs text-[#1F4D3A]/70 mt-2">
                  Unit 5 Station Road, Cippenham, Slough SL1 6JJ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
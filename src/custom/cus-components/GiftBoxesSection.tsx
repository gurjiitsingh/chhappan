"use client";

import React from "react";
import Link from "next/link";

export default function GiftBoxesSection() {
  return (
    <section
      id="gift-boxes"
      className="w-full bg-[#1F4D3A] text-[#F7EDDC] font-sans py-16 sm:py-24"
    >
      <div
        id="weddings-corporate"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Photo Container */}
        {/* Left Column: Photo Container */}
<div className="lg:col-span-6 order-2 lg:order-1">
  <div className="relative rounded-3xl overflow-hidden bg-[#E8B4B0] border-2 border-[#C9A24A] aspect-[4/3] sm:aspect-[5/4] shadow-lg">

    {/* Gift Image */}
    <img
      src="/images/gift-boxes.jpg"
      alt="Gift boxes and wedding trays"
      className="w-full h-full object-cover"
    />

    {/* Green Gradient Overlay */}
    <div className="
      absolute inset-0
      bg-gradient-to-tr
      from-[#1F4D3A]/75
      via-[#1F4D3A]/25
      to-transparent
      pointer-events-none
    " />

    {/* Optional Bottom Caption */}
    <div className="absolute bottom-6 left-6 right-6 z-10">
      <p className="font-serif text-2xl sm:text-3xl italic font-semibold text-[#F7EDDC]">
        Gifts made with love.
      </p>
      <p className="mt-2 text-sm text-[#F7EDDC]/90">
        Perfect for every celebration.
      </p>
    </div>

  </div>
</div>

          {/* Right Column: Text & CTAs */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            {/* Eyebrow Badge */}
            <div className="inline-block">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A24A]">
                Gift Boxes &amp; Bulk Orders
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-[#F7EDDC]">
              Custom boxes for weddings, festivals and offices
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#CFE3D2] leading-relaxed max-w-xl">
              Choose your sweets, your box and your message. We make up trays
              and boxes for weddings, pujas, Diwali and corporate gifts. Tell us
              your date and numbers and we will do the rest.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="tel:01753202388"
                className="bg-[#C9A24A] text-[#1F4D3A] hover:bg-[#F7EDDC] transition-all text-sm font-semibold px-7 py-3.5 rounded-full shadow-sm"
              >
                Call 01753 202388
              </a>
              <Link
                href="#visit-us"
                className="bg-transparent text-[#F7EDDC] border border-[#CFE3D2] hover:bg-[#CFE3D2] hover:text-[#1F4D3A] transition-all text-sm font-semibold px-7 py-3.5 rounded-full"
              >
                Send an enquiry
              </Link>
            </div>

            {/* Subtle Gold Accent Line */}
            <div className="pt-4">
              <div className="h-1 w-20 bg-[#C9A24A] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import React from "react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="w-full bg-[#F7EDDC] text-[#1F4D3A] font-sans">

      {/* Announcement Bar */}
      



      {/* Hero Section */}
      <section className="relative overflow-hidden">

        {/* Soft Decorative Background */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#E8B4B0]/20 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">

            {/* Left: Hero Content */}
            <div className="lg:col-span-6 relative z-10">

              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-7">
                <span className="w-9 h-[1px] bg-[#C9A24A]" />

                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#A17B35]">
                  Indian Sweet Shop · Cippenham, Slough
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-[42px] sm:text-5xl lg:text-[64px] font-bold leading-[1.08] tracking-tight text-[#1F4D3A]">
                Fresh Indian
                <br />
                mithai, made the
                <br />
                <span className="italic font-medium text-[#B87578]">
                  traditional &nbsp;
                </span>
                  <span >
                   way.
                </span>
              </h1>

              {/* Decorative Line */}
              <div className="flex items-center gap-2 mt-7 mb-6">
                <span className="w-12 h-[2px] bg-[#C9A24A]" />
                <span className="w-2 h-2 rotate-45 bg-[#C9A24A]" />
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#1F4D3A]/80 leading-[1.9] max-w-lg">
                Chhappan Bhog brings Anjana Bhog&apos;s handcrafted sweets to Slough:
                kaju katli, laddoos, barfi and festive gift boxes, ready to take
                home or give.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-4 mt-9">

                <Link
                  href="#shop-mithai"
                  className="group inline-flex items-center gap-3 bg-[#1F4D3A] text-[#F7EDDC] hover:bg-[#173B2C] transition-all text-sm font-semibold px-7 py-4 rounded-full shadow-md hover:shadow-lg"
                >
                  Explore our sweets
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <Link
                  href="#visit-us"
                  className="inline-flex items-center gap-2 bg-transparent text-[#1F4D3A] border border-[#1F4D3A]/50 hover:bg-[#CFE3D2]/60 transition-all text-sm font-semibold px-7 py-4 rounded-full"
                >
                  Visit the shop
                </Link>

              </div>

              {/* Address & Opening Hours */}
              <div className="mt-11 pt-7 border-t border-[#1F4D3A]/15 flex flex-wrap gap-x-10 gap-y-5">

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#CFE3D2] flex items-center justify-center text-[#1F4D3A]">
                    <span className="text-base">⌖</span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#1F4D3A]">
                      Unit 5 Station Road
                    </p>
                    <p className="text-xs sm:text-sm text-[#1F4D3A]/70 mt-1">
                      Cippenham, Slough SL1 6JJ
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E8B4B0]/40 flex items-center justify-center text-[#1F4D3A]">
                    <span className="text-base">◷</span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#1F4D3A]">
                      Tue–Sun 11am–8pm
                    </p>
                    <p className="text-xs sm:text-sm text-[#1F4D3A]/70 mt-1">
                      Closed Mondays
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right: Hero Image */}
            <div className="lg:col-span-6 relative px-2 sm:px-4 lg:px-2">

              {/* Decorative Gold Frame */}
              <div className="absolute -top-4 -left-1 sm:-left-2 right-5 bottom-5 rounded-[32px] border border-[#C9A24A]/80" />

              {/* Main Image Container */}
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-[28px] overflow-hidden bg-[#E8B4B0] shadow-xl">

                {/* Replace with your actual hero image */}
                <img
                  src="/images/hero-105.webp"
                  alt="Fresh traditional Indian mithai displayed at Chhappan Bhog"
                  className="w-full h-full object-cover"
                />

                {/* Bottom Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F4D3A]/50 to-transparent" />

                {/* Image Caption */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-semibold">
                      Made with tradition
                    </p>
                    <p className="text-xs sm:text-sm text-white/90 mt-1">
                      A little sweetness in every celebration
                    </p>
                  </div>

                  <div className="hidden sm:flex w-11 h-11 rounded-full border border-white/70 items-center justify-center text-xl">
                    ✦
                  </div>
                </div>

              </div>

              {/* Decorative Pink Shape */}
              <div className="absolute -bottom-4 -right-1 sm:-right-3 w-24 h-24 rounded-full bg-[#E8B4B0]/60 -z-10 blur-xl" />

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
 
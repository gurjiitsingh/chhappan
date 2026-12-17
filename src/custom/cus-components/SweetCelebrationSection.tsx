 
"use client";

import React from "react";

export default function SweetCelebrationSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7EDDC] py-14 sm:py-20 lg:py-24">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#E8B4B0]/25 blur-[90px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#CFE3D2]/50 blur-[90px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">

          {/* IMAGE SIDE */}
          <div className="group relative">

            {/* Decorative Gold Frame */}
            <div className="absolute -left-3 -top-3 h-full w-full rounded-[28px] border border-[#C9A24A]/70 sm:-left-4 sm:-top-4" />

            {/* Main Image */}
            <div className="relative h-[340px] overflow-hidden rounded-[24px] bg-[#E8B4B0] sm:h-[430px] lg:h-[490px]">

              <img
                src="/images/sweet-celebrationSection.webp"
                alt="Traditional Indian sweets beautifully presented for celebrations"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D3A]/55 via-transparent to-transparent" />

              {/* Image Caption */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#1F4D3A]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7EDDC] backdrop-blur-md">

                  <span className="text-[#C9A24A]">✦</span>

                  A little sweetness goes a long way

                </p>
              </div>
            </div>

            {/* Decorative Badge */}
            <div className="absolute -bottom-5 -right-2 flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full border-[5px] border-[#F7EDDC] bg-[#1F4D3A] text-center text-[#F7EDDC] shadow-xl sm:-bottom-6 sm:-right-5 sm:h-[105px] sm:w-[105px]">

              <span className="font-serif text-2xl italic sm:text-3xl">
                56
              </span>

              <span className="text-[8px] font-semibold uppercase tracking-[0.16em]">
                Bhog
              </span>

              <span className="mt-1 text-xs text-[#C9A24A]">
                ✦
              </span>

            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="relative pt-5 lg:pl-4 lg:pt-0">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">

              <span className="h-px w-9 bg-[#C9A24A]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A17B35] sm:text-xs">
                Sweetness Worth Sharing
              </p>

            </div>

            {/* Heading */}
            <h2 className="font-serif text-4xl font-medium leading-[1.15] text-[#1F4D3A] sm:text-5xl lg:text-[58px]">

              Make Every

              <span className="block italic text-[#B87578]">
                Moment Sweeter.
              </span>

            </h2>

            {/* Decorative Divider */}
            <div className="mt-5 flex items-center gap-2">
              <span className="h-[2px] w-12 bg-[#C9A24A]" />
              <span className="h-2 w-2 rotate-45 bg-[#C9A24A]" />
            </div>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-8 text-[#1F4D3A]/75 sm:text-base">
              Some moments deserve something special. From family gatherings
              and festive celebrations to thoughtful gifts for loved ones,
              traditional Indian mithai brings people closer and makes every
              occasion a little more memorable.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-y border-[#C9A24A]/40 py-6">

              <div className="flex items-start gap-3">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#CFE3D2] text-lg text-[#1F4D3A]">
                  ✦
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-[#1F4D3A]">
                    Made for Celebrations
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#1F4D3A]/65">
                    Sweeten life's special occasions.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-3">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8B4B0]/40 text-lg text-[#B87578]">
                  ❋
                </span>

                <div>
                  <h3 className="text-sm font-semibold text-[#1F4D3A]">
                    Timeless Traditions
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#1F4D3A]/65">
                    Inspired by India's sweet heritage.
                  </p>
                </div>

              </div>

            </div>

            {/* Closing Line */}
            <p className="mt-6 font-serif text-lg italic text-[#B87578]">
              Because happiness tastes even sweeter when shared.
            </p>

            {/* CTA */}
            <div className="mt-7">

              <a
                href="/products"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1F4D3A] px-7 py-3.5 text-sm font-semibold text-[#F7EDDC] shadow-lg shadow-[#1F4D3A]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#173B2C] hover:shadow-xl"
              >
                Explore Our Sweets

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
 

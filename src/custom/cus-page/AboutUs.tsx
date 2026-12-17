 
"use client";

import React from "react";
import Link from "next/link";

export default function AboutUs() {
  return (
    <section className="relative overflow-hidden bg-[#F7EDDC] py-16 sm:py-20 lg:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#E8B4B0]/25 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#CFE3D2]/50 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT - IMAGE */}
          <div className="relative mx-auto w-full max-w-[570px]">

            {/* Decorative Gold Frame */}
            <div className="absolute -left-3 -top-3 h-full w-full rounded-[28px] border border-[#C9A24A]/80 sm:-left-5 sm:-top-5" />

            {/* Main Image */}
            <div className="group relative h-[370px] overflow-hidden rounded-[24px] bg-[#E8B4B0] sm:h-[480px] lg:h-[550px]">

              <img
                src="/images/about-us.webp"
                alt="Beautiful assortment of traditional Indian sweets"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F4D3A]/65 via-transparent to-transparent" />

              {/* Image Caption */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                <p className="font-serif text-2xl italic text-white drop-shadow-lg sm:text-3xl">
                  A tradition of sweetness.
                </p>

                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E8B4B0]">
                  The Art of Indian Mithai
                </p>
              </div>
            </div>

            {/* Floating Heritage Badge */}
            <div className="absolute -bottom-7 -right-3 flex h-[105px] w-[105px] flex-col items-center justify-center rounded-full border-[5px] border-[#F7EDDC] bg-[#1F4D3A] text-center text-[#F7EDDC] shadow-xl sm:-bottom-8 sm:-right-7 sm:h-[125px] sm:w-[125px]">

              <span className="font-serif text-3xl italic sm:text-4xl">
                56
              </span>

              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] sm:text-[9px]">
                Bhog
              </span>

              <span className="mt-1 text-xs text-[#C9A24A]">
                ✦
              </span>

            </div>
          </div>

          {/* RIGHT - CONTENT */}
          <div className="relative pt-5 lg:pt-0">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">

              <span className="h-px w-10 bg-[#C9A24A]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#A17B35] sm:text-xs">
                Our Story & Heritage
              </span>

            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl font-medium leading-[1.15] text-[#1F4D3A] sm:text-5xl lg:text-[60px]">

              A Love for

              <span className="block italic text-[#B87578]">
                Indian Sweets.
              </span>

            </h1>

            {/* Decorative Divider */}
            <div className="mt-6 flex items-center gap-2">
              <span className="h-[2px] w-12 bg-[#C9A24A]" />
              <span className="h-2 w-2 rotate-45 bg-[#C9A24A]" />
            </div>

            {/* Intro */}
            <p className="mt-7 text-base font-semibold leading-7 text-[#1F4D3A]">
              Bringing the joy of traditional Indian mithai to every
              celebration and every special moment.
            </p>

            {/* Description */}
            <p className="mt-4 text-sm leading-8 text-[#1F4D3A]/75 sm:text-base">
              At Chhappan Bhog, we believe that sweets are more than just
              a treat. They are a part of our traditions, our celebrations
              and the memories we share with the people we love.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#1F4D3A]/75 sm:text-base">
              From much-loved Indian classics to delightful sweet
              creations, we celebrate the flavours and richness of
              India's mithai heritage. Every occasion deserves a little
              sweetness, and we are delighted to be part of yours.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-5 border-y border-[#C9A24A]/40 py-6">

              <div>
                <span className="mb-2 block text-xl text-[#C9A24A]">
                  ✦
                </span>

                <h3 className="text-sm font-bold text-[#1F4D3A]">
                  Rich Traditions
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#1F4D3A]/65">
                  Inspired by India's sweet heritage.
                </p>
              </div>

              <div>
                <span className="mb-2 block text-xl text-[#B87578]">
                  ❋
                </span>

                <h3 className="text-sm font-bold text-[#1F4D3A]">
                  Made to Share
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#1F4D3A]/65">
                  A little joy for every occasion.
                </p>
              </div>

            </div>

            {/* Signature */}
            <p className="mt-6 font-serif text-lg italic text-[#B87578]">
              Chhappan Bhog — Sweetness in Every Celebration.
            </p>

            {/* CTA */}
            <div className="mt-7">

              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1F4D3A] px-7 py-3.5 text-sm font-semibold text-[#F7EDDC] shadow-lg shadow-[#1F4D3A]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#173B2C] hover:shadow-xl"
              >
                Discover Our Story

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>

              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
 

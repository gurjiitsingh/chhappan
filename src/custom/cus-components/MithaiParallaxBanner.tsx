"use client";

import React from "react";

export default function MithaiParallaxBanner() {
  return (
    <section
      className="relative isolate flex min-h-[440px] items-center justify-center overflow-hidden bg-[#1F4D3A] py-20 sm:min-h-[500px] sm:py-24"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(20, 55, 40, 0.94),
            rgba(31, 77, 58, 0.86),
            rgba(15, 45, 34, 0.92)
          ),
          url('/images/bg-image.webp')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Decorative Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,74,0.18),transparent_65%)]" />

      {/* Soft Blush Accent */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,180,176,0.10),transparent_60%)]" />

      {/* Gold Top and Bottom Lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent opacity-90" />

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent opacity-90" />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center">

        {/* Eyebrow */}
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#C9A24A]" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#C9A24A] sm:text-xs">
            A Taste of Tradition
          </span>

          <span className="h-px w-10 bg-[#C9A24A]" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-4xl font-medium leading-tight text-[#F7EDDC] sm:text-5xl lg:text-6xl">
          Every Sweet Has

          <span className="mt-2 block italic text-[#E8B4B0]">
            A Story to Tell
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#F7EDDC]/85 sm:text-base sm:leading-8">
          From timeless Indian mithai to little moments of sweetness,
          discover the flavours, traditions and craftsmanship that bring
          people together. Made to be shared, remembered and celebrated.
        </p>

        {/* Decorative Ornament */}
        <div className="my-8 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#C9A24A]/70" />

          <span className="text-lg text-[#C9A24A]">✦</span>

          <span className="h-px w-12 bg-[#C9A24A]/70" />
        </div>

        {/* Signature */}
        <p className="font-serif text-lg italic tracking-wide text-[#F7EDDC] sm:text-xl">
          Chhappan Bhog — Sweetness in Every Celebration
        </p>

      </div>
    </section>
  );
}
 
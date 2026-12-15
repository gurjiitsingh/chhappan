
import React from "react";
import { Playfair_Display } from "next/font/google";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

import { Oooh_Baby } from "next/font/google";

const ooohBaby = Oooh_Baby({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
function BrandIntroduction() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 pb-5 pt-2 sm:px-8 sm:pb-6 sm:pt-2 lg:pb-8 lg:pt-2">

     {/* Top-right yellow corner glow */}
<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,210,130,0.55)_0%,_rgba(255,239,195,0.28)_22%,_transparent_48%)]" />

{/* Bottom-left yellow corner glow */}
<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(245,210,130,0.50)_0%,_rgba(255,239,195,0.24)_22%,_transparent_48%)]" />
      <div className="relative mx-auto max-w-5xl">

        {/* Decorative top ornament */}
        <div className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C69A61] sm:w-24" />

          <span className="text-xl text-[#B88A50]">❧</span>

          <span className="text-xs tracking-[0.25em] text-[#A67C49]">
            EST. WITH LOVE
          </span>

          <span className="text-xl text-[#B88A50]">❧</span>

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C69A61] sm:w-24" />
        </div>

        {/* Main content */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-5 text-[10px] font-semibold tracking-[0.32em] text-[#A67C49] sm:text-xs">
            THE BEAUTY OF INDIAN SWEET TRADITIONS
          </p>

          {/* Elegant Frank Ruhl Libre heading */}
          <h2        
          className={`${ooohBaby.className} text-4xl font-medium leading-[1.2] tracking-wide text-[#4A2527] sm:text-5xl md:text-6xl lg:text-7xl`}
          >
            A Sweet Tradition,
            <span className={`${playfairDisplay.className} mt-2 block italic text-[#800020]`}>
 
        

              Chhappan Bhog UK
            </span>
          </h2>

          

          {/* Gold ornament */}
          <div className="my-7 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#D5B27D]/70 sm:w-20" />

            <span className="text-2xl text-[#C49A5A]">✦</span>

            <span className="h-px w-14 bg-[#D5B27D]/70 sm:w-20" />
          </div>

          {/* Description */}
          <p className="mx-auto max-w-2xl text-[14px] leading-8 text-[#786456]   sm:leading-9">
            At Chhappan Bhog, we celebrate the timeless art of
            traditional Indian sweets. From cherished mithai classics
            to delightful treats, every sweet brings a little taste
            of India's rich heritage and the joy of sharing.
          </p>

          {/* Signature line */}
          <p
            className={` mt-8 text-lg italic tracking-wide text-[#800020] sm:text-xl`}
          >
            Made for Moments Worth Celebrating
          </p>

        </div>

        {/* Bottom ornament */}
        {/* <div className="mt-10 flex items-center justify-center gap-2 text-[#C49A5A]/75">
          <span>✧</span>
          <span className="text-xs">❧</span>
          <span>✦</span>
          <span className="text-xs">❧</span>
          <span>✧</span>
        </div> */}

      </div>
    </section>
  );
}

export default BrandIntroduction;

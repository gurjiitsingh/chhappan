"use client";

import React from "react";

export default function OurStorySection() {
  return (
    <section
      id="our-story"
      className="w-full bg-[#E8B4B0]/45 text-[#1F4D3A] font-sans py-16 sm:py-24 border-t border-[#1F4D3A]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading Area */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          {/* Plain uppercase label — no round box */}
           <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A24A]">
            Our Story
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1F4D3A]">
            Why we are called 56 Bhog
          </h2>

          <p className="text-base sm:text-lg text-[#1F4D3A]/85 leading-relaxed pt-1">
            Chhappan Bhog means &ldquo;fifty-six offerings&rdquo;: the 56 dishes
            prepared for Lord Krishna. To us, it stands for abundance, devotion
            and the joy of sharing something sweet.
          </p>
        </div>

        {/* 2 Boxes on Top + 1 Full-Width Box at Bottom */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Top Left: Anjana Bhog */}
          <div className="bg-white rounded-3xl p-8 border border-[#1F4D3A]/10 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1F4D3A] mb-3">
                Anjana Bhog
              </h3>
              <p className="text-sm sm:text-base text-[#1F4D3A]/80 leading-relaxed">
                [Supplier story: where Anjana Bhog began, how many years they
                have been making mithai, and what makes their recipes special.]
              </p>
            </div>
            <div className="mt-6 h-0.5 w-12 bg-[#C9A24A] rounded-full" />
          </div>

          {/* Top Right: Our partnership */}
          <div className="bg-white rounded-3xl p-8 border border-[#1F4D3A]/10 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1F4D3A] mb-3">
                Our partnership
              </h3>
              <p className="text-sm sm:text-base text-[#1F4D3A]/80 leading-relaxed">
                We have partnered with Anjana Bhog to open Chhappan Bhog shops
                in the UK, starting here in Cippenham. [Add: what customers can
                expect freshness, range, the same recipes.]
              </p>
            </div>
            <div className="mt-6 h-0.5 w-12 bg-[#C9A24A] rounded-full" />
          </div>

          {/* Bottom Full-Width: Made to share */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-[#1F4D3A]/10 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1F4D3A] mb-3">
                Made to share
              </h3>
              <p className="text-sm sm:text-base text-[#1F4D3A]/80 leading-relaxed">
                From Diwali and weddings to a new baby or a Sunday visit to
                family, mithai is how we celebrate. We pack every box to be
                given.
              </p>
            </div>
            <div className="mt-6 h-0.5 w-12 bg-[#C9A24A] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
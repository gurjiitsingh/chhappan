"use client";

import React from "react";

const reviews = [
  {
    text: "[Google review 1 — add once the shop has reviews]",
    author: "[Customer name]",
  },
  {
    text: "[Google review 2]",
    author: "[Customer name]",
  },
  {
    text: "[Google review 3]",
    author: "[Customer name]",
  },
];

const badges = [
  "[Food hygiene rating]",
  "[Vegetarian / allergen note]",
  "Free parking nearby",
];

export default function TestimonialsSection() {
  return (
    <section
      id="kind-words"
      className="w-full bg-[#F7EDDC] text-[#1F4D3A] font-sans py-16 sm:py-24 border-t border-[#1F4D3A]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Area */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <div className="inline-block">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A24A]">
              Kind Words
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1F4D3A]">
            What our customers say
          </h2>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/90 rounded-3xl p-8 border border-[#1F4D3A]/10 shadow-sm flex flex-col justify-between min-h-[180px]"
            >
              <p className="text-sm sm:text-base text-[#1F4D3A]/85 leading-relaxed">
                {review.text}
              </p>

              <p className="mt-6 text-sm sm:text-base font-bold text-[#1F4D3A]">
                {review.author}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Info Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {badges.map((badge, index) => (
            <span
              key={index}
              className="bg-[#CFE3D2]/80 text-[#1F4D3A] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full border border-[#1F4D3A]/10"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
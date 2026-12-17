"use client";

import React from "react";
import Link from "next/link";

const occasions = [
  {
    title: "Festivals",
    description: "Diwali, Raksha Bandhan, Eid, Holi",
  },
  {
    title: "Weddings",
    description: "Shagun boxes, favours, bulk trays",
  },
  {
    title: "Corporate",
    description: "Branded boxes for staff and clients",
  },
  {
    title: "New baby",
    description: "Announcement boxes and pedas",
  },
  {
    title: "Everyday treats",
    description: "A little box with your chai",
  },
];

export default function OccasionsSection() {
  return (
    <section
      id="shop-by-occasion"
      className="relative w-full overflow-hidden bg-[#F7EDDC] py-16 sm:py-20 lg:py-24 text-[#1F4D3A] font-sans"
    >
      {/* Heading Area */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl space-y-3 text-center">

          {/* Eyebrow */}
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#A17B35] sm:text-xs">
            Shop by Occasion
          </p>

          {/* Main Heading */}
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1F4D3A] sm:text-4xl lg:text-5xl">
            Sweets for every celebration
          </h2>

        </div>

        {/* Occasion Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">

          {occasions.map((item) => (
            <Link
              key={item.title}
              href="#gift-boxes"
              className="
                group relative flex min-h-[180px] flex-col
                justify-between overflow-hidden
                rounded-2xl
                border border-[#1F4D3A]/10
                bg-[#CFE3D2]
                p-6
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#C9A24A]/70
                hover:shadow-md
              "
            >

              {/* Card Content */}
              <div>

                <h3 className="
                  font-serif text-2xl font-semibold
                  text-[#1F4D3A]
                  transition-colors duration-300
                  group-hover:text-[#1F4D3A]/75
                ">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#1F4D3A]/80">
                  {item.description}
                </p>

              </div>

              {/* Bottom Explore */}
              <div className="mt-6 flex items-center justify-between">

                <div className="
                  h-0.5 w-10 rounded-full
                  bg-[#C9A24A]
                  transition-all duration-300
                  group-hover:w-14
                " />

                <span className="
                  flex items-center gap-2
                  text-xs font-semibold text-[#1F4D3A]
                  transition-transform duration-300
                  group-hover:translate-x-1
                ">
                  Explore →
                </span>

              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}
 
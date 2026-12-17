"use client";

import {
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
} from "react-icons/fa";

export default function ContactInfo({ outlet, schedule }: any) {
  if (!outlet) return null;

  const contactCards = [
    {
      title: "Our Location",
      subtitle: "Come and visit us",
      icon: FaMapMarkedAlt,
      content: (
        <div className="space-y-1 text-sm leading-6 text-[#1F4D3A]/75">
          <p className="font-semibold text-[#1F4D3A]">
            {outlet.outletName}
          </p>
          <p>{outlet.addressLine1}</p>
          {outlet.addressLine2 && <p>{outlet.addressLine2}</p>}
          <p>{outlet.city}</p>
        </div>
      ),
    },
    {
      title: "Phone",
      subtitle: "We're happy to help",
      icon: FaPhoneAlt,
      content: (
        <div className="space-y-2 text-sm">
          {outlet.phone ? (
            <a
              href={`tel:${outlet.phone}`}
              className="block font-medium text-[#1F4D3A]/75 transition-colors hover:text-[#B87578]"
            >
              {outlet.phone}
            </a>
          ) : (
            <p className="text-[#1F4D3A]/45">Not available</p>
          )}

          {outlet.phone2 && (
            <a
              href={`tel:${outlet.phone2}`}
              className="block font-medium text-[#1F4D3A]/75 transition-colors hover:text-[#B87578]"
            >
              {outlet.phone2}
            </a>
          )}
        </div>
      ),
    },
    {
      title: "Email",
      subtitle: "Send us a message",
      icon: FaEnvelope,
      content: outlet.email ? (
        <a
          href={`mailto:${outlet.email}`}
          className="break-all text-sm font-medium text-[#1F4D3A]/75 transition-colors hover:text-[#B87578]"
        >
          {outlet.email}
        </a>
      ) : (
        <p className="text-sm text-[#1F4D3A]/45">Not available</p>
      ),
    },
    {
      title: "Opening Hours",
      subtitle: "Plan your visit",
      icon: FaCalendarAlt,
      content: (
        <div className="space-y-2 text-sm leading-6 text-[#1F4D3A]/75">
          {schedule?.length > 0 ? (
            schedule.map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))
          ) : (
            <p className="text-[#1F4D3A]/45">Hours not available</p>
          )}
        </div>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7EDDC] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">

      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#E8B4B0]/25 blur-[90px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#CFE3D2]/60 blur-[90px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center sm:mb-14">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#C9A24A]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#A17B35] sm:text-xs">
              We'd Love to Hear From You
            </span>

            <span className="h-px w-9 bg-[#C9A24A]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-[#1F4D3A] sm:text-5xl">
            Get in{" "}
            <span className="italic text-[#B87578]">
              Touch
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#1F4D3A]/70 sm:text-base">
            Whether you're planning a visit, placing an order or simply
            have a question, we're always happy to help.
          </p>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {contactCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="
                  group relative overflow-hidden
                  rounded-2xl
                  border border-[#C9A24A]/30
                  bg-[#FFFDF8]/80
                  p-6 text-center
                  shadow-[0_8px_30px_rgba(31,77,58,0.05)]
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#C9A24A]/80
                  hover:shadow-[0_18px_40px_rgba(31,77,58,0.12)]
                  sm:p-7
                "
              >

                {/* Top Accent */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#1F4D3A] via-[#C9A24A] to-[#1F4D3A] transition-transform duration-300 group-hover:scale-x-100" />

                {/* Icon */}
                <div className="
                  mx-auto mb-5 flex h-14 w-14 items-center justify-center
                  rounded-2xl
                  bg-gradient-to-br from-[#1F4D3A] to-[#173B2C]
                  text-xl text-[#F7EDDC]
                  shadow-lg shadow-[#1F4D3A]/20
                  transition-transform duration-300
                  group-hover:rotate-[-5deg]
                  group-hover:scale-110
                ">
                  <Icon />
                </div>

                {/* Card Title */}
                <h3 className="text-base font-bold tracking-wide text-[#1F4D3A]">
                  {card.title}
                </h3>

                <p className="mb-5 mt-1 text-[11px] font-medium uppercase tracking-wider text-[#A17B35]">
                  {card.subtitle}
                </p>

                {/* Divider */}
                <div className="
                  mx-auto mb-5 h-px w-10
                  bg-[#C9A24A]/70
                  transition-all duration-300
                  group-hover:w-16
                  group-hover:bg-[#B87578]
                " />

                {/* Card Content */}
                <div className="min-h-[76px]">
                  {card.content}
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Decorative Message */}
        <div className="mt-12 text-center sm:mt-14">

          <p className="font-serif text-lg italic text-[#B87578] sm:text-xl">
            Sweet moments begin with a simple hello.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 text-[#C9A24A]">
            <span className="h-px w-10 bg-[#C9A24A]/60" />
            <span className="text-xs">✦</span>
            <span className="h-px w-10 bg-[#C9A24A]/60" />
          </div>

        </div>

      </div>
    </section>
  );
}
 
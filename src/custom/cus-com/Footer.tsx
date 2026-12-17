"use client";

import Link from "next/link";
import React from "react";
import { useLanguage } from "@/store/LanguageContext";
import { Cinzel, Lato, Roboto, Abel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const abel = Abel({
  subsets: ["latin"],
  weight: "400",
});

const fonts = {
  Cinzel: cinzel,
  Abel: abel,
  Lato: lato,
  Roboto: roboto,
};

const fontTitle =
  fonts[process.env.NEXT_PUBLIC_FONT_TITLE as keyof typeof fonts] || cinzel;

const fontDescription =
  fonts[process.env.NEXT_PUBLIC_FONT_DESCRIPTION as keyof typeof fonts] || lato;

const fontPrice =
  fonts[process.env.NEXT_PUBLIC_FONT_PRICE as keyof typeof fonts] || roboto;

type FooterLink = {
  href: string;
  name: string;
};

type Props = {
  outlet?: any;
};

export default function Footer({ outlet }: Props) {
  const { TEXT, BRANDING } = useLanguage();

  // Branding fallbacks
  const fallbackBrand = {
    brand_name:
      outlet?.outletName || BRANDING?.brand_name || "Chhappan Bhog",
    poweredBy: BRANDING?.poweredBy || "Powered by",
    poweredByUrl:
      BRANDING?.poweredByUrl || "https://www.gstadeveloper.com",
    email: outlet?.email || "[Shop email address]",
    address:
      outlet?.address || "Unit 5 Station Road, Cippenham, Slough SL1 6JJ",
  };

  const fallbackText = {
    logo_alt: TEXT?.logo_alt || "Chhappan Bhog Logo",

    sections: {
      links: {
        title: BRANDING?.sections?.links?.title || "Explore",
        items: BRANDING?.sections?.links?.items || [
          { name: "Our Story", href: "#our-story" },
          { name: "Shop Mithai", href: "#shop-mithai" },
          { name: "Gift Boxes", href: "#gift-boxes" },
          { name: "Visit Us", href: "#visit-us" },
        ],
      },

      company: {
        title: BRANDING?.sections?.company?.title || "Information",
        items: BRANDING?.sections?.company?.items || [
          { name: "Allergens", href: "/allergene" },
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms", href: "/terms" },
        ],
      },

      social: {
        title: BRANDING?.sections?.social?.title || "Follow us",
      },
    },
  };

  // Safely get website hostname
  const getHostname = (url?: string) => {
    if (!url) return "";

    try {
      return new URL(
        url.startsWith("http") ? url : `https://${url}`
      ).hostname;
    } catch {
      return url;
    }
  };

  const poweredByHostname = getHostname(fallbackBrand.poweredByUrl);

  return (
    <footer className="relative overflow-hidden bg-[#1F4D3A] pt-16 text-[#F7EDDC] sm:pt-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#C9A24A]/25 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:pb-16">
          {/* Column 1: Brand Section */}
          <div className="lg:pr-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-90"
            >
              {outlet?.logo ? (
                <div className="rounded-xl bg-[#F7EDDC] px-3 py-2">
                  <img
                    className="h-12 w-auto max-w-[180px] object-contain"
                    src={outlet.logo}
                    alt={fallbackText.logo_alt}
                  />
                </div>
              ) : (
                <>
                <div className="rounded-xl bg-[#F7EDDC] px-3 py-2">
                  <img
                    className="h-12 w-auto max-w-[180px] object-contain"
                    src="/images/logo.jpg"
                    alt={fallbackText.logo_alt}
                  />
                </div>
                </>
              )}
            </Link>

            <p
              className={`${fontDescription.className} mt-5 max-w-xs text-sm leading-7 text-[#CFE3D2]`}
            >
              Traditional Indian sweets, made to share. In partnership with
              Anjana Bhog.
            </p>
          </div>

          {/* Column 2: Explore Links */}
          <div>
            <h3
              className={`${fontTitle.className} mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#C9A24A]`}
            >
              {fallbackText.sections.links.title}
            </h3>

            <ul className="space-y-3">
              {fallbackText.sections.links.items.map(
                (item: FooterLink, idx: number) => (
                  <li key={`${item.href}-${idx}`}>
                    <Link
                      href={item.href}
                      className={`${fontDescription.className} text-sm text-[#F7EDDC]/85 transition-colors hover:text-[#C9A24A]`}
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 3: Information Links */}
          <div>
            <h3
              className={`${fontTitle.className} mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#C9A24A]`}
            >
              {fallbackText.sections.company.title}
            </h3>

            <ul className="space-y-3">
              {fallbackText.sections.company.items.map(
                (item: FooterLink, idx: number) => (
                  <li key={`${item.href}-${idx}`}>
                    <Link
                      href={item.href}
                      className={`${fontDescription.className} text-sm text-[#F7EDDC]/85 transition-colors hover:text-[#C9A24A]`}
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h3
              className={`${fontTitle.className} mb-5 text-sm font-semibold uppercase tracking-[0.15em] text-[#C9A24A]`}
            >
              {fallbackText.sections.social.title}
            </h3>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#F7EDDC]/90">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C9A24A]"
              >
                Instagram
              </a>
              <span className="text-[#C9A24A]">•</span>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C9A24A]"
              >
                Facebook
              </a>
              <span className="text-[#C9A24A]">•</span>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#C9A24A]"
              >
                WhatsApp
              </a>
            </div>

            <div className="mt-5">
              <a
                href={`mailto:${fallbackBrand.email}`}
                className={`${fontDescription.className} text-sm text-[#CFE3D2] transition-colors hover:text-[#F7EDDC]`}
              >
                {fallbackBrand.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="bg-[#173b2c] px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          {/* Copyright & Address */}
          <p className="text-xs leading-6 text-[#CFE3D2]/90">
            © {new Date().getFullYear()} {fallbackBrand.brand_name}{" "}
            <span className="mx-1 text-[#C9A24A]">•</span>{" "}
            {fallbackBrand.address}
          </p>

          {/* Powered by */}
          <p className="text-xs text-[#CFE3D2]/80">
            {fallbackBrand.poweredBy}{" "}
            <a
              href={fallbackBrand.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#C9A24A] transition-colors hover:text-[#F7EDDC]"
            >
              {poweredByHostname}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
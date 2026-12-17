"use client";

import { useEffect, useState } from "react";
import { UseSiteContext } from "@/SiteContext/SiteContext";
import dynamic from "next/dynamic";
import Navbar from "@/custom/menu/Navbar";
import Image from "next/image";
import Link from "next/link";
import CartHeader from "../CartBottom/CartHeader";

export const headerFlags = {
  SHOW_LANGUAGE_SWITCHER:
    process.env.NEXT_PUBLIC_SHOW_LANGUAGE_SWITCHER === "1",
  SHOW_LOGIN_BUTTON:
    process.env.NEXT_PUBLIC_SHOW_LOGIN_BUTTON === "1",
};

const FaBars = dynamic(
  () => import("react-icons/fa6").then((mod) => mod.FaBars),
  { ssr: false }
);

const Header = () => {
  const { bargerMenuToggle } = UseSiteContext();

  const [hasMounted, setHasMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setHasMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!hasMounted) return null;

  return (
    <header className="fixed left-0 top-0 z-50 w-full">

      {/* Announcement Bar */}
      <div
        className={`
          overflow-hidden
          bg-[#1F4D3A]
          text-[#F7EDDC]
          transition-all duration-300 ease-in-out
          ${scrolled ? "h-0 opacity-0" : "h-9 opacity-100"}
        `}
      >
        <div className="flex h-9 items-center justify-center px-3">

          <p className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-4 text-[10px] sm:text-xs font-medium tracking-wide">

            <span>Now open in Cippenham</span>

            <span className="text-[#C9A24A]">•</span>

            <span>Tue–Sun 11am–8pm</span>

            <span className="hidden sm:inline text-[#C9A24A]">•</span>

            <span className="hidden sm:inline">Closed Mondays</span>

            <span className="hidden md:inline text-[#C9A24A]">•</span>

            <a
              href="tel:01753202388"
              className="font-semibold hover:text-[#E8B4B0] transition-colors"
            >
              01753 202388
            </a>

          </p>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`
          relative
          h-[72px] sm:h-[80px]
          border-b border-[#C9A24A]/60
          bg-[#F7EDDC]/95
          backdrop-blur-md
          transition-shadow duration-300
          ${scrolled ? "shadow-md" : "shadow-sm"}
        `}
      >

        <div className="mx-auto flex h-full max-w-7xl items-center px-3 sm:px-6 lg:px-12">

          {/* Mobile Hamburger */}
          <button
            onClick={() => bargerMenuToggle(false)}
            className="
              flex items-center justify-center
              p-2
              text-[#1F4D3A]
              hover:text-[#C9A24A]
              transition-colors
              lg:hidden
            "
            aria-label="Open menu"
          >
            <FaBars size={25} />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="
              absolute left-1/2 top-1/2
              -translate-x-1/2 -translate-y-1/2
              lg:static lg:translate-x-0 lg:translate-y-0
              flex shrink-0 items-center
              lg:mr-8
            "
          >
            <Image
              src="/images/logo.jpg"
              alt="Chhappan Bhog - Indian Sweets"
              width={180}
              height={70}
              priority
              className="
                h-12 w-auto
                object-contain
                sm:h-14
                md:h-16
              "
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center lg:flex">
            <Navbar />
          </div>

          {/* Right Side: Order Button + Cart */}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
{/* Cart Icon */}
            <div className="flex shrink-0 items-center">
              <CartHeader />
            </div>
            {/* Order for Collection */}
            <Link
              href="#shop-mithai"
              className="
                inline-flex items-center justify-center
                rounded-full
                bg-[#1F4D3A]
                px-3 py-2.5
                text-[11px] font-semibold
                text-[#F7EDDC]
                shadow-sm
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-[#173B2C]
                hover:shadow-md
                sm:px-5 sm:py-3
                sm:text-sm
              "
            >
              <span className="sm:hidden">Order</span>
              <span className="hidden sm:inline">
                Order for collection
              </span>
            </Link>

            

          </div>

        </div>
      </div>

    </header>
  );
};

export default Header;
 
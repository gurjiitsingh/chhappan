"use client";

import { IoCartOutline } from "react-icons/io5";
import CartCount from "./CartCount";
import { UseSiteContext } from "@/SiteContext/SiteContext";

const CartBottom = () => {
  const { sideBarToggle } = UseSiteContext();

  return (
    <button
      type="button"
      onClick={() => sideBarToggle(true)}
      aria-label="Open shopping cart"
      className="
        group relative flex items-center justify-center
        h-[58px] min-w-[58px]
        rounded-2xl
        border border-[#C9A24A]/50
        bg-gradient-to-br from-[#1F4D3A] via-[#1F4D3A] to-[#173B2C]
        p-3.5
        text-[#F7EDDC]
        shadow-[0_8px_25px_rgba(31,77,58,0.30)]
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-[0_12px_30px_rgba(31,77,58,0.40)]
        active:scale-95
      "
    >
      {/* Subtle Highlight */}
      <span className="
        pointer-events-none absolute inset-0
        rounded-2xl
        bg-gradient-to-br from-white/20 via-transparent to-transparent
        opacity-70
      " />

      {/* Cart Icon */}
      <IoCartOutline
        size={29}
        className="
          relative z-10
          transition-transform duration-300
          group-hover:scale-110
        "
      />

      {/* Quantity Badge */}
      <span className="
        absolute -right-2 -top-2 z-20
        flex h-[23px] min-w-[23px]
        items-center justify-center
        rounded-full
        border-[2px] border-[#F7EDDC]
        bg-[#C9A24A]
        px-1
        text-[11px] font-extrabold
        text-[#1F4D3A]
        shadow-md
      ">
        <CartCount />
      </span>
    </button>
  );
};

export default CartBottom;
 
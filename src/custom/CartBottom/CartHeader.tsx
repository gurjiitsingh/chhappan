"use client";

import { IoBagOutline } from "react-icons/io5";
import CartCount from "./CartCount";
import { UseSiteContext } from "@/SiteContext/SiteContext";

const CartHeader = () => {
  const { sideBarToggle } = UseSiteContext();

  return (
    <button
      type="button"
      onClick={() => sideBarToggle(true)}
      aria-label="Open shopping cart"
      className="
        group flex items-center gap-1.5
        text-[#1F4D3A]
        transition-colors duration-300
        hover:text-[#C9A24A]
      "
    >
      <IoBagOutline
        size={27}
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      />

      <span className="
        flex min-w-[19px] h-[19px]
        items-center justify-center
        rounded-full
        bg-[#1F4D3A]
        px-1
        text-[10px]
        font-bold
        text-[#F7EDDC]
        transition-colors duration-300
        group-hover:bg-[#C9A24A]
      ">
        <CartCount />
      </span>
    </button>
  );
};

export default CartHeader;
 
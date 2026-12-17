"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaStar, FaUtensils } from "react-icons/fa";

export default function BestOfMonth() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/products/featured", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch featured products");
        }

        const products = await res.json();
        setFeaturedProducts(products);
      } catch (err) {
        console.error("Error fetching featured products:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <section
      id="shop-mithai"
      className="relative w-full overflow-hidden border-t border-[#1F4D3A]/10 bg-[#F7EDDC] py-16 font-sans text-[#1F4D3A] sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-block">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A24A]">
                Customer Favourites
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#1F4D3A] sm:text-4xl lg:text-5xl">
              Our most-loved mithai
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1F4D3A]/80 sm:text-base">
              Discover the sweets everyone loves, from timeless Indian
              favourites to our most-loved traditional mithai.
            </p>
          </div>

          <Link
            href="/shop"
            className="shrink-0 text-sm font-semibold text-[#1F4D3A] underline decoration-[#C9A24A] underline-offset-4 transition-colors hover:text-[#173b2c]"
          >
            View all sweets
          </Link>
        </div>

        {/* 2 Rows × 3 Columns Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse overflow-hidden rounded-3xl border border-[#1F4D3A]/10 bg-white/80"
              >
                <div
                  className={`h-56 sm:h-64 ${
                    i % 2 === 0 ? "bg-[#E8B4B0]/40" : "bg-[#CFE3D2]/50"
                  }`}
                />
                <div className="space-y-3 p-5 sm:p-6">
                  <div className="h-6 w-2/3 rounded bg-[#1F4D3A]/10" />
                  <div className="h-4 w-1/2 rounded bg-[#1F4D3A]/10" />
                  <div className="flex items-center justify-between pt-3">
                    <div className="h-5 w-16 rounded bg-[#1F4D3A]/10" />
                    <div className="h-9 w-20 rounded-full bg-[#1F4D3A]/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featuredProducts.slice(0, 6).map((product, i) => {
              // Matches mockup alternating pastel pattern:
              // Row 1: Blush, Mint, Blush | Row 2: Mint, Blush, Mint
              const pastelBg =
                i % 2 === 0 ? "bg-[#E8B4B0]/55" : "bg-[#CFE3D2]/65";

              return (
                <div
                  key={product.id ?? `${product.name}-${i}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1F4D3A]/10 bg-white shadow-sm transition-all duration-300 hover:border-[#C9A24A] hover:shadow-md"
                >
                  {/* Product Image Area */}
                  <div
                    className={`relative h-56 overflow-hidden sm:h-64 ${pastelBg}`}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name || "Traditional Indian mithai"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-[#1F4D3A]/60">
                        <FaUtensils className="text-3xl" />
                        <span className="font-serif text-sm italic">
                          {product.name} photo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Details Area */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1F4D3A] sm:text-2xl">
                        {product.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-[#1F4D3A]/70 sm:text-sm">
                        {product.weight ||
                          product.description ||
                          "500g box • handcrafted fresh"}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2">
                      <span className="text-base font-bold text-[#1F4D3A] sm:text-lg">
                        {product.price
                          ? `£${Number(product.price).toFixed(2)}`
                          : "£ PRICE"}
                      </span>

                      <Link
                        href={
                          product.slug ? `/product/${product.slug}` : `/shop`
                        }
                        className="rounded-full bg-[#1F4D3A] px-6 py-2 text-xs font-semibold text-[#F7EDDC] shadow-sm transition-colors hover:bg-[#173b2c] sm:text-sm"
                      >
                        Add
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-[200px] w-full flex-col items-center justify-center rounded-3xl border border-[#1F4D3A]/10 bg-white/60 px-5 text-center">
            <FaStar className="mb-3 text-2xl text-[#C9A24A]" />

            <p className="font-serif text-xl font-bold text-[#1F4D3A]">
              Our delicious mithai is coming soon!
            </p>

            <p className="mt-2 text-sm text-[#1F4D3A]/75">
              Check back soon to discover our customer favourites.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}


// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import {
//   FaStar,
//   FaChevronLeft,
//   FaChevronRight,
//   FaUtensils,
// } from "react-icons/fa";

// export default function BestOfMonth() {
//   const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
//   const [isLoading, setIsLoading] = useState(true);

//   const scrollRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("/api/products/featured", {
//           cache: "no-store",
//         });

//         if (!res.ok) {
//           throw new Error("Failed to fetch featured products");
//         }

//         const products = await res.json();
//         setFeaturedProducts(products);
//       } catch (err) {
//         console.error("Error fetching featured products:", err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const scroll = (direction: "left" | "right") => {
//     if (!scrollRef.current) return;

//     const { scrollLeft, clientWidth } = scrollRef.current;
//     const amount = clientWidth * 0.72;

//     scrollRef.current.scrollTo({
//       left: scrollLeft + (direction === "left" ? -amount : amount),
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section
//       id="shop-mithai"
//       className="relative w-full overflow-hidden border-t border-[#1F4D3A]/10 bg-[#F7EDDC] py-16 font-sans text-[#1F4D3A] sm:py-24"
//     >
//       <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Heading Area */}
//         <div className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
//           <div>
//             <div className="mb-4 inline-block">
//               <span className="rounded-full border border-[#1F4D3A]/10 bg-[#CFE3D2] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#1F4D3A]">
//                 Customer Favourites
//               </span>
//             </div>

//             <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#1F4D3A] sm:text-4xl lg:text-5xl">
//               Our most-loved mithai
//             </h2>

//             <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1F4D3A]/80 sm:text-base">
//               Discover the sweets everyone loves, from timeless Indian
//               favourites to our most-loved traditional mithai.
//             </p>
//           </div>

//           {/* Right Controls: View All Link + Desktop Scroll Arrows */}
//           <div className="flex shrink-0 items-center gap-4">
//             <Link
//               href="/shop"
//               className="text-sm font-semibold text-[#1F4D3A] underline decoration-[#C9A24A] underline-offset-4 transition-colors hover:text-[#173b2c]"
//             >
//               View all sweets
//             </Link>

//             <div className="hidden items-center gap-2 sm:flex">
//               <button
//                 type="button"
//                 onClick={() => scroll("left")}
//                 aria-label="Scroll products left"
//                 className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F4D3A]/20 bg-white/80 text-[#1F4D3A] transition-all hover:border-[#1F4D3A] hover:bg-[#1F4D3A] hover:text-[#F7EDDC]"
//               >
//                 <FaChevronLeft size={12} />
//               </button>

//               <button
//                 type="button"
//                 onClick={() => scroll("right")}
//                 aria-label="Scroll products right"
//                 className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F4D3A]/20 bg-white/80 text-[#1F4D3A] transition-all hover:border-[#1F4D3A] hover:bg-[#1F4D3A] hover:text-[#F7EDDC]"
//               >
//                 <FaChevronRight size={12} />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Product Slider */}
//         <div className="relative">
//           {/* Mobile Navigation Arrows */}
//           <button
//             type="button"
//             onClick={() => scroll("left")}
//             aria-label="Scroll products left"
//             className="absolute -left-2 top-[38%] z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#1F4D3A]/20 bg-[#1F4D3A] text-[#F7EDDC] shadow-md transition hover:bg-[#173b2c] sm:hidden"
//           >
//             <FaChevronLeft size={11} />
//           </button>

//           <button
//             type="button"
//             onClick={() => scroll("right")}
//             aria-label="Scroll products right"
//             className="absolute -right-2 top-[38%] z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#1F4D3A]/20 bg-[#1F4D3A] text-[#F7EDDC] shadow-md transition hover:bg-[#173b2c] sm:hidden"
//           >
//             <FaChevronRight size={11} />
//           </button>

//           <div
//             ref={scrollRef}
//             className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 pb-4 pt-1"
//           >
//             {isLoading ? (
//               [...Array(4)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="w-[280px] shrink-0 animate-pulse overflow-hidden rounded-3xl border border-[#1F4D3A]/10 bg-white/80 sm:w-[320px]"
//                 >
//                   <div
//                     className={`h-56 sm:h-60 ${
//                       i % 2 === 0 ? "bg-[#E8B4B0]/40" : "bg-[#CFE3D2]/50"
//                     }`}
//                   />
//                   <div className="space-y-3 p-5">
//                     <div className="h-6 w-2/3 rounded bg-[#1F4D3A]/10" />
//                     <div className="h-4 w-1/2 rounded bg-[#1F4D3A]/10" />
//                     <div className="flex items-center justify-between pt-3">
//                       <div className="h-5 w-16 rounded bg-[#1F4D3A]/10" />
//                       <div className="h-9 w-20 rounded-full bg-[#1F4D3A]/20" />
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : featuredProducts.length > 0 ? (
//               featuredProducts.map((product, i) => {
//                 // Alternate between Blush Pink (#E8B4B0) and Mint Green (#CFE3D2) like the mockup
//                 const pastelBg =
//                   i % 2 === 0 ? "bg-[#E8B4B0]/55" : "bg-[#CFE3D2]/65";

//                 return (
//                   <div
//                     key={product.id ?? `${product.name}-${i}`}
//                     className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[#1F4D3A]/10 bg-white shadow-sm transition-all duration-300 hover:border-[#C9A24A] hover:shadow-md sm:w-[320px]"
//                   >
//                     {/* Product Image Area */}
//                     <div
//                       className={`relative h-56 overflow-hidden sm:h-60 ${pastelBg}`}
//                     >
//                       {product.image ? (
//                         <img
//                           src={product.image}
//                           alt={product.name || "Traditional Indian mithai"}
//                           loading="lazy"
//                           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
//                         />
//                       ) : (
//                         <div className="flex h-full flex-col items-center justify-center gap-2 text-[#1F4D3A]/50">
//                           <FaUtensils className="text-3xl" />
//                           <span className="font-serif text-sm italic">
//                             {product.name} photo
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {/* Product Details Area (Matches Mockup White Card Bottom) */}
//                     <div className="flex flex-1 flex-col justify-between p-5">
//                       <div>
//                         <h3 className="font-serif text-xl font-bold text-[#1F4D3A]">
//                           {product.name}
//                         </h3>
//                         <p className="mt-1 line-clamp-2 text-xs text-[#1F4D3A]/70 sm:text-sm">
//                           {product.weight ||
//                             product.description ||
//                             "500g box • handcrafted fresh"}
//                         </p>
//                       </div>

//                       <div className="mt-5 flex items-center justify-between pt-2">
//                         <span className="text-base font-bold text-[#1F4D3A]">
//                           {product.price
//                             ? `£${Number(product.price).toFixed(2)}`
//                             : "£ PRICE"}
//                         </span>

//                         <Link
//                           href={
//                             product.slug
//                               ? `/product/${product.slug}`
//                               : `/shop`
//                           }
//                           className="rounded-full bg-[#1F4D3A] px-5 py-2 text-xs font-semibold text-[#F7EDDC] shadow-sm transition-colors hover:bg-[#173b2c]"
//                         >
//                           Add
//                         </Link>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             ) : (
//               <div className="flex min-h-[200px] w-full flex-col items-center justify-center rounded-3xl border border-[#1F4D3A]/10 bg-white/60 px-5 text-center">
//                 <FaStar className="mb-3 text-2xl text-[#C9A24A]" />

//                 <p className="font-serif text-xl font-bold text-[#1F4D3A]">
//                   Our delicious mithai is coming soon!
//                 </p>

//                 <p className="mt-2 text-sm text-[#1F4D3A]/75">
//                   Check back soon to discover our customer favourites.
//                 </p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
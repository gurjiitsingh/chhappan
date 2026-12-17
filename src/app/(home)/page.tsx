// app/page.tsx

import { Suspense } from "react";
//import AOSInit from "@/components/AOSInit";

 
import BestOfMonth from "@/custom/slider/BestOfMonth";
import ContactInfoWrapper from "@/custom/cus-com/ContactInfoWrapper";
import ProductsWrapper from "@/components/ProductsWrapper";
import CategorySlider from "@/custom/slider/CategorySlider";
import HeroSectionCustom from "@/custom/cus-com/HeroSectionCustom";
import MithaiParallaxBanner from "@/custom/cus-components/MithaiParallaxBanner";
import SweetCelebrationSection from "@/custom/cus-components/SweetCelebrationSection";
import HeroSlider from "@/custom/cus-com/HeroSlider";
import BrandIntroduction from "@/custom/cus-components/BrandIntroduction";
import FontComparison from "@/custom/FontComparison";
import OurStorySection from "@/custom/cus-components/BrandIntroduction";
import GiftBoxesSection from "@/custom/cus-components/GiftBoxesSection";
import TestimonialsSection from "@/custom/cus-components/TestimonialsSection";
import VisitUsSection from "@/custom/cus-components/VisitUsSection";
import OccasionsSection from "@/custom/cus-components/OccasionsSection";

export default function Page() {
  return (
    <main className="text-gray-900 font-sans">

      {/* ✅ Client-only animation init */}
      {/* <AOSInit /> */}

      {/* Sections */}
      <HeroSectionCustom />
     {/* <HeroSlider /> */}

     {/* <FontComparison /> */}
     {/* <BrandIntroduction /> */}
     <OurStorySection />
     <OccasionsSection />
      <BestOfMonth />
      <GiftBoxesSection />
      <TestimonialsSection />
<VisitUsSection />


 

    </main>
  );
}
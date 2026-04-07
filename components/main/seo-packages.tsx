"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { SEO_PACKAGES } from "@/constants";
import { SeoPackageCard } from "@/components/sub/seo-package-card";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SeoPackages = () => {
  return (
    <section
      id="seo-packages"
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center mb-16">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            SEO Paketlerimiz
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mt-6 text-center"
        >
          Size uygun paketi seçin.
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.5)}
          className="cursive text-[20px] text-gray-200 mt-4 text-center max-w-[600px]"
        >
          Her bütçeye uygun SEO çözümleri ile işletmenizi Google&apos;da zirveye taşıyoruz.
        </motion.div>
      </div>

      {/* Package Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row gap-8 items-stretch justify-center flex-wrap"
      >
        {SEO_PACKAGES.map((pkg, index) => (
          <SeoPackageCard key={pkg.name} {...pkg} index={index} />
        ))}
      </motion.div>
    </section>
  );
};

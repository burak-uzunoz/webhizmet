"use client";

import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import { slideInFromBottom } from "@/lib/motion";

type SeoPackageCardProps = {
  name: string;
  price: string;
  description: string;
  features: readonly string[];
  popular?: boolean;
  index: number;
};

export const SeoPackageCard = ({
  name,
  price,
  description,
  features,
  popular,
  index,
}: SeoPackageCardProps) => {
  return (
    <motion.div
      variants={slideInFromBottom(0.2 * index)}
      className={`relative flex flex-col rounded-2xl p-8 min-w-[320px] max-w-[380px] w-full transition-all duration-300 hover:scale-[1.03] ${
        popular
          ? "border-2 border-[#7042f8] bg-[rgba(42,14,97,0.45)] backdrop-blur-md shadow-[0_0_40px_rgba(112,66,248,0.3)]"
          : "border border-[#2A0E61] bg-[rgba(3,0,20,0.5)] backdrop-blur-md"
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 Welcome-box px-4 py-1 border border-[#7042f88b]">
          <span className="Welcome-text text-[11px] font-medium">
            En Popüler
          </span>
        </div>
      )}

      <div className="flex flex-col items-center text-center gap-3 mb-6">
        <h2 className="text-2xl font-bold text-white">{name}</h2>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        <div className="mt-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-4xl font-bold">
            {price}
          </span>
          <span className="text-gray-400 text-sm"> /ay</span>
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#7042f88b] to-transparent mb-6" />

      <ul className="flex flex-col gap-3 flex-1 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <CheckCircleIcon className="h-5 w-5 text-purple-400 mt-0.5 shrink-0" />
            <span className="text-gray-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <motion.a
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href="mailto:info@example.com"
        className={`w-full py-3 rounded-xl text-center font-medium cursor-pointer transition-all duration-300 ${
          popular
            ? "text-white bg-gradient-to-r from-purple-600 to-cyan-600 shadow-[0_0_20px_rgba(112,66,248,0.4)] hover:shadow-[0_0_30px_rgba(112,66,248,0.6)]"
            : "button-primary text-white"
        }`}
      >
        Paket Seç
      </motion.a>
    </motion.div>
  );
};

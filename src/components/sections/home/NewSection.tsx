"use client";

import { useState } from "react";
import {VillaInteriorBanner} from "./DesignYourvilla";

// SVG Icons
const ArrowCircleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="10" stroke="white" strokeWidth="1.5" />
    <path d="M8 11h6M11 8l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);








const problems = [
  { label: "Quality Problems" },
  { label: "Delays during execution" },
  { label: "Poor value for money" },
  { label: "Weak after-sales support" },
];

const features = [
  {
    icon: "/images/icons/lucide_git-compare-arrows.png",
    title: "Multiple Interior Systems",
    desc: "One Factory. Kitchens, wardrobes, doors, and premium window systems—manufactured together in one facility for coordinated villa interiors.",
  },
  {
    icon: "/images/icons/lucide_pencil-ruler.png",
    title: "Coordinated Design",
    desc: "Our designers ensure that kitchens, closets, doors, & window systems complement each other in style & proportion.",
  },
  {
    icon: "/images/icons/lucide_wrench.png",
    title: "After-Sales Support & Maintenance",
    desc: "Our team installs every product with precision to ensure the final result reflects the original design.",
  },
  {
    icon: "/images/icons/lucide_factory.png",
    title: "Precision Manufacturing & Installation",
    desc: "Manufactured in-house. Installed with precision. One accountable team.",
  },
];

export const VillaInteriorSection = () => {

  return (
    <div className="bg-[#ffff]">

    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-10 font-sans">
      <div
        className="w-full max-w-[1201px] bg-[#231F20] rounded-[20px] px-[38px] py-[50px]"
        style={{ gap: "35px", display: "flex", flexDirection: "column" }}
      >
        {/* Section 1: Why Villa Interior Projects Often Become Difficult */}
        <div>
          <h1 className="text-white font-bold text-2xl sm:text-3xl lg:text-[32px] leading-tight mb-3">
            Why Villa Interior Projects Often Become Difficult?
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
            When interior systems are sourced from multiple suppliers, the process becomes fragmented,
            making it difficult to coordinate a consistent final result. The lack of commitment leads to :
          </p>

          {/* Problems grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
            {problems.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="shrink-0">
                   <img src="/images/icons/ei_arrow-left.png" alt={p.label} className="w-6 h-6 sm:w-8 sm:h-8" />
                </span>
                <span className="text-white font-semibold text-sm sm:text-base">{p.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Video Thumbnail */}
        <div className="relative w-full rounded-2xl overflow-hidden aspect-video bg-black">
          {/* Placeholder background image (woodworking craftsman) */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('/images/gallery/video.png')",
            }}
          />
        </div>

        {/* Section 3: The Ideal Factory Approach */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Heading */}
          <div className="lg:w-[220px] shrink-0 flex items-start">
            <h2 className="text-white font-bold text-2xl sm:text-3xl leading-snug">
              The Ideal Factory
              <br />
              Approach
            </h2>
          </div>

          {/* Right: 2x2 features grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, i) => (
              <div key={i} className="flex flex-col gap-2">
                {/* Icon */}
                <div className="mb-1">
                  <img src={feature.icon} alt={feature.title} className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                {/* Title */}
                <h3 className="text-white font-semibold text-sm sm:text-base">{feature.title}</h3>
                {/* Description */}
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

     
    </div>
     <VillaInteriorBanner />
    </div>
  );
}
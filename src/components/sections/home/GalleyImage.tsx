"use client";

import { useState } from "react";

const categories = ["All", "Kitchen", "Door", "Closet", "uPVC Windows"];

// Gallery items with category tags
// Replace src values with your actual image paths
const galleryItems = [
  {
    id: 1,
    src: "/images/gallery/galleryone.png",
    alt: "Modern wood kitchen with marble island",
    category: "Kitchen",
    gridArea: "large-left", // row 1-2, col 1 (big)
  },
  {
    id: 2,
    src: "/images/gallery/gallerytwo.jpg",
    alt: "uPVC glass door with garden view",
    category: "uPVC Windows",
    gridArea: "top-mid",
  },
  {
    id: 3,
    src: "/images/gallery/gallerythree.png",
    alt: "Minimal grey kitchen",
    category: "Kitchen",
    gridArea: "top-right",
  },
  {
    id: 4,
    src: "/images/gallery/galleryfour.png",
    alt: "Bright living room with uPVC windows",
    category: "uPVC Windows",
    gridArea: "mid-right", // spans cols 2-3 row 2
  },
  {
    id: 5,
    src: "/images/gallery/galleryfive.jpg",
    alt: "Walk-in wardrobe closet",
    category: "Closet",
    gridArea: "bot-left",
  },
  {
    id: 6,
    src: "/images/gallery/gallerysix.jpg",
    alt: "Classic white door with arch",
    category: "Door",
    gridArea: "bot-mid",
  },
  {
    id: 7,
    src: "/images/gallery/galleryseven.png",
    alt: "Luxury wood panelled entrance",
    category: "Door",
    gridArea: "bot-right",
  },
];

// Map each item to its CSS grid position (desktop)
const gridStyles: Record<string, string> = {
  "large-left": "col-start-1 col-end-2 row-start-1 row-end-3",
  "top-mid":    "col-start-2 col-end-3 row-start-1 row-end-2",
  "top-right":  "col-start-3 col-end-4 row-start-1 row-end-2",
  "mid-right":  "col-start-2 col-end-4 row-start-2 row-end-3",
  "bot-left":   "col-start-1 col-end-2 row-start-3 row-end-4",
  "bot-mid":    "col-start-2 col-end-3 row-start-3 row-end-4",
  "bot-right":  "col-start-3 col-end-4 row-start-3 row-end-4",
};

export const GallerySection = () => {
  const [active, setActive] = useState("All");

  const filtered = galleryItems.filter(
    (item) => active === "All" || item.category === active
  );

  const isFiltered = active !== "All";

  return (
    <section className="w-full bg-[#2a2727] min-h-screen py-12 px-4 sm:px-8 lg:px-16">
      {/* ── Title ── */}
      <h2 className="text-white text-center font-bold text-2xl sm:text-3xl lg:text-[32px] mb-7 tracking-wide">
        Designed. Built. Delivered
      </h2>

      {/* ── Filter tabs ── */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              active === cat
                ? "bg-white text-black border-white"
                : "bg-transparent text-white border-white/40 hover:border-white/70"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Gallery grid ── */}
      {isFiltered ? (
        /* Filtered view: uniform grid */
        <div className="max-w-[1030px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-2xl bg-[#3a3535] aspect-[4/3] group"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* Placeholder when no image */}
              <div className="absolute inset-0 flex items-end p-3 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xs font-medium bg-black/50 px-2 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* "All" view: exact layout from image */
        <>
          {/* Desktop: custom CSS grid */}
          <div
            className="hidden lg:grid max-w-[1030px] mx-auto gap-3"
            style={{
              gridTemplateColumns: "1fr 1fr 1fr",
              gridTemplateRows: "240px 240px 260px",
            }}
          >
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-2xl bg-[#3a3535] group ${gridStyles[item.gridArea]}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          {/* Tablet: 2-col uniform grid */}
          <div className="hidden sm:grid lg:hidden max-w-[1030px] mx-auto grid-cols-2 gap-3">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl bg-[#3a3535] aspect-[4/3] group"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>

          {/* Mobile: 1-col */}
          <div className="grid sm:hidden max-w-[1030px] mx-auto grid-cols-1 gap-3">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-2xl bg-[#3a3535] aspect-[4/3] group"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── Explore Projects button ── */}
      <div className="flex justify-center mt-10">
        <button
          className="px-10 py-3 rounded-xl text-white font-semibold text-base transition-all duration-200 hover:brightness-110 active:scale-95"
          style={{ background: "#1BBFC9" }}
        >
          Explore Projects
        </button>
      </div>
    </section>
  );
}
/**
 * @file components/GallerySection.tsx
 * @description Interactive on-site workmanship gallery powered by authentic field photos
 * stored in `/public/images/gallery` (curated from completed On Time projects).
 * Features category filtering and an interactive full-view lightbox modal.
 */

"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

type GalleryCategory =
  | "All"
  | "Cleaning"
  | "AC & Cooling"
  | "Plumbing"
  | "Electrical"
  | "Appliances & TV"
  | "Tiling & Finishes";

interface GalleryItem {
  src: string;
  filter: Exclude<GalleryCategory, "All">;
  category: string;
  caption: string;
  tag: string;
}

const categories: GalleryCategory[] = [
  "All",
  "Cleaning",
  "AC & Cooling",
  "Plumbing",
  "Electrical",
  "Appliances & TV",
  "Tiling & Finishes",
];

const galleryItems: GalleryItem[] = [
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/apartment-cleaning.jpeg",
    filter: "Cleaning",
    category: "Professional Cleaning",
    caption: "Residential Apartment Deep Scrub & Sanitization",
    tag: "Residential Care",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/rooftop-ac-repair.jpeg",
    filter: "AC & Cooling",
    category: "AC & Climate Control",
    caption: "Commercial Rooftop Condensing Unit Servicing",
    tag: "HVAC Certified",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/distribution-board-installation.jpg",
    filter: "Electrical",
    category: "Electrical & Safety",
    caption: "Main Distribution Board Rewiring & Breaker Upgrade",
    tag: "Safety Tested",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/sanitary-fittings.jpeg",
    filter: "Plumbing",
    category: "Plumbing & Bathrooms",
    caption: "Modern Bathroom Sanitary Ware & Valve Assembly",
    tag: "Zero-Leak Seal",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/tv-mounting-office.jpeg",
    filter: "Appliances & TV",
    category: "Equipment Setup",
    caption: "Commercial Meeting Room Display Wall Mounting",
    tag: "Laser Leveled",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/bathroom-tiling.jpeg",
    filter: "Tiling & Finishes",
    category: "Tiling & Restoration",
    caption: "Precision Bathroom Wall & Floor Tile Alignment",
    tag: "Waterproof Grout",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/office-cleaning.jpeg",
    filter: "Cleaning",
    category: "Commercial Cleaning",
    caption: "Corporate Workspace Floor & Surface Sanitization",
    tag: "Office Grade",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/shop-refrigerator-repair.jpeg",
    filter: "AC & Cooling",
    category: "Commercial Cooling",
    caption: "Retail Display Chiller Diagnostics & Gas Recharge",
    tag: "Rapid Restore",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/shop-light-installation.jpg",
    filter: "Electrical",
    category: "Commercial Lighting",
    caption: "High-Efficiency Retail LED Ceiling & Track Lighting",
    tag: "Energy Saving",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/shower-installation.jpeg",
    filter: "Plumbing",
    category: "Bathroom Fittings",
    caption: "Concealed Shower Mixer & High-Pressure Fitting",
    tag: "Precision Fit",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/washing-machine-installation.jpeg",
    filter: "Appliances & TV",
    category: "Appliance Setup",
    caption: "Washing Machine Inlet/Drain Hookup & Leveling",
    tag: "Load Tested",
  },
  {
    src: "https://abazkfplmmrxxqzy.public.blob.vercel-storage.com/Public/images/gallery/floor-polishing.jpeg",
    filter: "Tiling & Finishes",
    category: "Surface Finishes",
    caption: "Hard Floor Machine Buffing & Protective Polish",
    tag: "Mirror Finish",
  },
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.filter === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Verified Field Work"
          title="See Our Technicians"
          highlight="In Action On Site"
          description="Authentic photos from our completed cleaning, HVAC, electrical, plumbing, appliance setup, and tiling projects across residential and commercial properties."
        />

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${isActive
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/25"
                  : "bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-600"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                transform: "translateZ(0)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
              className="group relative text-left rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-shadow duration-300 bg-slate-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500 w-full"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={`${item.caption} - On Time Private Limited`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                {/* Top Tag + Expand Hint */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold bg-white/95 text-slate-800 backdrop-blur-md px-3 py-1 rounded-full shadow-xs">
                    {item.tag}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-semibold text-sky-400 block mb-1">
                    {item.category}
                  </span>
                  <p className="text-sm sm:text-base font-bold leading-snug">
                    {item.caption}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Completed by On Time Certified Crew</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous / Next Controls */}
            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-slate-950">
              <Image
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            <div className="p-4 sm:p-5 bg-slate-900 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  {activeLightboxItem.category}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  {activeLightboxItem.caption}
                </h4>
              </div>
              <span className="text-xs font-semibold bg-white/10 text-slate-200 px-3 py-1 rounded-full w-fit">
                {activeLightboxItem.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

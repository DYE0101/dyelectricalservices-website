"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const GALLERY_IMAGES = [
  { src: "/images/kitchen-modern.jpg", alt: "Modern kitchen pendant lighting", category: "Residential" },
  { src: "/images/kitchen-pendant.jpg", alt: "Kitchen pendant light installation", category: "Residential" },
  { src: "/images/kitchen-pendants2.jpg", alt: "Dual kitchen pendant lights", category: "Residential" },
  { src: "/images/bathroom-marble.jpg", alt: "Marble bathroom lighting", category: "Residential" },
  { src: "/images/bathroom-backlit-rect.jpg", alt: "Backlit bathroom mirror", category: "Residential" },
  { src: "/images/outdoor-entertainment.jpg", alt: "Outdoor entertainment area lighting", category: "Exterior" },
];

const CATEGORIES = ["All", "Residential", "Exterior"];

export default function FeaturedGallery() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === active);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-gold text-xs tracking-widest uppercase font-medium mb-3">
              Our Work
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl text-charcoal gold-underline">
              Featured Projects
            </h2>
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 text-sm font-medium border transition-colors duration-200 ${
                  active === cat
                    ? "bg-gold border-gold text-charcoal"
                    : "border-light-gray text-text-mid hover:border-gold hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((img, i) => (
            <div
              key={img.src}
              className={`relative overflow-hidden group ${
                i === 0 ? "sm:col-span-2 lg:col-span-1 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-colors duration-300 flex items-end p-5">
                <span className="text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.alt}
                </span>
              </div>
              <div className="absolute top-3 left-3 bg-gold text-charcoal text-xs font-medium px-2 py-1">
                {img.category}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 border border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-medium px-8 py-3 transition-colors duration-200"
          >
            View Full Portfolio
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

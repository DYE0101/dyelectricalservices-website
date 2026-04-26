import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import PageCTA from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "Project Portfolio | DY Electrical Services Brisbane & Gold Coast",
  description:
    "View our portfolio of residential, commercial, and outdoor electrical projects across Brisbane & Gold Coast. Premium quality workmanship on every job.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Project Portfolio | DY Electrical Services Brisbane & Gold Coast",
    description: "View our portfolio of residential, commercial, and outdoor electrical projects. Premium quality workmanship on every job.",
    url: "/portfolio",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services Portfolio" }],
  },
};

const ALL_IMAGES = [
  { src: "/images/kitchen-modern.jpg", alt: "Modern kitchen pendant lighting installation", category: "Residential", desc: "Custom pendant lighting design for high-end kitchen renovation" },
  { src: "/images/kitchen-pendant.jpg", alt: "Kitchen pendant light over island", category: "Residential", desc: "Single pendant feature lighting over kitchen island bench" },
  { src: "/images/kitchen-pendants2.jpg", alt: "Dual kitchen pendant lights", category: "Residential", desc: "Dual pendant configuration for open-plan dining and kitchen" },
  { src: "/images/bathroom-marble.jpg", alt: "Marble bathroom lighting", category: "Residential", desc: "Vanity lighting for luxury marble bathroom" },
  { src: "/images/bathroom-backlit-rect.jpg", alt: "Backlit rectangular bathroom mirror", category: "Residential", desc: "LED backlit mirror installation with dimmable controls" },
  { src: "/images/bathroom-double-vanity.jpg", alt: "Double vanity bathroom lighting", category: "Residential", desc: "Twin vanity light installation for master ensuite" },
  { src: "/images/bathroom-round-mirror.jpg", alt: "Round backlit bathroom mirror", category: "Residential", desc: "Circular LED mirror with integrated lighting" },
  { src: "/images/shower-niche.jpg", alt: "Shower niche lighting", category: "Residential", desc: "In-shower niche LED accent lighting installation" },
  { src: "/images/outdoor-entertainment.jpg", alt: "Outdoor entertainment area lighting", category: "Exterior", desc: "Full entertainment area electrical and lighting fit-out" },
  { src: "/images/exterior-night.jpg", alt: "Exterior night lighting", category: "Exterior", desc: "Architectural exterior lighting for premium residence" },
  { src: "/images/exterior-landscape.jpg", alt: "Exterior landscape lighting", category: "Exterior", desc: "Garden and landscape feature lighting installation" },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-charcoal pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-widest uppercase mb-3">Our Work</p>
          <h1 className="font-heading text-4xl sm:text-6xl text-white">Project Portfolio</h1>
          <div className="w-16 h-0.5 bg-gold mt-4" />
          <p className="text-white/60 mt-6 max-w-2xl text-lg">
            Every project is completed to the highest standard. Browse our recent work across residential, commercial, and exterior electrical installations.
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_IMAGES.map((img) => (
              <div key={img.src} className="group bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 bg-gold text-charcoal text-xs font-medium px-2 py-1">
                    {img.category}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-text-dark text-sm">{img.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        heading="Like What You See?"
        subheading="Let's create something exceptional for your home or business. Get a free, no-obligation quote today."
        dark
      />
    </>
  );
}

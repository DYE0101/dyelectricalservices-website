import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import PageCTA from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "Electrical Services | DY Electrical Services Brisbane & Gold Coast",
  description:
    "Full range of electrical services: residential new builds, commercial fit-outs, industrial maintenance, and 24/7 emergency electrical repairs across Brisbane & Gold Coast.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Electrical Services | DY Electrical Services Brisbane & Gold Coast",
    description: "Full range of electrical services: residential new builds, commercial fit-outs, industrial maintenance, and 24/7 emergency electrical repairs.",
    url: "/services",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services" }],
  },
};

const SERVICES_DETAIL = [
  {
    id: "residential",
    title: "Residential Electrical",
    subtitle: "Your home, done properly.",
    blurb: "Whether you're building from the ground up or upgrading what's already there, we bring the same standard to every job — clean work, no shortcuts, and an electrician who actually shows up.",
    image: "/images/kitchen-modern.jpg",
    items: [
      "New home builds & construction wiring",
      "Full home rewiring",
      "Switchboard upgrades & safety switches",
      "Lighting design & installation",
      "Power points, USB outlets & data",
      "Ceiling fans & air conditioning wiring",
      "Home renovation electrical",
      "Smoke alarm installation & compliance",
      "Safety inspections",
    ],
  },
  {
    id: "commercial",
    title: "Commercial Electrical",
    subtitle: "Built for business. Ready to scale.",
    blurb: "From retail fit-outs to full office installs, we work around your business — not the other way around. Reliable, code-compliant, and finished on schedule.",
    image: "/images/outdoor-entertainment.jpg",
    items: [
      "Shop & retail fit-outs",
      "Office electrical installations",
      "Three-phase power installations",
      "Commercial lighting systems",
      "Data & communications cabling",
      "Exit & emergency lighting",
      "Switchboard design & installation",
      "Electrical maintenance contracts",
      "Energy efficiency audits",
      "Safety compliance & testing",
    ],
  },
  {
    id: "industrial",
    title: "Industrial Electrical",
    subtitle: "Heavy-duty work handled with precision.",
    blurb: "High-demand environments need an electrician who knows what they're doing. We handle complex industrial installs, faultfinding, and maintenance without cutting corners.",
    image: "/images/exterior-landscape.jpg",
    items: [
      "Industrial switchboard maintenance",
      "Motor & pump wiring",
      "High-voltage installations",
      "Control panel wiring & repairs",
      "Preventive maintenance schedules",
      "Equipment fault diagnosis",
      "Three-phase power solutions",
      "Test & tag services",
      "Thermal imaging inspections",
      "Safety compliance",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-charcoal pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-widest uppercase mb-3">What We Offer</p>
          <h1 className="font-heading text-4xl sm:text-6xl text-white">Our Services</h1>
          <div className="w-16 h-0.5 bg-gold mt-4" />
          <p className="text-white/60 mt-6 max-w-2xl text-lg">
            We don&apos;t do average work. DY Electrical handles everything from new home builds to full commercial fit-outs — done right, on time, in Brisbane &amp; Gold Coast.
          </p>
        </div>
      </div>

      {/* Services */}
      {SERVICES_DETAIL.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-24 ${index % 2 === 0 ? "bg-off-white" : "bg-white"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              {/* Image */}
              <div className={`relative h-80 lg:h-[500px] ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                <p className="text-gold text-xs tracking-widest uppercase mb-2">{service.subtitle}</p>
                <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4 gold-underline">
                  {service.title}
                </h2>
                <p className="text-text-mid text-base leading-relaxed mb-8">{service.blurb}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-text-dark">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <a
                    href={SITE.phoneTel}
                    className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    Get a Free Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <PageCTA
        heading="Ready to Get Started?"
        subheading="Whether it's a quick repair, a full renovation, or a commercial fit-out — get a free quote from your local Brisbane & Gold Coast electrician."
        dark
      />
    </>
  );
}

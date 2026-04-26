import Image from "next/image";

const REASONS = [
  {
    title: "24/7 Emergency Response",
    description: "Electrical emergencies don't keep business hours. We're available around the clock — call anytime.",
  },
  {
    title: "Licensed & Fully Insured",
    description: "All work completed to Australian standards by a licensed Queensland electrical contractor.",
  },
  {
    title: "Residential, Commercial & Industrial",
    description: "One contractor for all your electrical needs — homes, offices, shops, and industrial facilities.",
  },
  {
    title: "Local Brisbane & Gold Coast",
    description: "We're not a national chain. We're local, we know the area, and we care about our community.",
  },
  {
    title: "Premium Craftsmanship",
    description: "Every job is finished to the highest standard. We take pride in clean, quality electrical work.",
  },
];

export default function WhyChooseDY() {
  return (
    <section className="py-24 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="relative h-[500px] lg:h-[600px] order-2 lg:order-1">
            <div className="absolute inset-0">
              <Image
                src="/images/outdoor-entertainment.jpg"
                alt="Premium outdoor entertainment area electrical installation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Gold accent border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold pointer-events-none" />
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2">
            <p className="text-gold text-xs tracking-widest uppercase font-medium mb-3">
              Why DY Electrical
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl text-charcoal mb-10 gold-underline">
              The Premium Choice
              <br />
              for Electrical Excellence
            </h2>

            <ul className="space-y-6">
              {REASONS.map((reason, i) => (
                <li key={reason.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gold text-charcoal flex items-center justify-center text-sm font-bold mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">{reason.title}</h3>
                    <p className="text-text-mid text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import PageCTA from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "About DY Electrical Services | Brisbane & Gold Coast Electrician",
  description:
    "DY Electrical Services is a premium licensed electrician based in Bahrs Scrub, servicing Brisbane and Gold Coast. Learn about our expertise, values, and commitment to quality.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DY Electrical Services | Brisbane & Gold Coast Electrician",
    description: "DY Electrical Services is a premium licensed electrician based in Bahrs Scrub, servicing Brisbane and Gold Coast.",
    url: "/about",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services" }],
  },
};

const VALUES = [
  {
    title: "Quality First",
    desc: "We never cut corners. Every installation, repair, and maintenance job is completed to the highest standard.",
  },
  {
    title: "Honest & Transparent",
    desc: "Clear pricing, honest advice. We tell you what you need — not what maximises our invoice.",
  },
  {
    title: "Always Available",
    desc: "24/7 emergency response because we know electrical problems don't wait for business hours.",
  },
  {
    title: "Local & Personal",
    desc: "We're not a franchise. When you call DY Electrical, you get a local professional who cares about your outcome.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-charcoal pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-widest uppercase mb-3">Our Story</p>
          <h1 className="font-heading text-4xl sm:text-6xl text-white">About DY Electrical</h1>
          <div className="w-16 h-0.5 bg-gold mt-4" />
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px]">
              <Image
                src="/images/exterior-night.jpg"
                alt="DY Electrical quality work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold pointer-events-none" />
            </div>

            <div>
              <p className="text-gold text-xs tracking-widest uppercase mb-3">Who We Are</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-6 gold-underline">
                Premium Electrical,
                <br />
                Personal Service
              </h2>
              <div className="space-y-4 text-text-dark leading-relaxed">
                <p>
                  DY Electrical Services is a licensed electrical contractor based in Bahrs Scrub, servicing residential, commercial, and industrial clients across Brisbane and the Gold Coast.
                </p>
                <p>
                  We built our reputation on doing things right the first time. Whether it&apos;s a luxury kitchen lighting fit-out, a commercial switchboard upgrade, or a 2am emergency callout — every job gets the same commitment to quality and professionalism.
                </p>
                <p>
                  As a local business, we understand that inviting a tradesperson into your home or business is a matter of trust. That&apos;s why we show up on time, communicate clearly, leave the site clean, and stand behind every job we complete.
                </p>
                <p className="font-medium text-charcoal">
                  Licensed · Insured · Local · Available 24/7
                </p>
              </div>

              <div className="mt-8 flex gap-4">
                <a
                  href={SITE.phoneTel}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 py-3 text-sm transition-colors"
                >
                  Call Us Today
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-medium px-6 py-3 text-sm transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-widest uppercase mb-3">How We Work</p>
            <h2 className="font-heading text-4xl text-charcoal gold-underline-center">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((v) => (
              <div key={v.title} className="text-center p-8 border border-light-gray hover:border-gold transition-colors">
                <div className="w-12 h-0.5 bg-gold mx-auto mb-6" />
                <h3 className="font-heading text-xl text-charcoal mb-3">{v.title}</h3>
                <p className="text-text-mid text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "Licensed", label: "QLD Electrical Contractor" },
              { value: "Insured", label: "Public Liability Insurance" },
              { value: "24/7", label: "Emergency Availability" },
              { value: "Brisbane\n& Gold Coast", label: "Service Coverage" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-heading text-2xl text-gold whitespace-pre-line">{item.value}</div>
                <div className="text-white/50 text-xs mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        heading="Work With a Tradesperson You Can Trust"
        subheading="Get a free, no-obligation quote from a licensed Brisbane & Gold Coast electrician who actually shows up on time."
      />
    </>
  );
}

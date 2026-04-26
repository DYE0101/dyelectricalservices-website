import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";
import PageCTA from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "Service Areas | DY Electrical Services Brisbane & Gold Coast",
  description:
    "DY Electrical Services covers all of South Brisbane, Logan, and the Northern Gold Coast. Check if we service your suburb.",
  alternates: { canonical: "/service-areas" },
  openGraph: {
    title: "Service Areas | DY Electrical Services Brisbane & Gold Coast",
    description: "DY Electrical Services covers all of South Brisbane, Logan, and the Northern Gold Coast. Check if we service your suburb.",
    url: "/service-areas",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services — Service Areas" }],
  },
};

const AREA_GROUPS = [
  {
    region: "South Brisbane & Logan",
    areas: [
      "Bahrs Scrub", "Beenleigh", "Logan", "Springwood", "Slacks Creek",
      "Loganholme", "Shailer Park", "Daisy Hill", "Tanah Merah", "Woodridge",
      "Kingston", "Waterford", "Crestmead", "Marsden", "Browns Plains",
      "Underwood", "Rochedale", "Cornubia", "Carbrook", "Edens Landing",
    ],
  },
  {
    region: "Northern Gold Coast",
    areas: [
      "Helensvale", "Oxenford", "Coomera", "Upper Coomera", "Ormeau",
      "Pimpama", "Jacobs Well", "Yatala", "Eagleby", "Bannockburn",
      "Mudgeeraba", "Robina", "Varsity Lakes", "Burleigh Heads",
    ],
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-charcoal pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-widest uppercase mb-3">Where We Work</p>
          <h1 className="font-heading text-4xl sm:text-6xl text-white">Service Areas</h1>
          <div className="w-16 h-0.5 bg-gold mt-4" />
          <p className="text-white/60 mt-6 max-w-2xl text-lg">
            Based in Bahrs Scrub, we cover South Brisbane, the Logan corridor, and the Northern Gold Coast. Not sure if we cover your suburb? Call us.
          </p>
        </div>
      </div>

      {/* Area Groups */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {AREA_GROUPS.map((group) => (
              <div key={group.region}>
                <h2 className="font-heading text-2xl text-charcoal mb-6 gold-underline">
                  {group.region}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8">
                  {group.areas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 text-sm text-text-dark"
                    >
                      <span className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Not listed note */}
          <div className="mt-16 bg-white border border-light-gray p-8 text-center">
            <h3 className="font-heading text-2xl text-charcoal mb-3">
              Don&apos;t See Your Suburb?
            </h3>
            <p className="text-text-mid mb-6 max-w-lg mx-auto">
              Our coverage area continues to expand. Contact us and we&apos;ll let you know if we can help — we often travel beyond our listed suburbs for the right job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 py-3 text-sm transition-colors"
              >
                Call {SITE.phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-charcoal text-charcoal hover:bg-charcoal hover:text-white font-medium px-6 py-3 text-sm transition-colors"
              >
                Send an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEO suburb content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-charcoal mb-6">
            Your Local Brisbane & Gold Coast Electrician
          </h2>
          <div className="space-y-4 text-text-dark leading-relaxed">
            <p>
              DY Electrical Services is a locally owned electrical contractor operating across South East Queensland. Based in Bahrs Scrub, we are perfectly positioned to service the growing corridor between Brisbane and the Gold Coast — covering suburbs from Springwood and Beenleigh through to Coomera, Helensvale, and beyond.
            </p>
            <p>
              Unlike national franchise electricians, we&apos;re a local operation. When you call DY Electrical, you get a Brisbane-based professional who knows the area, understands local building styles, and is invested in delivering quality work that lasts.
            </p>
            <p>
              Whether you&apos;re a homeowner in Browns Plains needing a switchboard upgrade, a business owner in Springwood requiring commercial fit-out work, or a property manager in Beenleigh needing reliable maintenance support — DY Electrical is your trusted local choice.
            </p>
          </div>
        </div>
      </section>

      <PageCTA
        heading="Need an Electrician in Your Area?"
        subheading="Based in Bahrs Scrub, we cover South Brisbane, Logan, and the Gold Coast. Get a free quote from your local licensed electrician."
        dark
      />
    </>
  );
}

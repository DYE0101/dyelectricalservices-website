import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import PageCTA from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "24/7 Emergency Electrician Brisbane & Gold Coast | DY Electrical",
  description:
    "Emergency electrician available 24/7 across Brisbane & Gold Coast. Power outage, sparks, switchboard faults — call 0477 766 678 for immediate response.",
  alternates: { canonical: "/emergency" },
  openGraph: {
    title: "24/7 Emergency Electrician Brisbane & Gold Coast | DY Electrical",
    description: "Emergency electrician available 24/7. Power outage, sparks, switchboard faults — call 0477 766 678 for immediate response.",
    url: "/emergency",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services — 24/7 Emergency" }],
  },
};

const EMERGENCIES = [
  "Complete power outage (total loss of power)",
  "Sparks or burning smell from outlets or switchboard",
  "Switchboard tripping repeatedly",
  "Exposed or damaged wiring",
  "Electrical shocks from appliances or outlets",
  "Flood or water damage to electrical systems",
  "Storm damage to electrical infrastructure",
  "Overloaded circuits causing safety risk",
  "Smoke or fire from electrical equipment",
  "Loss of power to essential medical equipment",
];

const STEPS = [
  {
    step: "1",
    title: "Call Us Immediately",
    desc: `Dial ${SITE.phoneDisplay} — we answer 24/7, 365 days a year. No automated systems, a real person picks up.`,
  },
  {
    step: "2",
    title: "We Assess Your Situation",
    desc: "We'll ask key questions to understand the severity and dispatch accordingly. Safety advice given over the phone if needed.",
  },
  {
    step: "3",
    title: "Fast On-Site Response",
    desc: "We get to you as quickly as possible across Brisbane & Gold Coast. Fully equipped to resolve most emergencies in a single visit.",
  },
  {
    step: "4",
    title: "Problem Resolved",
    desc: "We fix the issue safely, explain what happened, and ensure your home or business is safe before we leave.",
  },
];

export default function EmergencyPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-charcoal pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase mb-4">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                Available Right Now
              </div>
              <h1 className="font-heading text-4xl sm:text-6xl text-white mb-4">
                24/7 Emergency
                <br />
                <span className="text-gold">Electrical Service</span>
              </h1>
              <div className="w-16 h-0.5 bg-gold mb-6" />
              <p className="text-white/60 text-lg max-w-xl">
                Electrical emergencies are dangerous and stressful. We respond fast, work safely, and get your power back on — any hour, any day.
              </p>
            </div>
            <div className="flex-shrink-0 text-center lg:text-right">
              <p className="text-white/50 text-sm mb-3 uppercase tracking-widest">Emergency Hotline</p>
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-charcoal font-bold text-2xl sm:text-3xl px-10 py-6 transition-colors"
              >
                <PhoneIcon />
                {SITE.phoneDisplay}
              </a>
              <p className="text-white/40 text-xs mt-3">Brisbane & Gold Coast · 24/7/365</p>
            </div>
          </div>
        </div>
      </div>

      {/* What Counts as Emergency */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-gold text-xs tracking-widest uppercase mb-3">Don&apos;t Wait</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-8 gold-underline">
                What Counts as an Emergency?
              </h2>
              <ul className="space-y-3">
                {EMERGENCIES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-text-dark">
                    <span className="text-gold mt-0.5 text-lg leading-none">⚡</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-5 bg-gold/10 border-l-4 border-gold">
                <p className="text-sm text-charcoal font-medium">
                  If you&apos;re unsure whether it&apos;s an emergency — call us. It&apos;s always better to be safe.
                </p>
              </div>
            </div>

            {/* How it works */}
            <div>
              <p className="text-gold text-xs tracking-widest uppercase mb-3">The Process</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-8 gold-underline">
                How It Works
              </h2>
              <div className="space-y-8">
                {STEPS.map((s) => (
                  <div key={s.step} className="flex gap-5">
                    <div className="flex-shrink-0 w-10 h-10 bg-gold text-charcoal font-bold flex items-center justify-center text-lg">
                      {s.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-charcoal mb-1">{s.title}</h3>
                      <p className="text-text-mid text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl text-white mb-4">
            While You Wait — Stay Safe
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 text-left max-w-4xl mx-auto">
            {[
              { title: "Don't Touch", desc: "Never touch exposed wires or damaged electrical fittings." },
              { title: "Switch Off", desc: "If safe to do so, turn off the main switch at your switchboard." },
              { title: "Stay Clear", desc: "Keep everyone away from the affected area until we arrive." },
            ].map((tip) => (
              <div key={tip.title} className="border border-charcoal-light p-6">
                <h3 className="text-gold font-semibold mb-2">{tip.title}</h3>
                <p className="text-white/60 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-3 bg-gold hover:bg-gold-light text-charcoal font-bold text-xl px-10 py-5 transition-colors"
            >
              <PhoneIcon />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <PageCTA
        heading="Not an Emergency? Get a Quote Anyway."
        subheading="Planning ahead or need non-urgent electrical work? Send us the details and we'll get back to you with a free, no-obligation quote."
      />
    </>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

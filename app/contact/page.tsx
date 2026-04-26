import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | DY Electrical Services Brisbane & Gold Coast",
  description:
    "Get a free electrical quote or book a service. Call 0477 766 678 or fill in our contact form. DY Electrical Services — Brisbane & Gold Coast.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | DY Electrical Services Brisbane & Gold Coast",
    description: "Get a free electrical quote or book a service. Call 0477 766 678 or fill in our contact form.",
    url: "/contact",
    images: [{ url: "/images/kitchen-modern.jpg", width: 1200, height: 630, alt: "DY Electrical Services" }],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-charcoal pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-widest uppercase mb-3">Get In Touch</p>
          <h1 className="font-heading text-4xl sm:text-6xl text-white">Contact Us</h1>
          <div className="w-16 h-0.5 bg-gold mt-4" />
          <p className="text-white/60 mt-6 text-lg">
            Free quotes · Fast response · No obligation
          </p>
        </div>
      </div>

      {/* Contact Content */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Info */}
            <div>
              <h2 className="font-heading text-3xl text-charcoal mb-8 gold-underline">
                How to Reach Us
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center flex-shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Phone</p>
                    <a href={SITE.phoneTel} className="text-gold text-xl font-medium hover:text-gold-light transition-colors">
                      {SITE.phoneDisplay}
                    </a>
                    <p className="text-text-mid text-sm mt-0.5">24/7 for emergencies · Mon–Fri 7am–6pm general</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center flex-shrink-0">
                    <EmailIcon />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Email</p>
                    <a href={`mailto:${SITE.email}`} className="text-gold hover:text-gold-light transition-colors">
                      {SITE.email}
                    </a>
                    <p className="text-text-mid text-sm mt-0.5">We respond within 1 business hour</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center flex-shrink-0">
                    <LocationIcon />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Service Area</p>
                    <p className="text-text-dark">Brisbane & Gold Coast, QLD</p>
                    <p className="text-text-mid text-sm mt-0.5">Based in Bahrs Scrub · Full South East QLD coverage</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center flex-shrink-0">
                    <FacebookIcon />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Facebook</p>
                    <a
                      href={SITE.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-gold-light transition-colors"
                    >
                      DY Electrical Services
                    </a>
                    <p className="text-text-mid text-sm mt-0.5">Follow us for project updates</p>
                  </div>
                </div>
              </div>

              {/* Emergency box */}
              <div className="mt-10 bg-charcoal p-6 border-l-4 border-gold">
                <p className="text-gold font-semibold mb-1">⚡ Electrical Emergency?</p>
                <p className="text-white/70 text-sm mb-3">Don&apos;t fill in the form — call us directly right now.</p>
                <a
                  href={SITE.phoneTel}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-bold px-5 py-3 text-sm transition-colors"
                >
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <h2 className="font-heading text-3xl text-charcoal mb-8 gold-underline">
                Book Your Free Quote
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-5 h-5 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

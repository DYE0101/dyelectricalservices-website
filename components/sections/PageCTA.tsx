"use client";

import { useActionState, useEffect } from "react";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { trackEvent } from "@/lib/analytics";
import { SITE } from "@/lib/constants";

const SERVICE_TYPES = [
  "Residential – New Build / Renovation",
  "Residential – Maintenance / Repair",
  "Commercial – Installation",
  "Commercial – Maintenance",
  "Switchboard Upgrade / Safety Switch",
  "24/7 Emergency",
  "Other / Not Sure",
];

const initialState: ContactFormState = { success: false, message: "" };

type Props = {
  heading?: string;
  subheading?: string;
  dark?: boolean;
};

export default function PageCTA({
  heading = "Get a Free Quote Today",
  subheading = "Tell us what you need and we'll get back to you fast. No obligation, no pressure.",
  dark = false,
}: Props) {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  useEffect(() => {
    if (state.success) {
      trackEvent("form_submit", {
        event_category: "conversion",
        event_label: "page_cta_quote_request",
      });
    }
  }, [state.success]);

  const bg = dark ? "bg-charcoal" : "bg-off-white";
  const headingColor = dark ? "text-white" : "text-charcoal";
  const subColor = dark ? "text-white/60" : "text-text-mid";
  const labelColor = dark ? "text-white/80" : "text-charcoal";
  const inputClass = dark
    ? "w-full border border-charcoal-light bg-charcoal-mid text-white placeholder-white/30 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
    : "w-full border border-light-gray bg-white text-charcoal placeholder-text-mid px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors";
  const dividerColor = dark ? "border-charcoal-light" : "border-light-gray";

  if (state.success) {
    return (
      <section className={`${bg} py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-gold text-5xl mb-4">✓</div>
          <h3 className={`font-heading text-2xl ${headingColor} mb-3`}>Enquiry Received!</h3>
          <p className={subColor}>We'll be in touch with you shortly.</p>
          <p className={`${subColor} mt-2 text-sm`}>
            Need us sooner?{" "}
            <a href={SITE.phoneTel} className="text-gold font-medium hover:text-gold-light">
              Call {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={`${bg} py-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: messaging + contact options */}
          <div>
            <p className="text-gold text-xs tracking-widest uppercase font-medium mb-3">
              Free Quote
            </p>
            <h2 className={`font-heading text-3xl sm:text-4xl ${headingColor} mb-4 gold-underline`}>
              {heading}
            </h2>
            <p className={`${subColor} mt-6 text-base leading-relaxed max-w-md`}>
              {subheading}
            </p>

            {/* Trust signals */}
            <ul className="mt-8 space-y-3">
              {[
                "Free, no-obligation quotes",
                "Fast response — usually same day",
                "Licensed & insured QLD electrician",
                "Upfront pricing, no surprise bills",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-5 h-5 bg-gold flex items-center justify-center flex-shrink-0">
                    <CheckIcon />
                  </span>
                  <span className={`text-sm ${dark ? "text-white/70" : "text-text-dark"}`}>{item}</span>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className={`border-t ${dividerColor} mt-10 pt-8`}>
              <p className={`text-xs tracking-widest uppercase ${dark ? "text-white/40" : "text-text-mid"} mb-4`}>
                Prefer to talk?
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SITE.phoneTel}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal font-bold px-6 py-3 text-sm transition-colors"
                >
                  <PhoneIcon />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 border ${dark ? "border-white/20 text-white hover:border-gold hover:text-gold" : "border-charcoal text-charcoal hover:bg-charcoal hover:text-white"} font-medium px-6 py-3 text-sm transition-colors`}
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className={`${dark ? "bg-charcoal-mid border border-charcoal-light" : "bg-white border border-light-gray"} p-8`}>
            <h3 className={`font-heading text-xl ${headingColor} mb-6`}>
              Send Us a Message
            </h3>

            {/* Honeypot */}
            <div className="hidden" aria-hidden>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {state.message && !state.success && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm mb-4">
                {state.message}
              </div>
            )}

            <form action={formAction} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-medium ${labelColor} mb-1.5 uppercase tracking-wide`}>
                    Name <span className="text-gold">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium ${labelColor} mb-1.5 uppercase tracking-wide`}>
                    Phone <span className="text-gold">*</span>
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="04XX XXX XXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-medium ${labelColor} mb-1.5 uppercase tracking-wide`}>
                  Service
                </label>
                <select name="serviceType" className={inputClass}>
                  <option value="">Select a service...</option>
                  {SERVICE_TYPES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-xs font-medium ${labelColor} mb-1.5 uppercase tracking-wide`}>
                  Job Details <span className="text-gold">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Briefly describe what you need..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full bg-gold hover:bg-gold-light disabled:opacity-60 text-charcoal font-bold px-8 py-4 text-sm tracking-wide transition-colors duration-200"
              >
                {pending ? "Sending..." : "Request Free Quote"}
              </button>

              <p className={`text-xs text-center ${dark ? "text-white/30" : "text-text-mid"}`}>
                For emergencies call directly:{" "}
                <a href={SITE.phoneTel} className="text-gold font-medium">
                  {SITE.phoneDisplay}
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg className="w-3 h-3 text-charcoal" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

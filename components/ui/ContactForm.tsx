"use client";

import { useActionState, useEffect } from "react";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { trackEvent } from "@/lib/analytics";

const SERVICE_TYPES = [
  "Residential electrical",
  "Commercial electrical",
  "Switchboard upgrade",
  "Lighting or power points",
  "Renovation or new build",
  "Emergency fault",
  "Other / not sure",
];

const initialState: ContactFormState = { success: false, message: "" };

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  useEffect(() => {
    if (state.success) {
      trackEvent("form_submit", {
        event_category: "conversion",
        event_label: "enquiry_form",
      });
    }
  }, [state.success]);

  if (state.success) {
    return (
      <div className="border border-gold/30 bg-charcoal px-6 py-10 text-center text-white shadow-2xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-2xl font-bold text-charcoal">
          OK
        </div>
        <h3 className="font-heading mb-2 text-2xl">Enquiry Sent</h3>
        <p className="text-sm leading-relaxed text-white/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className={compact ? "space-y-4" : "space-y-5"}>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && !state.success && (
        <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required placeholder="Your name" />
        <Field label="Phone" name="phone" type="tel" required placeholder="04XX XXX XXX" />
      </div>

      <Field label="Email" name="email" type="email" placeholder="you@example.com" />

      <div>
        <label htmlFor="serviceType" className="mb-1.5 block text-sm font-medium text-charcoal">
          Service needed
        </label>
        <select
          id="serviceType"
          name="serviceType"
          className="w-full border border-light-gray bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-gold"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_TYPES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
          Job details <span className="text-gold">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={compact ? 4 : 5}
          placeholder="Tell us what you need help with, where the job is, and how urgent it is."
          className="w-full resize-none border border-light-gray bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-text-mid focus:border-gold"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending enquiry..." : "Send Enquiry"}
      </button>

      <p className="text-center text-xs text-text-mid">
        Urgent job? Call{" "}
        <a href="tel:0477766678" className="font-semibold text-gold">
          0477 766 678
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-charcoal">
        {label} {required && <span className="text-gold">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-light-gray bg-white px-4 py-3 text-sm text-charcoal outline-none transition-colors placeholder:text-text-mid focus:border-gold"
      />
    </div>
  );
}

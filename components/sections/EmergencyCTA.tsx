import Link from "next/link";
import { MotionDiv, MotionSection } from "@/components/ui/Motion";
import { SITE } from "@/lib/constants";

export default function EmergencyCTA() {
  return (
    <MotionSection
      className="bg-off-white py-20 sm:py-24"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionDiv
          className="grid gap-8 bg-charcoal p-8 text-white shadow-2xl sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
          initial={{ scale: 0.98 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">
              Ready for Vercel deployment
            </p>
            <h2 className="font-heading mb-4 text-3xl text-white sm:text-5xl">
              Need an electrician customers can actually reach?
            </h2>
            <p className="max-w-2xl text-base leading-7 text-white/65">
              Call now for urgent electrical faults, or send the enquiry form for quotes,
              maintenance and renovation work.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center justify-center bg-gold px-8 py-4 text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:bg-gold-light"
            >
              Call {SITE.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-gold hover:text-gold"
            >
              Open quote form
            </Link>
          </div>
        </MotionDiv>
      </div>
    </MotionSection>
  );
}

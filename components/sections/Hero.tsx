import Image from "next/image";
import ContactForm from "@/components/ui/ContactForm";
import { MotionDiv, MotionSection } from "@/components/ui/Motion";
import { SITE } from "@/lib/constants";

const stats = [
  "Licensed & insured",
  "Upfront quotes",
  "Emergency response",
  "Brisbane, Logan & Gold Coast",
];

export default function Hero() {
  return (
    <MotionSection
      className="relative overflow-hidden bg-charcoal pt-28 text-white lg:min-h-screen lg:pt-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Image
        src="/images/kitchen-modern.jpg"
        alt="Modern kitchen lighting installed by DY Electrical Services"
        fill
        priority
        quality={90}
        className="object-cover opacity-28"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/92 to-charcoal/68" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24">
        <MotionDiv
          className="flex flex-col justify-center"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="mb-7 inline-flex w-fit items-center gap-2 border border-gold/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Local electrical specialist
          </div>

          <h1 className="font-heading max-w-4xl text-4xl font-semibold leading-[1.05] tracking-normal text-white sm:text-5xl lg:text-7xl">
            DY Electrical Services
            <span className="mt-3 block text-gold">Powering homes and businesses across SEQ.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/72">
            Licensed electrical work for renovations, maintenance, switchboard upgrades, lighting,
            power points and urgent faults across Brisbane, Logan and the Gold Coast.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center justify-center bg-gold px-7 py-4 text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:bg-gold-light"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:border-gold hover:text-gold"
            >
              Text or WhatsApp
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat} className="border border-white/12 bg-white/[0.04] px-3 py-3">
                <p className="text-sm font-semibold leading-snug text-white/86">{stat}</p>
              </div>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="bg-off-white p-5 text-charcoal shadow-2xl sm:p-7 lg:mt-4"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gold">Free enquiry</p>
          <h2 className="font-heading mb-3 text-3xl text-charcoal">Get a fast quote</h2>
          <p className="mb-6 text-sm leading-6 text-text-mid">
            Send the job details and DY Electrical Services will get back to you. For emergencies,
            call directly.
          </p>
          <ContactForm compact />
        </MotionDiv>
      </div>
    </MotionSection>
  );
}

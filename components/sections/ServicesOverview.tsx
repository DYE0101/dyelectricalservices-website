import Link from "next/link";
import { MotionDiv, MotionSection } from "@/components/ui/Motion";
import { SERVICES } from "@/lib/constants";

export default function ServicesOverview() {
  return (
    <MotionSection
      className="bg-off-white py-20 sm:py-24"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">Services</p>
          <h2 className="font-heading text-4xl text-charcoal sm:text-5xl">
            Electrical services built around real jobs, not vague promises.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <MotionDiv
              key={service.title}
              className="group border border-light-gray bg-white p-7 transition-all hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center bg-charcoal text-gold">
                <ServiceIcon type={service.icon} />
              </div>
              <h3 className="font-heading mb-3 text-2xl text-charcoal">{service.title}</h3>
              <p className="mb-6 text-sm leading-6 text-text-mid">{service.description}</p>
              <Link
                href={service.href}
                className="text-sm font-bold uppercase tracking-wide text-gold group-hover:text-gold-dark"
              >
                Learn more <span aria-hidden="true">-&gt;</span>
              </Link>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function ServiceIcon({ type }: { type: string }) {
  if (type === "home") {
    return (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    );
  }

  if (type === "building") {
    return (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm4 4H9v-2h2v2zm0-4H9v-2h2v2zm4 4h-2v-2h2v2zm0-4h-2v-2h2v2zm4 4h-2v-2h2v2z" />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 15.5-3.5-3.5 1.41-1.41L11 13.67l4.59-4.58L17 10.5l-6 6z" />
      </svg>
    );
  }

  return (
    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M7 2v11h3v9l7-12h-4l4-8z" />
    </svg>
  );
}

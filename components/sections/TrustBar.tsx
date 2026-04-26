import { MotionDiv, MotionSection } from "@/components/ui/Motion";
import { TRUST_SIGNALS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <MotionSection
      className="bg-charcoal py-16 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold">Trust signals</p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              The things customers check before they call.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/60">
            Inspired by what the best Australian trade sites do well: clear proof, visible contact
            options and confidence before the first conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_SIGNALS.map((signal, index) => (
            <MotionDiv
              key={signal.title}
              className="border border-white/10 bg-white/[0.04] p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-sm font-black text-charcoal">
                {index + 1}
              </div>
              <h3 className="mb-2 font-semibold text-white">{signal.title}</h3>
              <p className="text-sm leading-6 text-white/58">{signal.description}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

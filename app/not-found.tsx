import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="bg-charcoal min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-md">
        <p className="text-gold text-xs tracking-widest uppercase mb-4">404</p>
        <h1 className="font-heading text-5xl text-white mb-4">Page Not Found</h1>
        <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
        <p className="text-white/60 mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 py-3 text-sm transition-colors"
          >
            Back to Home
          </Link>
          <a
            href={SITE.phoneTel}
            className="border border-gold text-gold hover:bg-gold/10 font-semibold px-6 py-3 text-sm transition-colors"
          >
            Call {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

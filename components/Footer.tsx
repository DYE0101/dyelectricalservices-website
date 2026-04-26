import Link from "next/link";
import Image from "next/image";
import { SITE, NAV_LINKS, SERVICE_AREAS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Emergency Banner */}
      <div className="bg-gold py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-charcoal font-semibold text-sm">
            ⚡ Electrical Emergency? Available 24 Hours, 7 Days a Week
          </p>
          <a
            href={SITE.phoneTel}
            className="text-charcoal font-bold text-lg hover:text-charcoal-mid transition-colors"
          >
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo-white.png"
              alt="DY Electrical Services"
              width={150}
              height={48}
              className="h-12 w-auto mb-4"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Premium electrical services for Brisbane & Gold Coast. Licensed, insured, and available 24/7 for emergencies.
            </p>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-gold transition-colors text-sm"
            >
              <FacebookIcon />
              Follow us on Facebook
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="text-white/60 hover:text-gold transition-colors text-sm">
                  Service Areas
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">
              Service Areas
            </h4>
            <ul className="space-y-1">
              {SERVICE_AREAS.slice(0, 10).map((area) => (
                <li key={area} className="text-white/60 text-sm">{area}</li>
              ))}
              <li>
                <Link href="/service-areas" className="text-gold hover:text-gold-light text-sm">
                  View all areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={SITE.phoneTel}
                  className="flex items-start gap-2 text-white/60 hover:text-gold transition-colors text-sm"
                >
                  <PhoneIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-2 text-white/60 hover:text-gold transition-colors text-sm"
                >
                  <EmailIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <LocationIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{SITE.address}<br />{SITE.areas}</span>
              </li>
              <li className="text-white/60 text-sm">
                <span className="text-gold font-medium">Emergency:</span> 24/7<br />
                <span className="text-gold font-medium">General:</span> Mon–Fri 7am–6pm
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-charcoal-light flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} DY Electrical Services. All rights reserved. Licensed Electrical Contractor QLD.
          </p>
          <p className="text-white/40 text-xs">
            Serving Brisbane & Gold Coast, Queensland
          </p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-4 h-4"} fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-4 h-4"} fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className ?? "w-4 h-4"} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

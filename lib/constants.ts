export const SITE = {
  name: "DY Electrical Services",
  phone: "0477766678",
  phoneDisplay: "0477 766 678",
  phoneTel: "tel:0477766678",
  email: "admin@dyelectricalservices.com.au",
  address: "Bahrs Scrub, QLD",
  areas: "Brisbane, Logan & Gold Coast",
  facebook: "https://www.facebook.com/dyelectricalservices/",
  whatsapp: "https://wa.me/61477766678",
  tagline: "Licensed electrical work without the call-centre runaround.",
  subTagline: "Residential, commercial, emergency and renovation electrical services across South East Queensland.",
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Emergency", href: "/emergency" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    title: "Residential Electrical",
    description: "Power points, lighting, fans, smoke alarms, switchboards, renovations and new home wiring.",
    icon: "home",
    href: "/services#residential",
  },
  {
    title: "Commercial Electrical",
    description: "Fit-outs, fault finding, scheduled maintenance and compliant electrical work for busy businesses.",
    icon: "building",
    href: "/services#commercial",
  },
  {
    title: "Switchboards & Safety",
    description: "Switchboard upgrades, safety switches, surge protection and electrical safety checks.",
    icon: "shield",
    href: "/services#residential",
  },
  {
    title: "Emergency Electrician",
    description: "Fast help for power loss, tripping circuits, burning smells, storm damage and urgent faults.",
    icon: "emergency",
    href: "/emergency",
  },
] as const;

export const TRUST_SIGNALS = [
  {
    title: "Licensed & Insured",
    description: "Qualified Queensland electrical contractor with compliant workmanship.",
  },
  {
    title: "Local SEQ Specialist",
    description: "Based in Bahrs Scrub and servicing Brisbane, Logan and the Gold Coast.",
  },
  {
    title: "Upfront Quotes",
    description: "Clear scope, practical advice and no surprise work added halfway through.",
  },
  {
    title: "Clean, Tidy Work",
    description: "Premium finishes for homes, renovations, commercial spaces and outdoor areas.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Sarah M.",
    suburb: "Mudgeeraba, Gold Coast",
    rating: 5,
    text: "Absolutely fantastic service. Quick response, professional work, and the kitchen lighting looks incredible. Highly recommend DY Electrical.",
  },
  {
    name: "James T.",
    suburb: "Carindale, Brisbane",
    rating: 5,
    text: "Called for an emergency at 10pm and the issue was sorted fast. Everything was explained clearly. Brilliant service.",
  },
  {
    name: "Michelle R.",
    suburb: "Beenleigh, QLD",
    rating: 5,
    text: "Used DY Electrical for a bathroom renovation rewire. The attention to detail was outstanding. Fair pricing and exceptional quality.",
  },
] as const;

export const SERVICE_AREAS = [
  "Bahrs Scrub", "Beenleigh", "Logan", "Springwood", "Slacks Creek",
  "Loganholme", "Shailer Park", "Daisy Hill", "Tanah Merah", "Woodridge",
  "Kingston", "Waterford", "Crestmead", "Marsden", "Browns Plains",
  "Underwood", "Rochedale", "Cornubia", "Carbrook", "Edens Landing",
  "Helensvale", "Oxenford", "Coomera", "Upper Coomera", "Ormeau",
  "Pimpama", "Jacobs Well", "Yatala", "Eagleby", "Bannockburn",
  "Mudgeeraba", "Robina", "Varsity Lakes", "Burleigh Heads",
] as const;

import type { MetadataRoute } from "next";

const BASE = "https://dyelectricalservices.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE,                         lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/services`,           lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/emergency`,          lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/service-areas`,      lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/portfolio`,          lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about`,              lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}

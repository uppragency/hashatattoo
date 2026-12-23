import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/services";
import { publishedGuides } from "@/lib/guides";
import { areas } from "@/lib/areas";
import { items } from "@/lib/portfolio";
import { stylePages } from "@/lib/styles";

/** Data ultimei modificari de continut a paginilor fixe. Actualizeaz-o cand se schimba continutul. */
const UNCHANGED = "2026-10-28";
const SITE_UPDATED = "2026-12-23";

const img = (f: string) => `${SITE_URL}/assets/${f}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const list: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, priority: 1.0 },
    { url: `${SITE_URL}/en`, priority: 0.6 },
    { url: `${SITE_URL}/despre-noi`, lastModified: UNCHANGED, priority: 0.7 },
    { url: `${SITE_URL}/preturi-tatuaje`, priority: 0.7 },
    { url: `${SITE_URL}/tatuaje`, priority: 0.9 },
    { url: `${SITE_URL}/piercing`, priority: 0.9 },
    { url: `${SITE_URL}/contact`, priority: 0.8 },
    { url: `${SITE_URL}/portofoliu`, images: items.map(([f]) => img(f)), priority: 0.8 },
    { url: `${SITE_URL}/intrebari-frecvente`, lastModified: UNCHANGED, priority: 0.7 },
    ...(publishedGuides().length
      ? [{ url: `${SITE_URL}/ghiduri`, priority: 0.7 }, ...publishedGuides().map((g) => ({ url: `${SITE_URL}/ghiduri/${g.slug}`, lastModified: g.updated ?? g.date, images: [img(g.image)], priority: 0.7 }))]
      : []),
    { url: `${SITE_URL}/stiluri`, lastModified: UNCHANGED, priority: 0.8 },
    ...stylePages.map((p) => ({ url: `${SITE_URL}/stiluri/${p.slug}`, lastModified: UNCHANGED, priority: 0.7 })),
    { url: `${SITE_URL}/verificator-piercing`, lastModified: UNCHANGED, priority: 0.7 },
    { url: `${SITE_URL}/zone`, lastModified: UNCHANGED, priority: 0.7 },
    ...areas.map((a) => ({ url: `${SITE_URL}/zone/${a.slug}`, lastModified: UNCHANGED, priority: 0.6 })),
    ...services.map((s) => ({ url: `${SITE_URL}/${s.slug}`, images: [...new Set([s.heroImage, ...s.gallery.map((g) => g.image)])].map(img), priority: 0.8 })),
    { url: `${SITE_URL}/termeni-si-conditii`, lastModified: UNCHANGED, priority: 0.2 },
    { url: `${SITE_URL}/politica-de-confidentialitate`, lastModified: UNCHANGED, priority: 0.2 },
    { url: `${SITE_URL}/politica-cookies`, lastModified: UNCHANGED, priority: 0.2 },
  ];
  return list.map((e) => ({ lastModified: SITE_UPDATED, ...e }));
}

import { GOOGLE_BUSINESS_URL, SITE_URL, SOCIAL_LINKS, WHATSAPP_NUMBER } from "@/lib/site";

export const STUDIO_ID = `${SITE_URL}/#studio`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** O singura entitate de business pentru tot site-ul, identificata prin @id si legata mereu de homepage. */
export function studioNode(telephone = `+${WHATSAPP_NUMBER}`) {
  return {
    "@type": "TattooParlor",
    "@id": STUDIO_ID,
    name: "Hasha Tattoo",
    legalName: "HASHA TATTOO SRL",
    description: "Studio de tatuaje și piercing în București, Sector 4.",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/logo.png`,
    image: [`${SITE_URL}/assets/studio.webp`, `${SITE_URL}/assets/lucrare-5.webp`, `${SITE_URL}/assets/pierce-3.webp`],
    telephone,
    email: "hashatattoo@gmail.com",
    currenciesAccepted: "RON",
    sameAs: SOCIAL_LINKS,
    hasMap: GOOGLE_BUSINESS_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bulevardul Mărășești nr. 80",
      addressLocality: "București",
      addressRegion: "Sector 4",
      addressCountry: "RO",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "12:00", closes: "20:00" },
    ],
  };
}

/** Numele site-ului in rezultatele Google. Se publica doar pe homepage. */
export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Hasha Tattoo",
  alternateName: ["Hasha", "Hasha Tattoo București", "hasha-tattoo.ro"],
  inLanguage: "ro-RO",
  publisher: { "@id": STUDIO_ID },
});

import { site } from "@/data/site";
import { faq, faqPrices } from "@/data/faq";

const ogImage = { url: "/images/og-logo.png", width: 512, height: 412, alt: site.nameMr };

// Per-page metadata. Next merges metadata shallowly, so openGraph must be complete on every page.
export function pageMeta({ title, description = site.metaDescription, path, image }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.nameMr,
      locale: "mr_IN",
      title: title ? `${title} | ${site.nameMr}` : site.nameMr,
      description,
      url: path,
      images: [image ? { url: image } : ogImage],
    },
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const restaurantLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${site.url}/#restaurant`,
  name: site.nameMr,
  alternateName: [site.name, site.legalName],
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/og-logo.png`,
  image: [`${site.url}/images/storefront-v2.webp`, `${site.url}/images/interior.webp`],
  telephone: site.phone,
  email: site.email,
  servesCuisine: ["Maharashtrian", "Indian", "Vegetarian"],
  foundingDate: site.founded,
  founder: { "@type": "Person", name: "Bhimabai Sampat Jondhale" },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.maps,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: site.hours.opens,
    closes: site.hours.closes,
  },
  sameAs: site.social.map((s) => s.href),
  priceRange: `₹${faqPrices.low}–₹${faqPrices.high}`,
  hasMenu: `${site.url}/menu/`,
  keywords: "Pustakanch Hotel, पुस्तकांचं हॉटेल, veg restaurant Nashik, restaurant near Ozar, Mumbai-Agra Highway, Nashik misal, book cafe Nashik",
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.nameMr,
  alternateName: site.name,
  inLanguage: ["mr", "en"],
  publisher: { "@id": `${site.url}/#restaurant` },
};

export const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// shortcut: `output: "export"` refuses a dynamic route with zero params, so an empty list
// yields one placeholder id that renders the 404 page. Harmless once real items exist.
export const staticIds = (items) => (items.length ? items.map((x) => ({ id: x.id })) : [{ id: "none" }]);
export const notFoundMeta = { title: "Not found", robots: { index: false }, alternates: {} };

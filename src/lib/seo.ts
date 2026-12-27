import { business } from "@/config/business";
import { servicePages, type Faq, type ServicePage } from "@/data/servicePages";
import { links } from "@/lib/links";

const site = business.siteUrl;
export const abs = (path: string) => `${site}${path.startsWith("/") ? path : `/${path}`}`;

export const ids = {
  business: `${site}/#business`,
  website: `${site}/#website`,
};

/** Real photographs only (no generated imagery). */
const businessImages = ["/images/shop/signage.jpg", "/images/shop/counter.jpg", "/images/shop/team-counter.jpg", "/images/shop/interior.jpg"].map(abs);

const serviceId = (slug: string) => `${abs(`/services/${slug}`)}#service`;

export const servicePath = (slug: string) => `/services/${slug}`;

/** One node serving as Organization + LocalBusiness + MobilePhoneStore. */
function businessNode() {
  return {
    "@type": ["Organization", "LocalBusiness", "MobilePhoneStore"],
    "@id": ids.business,
    name: business.name,
    alternateName: ["Ahuja Mobiles", "AHUJA Mobile Shop"],
    slogan: business.tagline,
    description:
      "AHUJA MOBILES is a customer-facing mobile phone repair shop in Ulhasnagar, Maharashtra, established in 2005. It repairs iPhones and Android smartphones, including displays, batteries, charging ports and motherboards, and sells mobile accessories.",
    url: site,
    logo: { "@type": "ImageObject", url: abs("/images/brand/logo-512.png"), width: 512, height: 512 },
    image: businessImages,
    telephone: business.phone.e164,
    foundingDate: String(business.establishedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: "10, Maruti Complex, Near Bharat Talkies",
      addressLocality: "Ulhasnagar",
      addressRegion: "Maharashtra",
      postalCode: "421003",
      addressCountry: "IN",
    },
    hasMap: links.directions,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "21:00",
      },
    ],
    areaServed: business.nearbyAreas.map((n) => ({ "@type": "City", name: n })),
    knowsAbout: ["iPhone repair", "Android phone repair", "Mobile display replacement", "Mobile battery replacement", "Charging port repair", "Mobile motherboard repair"],
    contactPoint: [
      { "@type": "ContactPoint", telephone: business.phone.e164, contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "hi"] },
    ],
    // Add verified profile URLs in business.social to publish them here.
    ...(business.social.length ? { sameAs: business.social.map((s) => s.href) } : {}),
    makesOffer: servicePages.map((p) => ({ "@type": "Offer", itemOffered: { "@id": serviceId(p.slug) } })),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site,
    name: business.name,
    inLanguage: "en-IN",
    publisher: { "@id": ids.business },
  };
}

function serviceNode(p: ServicePage) {
  return {
    "@type": "Service",
    "@id": serviceId(p.slug),
    name: p.title,
    serviceType: p.serviceType,
    description: p.metaDescription,
    url: abs(servicePath(p.slug)),
    provider: { "@id": ids.business },
    areaServed: business.nearbyAreas.map((n) => ({ "@type": "City", name: n })),
  };
}

export const faqNode = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbNode = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const homeGraph = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@graph": [businessNode(), websiteNode(), ...servicePages.map(serviceNode), faqNode(faqs)],
});

export const servicePageGraph = (p: ServicePage) => ({
  "@context": "https://schema.org",
  "@graph": [
    businessNode(),
    serviceNode(p),
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Repair services", path: "/#repairs" },
      { name: p.title, path: servicePath(p.slug) },
    ]),
    faqNode(p.faqs),
  ],
});

/** Serialise for <script type="application/ld+json"> (escape "<" to be safe). */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

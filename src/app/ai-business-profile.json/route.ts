import { business } from "@/config/business";
import { homeFaqs, servicePages } from "@/data/servicePages";

export const dynamic = "force-static";

export function GET() {
  const s = business.siteUrl;
  const profile = {
    name: business.name,
    alternateNames: ["Ahuja Mobiles"],
    description:
      "Customer-facing mobile phone repair shop in Ulhasnagar, Maharashtra, repairing iPhones and Android smartphones and selling mobile accessories.",
    tagline: business.tagline,
    establishedYear: business.establishedYear,
    website: `${s}/`,
    businessType: "Mobile phone repair shop",
    customers: "Individual customers",
    wholesale: false,
    authorisedServiceCentre: false,
    address: {
      street: "10, Maruti Complex, Near Bharat Talkies",
      locality: "Ulhasnagar",
      region: "Maharashtra",
      postalCode: "421003",
      country: "IN",
      full: business.address.full,
    },
    geo: null,
    contact: {
      contactPerson: business.contactPerson,
      phone: business.phone.e164,
      phoneDisplay: business.phone.display,
      whatsapp: `https://wa.me/${business.phone.whatsapp}`,
      directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("AHUJA MOBILES, " + business.address.full)}`,
    },
    openingHours: {
      open: "11:00",
      close: "21:00",
      days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      closed: [business.hours.closedDay],
    },
    serviceArea: business.nearbyAreas,
    deviceCategories: ["iPhone", "Android smartphones"],
    services: servicePages.map((p) => ({
      name: p.title,
      type: p.serviceType,
      url: `${s}/services/${p.slug}`,
    })),
    socialProfiles: business.social,
    notPublished: ["prices", "turnaround times", "warranties", "customer ratings"],
    faqs: homeFaqs,
    importantUrls: {
      home: `${s}/`,
      llms: `${s}/llms.txt`,
      sitemap: `${s}/sitemap.xml`,
    },
    lastUpdated: new Date().toISOString().slice(0, 10),
  };
  return new Response(JSON.stringify(profile, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

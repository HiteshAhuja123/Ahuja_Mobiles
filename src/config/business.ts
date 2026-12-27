/**
 * Single source of truth for business information.
 * Edit here — nothing else in the codebase hard-codes contact details.
 */
export const business = {
  /** Canonical host. Vercel redirects the bare domain to www, so www is canonical. */
  siteUrl: "https://www.ahujamobiles.com",
  establishedYear: 2005,
  /** Allow AI model-training crawlers (GPTBot, Google-Extended, CCBot...). Search crawlers are always allowed. */
  allowAiTrainingCrawlers: true,
  /** Nearby towns for local search. The shop itself is in Ulhasnagar. */
  nearbyAreas: ["Ulhasnagar", "Kalyan", "Ambernath", "Badlapur", "Vithalwadi", "Shahad"],
  name: "AHUJA MOBILES",
  shortName: "AHUJA",
  descriptor: "Mobiles",
  tagline: "The Complete Mobile Shop.",
  positioning: "Specialist in Computerised Repairing & Spare Parts.",
  contactPerson: "Manoj D. Ahuja",
  phone: {
    display: "+91 98224 50850",
    e164: "+919822450850",
    whatsapp: "919822450850",
  },
  address: {
    line1: "10, Maruti Complex, Near Bharat Talkies",
    line2: "Ulhasnagar 421003, Maharashtra, India",
    full: "10, Maruti Complex, Near Bharat Talkies, Ulhasnagar 421003, Maharashtra, India",
  },
  hours: {
    open: "11:00 AM",
    close: "9:00 PM",
    closedDay: "Monday",
    schedule: [
      { day: "Tuesday – Sunday", time: "11:00 AM – 9:00 PM" },
      { day: "Monday", time: "Closed" },
    ],
  },
  /**
   * PENDING OWNER CONFIRMATION.
   * "15+ years at this location" must be verified before it is published.
   * Set `confirmed: true` and the copy appears automatically.
   */
  experience: { confirmed: true, since: 2005, label: "Est. 2005 · Over two decades of mobile repair expertise" },
  /** Only add socials that have been supplied and verified. */
  social: [] as { label: string; href: string }[],
  /** Future phase. NOT advertised today. */
  b2bEnabled: false,
} as const;

export const whatsappMessage =
  "Hello AHUJA MOBILES, I would like to enquire about a mobile repair.";

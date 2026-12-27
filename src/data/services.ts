import type { Service, Accessory, ProcessStep } from "@/types";

/** Broad categories only — not an exhaustive catalogue. Add/edit/remove freely. */
export const services: Service[] = [
  {
    id: "display",
    pageSlug: "mobile-display-replacement-ulhasnagar",
    title: "Display replacement",
    summary: "Cracked, dim or unresponsive screens, assessed and discussed before any work begins.",
    notes: ["iPhone & Android", "Availability depends on the model"],
    whatsappMessage: "Hello AHUJA MOBILES, I need a display replacement. Please let me know if you can help.",
  },
  {
    id: "battery",
    pageSlug: "mobile-battery-replacement-ulhasnagar",
    title: "Battery",
    summary: "Draining fast, shutting down or swelling. We check the battery and the circuit around it.",
    notes: ["Repair or replacement", "Assessed on inspection"],
    whatsappMessage: "Hello AHUJA MOBILES, my phone has a battery problem. Can you check it?",
  },
  {
    id: "charging",
    pageSlug: "mobile-charging-port-repair-ulhasnagar",
    title: "Charging port & connectors",
    summary: "Loose, dirty or damaged ports and connectors that stop your phone charging reliably.",
    notes: ["Connector repair", "Charging faults diagnosed"],
    whatsappMessage: "Hello AHUJA MOBILES, my phone has a charging problem. Can you check it?",
  },
  {
    id: "iphone",
    pageSlug: "iphone-repair-ulhasnagar",
    title: "iPhone repairs",
    summary: "Hands-on repair work for iPhone hardware issues.",
    notes: ["Model-specific", "Ask before visiting"],
    whatsappMessage: "Hello AHUJA MOBILES, I have an iPhone that needs repair. Can you help?",
  },
  {
    id: "android",
    pageSlug: "android-phone-repair-ulhasnagar",
    title: "Android repairs",
    summary: "Repair work across Android smartphones, from everyday faults to harder hardware problems.",
    notes: ["Model-specific", "Ask before visiting"],
    whatsappMessage: "Hello AHUJA MOBILES, I have an Android phone that needs repair. Can you help?",
  },
  {
    id: "board",
    pageSlug: "mobile-motherboard-repair-ulhasnagar",
    title: "Motherboard & precision repair",
    summary: "Microscope-assisted, component-level work with soldering and hot-air rework equipment.",
    notes: ["Case-by-case", "Assessed on the bench"],
    whatsappMessage: "Hello AHUJA MOBILES, my phone may need a motherboard-level repair. Can you assess it?",
  },
];

export const accessories: Accessory[] = [
  { id: "chargers", label: "Chargers" },
  { id: "cables", label: "Charging cables" },
  { id: "earphones", label: "Earphones" },
  { id: "headphones", label: "Headphones" },
  { id: "covers", label: "Mobile covers" },
  { id: "more", label: "& related accessories" },
];

export const processSteps: ProcessStep[] = [
  { title: "Contact AHUJA", body: "Message on WhatsApp, call, or simply walk in." },
  { title: "Explain the issue", body: "Tell us what is wrong with your phone, or bring it to the shop." },
  { title: "Device assessment", body: "We look inside and tell you what we find." },
  { title: "Discuss, then decide", body: "The repair is discussed with you before anything proceeds." },
];

export const navigation = [
  { label: "About", href: "/#about" },
  { label: "Repairs", href: "/#repairs" },
  { label: "Workshop", href: "/#workshop" },
  { label: "Store", href: "/#store" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

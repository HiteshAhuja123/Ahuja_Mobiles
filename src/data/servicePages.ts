/**
 * Content for the dedicated repair pages (/services/[slug]).
 * RULES: only confirmed facts. No prices, turnaround times, warranties,
 * "genuine parts" claims or model lists. Edit freely; pages update automatically.
 */
export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  /** H1 */
  title: string;
  /** <title> (kept ~60 chars) */
  metaTitle: string;
  metaDescription: string;
  /** schema.org Service.serviceType */
  serviceType: string;
  intro: string;
  problems: string[];
  /** what happens at the shop for this repair */
  approach: string;
  /** device compatibility note: only verified wording */
  devices: string;
  /** real shop photo under /public/images */
  image: { file: string; alt: string; caption: string };
  faqs: Faq[];
  related: string[];
  whatsappMessage: string;
};

const deviceNote =
  "We repair iPhones and Android smartphones. Availability of a repair depends on the exact model, so please message us the model and the problem before you visit.";

const contactFaq: Faq = {
  q: "How do I get a quote for this repair?",
  a: "We discuss the repair with you before anything proceeds. Message us on WhatsApp or call, or visit the shop with the phone, and we will assess it and tell you what we find. We do not publish fixed prices because they depend on the phone and the fault.",
};

export const servicePages: ServicePage[] = [
  {
    slug: "mobile-repair-ulhasnagar",
    title: "Mobile Repair in Ulhasnagar",
    metaTitle: "Mobile Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Mobile phone repair in Ulhasnagar at AHUJA MOBILES, near Bharat Talkies. iPhone and Android repairs. Open Tue–Sun, 11 AM–9 PM.",
    serviceType: "Mobile phone repair",
    intro:
      "AHUJA MOBILES is a mobile repair shop at Maruti Complex in Ulhasnagar, established in 2005. We repair smartphones for individual customers, including iPhones and Android phones, at our own repair workstation in the shop.",
    problems: [
      "Cracked, dim or unresponsive screen",
      "Battery draining quickly or the phone shutting down",
      "Phone not charging or charging only at a certain angle",
      "No sound, low sound or a faulty microphone",
      "Phone not switching on, or other hardware faults",
    ],
    approach:
      "Bring the phone to the shop or message us first. We look at the phone, tell you what we find, and discuss the repair with you before going ahead.",
    devices: deviceNote,
    image: {
      file: "shop/counter.jpg",
      alt: "AHUJA MOBILES mobile repair shop front at Maruti Complex, Ulhasnagar",
      caption: "AHUJA MOBILES, 10 Maruti Complex, near Bharat Talkies, Ulhasnagar.",
    },
    faqs: [
      {
        q: "Where is your mobile repair shop in Ulhasnagar?",
        a: "10, Maruti Complex, Near Bharat Talkies, Ulhasnagar 421003, Maharashtra.",
      },
      {
        q: "What are the shop timings?",
        a: "11:00 AM to 9:00 PM, Tuesday to Sunday. The shop is closed on Monday.",
      },
      contactFaq,
    ],
    related: [
      "iphone-repair-ulhasnagar",
      "android-phone-repair-ulhasnagar",
      "mobile-display-replacement-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, I would like to enquire about a mobile repair.",
  },
  {
    slug: "iphone-repair-ulhasnagar",
    title: "iPhone Repair in Ulhasnagar",
    metaTitle: "iPhone Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "iPhone repair in Ulhasnagar at AHUJA MOBILES. Display, battery, charging and hardware repairs for iPhones, assessed in person at Maruti Complex near Bharat Talkies.",
    serviceType: "iPhone repair",
    intro:
      "If your iPhone has a cracked display, a battery problem, a charging fault or another hardware issue, you can bring it to AHUJA MOBILES in Ulhasnagar. We assess the phone in person and talk you through the repair before it begins.",
    problems: [
      "Cracked or damaged iPhone display",
      "iPhone battery draining fast or shutting down unexpectedly",
      "iPhone not charging or loose charging connection",
      "Speaker, microphone or camera not working properly",
      "Hardware faults that may need board-level work",
    ],
    approach:
      "We check the phone first and explain what we find. Some iPhone repairs depend on the model and the fault, so we confirm whether we can do it before work starts.",
    devices:
      "We repair iPhones. Whether a specific repair is possible depends on the iPhone model, so please message us the model and the problem first.",
    image: {
      file: "shop/interior.jpg",
      alt: "Inside the AHUJA MOBILES shop in Ulhasnagar where iPhones and Android phones are repaired",
      caption: "Inside AHUJA MOBILES, Ulhasnagar.",
    },
    faqs: [
      {
        q: "Where can I repair my iPhone in Ulhasnagar?",
        a: "AHUJA MOBILES, 10 Maruti Complex, Near Bharat Talkies, Ulhasnagar 421003. We repair iPhones in the shop.",
      },
      {
        q: "Do you replace iPhone displays?",
        a: "Display replacement is one of our repair services. Whether we can do it for your iPhone depends on the model, so message us the model first.",
      },
      {
        q: "Are you an Apple authorised service provider?",
        a: "No. AHUJA MOBILES is an independent mobile repair shop and is not an Apple authorised service provider.",
      },
      contactFaq,
    ],
    related: [
      "mobile-display-replacement-ulhasnagar",
      "mobile-battery-replacement-ulhasnagar",
      "mobile-charging-port-repair-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, I have an iPhone that needs repair. Can you help?",
  },
  {
    slug: "android-phone-repair-ulhasnagar",
    title: "Android Phone Repair in Ulhasnagar",
    metaTitle: "Android Phone Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Android phone repair in Ulhasnagar at AHUJA MOBILES. Display, battery, charging port and hardware repairs for Android smartphones near Bharat Talkies.",
    serviceType: "Android phone repair",
    intro:
      "AHUJA MOBILES repairs Android smartphones, from everyday faults like a cracked screen or weak battery to harder hardware problems. Message us your phone model and the issue, or bring the phone to the shop.",
    problems: [
      "Cracked or unresponsive Android display",
      "Battery not lasting or phone switching off",
      "Charging port loose, dirty or not charging",
      "Speaker or microphone problems",
      "Hardware faults that need closer inspection",
    ],
    approach:
      "We look at the phone, explain the fault, and discuss the repair with you before proceeding. Availability depends on the model.",
    devices:
      "We repair Android smartphones. Because models differ, please message us the make, model and problem before visiting.",
    image: {
      file: "shop/team-counter.jpg",
      alt: "AHUJA MOBILES repair counter in Ulhasnagar where Android phones are assessed",
      caption: "The repair counter at AHUJA MOBILES.",
    },
    faqs: [
      {
        q: "Do you repair Android phones?",
        a: "Yes. We repair Android smartphones at our shop in Ulhasnagar. Please share the make, model and problem so we can tell you if we can help.",
      },
      {
        q: "Which Android brands do you repair?",
        a: "We repair Android smartphones in general. Support for a specific brand or model varies, so message us your model to confirm.",
      },
      contactFaq,
    ],
    related: [
      "mobile-display-replacement-ulhasnagar",
      "mobile-battery-replacement-ulhasnagar",
      "smartphone-hardware-repair-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, I have an Android phone that needs repair. Can you help?",
  },
  {
    slug: "mobile-display-replacement-ulhasnagar",
    title: "Mobile Display Replacement in Ulhasnagar",
    metaTitle: "Mobile Screen Replacement in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Mobile screen and display replacement in Ulhasnagar at AHUJA MOBILES. Cracked, dim or unresponsive displays on iPhone and Android, assessed before any work begins.",
    serviceType: "Mobile display replacement",
    intro:
      "A cracked or unresponsive screen is one of the most common reasons people bring a phone to AHUJA MOBILES. We assess the display, tell you what we find, and discuss the replacement with you before we go ahead.",
    problems: [
      "Cracked or shattered glass",
      "Black, dim or flickering display",
      "Lines, patches or discolouration on the screen",
      "Touch not responding, or responding incorrectly",
    ],
    approach:
      "We inspect the phone first, because a screen problem can sometimes come from elsewhere in the phone. The replacement is discussed with you before it proceeds.",
    devices: deviceNote,
    image: {
      file: "shop/counter.jpg",
      alt: "Customer counter at AHUJA MOBILES, Ulhasnagar, where mobile displays are assessed",
      caption: "Display repairs are assessed at the AHUJA counter.",
    },
    faqs: [
      {
        q: "Do you replace broken mobile displays?",
        a: "Yes, display replacement is one of our services for iPhone and Android phones. Availability depends on the model, so message us the model first.",
      },
      {
        q: "Can I get mobile screen replacement in Ulhasnagar the same day?",
        a: "We do not promise fixed turnaround times. Contact us with your phone model and we will tell you what is possible.",
      },
      contactFaq,
    ],
    related: [
      "iphone-repair-ulhasnagar",
      "android-phone-repair-ulhasnagar",
      "mobile-battery-replacement-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, I need a display replacement. Please let me know if you can help.",
  },
  {
    slug: "mobile-battery-replacement-ulhasnagar",
    title: "Mobile Battery Replacement in Ulhasnagar",
    metaTitle: "Mobile Battery Replacement in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Mobile battery repair and replacement in Ulhasnagar at AHUJA MOBILES. For phones that drain fast, switch off or have a swollen battery. iPhone and Android.",
    serviceType: "Mobile battery replacement",
    intro:
      "If your phone drains quickly, switches off by itself or the battery has started to swell, bring it to AHUJA MOBILES. We check the battery and the circuit around it to see what the real problem is.",
    problems: [
      "Battery draining much faster than before",
      "Phone shutting down at a high battery percentage",
      "Battery swelling or the back panel lifting",
      "Phone getting unusually hot while charging",
    ],
    approach:
      "We assess the phone first. A battery that looks like the problem is not always the cause, so we inspect before recommending a replacement, then discuss it with you.",
    devices: deviceNote,
    image: {
      file: "shop/interior.jpg",
      alt: "Inside AHUJA MOBILES, Ulhasnagar, where phone battery problems are checked",
      caption: "Battery checks at AHUJA MOBILES.",
    },
    faqs: [
      {
        q: "Do you provide battery replacement?",
        a: "Yes. Battery repair and replacement is one of our services for iPhone and Android phones, depending on the model.",
      },
      {
        q: "My phone battery is swollen. Is that safe?",
        a: "A swollen battery should be checked as soon as possible, and you should stop charging the phone. Bring it to the shop or contact us.",
      },
      contactFaq,
    ],
    related: [
      "mobile-charging-port-repair-ulhasnagar",
      "iphone-repair-ulhasnagar",
      "android-phone-repair-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, my phone has a battery problem. Can you check it?",
  },
  {
    slug: "mobile-charging-port-repair-ulhasnagar",
    title: "Mobile Charging Port Repair in Ulhasnagar",
    metaTitle: "Mobile Charging Port Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Phone charging port and connector repair in Ulhasnagar at AHUJA MOBILES. For loose, dirty or damaged charging ports on iPhone and Android phones.",
    serviceType: "Mobile charging port repair",
    intro:
      "A phone that charges only at an angle, charges slowly or does not charge at all may have a problem with the charging port or connector. AHUJA MOBILES inspects the port and repairs charging faults.",
    problems: [
      "Phone not charging, or charging only when the cable is held",
      "Loose charging connection",
      "Dirt or damage inside the port",
      "Phone not being detected when plugged into a computer",
    ],
    approach:
      "We check the port, the cable and the charging circuit so the real cause is found before we repair anything, then discuss the repair with you.",
    devices: deviceNote,
    image: {
      file: "shop/team-counter.jpg",
      alt: "AHUJA MOBILES counter in Ulhasnagar where charging faults are diagnosed",
      caption: "Charging faults are diagnosed at the shop.",
    },
    faqs: [
      {
        q: "Do you repair phone charging ports?",
        a: "Yes. We repair charging connectors and diagnose charging issues on iPhone and Android phones, depending on the model.",
      },
      {
        q: "My phone is not charging. Is it the port or the battery?",
        a: "It can be either, or the circuit around them. We inspect the phone to find the cause before suggesting a repair.",
      },
      contactFaq,
    ],
    related: [
      "mobile-battery-replacement-ulhasnagar",
      "smartphone-hardware-repair-ulhasnagar",
      "iphone-repair-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, my phone has a charging problem. Can you check it?",
  },
  {
    slug: "mobile-motherboard-repair-ulhasnagar",
    title: "Mobile Motherboard Repair near Ulhasnagar",
    metaTitle: "Mobile Motherboard Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Mobile motherboard and precision repair in Ulhasnagar at AHUJA MOBILES. Microscope-assisted, component-level work with soldering and hot-air rework equipment.",
    serviceType: "Mobile motherboard repair",
    intro:
      "Some phone faults live on the motherboard. AHUJA MOBILES has a repair workstation with a microscope, soldering equipment and hot-air rework equipment for careful, component-level work.",
    problems: [
      "Phone not switching on, or restarting repeatedly",
      "Phone not charging even with a good battery and cable",
      "Faults after water damage or a drop",
      "Problems that simpler repairs did not fix",
    ],
    approach:
      "Board-level repair is assessed case by case on the bench. We tell you what we find and whether the repair is realistic before you decide to proceed.",
    devices:
      "We do motherboard-level repair on smartphones. Whether it is possible depends on the model and the fault, so we assess each phone first.",
    image: {
      file: "shop/team-counter.jpg",
      alt: "AHUJA MOBILES repair team at the counter in Ulhasnagar",
      caption: "Phones are assessed at AHUJA before any board-level work.",
    },
    faqs: [
      {
        q: "Do you repair mobile motherboards?",
        a: "Yes. We do motherboard and precision repair at our workstation, which has a microscope, soldering and hot-air rework equipment. Each case is assessed individually.",
      },
      {
        q: "Can every dead phone be repaired?",
        a: "Not necessarily. We assess the phone and tell you honestly what we find, and discuss the repair with you before going ahead.",
      },
      contactFaq,
    ],
    related: [
      "smartphone-hardware-repair-ulhasnagar",
      "mobile-charging-port-repair-ulhasnagar",
      "iphone-repair-ulhasnagar",
    ],
    whatsappMessage:
      "Hello AHUJA MOBILES, my phone may need a motherboard-level repair. Can you assess it?",
  },
  {
    slug: "smartphone-hardware-repair-ulhasnagar",
    title: "Smartphone Hardware Repair in Ulhasnagar",
    metaTitle: "Smartphone Hardware Repair in Ulhasnagar | AHUJA MOBILES",
    metaDescription:
      "Smartphone hardware repair in Ulhasnagar at AHUJA MOBILES. Display, battery, charging, speaker, microphone, camera and board-level faults on iPhone and Android.",
    serviceType: "Smartphone hardware repair",
    intro:
      "Hardware faults come in many forms. AHUJA MOBILES looks at the whole phone, and repairs what can be repaired, from displays and batteries to charging connectors and board-level problems.",
    problems: [
      "Speaker, earpiece or microphone not working",
      "Camera problems",
      "Charging and battery faults",
      "Display and touch faults",
      "Faults that need board-level inspection",
    ],
    approach:
      "We assess the phone, tell you what we find, and discuss the repair with you before it proceeds. We do not promise a repair that the phone cannot support.",
    devices: deviceNote,
    image: {
      file: "shop/interior.jpg",
      alt: "Inside the AHUJA MOBILES shop in Ulhasnagar",
      caption: "Hardware repairs are handled in-house at AHUJA MOBILES.",
    },
    faqs: [
      {
        q: "What hardware problems can you repair?",
        a: "We repair displays, batteries, charging ports and connectors, and do motherboard-level work, plus related faults. Availability depends on the phone model and the fault.",
      },
      {
        q: "Do you also sell mobile accessories?",
        a: "Yes. The shop also sells mobile accessories such as chargers, cables, earphones and covers. Stock changes, so ask before visiting.",
      },
      contactFaq,
    ],
    related: [
      "mobile-motherboard-repair-ulhasnagar",
      "mobile-charging-port-repair-ulhasnagar",
      "mobile-repair-ulhasnagar",
    ],
    whatsappMessage: "Hello AHUJA MOBILES, my phone has a hardware problem. Can you help?",
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

export const homeFaqs: Faq[] = [
  {
    q: "Where is Ahuja Mobiles located?",
    a: "10, Maruti Complex, Near Bharat Talkies, Ulhasnagar 421003, Maharashtra, India.",
  },
  {
    q: "Since when has Ahuja Mobiles been operating?",
    a: "AHUJA MOBILES was established in 2005 and is a customer-facing mobile repair shop in Ulhasnagar.",
  },
  {
    q: "Does Ahuja Mobiles repair iPhones?",
    a: "Yes. We repair iPhones. Whether a specific repair is possible depends on the model, so message us the model and the problem first.",
  },
  {
    q: "Do you repair Android phones?",
    a: "Yes. We repair Android smartphones, including displays, batteries, charging ports and hardware faults, depending on the model.",
  },
  {
    q: "Do you replace broken mobile displays?",
    a: "Yes. Display replacement is one of our services for iPhone and Android phones. We discuss the repair with you before going ahead.",
  },
  {
    q: "Do you provide battery replacement?",
    a: "Yes. We repair and replace phone batteries and check battery-related faults. Availability depends on the model.",
  },
  {
    q: "Do you repair mobile motherboards?",
    a: "Yes. We do motherboard and precision repair at our workstation, which has a microscope, soldering and hot-air rework equipment. Each case is assessed individually.",
  },
  {
    q: "What are the shop timings?",
    a: "11:00 AM to 9:00 PM, Tuesday to Sunday. The shop is closed on Monday.",
  },
  {
    q: "How can customers contact Ahuja Mobiles?",
    a: "Call +91 98224 50850, send a WhatsApp message, or visit the shop in person.",
  },
];

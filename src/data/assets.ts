/**
 * NOTE: workshop/* images are AI-generated illustrations, NOT photos of the AHUJA bench.
 * Replace them with real photos of the workstation, then update the alt text.
 *
 * ASSET MANIFEST
 * Drop the owner's real photographs at these paths (under /public/images).
 * Slots without a file render a clearly labelled placeholder automatically.
 */
export const assets = {
  brand: {
    card: { file: "brand/visiting-card.jpg", alt: "AHUJA MOBILES visiting card with address, phone number and shop timings" },
  },
  shop: {
    signage: { file: "shop/signage.jpg", alt: "AHUJA MOBILES shop signboard at Maruti Complex near Bharat Talkies, Ulhasnagar" },
    teamCounter: { file: "shop/team-counter.jpg", alt: "AHUJA MOBILES team at the repair counter with accessories on display" },
    counter: { file: "shop/counter.jpg", alt: "Customers at the AHUJA MOBILES shop front and counter in Ulhasnagar" },
    interior: { file: "shop/interior.jpg", alt: "Inside the AHUJA MOBILES mobile repair and accessories shop in Ulhasnagar" },
    cabinet: { file: "shop/glass-cabinet.jpg", alt: "Glass display cabinet with products" },
  },
  workshop: {
    workstation: { file: "workshop/workstation.jpg", alt: "Illustration of a mobile repair workstation with microscope and hot-air rework station" },
    microscope: { file: "workshop/microscope.jpg", alt: "Illustration of a microscope used for precision mobile board repair" },
    workbench: { file: "workshop/workbench.jpg", alt: "Illustration of a repair workbench with soldering tools" },
  },
  accessories: {
    shelves: { file: "accessories/shelves.jpg", alt: "Chargers, earphones and mobile accessories on shelves at AHUJA MOBILES" },
    covers: { file: "accessories/covers.jpg", alt: "Mobile covers and accessories hanging on display at AHUJA MOBILES" },
  },
} as const;

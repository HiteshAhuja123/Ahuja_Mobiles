/**
 * ASSET MANIFEST
 * Drop the owner's real photographs at these paths (under /public/images).
 * Slots without a file render a clearly labelled placeholder automatically.
 */
export const assets = {
  brand: {
    card: { file: "brand/visiting-card.jpg", alt: "Original AHUJA MOBILES visiting card" },
  },
  shop: {
    signage: { file: "shop/signage.jpg", alt: "AHUJA MOBILES shop signage at Maruti Complex" },
    teamCounter: { file: "shop/team-counter.jpg", alt: "Inside AHUJA MOBILES counter and team" },
    counter: { file: "shop/counter.jpg", alt: "Customer-facing counter at AHUJA MOBILES" },
    interior: { file: "shop/interior.jpg", alt: "Inside the AHUJA MOBILES shop" },
    cabinet: { file: "shop/glass-cabinet.jpg", alt: "Glass display cabinet with products" },
  },
  workshop: {
    workstation: { file: "workshop/workstation.jpg", alt: "AHUJA technical repair workstation" },
    microscope: { file: "workshop/microscope.jpg", alt: "Microscope used for precision mobile repair" },
    workbench: { file: "workshop/workbench.jpg", alt: "Complete repair workbench with soldering tools" },
  },
  accessories: {
    shelves: { file: "accessories/shelves.jpg", alt: "Mobile accessories on shelves" },
    covers: { file: "accessories/covers.jpg", alt: "Mobile cover display" },
  },
} as const;

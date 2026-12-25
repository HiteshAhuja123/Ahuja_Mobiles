import { business, whatsappMessage } from "@/config/business";

export const links = {
  call: `tel:${business.phone.e164}`,
  whatsapp: (msg: string = whatsappMessage) =>
    `https://wa.me/${business.phone.whatsapp}?text=${encodeURIComponent(msg)}`,
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "AHUJA MOBILES, " + business.address.full,
  )}`,
};

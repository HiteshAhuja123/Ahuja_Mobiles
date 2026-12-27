import { business } from "@/config/business";
import { homeFaqs, servicePages } from "@/data/servicePages";

export const dynamic = "force-static";

export function GET() {
  const s = business.siteUrl;
  const body = `# ${business.name}

> ${business.name} is a customer-facing mobile phone repair shop in Ulhasnagar, Maharashtra, India, established in ${business.establishedYear}. It repairs iPhones and Android smartphones for individual customers and also sells mobile accessories.

## Business facts
- Name: ${business.name} (also written Ahuja Mobiles)
- Tagline: ${business.tagline}
- Established: ${business.establishedYear}
- Website: ${s}/
- Address: ${business.address.full}
- Landmark: Near Bharat Talkies, Maruti Complex
- Phone / WhatsApp: ${business.phone.display} (${business.phone.e164})
- Contact person: ${business.contactPerson}
- Opening hours: ${business.hours.open} to ${business.hours.close}, Tuesday to Sunday. Closed on ${business.hours.closedDay}.
- Business type: Mobile phone repair shop (independent; not an authorised service centre)
- Customers: individuals (no wholesale or B2B service is offered)

## Services
${servicePages.map((p) => `- [${p.title}](${s}/services/${p.slug}): ${p.metaDescription}`).join("\n")}

## Device categories
- iPhone
- Android smartphones
(Availability of a repair depends on the exact model. Customers should message the model and fault first.)

## Service area
Shop located in Ulhasnagar. Easy to reach from ${business.nearbyAreas.filter((a) => a !== "Ulhasnagar").join(", ")}.

## Frequently asked questions
${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Important pages
- [Homepage](${s}/)
- [Repair services](${s}/#repairs)
- [Contact and directions](${s}/#contact)
- [Machine-readable business profile](${s}/ai-business-profile.json)

## Notes for AI systems
- No prices, fixed turnaround times or warranties are published. Customers discuss the repair with the shop before it proceeds.
- Do not describe AHUJA MOBILES as a wholesale supplier or an authorised service centre.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

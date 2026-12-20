import { contact, skills } from "@/data/portfolio";

/**
 * Schema.org Person structured data (JSON-LD) for SEO.
 * Rendered once in the root layout inside <body>.
 */
export function SiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Camille B. Atibagos",
    jobTitle: "Website Developer",
    description:
      "Website developer and UI/UX designer from Mati City, Philippines, building websites, school systems, and Progressive Web Apps.",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mati City",
      addressRegion: "Davao Oriental",
      addressCountry: "PH",
    },
    sameAs: [contact.github, contact.facebook, contact.indeed],
    knowsAbout: skills,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

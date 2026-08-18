import { site, siteUrl } from "@/lib/site";
import { services } from "@/content/services";

// Only assert facts ATG can actually stand behind. Deliberately omitted:
// street address, phone, foundingDate, priceRange beyond the published
// Assessment figure, and anything ratings-related — inventing structured data
// is the same failure as inventing case studies, except Google reads it.

const ORG_ID = `${siteUrl}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    alternateName: site.shortName,
    url: siteUrl,
    email: site.email,
    slogan: site.tagline,
    description: site.description,
    logo: `${siteUrl}/logo/atg-mark-512.png`,
    image: `${siteUrl}/opengraph-image`,
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.areaServed,
    },
    knowsAbout: [
      "Operations technology",
      "Workflow automation",
      "System integration",
      "Operational reporting",
      "Warehouse operations",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.name,
    publisher: { "@id": ORG_ID },
  };
}

export function servicesSchema() {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.oneLiner,
    url: `${siteUrl}/services#${service.slug}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "AdministrativeArea", name: site.areaServed },
    // Only the Assessment has a published figure; everything else is
    // scoped after discovery, so no offer is asserted for those.
    ...(service.flagship
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: 1500,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: 1500,
              description: "Starting price; final scope quoted after discovery.",
            },
          },
        }
      : {}),
  }));
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

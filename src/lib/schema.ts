import { DOMAIN, canonical } from "../config";

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function baseGraph(extra: object[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `https://${DOMAIN}/#website`,
        url: `https://${DOMAIN}/`,
        name: "Rangaswamy H",
        alternateName: ["Rangaswamy H, Java backend developer"],
        inLanguage: "en-IN",
        publisher: { "@id": `https://${DOMAIN}/#person` },
      },
      {
        "@type": "Person",
        "@id": `https://${DOMAIN}/#person`,
        name: "Rangaswamy H",
        url: `https://${DOMAIN}/`,
        jobTitle: "Java Backend Developer",
        description:
          "Java backend developer in Bengaluru. Spring Boot, SQL and Temenos T24 work, plus websites and fixed-price Java projects.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Presidency University, Bangalore",
        },
        knowsAbout: [
          "Java",
          "Spring Boot",
          "SQL performance tuning",
          "REST APIs",
          "JDBC",
          "Temenos T24",
          "Web development",
          "Technical SEO",
        ],
        sameAs: [
          "https://www.linkedin.com/in/rangaswamyh/",
          "https://github.com/imranga0308",
          "https://topmate.io/rangaswamy_h",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "rangaswamy1998@gmail.com",
        },
      },
      {
        "@type": "Organization",
        "@id": `https://${DOMAIN}/#jtn`,
        name: "Java Talent Network",
        url: "https://www.javatalentnetwork.com/",
        founder: { "@id": `https://${DOMAIN}/#person` },
        foundingDate: "2025-12",
      },
      ...extra,
    ],
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

export type OfferRow = {
  offerName: string;
  amount: string;
  currency: "USD" | "INR";
};

export function serviceNode(options: {
  path: string;
  idSuffix?: string;
  name: string;
  serviceType: string;
  description: string;
  catalogName: string;
  rows: OfferRow[];
  area: "world" | "india";
}) {
  const node: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${canonical(options.path)}#service`,
    name: options.name,
    serviceType: options.serviceType,
    description: options.description,
    provider: { "@id": `https://${DOMAIN}/#person` },
    url: canonical(options.path),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: options.catalogName,
      itemListElement: options.rows.map((row) => ({
        "@type": "Offer",
        name: row.offerName,
        price: row.amount,
        priceCurrency: row.currency,
      })),
    },
  };
  if (options.area === "world") {
    node.areaServed = "Worldwide";
  } else {
    node.areaServed = ["Bengaluru", "India"];
    node.address = { "@type": "PostalAddress", addressLocality: "Bengaluru" };
  }
  return node;
}

export function creativeNode(options: {
  path: string;
  name: string;
  about: string;
  dateCreated?: string;
  workExample?: { name: string; url: string };
}) {
  const node: Record<string, unknown> = {
    "@type": "CreativeWork",
    "@id": `${canonical(options.path)}#work`,
    name: options.name,
    url: canonical(options.path),
    creator: { "@id": `https://${DOMAIN}/#person` },
    about: options.about,
    inLanguage: "en-IN",
  };
  if (options.dateCreated) node.dateCreated = options.dateCreated;
  if (options.workExample) {
    node.workExample = {
      "@type": "WebSite",
      name: options.workExample.name,
      url: options.workExample.url,
    };
    node.about = {
      "@type": "Organization",
      name: options.workExample.name,
      url: options.workExample.url,
    };
  }
  return node;
}

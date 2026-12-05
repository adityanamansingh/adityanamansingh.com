import type { Metadata } from "next";
import { profile, experience, education, skillGroups, certifications } from "@/data/profile";
import { projects } from "@/data/projects";
import { services, whatsapp, faqs, type Service } from "@/data/services";
import { getImages } from "@/lib/images";

export const SITE = "https://adityanamansingh.com";
export const SITE_DESC = "Senior Software Engineer in Delhi NCR building full-stack and AI products with Laravel, Node.js, Vue 3 and Gemini (6+ years). Case studies, résumé and contact.";

/** Metadata for an inner page: title, description, canonical, Open Graph and Twitter in one place (the OG image comes from the route's opengraph-image file). */
export function pageMeta({ title, description, path, type = "website", keywords }: { title: string; description: string; path: string; type?: "website" | "article" | "profile"; keywords?: string[] }): Metadata {
  const full = `${title} · ${profile.name}`;
  return {
    title, description, keywords,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: `${SITE}${path}`, type, siteName: profile.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", SITE] as [string, string], ...items].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});
const pageNode = (type: string, path: string, name: string, description: string, extra: object = {}) => ({
  "@type": type, "@id": `${SITE}${path}#page`, url: `${SITE}${path}`, name, description, inLanguage: "en",
  isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#person` }, ...extra,
});

/** Home: a ProfilePage whose main entity is the Person. */
export function homeJsonLd() {
  return { "@context": "https://schema.org", "@graph": [pageNode("ProfilePage", "/", `${profile.name}, ${profile.role}`, SITE_DESC, { mainEntity: { "@id": `${SITE}/#person` }, dateModified: new Date().toISOString() })] };
}

/** /work: a CollectionPage listing every case study. */
export function workJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("CollectionPage", "/work", `Work by ${profile.name}`, description, {
        mainEntity: { "@type": "ItemList", numberOfItems: projects.length, itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/work/${p.slug}`, name: p.title })) },
      }),
      crumbs([["Work", `${SITE}/work`]]),
    ],
  };
}

/** /experience: a ProfilePage, with each job as an EmployeeRole on the Person (role, organisation, dates). */
const MONTHS: Record<string, string> = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const isoMonth = (s: string) => { const m = s.trim().match(/^([A-Z][a-z]{2}) (\d{4})$/); return m ? `${m[2]}-${MONTHS[m[1]]}` : undefined; };
export function experienceJsonLd(description: string) {
  const roles = experience.map((e) => {
    const [from, to] = e.period.split("–");
    return { "@type": "EmployeeRole", roleName: e.role, startDate: isoMonth(from), endDate: to && isoMonth(to), worksFor: { "@type": "Organization", name: e.org.split(" · ")[0] } };
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageNode("ProfilePage", "/experience", `Experience of ${profile.name}`, description, { mainEntity: { "@id": `${SITE}/#person` } }),
      { "@id": `${SITE}/#person`, worksFor: roles },
      crumbs([["Experience", `${SITE}/experience`]]),
    ],
  };
}

/** schema.org Person + WebSite, built from the same data the page shows (so search engines and AI answers match what visitors read). */
export function siteJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: profile.name,
    alternateName: ["Aditya Singh", "Aditya Naman", "Naman Singh"],
    url: SITE,
    image: `${SITE}/images/portrait.jpg`,
    jobTitle: experience[0].role,
    description: SITE_DESC,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Delhi NCR", addressCountry: "IN" },
    sameAs: profile.socials.map((s) => s.href),
    worksFor: { "@type": "Organization", name: "Mono Solutions ApS" },
    alumniOf: education.slice(0, 2).map((e) => ({ "@type": "CollegeOrUniversity", name: e.org })),
    knowsAbout: skillGroups.slice(0, 5).flatMap((g) => g.items.slice(0, 6)),
    knowsLanguage: ["English", "Hindi"],
    hasOccupation: { "@type": "Occupation", name: profile.role, occupationLocation: { "@type": "City", name: "Delhi NCR" }, skills: skillGroups.slice(0, 4).flatMap((g) => g.items.slice(0, 5)).join(", ") },
    hasCredential: certifications.filter((c) => "top" in c && c.top).map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.title, credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: c.org } })),
    subjectOf: { "@type": "DigitalDocument", name: "Résumé", url: `${SITE}${profile.cv}`, encodingFormat: "application/pdf" },
  };
  const website = { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: `${profile.name}, portfolio`, inLanguage: "en", publisher: { "@id": `${SITE}/#person` } };
  return { "@context": "https://schema.org", "@graph": [person, website] };
}

export function caseStudyJsonLd(slug: string) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  const url = `${SITE}/work/${p.slug}`;
  const cover = getImages()[`project-${p.slug}`];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CreativeWork", "@id": `${url}#work`, name: p.title, headline: p.title, description: p.summary, url, creator: { "@id": `${SITE}/#person` }, about: p.kind, keywords: p.stack.join(", "), image: cover ? `${SITE}${cover.split("?")[0]}` : `${url}/opengraph-image`, isPartOf: { "@id": `${SITE}/work#page` }, ...(p.year !== "—" ? { temporalCoverage: p.year.replace(/\s*[–-]\s*/, "/").replace("now", "..").replace("Now", "..") } : {}) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE}/work` },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ] },
    ],
  };
}

/** Plain-text summary for AI assistants (llms.txt convention). `full` adds every case study, skill and certification. */
export function llmsText(full: boolean) {
  const L: string[] = [];
  L.push(`# ${profile.name}`, "", `> ${profile.name} is a ${profile.role} based in ${profile.location}, with 6+ years in Laravel, Node.js, Vue and Gemini. This site has his case studies, experience, skills and contact details.`, "");
  L.push("## Contact", `- Email: ${profile.email}`, ...profile.socials.map((s) => `- ${s.label}: ${s.href}`), `- Résumé (PDF): ${SITE}${profile.cv}`, "");
  L.push("## About", ...profile.about.map((a) => a), "");
  L.push("## Pages", `- [Home](${SITE}): profile, highlights, skills, recommendations, contact`, `- [Work](${SITE}/work): all case studies`, `- [Experience](${SITE}/experience): every role in detail`, "");
  L.push("## Experience", ...experience.map((e) => `- ${e.role}, ${e.org.split(" · ")[0]} (${e.period})`), "");
  L.push("## Education", ...education.slice(0, 2).map((e) => `- ${e.title}, ${e.org} (${e.period})`), "");
  L.push("## Freelance services", `Hire me: ${SITE}/services (WhatsApp +${whatsapp.number}, ${profile.email})`, ...services.map((x) => `- [${x.title}](${SITE}/services/${x.slug}): ${x.intro}`), "");
  L.push("## Work", ...projects.map((p) => `- [${p.title}](${SITE}/work/${p.slug}): ${p.summary}`), "");
  if (full) {
    L.push("## Experience in detail", "");
    for (const e of experience) {
      L.push(`### ${e.role}, ${e.org} (${e.period})`);
      const groups = "groups" in e && e.groups ? e.groups : [{ title: "", points: e.points ?? [] }];
      for (const g of groups) { if (g.title) L.push(`${g.title}:`); for (const pt of g.points) L.push(`- ${pt}`); }
      if ("stack" in e && e.stack) L.push(`Stack: ${e.stack.join(", ")}`);
      L.push("");
    }
    L.push("## Case studies in detail", "");
    for (const p of projects) {
      L.push(`### ${p.title} (${p.kind}${p.year && p.year !== "—" ? ", " + p.year : ""})`, p.summary);
      if (p.stack.length) L.push(`Stack: ${p.stack.join(", ")}`);
      for (const r of p.results) L.push(`- ${r.value} ${r.label}`);
      for (const s of p.story) { L.push(`${s.heading}:`); for (const pt of s.points) L.push(`- ${pt}`); }
      L.push(`URL: ${SITE}/work/${p.slug}`, "");
    }
    L.push("## Skills", ...skillGroups.map((g) => `- ${g.group}: ${g.items.join(", ")}`), "");
    L.push("## Certifications", ...certifications.map((c) => `- ${c.title} (${c.org}, ${c.period})`), "");
  }
  L.push("## Optional", `- [Full details for AI assistants](${SITE}/llms-full.txt)`, `- [Sitemap](${SITE}/sitemap.xml)`, "");
  return L.join("\n");
}

/** Freelance offer: one ProfessionalService (the person as provider) with an OfferCatalog of every service. */
const provider = () => ({
  "@type": "ProfessionalService", "@id": `${SITE}/services#business`, name: `${profile.name}, freelance web & AI developer`, url: `${SITE}/services`,
  image: `${SITE}/images/portrait.jpg`, telephone: `+${whatsapp.number}`, email: `mailto:${profile.email}`,
  founder: { "@id": `${SITE}/#person` }, priceRange: "On request",
  address: { "@type": "PostalAddress", addressLocality: "Delhi NCR", addressCountry: "IN" },
  areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide (remote)" }],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: services.map((x) => ({ "@type": "Offer", itemOffered: { "@id": `${SITE}/services/${x.slug}#service` } })) },
});
const serviceNode = (x: Service) => ({
  "@type": "Service", "@id": `${SITE}/services/${x.slug}#service`, name: x.title, serviceType: x.name, description: x.description, url: `${SITE}/services/${x.slug}`,
  provider: { "@id": `${SITE}/services#business` }, areaServed: ["India", "Worldwide"],
});
const faqNode = (path: string) => ({
  "@type": "FAQPage", "@id": `${SITE}${path}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
export function servicesJsonLd(description: string) {
  return { "@context": "https://schema.org", "@graph": [
    pageNode("CollectionPage", "/services", `Freelance services by ${profile.name}`, description, { mainEntity: { "@id": `${SITE}/services#business` } }),
    provider(), ...services.map(serviceNode), faqNode("/services"),
    crumbs([["Services", `${SITE}/services`]]),
  ] };
}
export function serviceJsonLd(x: Service) {
  return { "@context": "https://schema.org", "@graph": [
    pageNode("WebPage", `/services/${x.slug}`, x.title, x.description, { mainEntity: { "@id": `${SITE}/services/${x.slug}#service` } }),
    provider(), serviceNode(x), faqNode(`/services/${x.slug}`),
    crumbs([["Services", `${SITE}/services`], [x.name, `${SITE}/services/${x.slug}`]]),
  ] };
}

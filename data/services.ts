// Freelance services: own pages at /services and /services/<slug>, reached from search (not promoted on the home page).
// Proof = project slugs from data/projects.ts. Only claims the owner has confirmed.
export const whatsapp = { number: "917617477477", display: "+91 76174 77477" };

export type Service = {
  slug: string;
  name: string; // short name for cards and nav
  title: string; // <title> / h1 (what people search)
  description: string; // meta description
  intro: string;
  forWho: string[];
  includes: string[];
  stack: string[];
  proof: string[]; // project slugs
};

export const services: Service[] = [
  {
    slug: "website-development",
    name: "Websites & web apps",
    title: "Website & web app development",
    description: "Freelance website and web app development by Aditya Naman Singh: business websites and custom web apps in Laravel, Node.js and Vue, for clients in India and abroad.",
    intro: "Business websites and custom web apps, built to load fast, rank well and be easy for your team to update.",
    forWho: ["Businesses that need a new website or a redesign", "Startups that need a web app or an MVP", "Agencies that need a reliable Laravel / Vue developer"],
    includes: ["Design and build, desktop to mobile", "Content you can edit yourself", "SEO basics, analytics and contact forms", "Hosting, domain and deployment set up", "Support after launch"],
    stack: ["Laravel", "PHP", "Node.js", "Vue 3", "Next.js", "MySQL", "PostgreSQL"],
    proof: ["ikio-technologies", "rlux", "heighten-recruiting", "namha-realty"],
  },
  {
    slug: "admin-panel-development",
    name: "Admin panels & CMS",
    title: "Admin panel & CMS development",
    description: "Custom admin panels and CMS by Aditya Naman Singh: manage products, stock, categories, forms and content without touching code. Laravel and Vue.",
    intro: "A custom admin panel so your team can manage products, stock, content and enquiries without calling a developer.",
    forWho: ["Manufacturers and stores with a product catalogue", "Companies with content that changes often (investor relations, news, careers)", "Teams outgrowing spreadsheets"],
    includes: ["Products, categories, sub-categories and stock", "Forms and enquiries in one place", "Roles and secure logins", "Content pages your team can edit", "Reports and exports"],
    stack: ["Laravel", "CodeIgniter", "PHP", "Vue 3", "MySQL", "Keycloak"],
    proof: ["ikio-technologies", "rlux", "ikio-led-lighting"],
  },
  {
    slug: "website-speed-seo",
    name: "Speed & SEO fixes",
    title: "Website speed & SEO optimisation",
    description: "Slow website? Aditya Naman Singh fixes page speed, Core Web Vitals and technical SEO for Laravel, PHP and Next.js sites. CollegeSearch went from 9s to 0.6s.",
    intro: "Make a slow site fast and easy for Google to read: page speed, Core Web Vitals and technical SEO.",
    forWho: ["Sites that take seconds to load", "Sites losing rankings or failing Core Web Vitals", "Old PHP sites that need a safe upgrade"],
    includes: ["Speed audit with clear before/after numbers", "Caching, database and query fixes", "Image and code optimisation", "Technical SEO: sitemaps, structured data, canonicals", "Legacy PHP to Laravel upgrades"],
    stack: ["Laravel", "PHP", "Redis", "MySQL", "Cloudflare", "Lighthouse"],
    proof: ["collegesearch"],
  },
  {
    slug: "ai-chatbot-development",
    name: "AI chatbots & automation",
    title: "AI chatbot & automation development",
    description: "AI chatbots and automation by Aditya Naman Singh: Gemini and RAG chatbots trained on your own content, AI features in your app, and workflow automation.",
    intro: "Chatbots that answer from your own content, AI features inside your product, and automation for repetitive work.",
    forWho: ["Businesses answering the same questions every day", "Products that want AI search, matching or recommendations", "Teams with manual, repetitive workflows"],
    includes: ["Chatbot grounded in your documents and data (RAG)", "AI features added to an existing app", "Scheduled jobs and workflow automation", "Integration with your website, CRM or APIs"],
    stack: ["Gemini", "Vertex AI", "RAG", "Python", "Node.js", "Laravel"],
    proof: ["admitquest"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

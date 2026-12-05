import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import ServiceContact from "@/components/ServiceContact";
import ServiceFaq from "@/components/ServiceFaq";
import { services } from "@/data/services";
import { metrics } from "@/data/profile";
import { pageMeta, servicesJsonLd } from "@/lib/seo";

const DESC = "Hire Aditya Naman Singh, freelance full-stack and AI developer (Delhi NCR, remote worldwide): websites, web apps, admin panels, speed and SEO fixes, AI chatbots.";

export const metadata: Metadata = pageMeta({ title: "Freelance web & AI developer for hire", description: DESC, path: "/services", keywords: ["freelance web developer", "hire Laravel developer", "freelance full stack developer India", "website developer Delhi NCR", "AI chatbot developer"] });

export default function ServicesPage() {
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd(DESC)) }} />
      <Header />
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl pb-10 pt-8 outline-none">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={16} aria-hidden="true" /> Back home</Link>
        <header className="mt-4 border-b border-line pb-10">
          <p className="mono-label"><span className="text-accent">Freelance</span> · India &amp; remote worldwide</p>
          <h1 className="hero-title mt-4 max-w-4xl">Freelance web &amp; AI <span className="serif text-accent">developer</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">Websites, web apps, admin panels, speed fixes and AI chatbots. {metrics[0].value}{metrics[0].suffix} years, {metrics[1].value}{metrics[1].suffix} clients.</p>
          <a href="#quote" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-medium text-on-brand hover:opacity-90">Get a quote</a>
        </header>
        <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">
          {services.map((x) => (
            <li key={x.slug}>
              <Link href={`/services/${x.slug}`} className="group flex h-full flex-col rounded-3xl border border-line bg-tile p-6 hover:border-accent sm:p-8">
                <h2 className="flex items-start justify-between gap-4 text-2xl font-semibold tracking-tight">{x.name}<ArrowUpRight size={22} aria-hidden="true" className="shrink-0 text-muted group-hover:text-accent" /></h2>
                <p className="mt-3 text-muted">{x.intro}</p>
                <p className="mt-auto pt-6 font-mono text-sm text-muted">{x.stack.slice(0, 4).join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
        <ServiceFaq />
        <ServiceContact />
      </main>
      <SiteFooter />
    </>
  );
}

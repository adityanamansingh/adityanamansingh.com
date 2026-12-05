import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import ServiceContact from "@/components/ServiceContact";
import ServiceFaq from "@/components/ServiceFaq";
import { WorkRows } from "@/components/Editorial";
import { services, serviceBySlug } from "@/data/services";
import { projects } from "@/data/projects";
import { getImages } from "@/lib/images";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((x) => ({ slug: x.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const x = serviceBySlug((await params).slug);
  if (!x) return {};
  return pageMeta({ title: x.title, description: x.description, path: `/services/${x.slug}`, keywords: [x.title, `freelance ${x.name.toLowerCase()}`, ...x.stack] });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const x = serviceBySlug((await params).slug);
  if (!x) notFound();
  const proof = x.proof.map((s) => projects.find((p) => p.slug === s)).filter((p) => !!p);
  const others = services.filter((o) => o.slug !== x.slug);
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(x)) }} />
      <Header />
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl pb-10 pt-8 outline-none">
        <Link href="/services" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={16} aria-hidden="true" /> All services</Link>
        <header className="mt-4 border-b border-line pb-10">
          <p className="mono-label"><span className="text-accent">Freelance</span> · India &amp; remote worldwide</p>
          <h1 className="hero-title mt-4 max-w-4xl">{x.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{x.intro}</p>
          <a href="#quote" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-medium text-on-brand hover:opacity-90">Get a quote</a>
        </header>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <section aria-labelledby="who"><h2 id="who" className="mono-label">Good fit for</h2>
            <ul className="mt-4 space-y-3">{x.forWho.map((t) => <li key={t} className="flex gap-3"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />{t}</li>)}</ul>
          </section>
          <section aria-labelledby="inc"><h2 id="inc" className="mono-label">What you get</h2>
            <ul className="mt-4 space-y-3">{x.includes.map((t) => <li key={t} className="flex gap-3"><Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />{t}</li>)}</ul>
          </section>
        </div>
        <p className="mt-10 font-mono text-sm text-muted"><span className="sr-only">Tools: </span>{x.stack.join(" · ")}</p>
        {proof.length > 0 && (
          <section aria-labelledby="proof" className="mt-12">
            <h2 id="proof" className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-tight">Work I&apos;ve <span className="serif text-accent">done</span></h2>
            <div className="mt-6"><WorkRows list={proof} images={getImages()} level={3} /></div>
          </section>
        )}
        <ServiceFaq />
        <ServiceContact topic={x.name} />
        <nav aria-label="Other services" className="mt-12">
          <h2 className="mono-label">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-3">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="chip">{o.name}</Link></li>)}</ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import { experience, orgOf } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMeta, experienceJsonLd } from "@/lib/seo";

const DESC = "Experience of Aditya Naman Singh: Senior Software Engineer at Mono Solutions, Software Engineer at Sunstone, and earlier roles.";

export const metadata: Metadata = pageMeta({ title: "Experience", description: DESC, path: "/experience", type: "profile" });

// Case studies that came out of each role (Mono's own product; CollegeSearch and AdmitQuest were Sunstone products).
const caseStudies: Record<string, string[]> = {
  "Mono Solutions ApS": ["mono-solutions"],
  "Sunstone Education Technology Pvt. Ltd.": ["admitquest", "collegesearch"],
  "Rowdy Meals": ["rowdy-meals"],
};

export default function ExperiencePage() {
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(experienceJsonLd(DESC)) }} />
      <Header />
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl pb-10 pt-8 outline-none">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={16} aria-hidden="true" /> Back home</Link>
        <header className="mt-4 border-b border-line pb-10">
          <p className="mono-label"><span className="text-accent">{String(experience.length).padStart(2, "0")}</span> roles</p>
          <h1 className="hero-title mt-4 max-w-4xl">Where I&apos;ve <span className="serif text-accent">worked</span></h1>
        </header>

        <ol className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
          {experience.map((e, i) => {
            const orgName = e.org.split(" · ")[0], via = e.org.split(" · ")[1], org = orgOf(e.org);
            const earlier = "earlier" in e && !!e.earlier;
            const groups = "groups" in e && e.groups ? e.groups : [{ title: "", points: e.points ?? [] }];
            const stack = "stack" in e && e.stack ? e.stack : [];
            const studies = (caseStudies[orgName] ?? []).map((s) => projects.find((p) => p.slug === s)).filter((p) => !!p);
            return (
              <Reveal as="li" key={e.role + e.org} skip={i === 0} className={`exp-card grid gap-6 lg:grid-cols-12 lg:gap-14 ${earlier ? "" : "exp-card--lead"}`}>
                <span aria-hidden="true" className="exp-card-num">{String(i + 1).padStart(2, "0")}</span>
                <div className={`relative lg:col-span-4 ${earlier ? "" : "lg:sticky lg:top-24 lg:self-start"}`}>
                  <p className="mono-label flex flex-wrap gap-x-3"><span className="text-accent">{String(i + 1).padStart(2, "0")}</span><span>{e.period}</span></p>
                  <div className="mt-4 flex items-start gap-4">
                    {org?.logo && (/* eslint-disable-next-line @next/next/no-img-element */ <img src={org.logo} alt="" width={56} height={56} loading="lazy" className={`shrink-0 rounded-xl bg-white object-cover ${earlier ? "h-10 w-10" : "h-14 w-14"}`} />)}
                    <div className="min-w-0">
                      <h2 className={`font-semibold leading-tight tracking-tight ${earlier ? "text-xl" : "text-[clamp(1.6rem,2.6vw,2.1rem)]"}`}>{e.role}</h2>
                      <p className="mt-1.5 text-muted">
                        {org?.url ? <a href={org.url} target="_blank" rel="noopener noreferrer" className="tap underline-offset-4 hover:text-accent hover:underline">{orgName}<span className="sr-only"> on LinkedIn (opens in new tab)</span></a> : orgName}
                      </p>
                      {via && <p className="text-sm text-muted">{via}</p>}
                    </div>
                  </div>
                </div>
                <div className="relative space-y-6 lg:col-span-8">
                  {groups.map((g) => (
                    <div key={g.title + g.points[0]}>
                      {g.title && <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>}
                      <ul className={`list-disc space-y-2 pl-5 leading-relaxed text-fg/90 marker:text-accent ${g.title ? "mt-2" : ""} ${earlier ? "" : "text-lg"}`}>{g.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    </div>
                  ))}
                  {stack.length > 0 && (
                    <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
                      {stack.map((s) => <li key={s} className="rounded-full border border-line2 px-2.5 py-1 font-mono text-[11px] text-muted">{s}</li>)}
                    </ul>
                  )}
                  {studies.length > 0 && (
                    <p className="flex flex-wrap gap-3">
                      {studies.map((p) => <Link key={p.slug} href={`/work/${p.slug}`} className="btn-ghost">{p.title} case study <ArrowUpRight size={16} aria-hidden="true" /></Link>)}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}

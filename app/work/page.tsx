import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { WorkRows } from "@/components/Editorial";
import { projects } from "@/data/projects";
import { getImages } from "@/lib/images";
import { pageMeta, workJsonLd } from "@/lib/seo";

const DESC = "Case studies by Aditya Naman Singh: Mono Solutions, AdmitQuest.ai, CollegeSearch.in and client websites.";

export const metadata: Metadata = pageMeta({ title: "Work", description: DESC, path: "/work" });

export default function WorkPage() {
  const images = getImages();
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd(DESC)) }} />
      <Header />
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl pb-10 pt-8 outline-none">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={16} aria-hidden="true" /> Back home</Link>
        <header className="mt-4 border-b border-line pb-10">
          <p className="mono-label"><span className="text-accent">{String(projects.length).padStart(2, "0")}</span> projects</p>
          <h1 className="hero-title mt-4 max-w-4xl">Things I&apos;ve <span className="serif text-accent">built</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">Products, platforms and client websites.</p>
        </header>
        <div className="mt-8 sm:mt-10"><WorkRows list={projects} images={images} level={2} eagerFirst /></div>
      </main>
      <SiteFooter />
    </>
  );
}

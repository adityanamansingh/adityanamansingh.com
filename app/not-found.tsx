import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

export const metadata = { title: "Page not found", alternates: { canonical: null }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl min-h-[calc(100dvh-22rem)] pb-10 pt-16 outline-none sm:pt-24">
        <p className="mono-label"><span className="text-accent">404</span></p>
        <h1 className="hero-title mt-4 max-w-4xl">This page <span className="serif text-accent">wandered off.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary"><ArrowLeft size={16} aria-hidden="true" /> Back home</Link>
          <Link href="/work" className="btn-ghost">See my work</Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

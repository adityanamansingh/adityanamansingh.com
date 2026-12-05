import { MessageCircle } from "lucide-react";
import { ContactForm } from "./Panel";
import { profile } from "@/data/profile";
import { whatsapp } from "@/data/services";

// Quote request block for the services pages: the site's contact form (freelance intent pre-selected) + WhatsApp.
export default function ServiceContact({ topic }: { topic?: string }) {
  const text = encodeURIComponent(`Hi Aditya, I found your services page${topic ? ` (${topic})` : ""}. I have a project in mind: `);
  return (
    <section id="quote" aria-labelledby="quote-h" className="mt-12 grid gap-8 rounded-3xl border border-line bg-tile p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <h2 id="quote-h" className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-tight">Get a <span className="serif text-accent">quote</span></h2>
        <p className="mt-4 text-muted">Tell me what you need, and I&apos;ll get back with questions, a plan and a quote.</p>
        <a href={`https://wa.me/${whatsapp.number}?text=${text}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-medium text-on-brand hover:opacity-90">
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp {whatsapp.display}<span className="sr-only"> (opens in new tab)</span>
        </a>
        <p className="mt-4 text-sm text-muted">or email <a href={`mailto:${profile.email}`} className="tap underline underline-offset-4 hover:text-accent">{profile.email}</a></p>
      </div>
      <div className="lg:col-span-7"><ContactForm initialIntent="freelance" /></div>
    </section>
  );
}

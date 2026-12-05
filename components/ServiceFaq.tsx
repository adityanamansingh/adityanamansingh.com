import { faqs } from "@/data/services";

// Common questions, visible to everyone (also marked up as FAQPage in lib/seo.ts). Native <details> = keyboard and screen-reader friendly.
export default function ServiceFaq() {
  return (
    <section aria-labelledby="faq-h" className="mt-12">
      <h2 id="faq-h" className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-tight">Common <span className="serif text-accent">questions</span></h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-2">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-2 text-lg font-medium hover:text-accent">
              {f.q}<span aria-hidden="true" className="text-2xl text-muted transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-4 pr-10 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

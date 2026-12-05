"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { profile, metrics } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import type { Images } from "./tiles";
import Reveal from "./Reveal";

// Editorial hero and work sections (replaced the hero/portrait/work tiles on 2026-12-02 for a bolder first impression).

/* ---------- Count-up for strings like "1.4L+", "~1,700", "20+" and "9s → 0.6s" (the right side counts down from the left) ---------- */
const NUM = /\d[\d,]*(?:\.\d+)?/;
const parse = (s: string) => { const m = s.match(NUM); return m ? { n: Number(m[0].replace(/,/g, "")), raw: m[0], i: m.index! } : null; };
const fmt = (v: number, raw: string) => {
  const dec = raw.includes(".") ? raw.split(".")[1].length : 0;
  const t = v.toFixed(dec);
  return raw.includes(",") ? Number(t).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : t;
};

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 160px 0px" }); // starts just before it scrolls into view
  const reduce = useReducedMotion();
  const [from, to] = value.split(" → ");
  const target = parse(to ?? from);
  const start = to ? parse(from)?.n ?? 0 : 0;
  const [cur, setCur] = useState<number | null>(null);
  // The final value shows until the count starts, so a count that never runs (no JS, hidden tab, crawler) still reads right.
  useEffect(() => {
    if (!inView || reduce || !target) return;
    const c = animate(start, target.n, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setCur });
    return () => c.stop();
  }, [inView, reduce, start, target?.n]); // eslint-disable-line react-hooks/exhaustive-deps
  const show = (s: string) => (target && cur !== null ? s.slice(0, target.i) + fmt(cur, target.raw) + s.slice(target.i + target.raw.length) : s);
  const visible = to ? <>{from} <span className="serif text-accent">→</span> {show(to)}</> : show(from);
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{visible}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/* ---------- Hero ---------- */
export function EditorialHero({ images }: { images: Images }) {
  const src = images.portrait ?? "/photo.jpg";
  return (
    <section id="top" aria-labelledby="hero-title" className="grid scroll-mt-24 items-stretch gap-8 pb-6 pt-4 lg:grid-cols-12 lg:gap-10 lg:pb-10 lg:pt-8">
      <div className="flex flex-col lg:col-span-8">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-line2 bg-bg/60 px-3 py-1 text-sm text-muted">
          <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-brand" />
          {profile.available ? "Available for freelance" : "Heads down"} · {profile.location}
        </p>
        <h1 id="hero-title" className="hero-title mt-6">
          Full-stack engineer who ships <span className="serif text-accent">AI</span> products that last.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          I&apos;m {profile.name.split(" ")[0]}, a Senior Software Engineer at Mono Solutions. Six years across Laravel, Node.js, Vue and Gemini, from design systems and billing to RAG chatbots.
        </p>
        <div className="mb-10 mt-8 flex flex-wrap gap-3">
          <Link href="/work" className="btn-primary">See my work <ArrowRight size={16} aria-hidden="true" /></Link>
          <a href={profile.cv} download className="btn-ghost"><Download size={16} aria-hidden="true" /> Résumé</a>
        </div>
        <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-line pt-6">
          {metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-muted">{m.label}</dt>
              <dd className="text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight tabular-nums"><CountUp value={`${m.value}${m.suffix}`} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-line sm:min-h-[34rem] lg:col-span-4 lg:min-h-0">
        <Image src={src} alt={`Portrait of ${profile.name}`} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[64%_30%]" />
      </div>
    </section>
  );
}

/* ---------- Work ---------- */
// The home page shows these four as large rows; /work lists every project the same way.
const FEATURED = ["mono-solutions", "admitquest", "collegesearch", "ikio-technologies"];

function Cover({ p, images, sizes, className = "", eager = false }: { p: Project; images: Images; sizes: string; className?: string; eager?: boolean }) {
  const cover = images[`project-${p.slug}`];
  return (
    <div style={p.coverBg ? { background: p.coverBg } : undefined} className={`relative overflow-hidden bg-tile2 ${className}`}>
      {cover
        ? <Image src={cover} alt="" unoptimized={cover.split("?")[0].endsWith(".svg")} fill sizes={sizes} priority={eager} className={`transition duration-700 ease-out group-hover:scale-[1.04] ${p.coverBg ? "object-contain" : "object-cover object-top"}`} />
        : <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-6xl font-semibold tracking-tighter text-line2">{p.title.slice(0, 2)}</span>}
    </div>
  );
}

export function WorkRows({ list, images, level = 3, eagerFirst = false }: { list: Project[]; images: Images; level?: 2 | 3; eagerFirst?: boolean }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <ol className="space-y-4 sm:space-y-5">
      {list.map((p, i) => (
        <Reveal as="li" key={p.slug} skip={eagerFirst && i === 0} className="group exp-card exp-card--lead grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
          <span aria-hidden="true" className={`exp-card-num ${i % 2 ? "exp-card-num--left" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
          <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`relative block lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
            <Cover p={p} images={images} eager={eagerFirst && i === 0} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/10] rounded-[1.75rem] border border-line" />
          </Link>
          <div className="relative lg:col-span-5">
            <p className="mono-label flex flex-wrap gap-x-3"><span className="text-accent">{String(i + 1).padStart(2, "0")}</span><span>{p.kind}</span>{p.year !== "—" && <span>{p.year}</span>}</p>
            <H className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-tight">
              <Link href={`/work/${p.slug}`} className="underline-offset-[6px] decoration-2 hover:underline hover:decoration-accent">{p.title}</Link>
            </H>
            <p className="mt-4 text-lg leading-relaxed text-muted">{p.summary}</p>
            {p.results.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5">
                {p.results.slice(0, 4).map((r) => (
                  <div key={r.value} className="flex flex-col-reverse justify-end">
                    <dt className="text-sm leading-snug text-muted first-letter:uppercase">{r.label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight tabular-nums">{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {p.stack.length > 0 && (
              <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 6).map((s) => <li key={s} className="rounded-full border border-line2 px-2.5 py-1 font-mono text-[11px] text-muted">{s}</li>)}
              </ul>
            )}
            <Link href={`/work/${p.slug}`} className="btn-ghost mt-7">Read the case study<span className="sr-only">: {p.title}</span> <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function EditorialWork({ images }: { images: Images }) {
  const featured = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const more = projects.length - featured.length;
  return (
    <section id="work" aria-labelledby="things-built" className="col-span-full scroll-mt-24">
      <WorkRows list={featured} images={images} />
      {more > 0 && (
        <div className="mt-10 flex justify-center">
          <Link href="/work" className="btn-primary">Explore more work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      )}
    </section>
  );
}

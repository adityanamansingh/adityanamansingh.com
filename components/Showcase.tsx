"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { impact, projects } from "@/data/projects";
import { skillInfo, skillGroups } from "@/data/profile";
import { stackGroups, type StackItem } from "@/data/stack";
import { CountUp } from "./Editorial";

/* ---------- Impact: four results, each linking to its case study ---------- */
export function ImpactStrip() {
  return (
    <section aria-labelledby="impact-title" className="col-span-full">
      <h2 id="impact-title" className="sr-only">Impact</h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 [&>li:first-child]:col-span-2 [&>li:last-child]:col-span-2 sm:[&>li:first-child]:col-span-1 sm:[&>li:last-child]:col-span-1">
        {impact.map((r) => (
            <li key={r.value}>
              <Link href={`/work/${r.slug}`} className="impact-card group">
                <CountUp value={r.value} className="text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-none tracking-tight tabular-nums" />
                <span className="mt-2 block text-sm leading-snug text-muted first-letter:uppercase sm:mt-3 sm:text-[0.95rem]">{r.label}</span>
                <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[11px] uppercase sm:pt-5 sm:text-xs tracking-[0.12em] text-muted transition group-hover:text-accent">
                  {r.project} <ArrowUpRight size={14} aria-hidden="true" className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Stack: grouped logos; hover or focus shows where each was used ---------- */
// Brand colour on hover where it reaches 2.2:1 on the tile of each theme (--tile in globals.css), else the text colour.
const TILE = { dark: "1c1f26", light: "ffffff" };
const lum = (hex: string) => {
  const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const tone = (hex: string, tile: string) => (contrast(hex, tile) >= 2.2 ? `#${hex}` : "var(--fg)");
// Stack titles that differ from the project `stack` names.
const alias: Record<string, string> = { AWS: "AWS S3" };
const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0);

export function StackTile({ onAll }: { onAll: () => void }) {
  const [active, setActive] = useState<StackItem | null>(null);
  const [more, setMore] = useState(false); // small screens show the first 3 areas until asked
  const key = active?.title ?? "";
  const used = active ? projects.filter((p) => p.stack.some((s) => s.toLowerCase() === key.toLowerCase() || s === alias[key])).map((p) => p.title) : [];
  return (
    <div className="flex h-full flex-col gap-5">
      <div className="grid gap-x-10 gap-y-5 lg:grid-cols-2">
        {stackGroups.map((g, gi) => (
          <div key={g.group} className={gi >= 3 && !more ? "max-md:hidden" : ""}>
            <p className="mono-label !text-[11px]">{g.group}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it.title}>
                  <button type="button" aria-describedby="stack-caption"
                    onMouseEnter={() => setActive(it)} onFocus={() => setActive(it)} onMouseLeave={() => setActive(null)} onBlur={() => setActive(null)}
                    className={`stack-logo ${active?.title === it.title ? "is-on" : ""}`}
                    style={{ "--c-dark": tone(it.hex, TILE.dark), "--c-light": tone(it.hex, TILE.light) } as React.CSSProperties}>
                    {it.path
                      ? <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16"><path d={it.path} fill="currentColor" /></svg>
                      : <span aria-hidden="true" className="stack-logo-text">{it.text}</span>}
                    <span>{it.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setMore((v) => !v)} aria-expanded={more} className="tap -mt-1 self-start text-sm text-accent underline underline-offset-4 md:hidden">{more ? "Show fewer areas" : `Show ${stackGroups.length - 3} more areas`}</button>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-line pt-3">
        <p id="stack-caption" aria-live="polite" className="min-h-[2.75rem] max-w-3xl flex-1 text-sm text-muted">
          {active
            ? <><span className="font-medium text-fg">{active.title}</span>{skillInfo[active.title] ? `: ${skillInfo[active.title]}` : ""}{used.length > 0 && <span className="text-fg"> Used in {used.join(", ")}.</span>}</>
            : "Hover or focus a tool to see where I've used it."}
        </p>
        <button type="button" onClick={onAll} aria-haspopup="dialog" className="tap text-sm text-accent underline underline-offset-4">All {totalSkills} skills</button>
      </div>
    </div>
  );
}

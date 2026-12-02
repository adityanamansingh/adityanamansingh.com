"use client";
import { useState } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import Tile from "./Tile";
import SiteFooter from "./SiteFooter";
import { ImpactStrip, StackTile } from "./Showcase";
import { EditorialHero, EditorialWork } from "./Editorial";
import type { PanelId } from "./Panel";
const Panel = dynamic(() => import("./Panel"), { ssr: false });
import { GitHubTile, NowTile, ExperienceTile, CertsTile, TestimonialsTile, LifeTile, ContactTile, type Images } from "./tiles";
import { track } from "@/lib/analytics";

function GroupHeading({ id, title, accent, sub }: { id: string; title: string; accent: string; sub: string }) {
  return (
    <div className="col-span-full mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-line pb-4 first:mt-0">
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">{title} <span className="serif text-accent">{accent}</span></h2>
      <p className="max-w-md text-muted">{sub}</p>
    </div>
  );
}

export default function Bento({ images }: { images: Images }) {
  const [open, setOpen] = useState<PanelId | null>(null);
  const [intent, setIntent] = useState<string | undefined>();
  const openPanel = (id: PanelId, i?: string) => { setIntent(i); setOpen(id); track("panel_open", { panel: id, intent: i }); };
  const toWork = () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user">
      <main id="main" tabIndex={-1} className="safe-x mx-auto max-w-7xl pt-6 outline-none">
        <EditorialHero images={images} onWork={toWork} />
        <div className="grid grid-cols-1 gap-4 md:grid-flow-dense md:grid-cols-2 lg:auto-rows-[minmax(7.25rem,auto)] lg:grid-flow-row lg:grid-cols-12">
          <ImpactStrip />

          <GroupHeading id="things-built" title="Things I've" accent="built" sub="Case studies, with the numbers." />
          <EditorialWork images={images} />

          <GroupHeading id="background" title="What I've done," accent="and what I know" sub="Roles, tools and certifications." />
          <Tile id="experience" level={3} title="Experience" index={3} onOpen={() => openPanel("experience")} openLabel="Open full experience" className="md:col-span-2 lg:col-span-7 lg:row-span-5"><ExperienceTile /></Tile>
          <Tile id="now" level={3} title="Right now" index={4} className="md:col-span-2 lg:col-span-5 lg:row-span-2"><NowTile /></Tile>
          <Tile id="code" level={3} title="Code activity" index={5} onOpen={() => openPanel("github")} openLabel="Open code activity details" className="md:col-span-2 lg:col-span-5 lg:row-span-3"><GitHubTile /></Tile>
          <Tile id="stack" level={3} title="Stack" index={6} onOpen={() => openPanel("skills")} openLabel="Open all skills" className="md:col-span-2 lg:col-span-12"><StackTile onAll={() => openPanel("skills")} /></Tile>
          <Tile id="learning" level={3} title="Certifications" index={7} onOpen={() => openPanel("certs")} openLabel="Search and filter all certifications" className="md:col-span-2 lg:col-span-12"><CertsTile onAll={() => openPanel("certs")} /></Tile>

          <Tile id="life" title="Beyond code" index={8} onOpen={() => openPanel("life")} openLabel="Open beyond code" className="md:col-span-2 lg:col-span-4 lg:row-span-3"><LifeTile images={images} /></Tile>
          <Tile id="kind-words" title="Kind words" index={9} onOpen={() => openPanel("testimonials")} openLabel="Open all testimonials" className="md:col-span-2 lg:col-span-8 lg:row-span-3"><TestimonialsTile onAll={() => openPanel("testimonials")} /></Tile>
          <Tile id="contact" title="Contact" index={10} className="md:col-span-2 lg:col-span-12 lg:row-span-2"><ContactTile onOpen={(i) => openPanel("contact", i)} /></Tile>
        </div>
      </main>
      <SiteFooter />
      <Panel open={open} intent={intent} onClose={() => setOpen(null)} images={images} />
    </MotionConfig></LazyMotion>
  );
}

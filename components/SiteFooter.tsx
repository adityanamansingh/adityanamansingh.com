"use client";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import TerminalDialog, { openTerminal } from "./TerminalDialog";
import { profile } from "@/data/profile";

// One footer for every page: credit line, terminal button, the large faint name, and the terminal overlay itself.
export default function SiteFooter() {
  return (
    <LazyMotion features={domAnimation}><MotionConfig reducedMotion="user">
      <footer className="safe-x mx-auto max-w-7xl">
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {profile.name} · <a href="/services" className="tap underline-offset-4 hover:text-fg hover:underline">Freelance services</a></p>
          <button type="button" onClick={openTerminal} aria-haspopup="dialog" className="min-h-11 px-2 hover:text-fg"><span className="underline underline-offset-4">Open the terminal</span><span className="hidden [@media(pointer:fine)]:inline"> · press /</span></button>
        </div>
      </footer>
      <p aria-hidden="true" className="footer-wordmark">{profile.name}</p>
      <TerminalDialog />
    </MotionConfig></LazyMotion>
  );
}

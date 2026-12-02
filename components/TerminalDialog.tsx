"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import Terminal from "./Terminal";
import { useModal } from "./modal";
import { track } from "@/lib/analytics";

// The terminal lives in an overlay instead of on the page. It opens with "/" or Ctrl/Cmd+K, with any link to
// "/#terminal" (header, mobile menu, footer), or with the `open-terminal` window event; Esc or Close shuts it.
export const openTerminal = () => dispatchEvent(new Event("open-terminal"));

export default function TerminalDialog() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const show = useCallback(() => { setOpen((o) => { if (!o) track("panel_open", { panel: "terminal" }); return true; }); }, []);
  const close = useCallback(() => {
    setOpen(false);
    if (location.hash === "#terminal") history.replaceState(null, "", location.pathname + location.search);
  }, []);
  useModal(open, ref, close);

  useEffect(() => {
    const fromHash = () => { if (location.hash === "#terminal") show(); };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); show(); }
    };
    // Next's <Link> changes the hash with pushState (no hashchange), so catch clicks on #terminal links directly (on any page).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.href, location.href);
      if (url.hash === "#terminal" && url.origin === location.origin) { e.preventDefault(); show(); }
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick, true);
    addEventListener("keydown", onKey);
    addEventListener("open-terminal", show);
    return () => { document.removeEventListener("click", onClick, true); removeEventListener("hashchange", fromHash); removeEventListener("keydown", onKey); removeEventListener("open-terminal", show); };
  }, [show]);

  // useModal focuses the first focusable element (the output log); the prompt is the useful place to start.
  useEffect(() => { if (open) requestAnimationFrame(() => document.getElementById("term-input")?.focus()); }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6" onClick={close}>
          <m.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="terminal-title" data-theme="dark"
            initial={{ opacity: 0, scale: 0.96, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97, y: 8 }} transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative flex h-[min(40rem,88dvh)] w-full max-w-3xl flex-col gap-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-3">
              <h2 id="terminal-title" className="mono-label">Terminal</h2>
              <button type="button" onClick={close} className="flex h-11 items-center gap-2 rounded-full border border-line2 bg-bg px-4 text-sm text-fg hover:border-accent">Close <X size={15} aria-hidden="true" /></button>
            </div>
            <Terminal />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

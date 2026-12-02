"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Header links with the current page marked: exact match is aria-current="page"; a case study (/work/slug) marks Work with aria-current="true".
export function useActive() {
  const path = usePathname();
  return (h: string): "page" | "true" | undefined => (h.includes("#") ? undefined : path === h ? "page" : path.startsWith(h + "/") ? "true" : undefined);
}

export default function NavLinks({ items }: { items: [string, string][] }) {
  const active = useActive();
  return (
    <ul className="hidden items-center gap-1 text-sm text-muted md:flex">
      {items.map(([l, h]) => {
        const cur = active(h);
        return (
          <li key={h}>
            <Link href={h} aria-current={cur} className={`relative rounded-full px-3 py-2 transition hover:bg-tile2 hover:text-fg ${cur ? "bg-tile2 font-medium text-fg" : ""}`}>
              {l}
              {cur && <span aria-hidden="true" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

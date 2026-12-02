import { ogCard, ogSize } from "@/lib/og";
import { projects } from "@/data/projects";
export const alt = "Work by Aditya Naman Singh";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export default function Image() {
  return ogCard({ eyebrow: `Work · ${projects.length} case studies`, title: "Things I've built", sub: projects.slice(0, 4).map((p) => p.title).join(" · ") });
}

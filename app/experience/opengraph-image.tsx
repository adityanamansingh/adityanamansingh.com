import { ogCard, ogSize } from "@/lib/og";
import { experience } from "@/data/profile";
export const alt = "Experience of Aditya Naman Singh";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export default function Image() {
  const [now, prev] = experience;
  return ogCard({ eyebrow: "Experience", title: "Where I've worked", sub: `${now.role}, ${now.org.split(" · ")[0]} · ${prev.role}, ${prev.org.split(" · ")[0]}` });
}

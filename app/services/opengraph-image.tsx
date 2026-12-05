import { ogCard, ogSize } from "@/lib/og";
export const alt = "Freelance web & AI developer: Aditya Naman Singh";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export default function Image() {
  return ogCard({ eyebrow: "Freelance", title: "Web & AI developer for hire", sub: "Websites · Web apps · Admin panels · Speed & SEO · AI chatbots" });
}

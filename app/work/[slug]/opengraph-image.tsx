import { ogCard, ogSize } from "@/lib/og";
import { projects } from "@/data/projects";
export const alt = "Case study by Aditya Naman Singh";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug)!;
  return ogCard({ eyebrow: `Case study · ${p.kind}`, title: p.title, sub: p.summary });
}

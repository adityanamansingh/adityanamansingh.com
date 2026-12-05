import { ogCard, ogSize } from "@/lib/og";
import { services, serviceBySlug } from "@/data/services";
export const alt = "Freelance service by Aditya Naman Singh";
export const size = ogSize;
export const contentType = "image/png";
export const dynamic = "force-static";
export const generateStaticParams = () => services.map((x) => ({ slug: x.slug }));
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const x = serviceBySlug((await params).slug)!;
  return ogCard({ eyebrow: "Freelance", title: x.name, sub: x.intro });
}

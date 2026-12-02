import Header from "@/components/Header";
import Bento from "@/components/Bento";
import { getImages } from "@/lib/images";
import { homeJsonLd } from "@/lib/seo";

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-brand px-4 py-2 font-medium text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()) }} />
      <Header />
      <Bento images={getImages()} />
    </>
  );
}

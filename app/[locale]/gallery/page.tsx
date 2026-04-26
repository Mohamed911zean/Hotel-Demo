import Gallery from "@/components/Gallery";
import { setRequestLocale } from "next-intl/server";

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-32">
      <Gallery />
    </div>
  );
}

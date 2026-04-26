import Hero from "@/components/Hero";
import RoomsGrid from "@/components/RoomsGrid";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import { setRequestLocale } from "next-intl/server";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <RoomsGrid />
      <Gallery />
      <Reviews />
    </>
  );
}

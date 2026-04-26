import RoomsGrid from "@/components/RoomsGrid";
import { setRequestLocale } from "next-intl/server";

export default async function RoomsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-32">
      <RoomsGrid />
    </div>
  );
}

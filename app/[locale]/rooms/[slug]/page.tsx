import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { suites } from "@/lib/data";
import RoomDetail from "@/components/RoomDetail";

export function generateStaticParams() {
  return suites.map((s) => ({ slug: s.slug }));
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const suite = suites.find((s) => s.slug === slug);
  if (!suite) notFound();
  const t = await getTranslations();
  return <RoomDetail suite={suite} />;
}

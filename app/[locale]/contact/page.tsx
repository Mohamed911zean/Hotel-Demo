import ContactForm from "@/components/ContactForm";
import { setRequestLocale } from "next-intl/server";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-24">
      <ContactForm />
    </div>
  );
}

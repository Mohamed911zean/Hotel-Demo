"use client";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="border-t border-gold-soft mt-32 py-16 px-6">
      <div className="mx-auto max-w-7xl flex flex-col items-center text-center gap-4">
        <h3 className="serif text-3xl">Royal Palace</h3>
        <p className="text-gold italic text-sm">{t("tagline")}</p>
        <div className="gold-divider w-32 my-4" />
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-mute)]">
          © {new Date().getFullYear()} Royal Palace Hotel · {t("rights")}
        </p>
      </div>
    </footer>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: t("home") },
    { href: "/rooms", label: t("rooms") },
    { href: "/gallery", label: t("gallery") },
    { href: "/contact", label: t("contact") },
  ];

  const otherLocale = locale === "en" ? "ar" : "en";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-gold-soft py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none">
          <span className="serif text-xl tracking-wide">Royal Palace</span>
          <span className="text-[10px] tracking-[0.3em] text-gold uppercase">Manhattan</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.25em] text-[var(--color-mute)] hover:text-gold transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={pathname}
            locale={otherLocale}
            className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--color-mute)] hover:text-gold transition-colors"
          >
            <Globe size={14} />
            {otherLocale.toUpperCase()}
          </Link>
          <Link
            href="/contact"
            className="hidden md:inline-block px-5 py-2 bg-gold text-black text-xs uppercase tracking-[0.25em] hover:bg-[#d4ab6b] transition-colors"
          >
            {t("reserve")}
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-gold"
            aria-label="menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black md:hidden"
          >
            <div className="flex justify-end p-6">
              <button onClick={() => setOpen(false)} aria-label="close" className="text-gold">
                <X size={26} />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-8 mt-16">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="serif text-3xl text-ivory hover:text-gold transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href={pathname}
                locale={otherLocale}
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.3em] text-gold mt-6"
              >
                {otherLocale.toUpperCase()}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { heroImages } from "@/lib/data";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const t = useTranslations("hero");
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % heroImages.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={heroImages[i]}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-gold mb-6">Manhattan · Est. 1924</p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-ivory"
        >
          {t("brand")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="serif italic text-2xl sm:text-3xl text-gold mt-2"
        >
          {t("tagline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.9 }}
          className="gold-divider w-40 my-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="max-w-xl text-[var(--color-mute)] text-sm sm:text-base leading-relaxed"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <Link
            href="/contact"
            className="px-10 py-4 bg-gold text-black text-xs uppercase tracking-[0.3em] hover:bg-[#d4ab6b] transition-colors gold-glow"
          >
            {t("reserve")}
          </Link>
          <Link
            href="/rooms"
            className="px-10 py-4 border border-gold text-gold text-xs uppercase tracking-[0.3em] hover:bg-gold hover:text-black transition-colors"
          >
            {t("explore")}
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gold"
      >
        <ChevronDown size={22} />
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-12 right-8 z-10 hidden sm:flex flex-col gap-2">
        {heroImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`w-px h-10 transition-all ${
              idx === i ? "bg-gold h-14" : "bg-[var(--color-mute)]/40"
            }`}
            aria-label={`slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

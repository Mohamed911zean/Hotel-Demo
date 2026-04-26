"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Wifi, Sparkles, Wine, Bell, Mountain, Bath, Tv, Coffee, Users, Maximize } from "lucide-react";
import type { Suite } from "@/lib/data";

const ICONS = [
  { key: "wifi", I: Wifi },
  { key: "spa", I: Sparkles },
  { key: "minibar", I: Wine },
  { key: "concierge", I: Bell },
  { key: "view", I: Mountain },
  { key: "bath", I: Bath },
  { key: "tv", I: Tv },
  { key: "breakfast", I: Coffee },
] as const;

export default function RoomDetail({ suite }: { suite: Suite }) {
  const t = useTranslations();

  return (
    <article>
      {/* Hero */}
      <section className="relative h-[80svh] w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6 }}
          src={suite.hero}
          alt={t(`suites.${suite.key}.name`)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 h-full flex flex-col items-center justify-end pb-20 text-center px-6"
        >
          <p className="text-xs uppercase tracking-[0.5em] text-gold mb-4">
            {t("rooms.from")} ${suite.price.toLocaleString()} {t("rooms.perNight")}
          </p>
          <h1 className="serif text-5xl sm:text-6xl md:text-7xl font-light">
            {t(`suites.${suite.key}.name`)}
          </h1>
          <div className="gold-divider w-24 my-6" />
          <p className="max-w-2xl text-[var(--color-mute)] text-sm leading-relaxed">
            {t(`suites.${suite.key}.short`)}
          </p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-[1fr_380px] gap-16">
        {/* Left */}
        <div className="space-y-20">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">The Suite</p>
            <p className="serif text-2xl sm:text-3xl text-ivory leading-relaxed">
              {t(`suites.${suite.key}.long`)}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-12">
              <div className="hairline p-5">
                <Maximize className="text-gold mb-3" size={18} />
                <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] mb-1">Size</p>
                <p className="serif text-xl">{suite.size}</p>
              </div>
              <div className="hairline p-5">
                <Users className="text-gold mb-3" size={18} />
                <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] mb-1">{t("rooms.capacity")}</p>
                <p className="serif text-xl">{suite.capacity}</p>
              </div>
            </div>
          </motion.div>

          {/* Amenities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">{t("amenities.title")}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--color-gold-soft)]">
              {ICONS.map(({ key, I }) => (
                <div key={key} className="bg-[var(--color-bg)] p-6 flex flex-col items-center text-center gap-3">
                  <I className="text-gold" size={22} />
                  <p className="text-xs text-ivory">{t(`amenities.${key}`)}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Gallery masonry */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">{t("rooms.gallery")}</p>
            <div className="columns-1 sm:columns-2 gap-4">
              {suite.gallery.map((src, i) => (
                <div key={i} className="mb-4 break-inside-avoid hairline overflow-hidden">
                  <img src={src} alt="" className="w-full hover:scale-105 transition-transform duration-1000" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sticky booking widget */}
        <aside className="lg:sticky lg:top-28 self-start">
          <div className="hairline glass p-8 gold-glow">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">{t("rooms.from")}</p>
            <p className="serif text-4xl">
              ${suite.price.toLocaleString()}
              <span className="text-sm text-[var(--color-mute)] ms-2">{t("rooms.perNight")}</span>
            </p>
            <div className="gold-divider my-6" />
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] mb-2">
                  {t("rooms.checkin")}
                </label>
                <input
                  type="date"
                  className="w-full bg-transparent border border-[var(--color-mute)]/30 px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] mb-2">
                  {t("rooms.checkout")}
                </label>
                <input
                  type="date"
                  className="w-full bg-transparent border border-[var(--color-mute)]/30 px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none transition-colors [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] mb-2">
                  {t("rooms.guests")}
                </label>
                <select className="w-full bg-transparent border border-[var(--color-mute)]/30 px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none transition-colors">
                  {Array.from({ length: suite.capacity }).map((_, i) => (
                    <option key={i} value={i + 1} className="bg-[var(--color-bg)]">
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
              <button className="w-full mt-2 px-6 py-4 bg-gold text-black text-xs uppercase tracking-[0.3em] hover:bg-[#d4ab6b] transition-colors">
                {t("rooms.book")}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { suites } from "@/lib/data";
import { ArrowRight, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function RoomsGrid() {
  const t = useTranslations();
  return (
    <section className="py-32 px-6 bg-[var(--color-bg)]">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Residences"
          title={t("rooms.title")}
          subtitle={t("rooms.subtitle")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {suites.map((s, idx) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <Link href={`/rooms/${s.slug}`} className="group block">
                <div className="relative overflow-hidden hairline">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={s.hero}
                      alt={t(`suites.${s.key}.name`)}
                      className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />
                  <div className="absolute bottom-0 inset-x-0 p-8">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">
                      {t("rooms.from")} ${s.price.toLocaleString()} {t("rooms.perNight")}
                    </p>
                    <h3 className="serif text-3xl text-ivory">{t(`suites.${s.key}.name`)}</h3>
                    <p className="text-[var(--color-mute)] text-sm mt-2 line-clamp-2">
                      {t(`suites.${s.key}.short`)}
                    </p>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gold-soft">
                      <span className="flex items-center gap-2 text-xs text-[var(--color-mute)]">
                        <Users size={14} className="text-gold" />
                        {s.capacity} {t("rooms.capacity")}
                      </span>
                      <span className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
                        {t("rooms.discover")}
                        <ArrowRight size={14} className="rtl:rotate-180" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

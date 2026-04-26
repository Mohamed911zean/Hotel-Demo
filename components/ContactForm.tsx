"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Phone, MapPin, Mail } from "lucide-react";

export default function ContactForm() {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);

  return (
    <section className="py-32 px-6 min-h-screen">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Concierge</p>
          <h1 className="serif text-5xl md:text-6xl font-light">{t("title")}</h1>
          <div className="gold-divider w-24 mx-auto my-6" />
          <p className="text-[var(--color-mute)] max-w-xl mx-auto text-sm">{t("subtitle")}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-10"
          >
            {[
              { icon: Phone, label: t("phoneLabel"), value: "+1 (212) 555-0100" },
              { icon: MapPin, label: t("addressLabel"), value: t("address") },
              { icon: Mail, label: t("emailLabel"), value: "concierge@royalpalace.nyc" },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-5 hairline p-6">
                <div className="text-gold mt-1">
                  <c.icon size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold mb-2">{c.label}</p>
                  <p className="serif text-xl text-ivory">{c.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-6"
          >
            {(["name", "email", "phone"] as const).map((f) => (
              <div key={f}>
                <label className="block text-[10px] uppercase tracking-[0.4em] text-[var(--color-mute)] mb-3">
                  {t(f)}
                </label>
                <input
                  type={f === "email" ? "email" : "text"}
                  required
                  className="w-full bg-transparent border border-[var(--color-mute)]/30 px-4 py-3 text-ivory text-sm focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="block text-[10px] uppercase tracking-[0.4em] text-[var(--color-mute)] mb-3">
                {t("message")}
              </label>
              <textarea
                rows={5}
                required
                className="w-full bg-transparent border border-[var(--color-mute)]/30 px-4 py-3 text-ivory text-sm focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 bg-gold text-black text-xs uppercase tracking-[0.3em] hover:bg-[#d4ab6b] transition-colors gold-glow"
            >
              {t("send")}
            </button>
            {sent && (
              <p className="text-center text-gold italic text-sm pt-4">{t("sent")}</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

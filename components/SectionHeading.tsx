"use client";
import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9 }}
      className={`mb-16 ${align === "center" ? "text-center mx-auto" : ""}`}
    >
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.4em] text-gold mb-4">{eyebrow}</p>
      )}
      <h2 className="serif text-4xl sm:text-5xl md:text-6xl font-light">{title}</h2>
      {subtitle && (
        <>
          <div className={`gold-divider w-24 my-6 ${align === "center" ? "mx-auto" : ""}`} />
          <p className="text-[var(--color-mute)] max-w-xl text-sm leading-relaxed">{subtitle}</p>
        </>
      )}
    </motion.div>
  );
}

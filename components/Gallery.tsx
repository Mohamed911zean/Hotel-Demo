"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { galleryImages } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const t = useTranslations("gallery");
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="The Palace" title={t("title")} subtitle={t("subtitle")} />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}
              className="mb-6 break-inside-avoid overflow-hidden hairline group"
            >
              <img
                src={img.src}
                alt=""
                className="w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                style={{ aspectRatio: `4 / ${img.h}` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

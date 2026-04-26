"use client";
import { useTranslations } from "next-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import SectionHeading from "./SectionHeading";

type Review = { initials: string; name: string; quote: string };

export default function Reviews() {
  const t = useTranslations("reviews");
  const items = t.raw("items") as Review[];

  return (
    <section className="py-32 px-6 bg-[var(--color-bg-soft)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Testimonials" title={t("title")} subtitle={t("subtitle")} />

        <Swiper
          modules={[Pagination, Autoplay, EffectCoverflow]}
          effect="coverflow"
          centeredSlides
          slidesPerView={1.2}
          spaceBetween={20}
          loop
          autoplay={{ delay: 6000 }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 100, modifier: 2.5, slideShadows: false }}
          breakpoints={{
            768: { slidesPerView: 1.6, spaceBetween: 40 },
            1024: { slidesPerView: 2.2, spaceBetween: 60 },
          }}
          className="!pb-16"
        >
          {items.map((r, i) => (
            <SwiperSlide
              key={i}
              className="[&.swiper-slide-active]:opacity-100 opacity-40 transition-opacity duration-500"
            >
              <div className="hairline p-10 sm:p-14 bg-black/40 text-center min-h-[340px] flex flex-col items-center justify-center">
                <Quote className="text-gold mb-6" size={28} />
                <p className="serif italic text-xl sm:text-2xl text-ivory leading-relaxed mb-8">
                  “{r.quote}”
                </p>
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={14} className="text-gold fill-[var(--color-gold)]" />
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center text-gold serif text-base">
                    {r.initials}
                  </div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-mute)]">
                    {r.name}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

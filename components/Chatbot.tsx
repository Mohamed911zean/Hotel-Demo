"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { MessageCircle, X, Send } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const KEYS = ["checkin", "rooms", "spa", "dining", "location", "book"] as const;

export default function Chatbot() {
  const t = useTranslations("chatbot");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [asked, setAsked] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ from: "bot", text: t("greeting") }]);
    }
  }, [open, messages.length, t]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const ask = (key: string) => {
    const q = t(`questions.${key}.q`);
    const a = t(`questions.${key}.a`);
    setMessages((m) => [...m, { from: "user", text: q }]);
    setAsked((s) => new Set(s).add(key));
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: a }]);
    }, 600);
  };

  const remaining = KEYS.filter((k) => !asked.has(k));

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
        onClick={() => setOpen((v) => !v)}
        aria-label="concierge"
        className="fixed bottom-6 end-6 z-50 w-14 h-14 rounded-full bg-gold text-black flex items-center justify-center gold-glow hover:scale-110 transition-transform"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div key="m" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 end-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[520px] glass hairline flex flex-col overflow-hidden gold-glow"
          >
            <div className="px-5 py-4 border-b border-gold-soft flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold serif">
                RP
              </div>
              <div>
                <p className="serif text-base text-ivory leading-tight">{t("title")}</p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Royal Palace</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "bg-gold text-black"
                        : "border border-gold-soft bg-black/60 text-ivory"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="border-t border-gold-soft p-3 max-h-44 overflow-y-auto">
              {remaining.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {remaining.map((k) => (
                    <button
                      key={k}
                      onClick={() => ask(k)}
                      className="text-[11px] px-3 py-2 border border-gold-soft text-[var(--color-mute)] hover:border-gold hover:text-gold transition-colors"
                    >
                      {t(`questions.${k}.q`)}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-center text-[10px] uppercase tracking-[0.3em] text-[var(--color-mute)] py-2">
                  — End of suggested questions —
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

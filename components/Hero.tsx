"use client";
import { motion } from "framer-motion";
import { Star, Clock, Users, ChefHat, MessageCircle } from "lucide-react";

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(201,160,53,0.08) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(201,160,53,0.05) 0%, transparent 50%),
            linear-gradient(180deg, #0A0A0A 0%, #1A1108 40%, #0D0B05 70%, #0A0A0A 100%)
          `,
        }}
      />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,160,53,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,160,53,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A035]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A035]/20 to-transparent" />

      {/* Floating badges */}
      <motion.div
        className="absolute top-28 right-4 md:right-16 lg:right-24 bg-[#1C1810] border border-[#C9A035]/30 rounded-full px-4 py-2 text-[#C9A035] text-xs font-inter font-medium hidden sm:block"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        🥩 Стейк-хаус
      </motion.div>
      <motion.div
        className="absolute top-48 left-4 md:left-16 bg-[#1C1810] border border-[#C9A035]/30 rounded-full px-4 py-2 text-[#C9A035] text-xs font-inter font-medium hidden sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        ☕ Завтраки
      </motion.div>
      <motion.div
        className="absolute bottom-36 right-8 md:right-24 bg-[#1C1810] border border-[#C9A035]/30 rounded-full px-4 py-2 text-[#C9A035] text-xs font-inter font-medium hidden sm:block"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        💼 Бизнес-ланч
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-[#C9A035]" />
            <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase font-medium">
              Актобе · Алтын Орда
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair font-bold leading-none mb-6"
            style={{ fontSize: "clamp(3.5rem, 12vw, 8rem)" }}
          >
            <span className="gold-text">Just</span>
            <br />
            <span className="gold-text">Mine</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-inter text-[#9A8F7E] text-base md:text-lg lg:text-xl leading-relaxed mb-4 max-w-xl"
          >
            Cafe · Bar · For Success
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-inter text-[#F5EFE0]/70 text-sm md:text-base leading-relaxed mb-10 max-w-lg"
          >
            Место для бизнес-встреч, уютных ужинов и особых событий в Актобе
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <a
              href="https://wa.me/77010233323"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#C9A035] hover:bg-[#E4C165] text-[#0A0A0A] font-inter font-semibold text-sm md:text-base px-8 py-4 rounded-full transition-all duration-200 min-h-[52px]"
            >
              <MessageCircle className="w-4 h-4" />
              Забронировать стол
            </a>
            <button
              onClick={() => scrollTo("#menu")}
              className="flex items-center justify-center gap-2 border border-[#F5EFE0]/30 hover:border-[#C9A035] text-[#F5EFE0] hover:text-[#C9A035] font-inter font-medium text-sm md:text-base px-8 py-4 rounded-full transition-all duration-200 min-h-[52px]"
            >
              <ChefHat className="w-4 h-4" />
              Смотреть меню
            </button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: <Star className="w-4 h-4 text-[#C9A035]" />, value: "4.9 ⭐", label: "192 оценки" },
              { icon: <Clock className="w-4 h-4 text-[#C9A035]" />, value: "До 04:00", label: "Ежедневно" },
              { icon: <Users className="w-4 h-4 text-[#C9A035]" />, value: "VIP-зал", label: "Приватные встречи" },
              { icon: <ChefHat className="w-4 h-4 text-[#C9A035]" />, value: "Банкеты", label: "Мероприятия" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#1C1810] border border-[#C9A035]/15 rounded-xl p-3 md:p-4"
              >
                <div className="flex items-center gap-2 mb-1">{item.icon}</div>
                <div className="font-playfair text-sm md:text-base font-semibold text-[#F8F4EC]">{item.value}</div>
                <div className="font-inter text-xs text-[#9A8F7E] mt-0.5">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#C9A035]/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A035]/60" />
      </motion.div>
    </section>
  );
}

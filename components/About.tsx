"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Crown, Coffee, Briefcase, Flame } from "lucide-react";

const features = [
  {
    icon: Crown,
    title: "VIP-зал и банкеты",
    desc: "Приватный VIP-зал для деловых встреч, торжеств и корпоративных мероприятий. Профессиональное обслуживание и индивидуальный подход к каждому событию.",
  },
  {
    icon: Briefcase,
    title: "Бизнес-ланч от 3 990 ₸",
    desc: "Полноценный деловой обед с несколькими блюдами. Идеально для переговоров и рабочих встреч в атмосфере элегантного ресторана.",
  },
  {
    icon: Coffee,
    title: "Завтраки до 15:00",
    desc: "Разнообразное меню завтраков: от классического до норвежского. Начните день с удовольствием в атмосфере тёплого кафе-бара.",
  },
  {
    icon: Flame,
    title: "Стейк-хаус и гриль",
    desc: "Премиальные стейки: Филе миньон, Рибай, Тибон. Мастерство гриль-повара и лучшее мясо — для настоящих ценителей.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C9A035]" />
            <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase">О ресторане</span>
            <div className="w-8 h-px bg-[#C9A035]" />
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F8F4EC] mb-4">
            Место для особых моментов
          </h2>
          <p className="font-inter text-[#9A8F7E] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Just Mine — это не просто ресторан. Это пространство, где рождаются идеи, 
            заключаются сделки и создаются воспоминания.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="bg-[#1C1810] border border-[#C9A035]/15 rounded-2xl p-6 md:p-7 hover:border-[#C9A035]/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C9A035]/10 flex items-center justify-center mb-5 group-hover:bg-[#C9A035]/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#C9A035]" strokeWidth={1.5} />
                </div>
                <h3 className="font-playfair text-lg font-semibold text-[#F8F4EC] mb-3">{feat.title}</h3>
                <p className="font-inter text-[#9A8F7E] text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Hours bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 bg-gradient-to-r from-[#1C1810] via-[#C9A035]/10 to-[#1C1810] border border-[#C9A035]/20 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#C9A035] animate-pulse" />
            <span className="font-inter text-[#C9A035] font-semibold text-sm">Открыто сейчас</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-[#C9A035]/20" />
          <span className="font-playfair text-[#F8F4EC] text-lg">Ежедневно с 12:00 до 04:00</span>
          <div className="hidden sm:block w-px h-8 bg-[#C9A035]/20" />
          <span className="font-inter text-[#9A8F7E] text-sm">Микрорайон Алтын Орда, 24Б, Актобе</span>
        </motion.div>
      </div>
    </section>
  );
}

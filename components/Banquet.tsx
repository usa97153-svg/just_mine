"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Music, Users, Utensils, Star, Wifi } from "lucide-react";

const features = [
  { icon: Users, text: "VIP-зал для переговоров" },
  { icon: Music, text: "Танцпол и музыкальное сопровождение" },
  { icon: Utensils, text: "Индивидуальное банкетное меню" },
  { icon: Star, text: "Профессиональное обслуживание" },
  { icon: Wifi, text: "Высокоскоростной Wi-Fi" },
  { icon: Users, text: "Корпоративы и дни рождения" },
];

export default function Banquet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="banquet" className="py-20 md:py-32 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#1C1810] via-[#1A1108] to-[#0D0B07] border border-[#C9A035]/20 rounded-3xl overflow-hidden">
          <div className="relative p-8 md:p-12 lg:p-16">
            {/* Decorative corner */}
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
              <div className="w-full h-full rounded-full border-[40px] border-[#C9A035] -translate-y-1/2 translate-x-1/2" />
            </div>
            <div className="absolute bottom-0 left-0 w-40 h-40 opacity-5">
              <div className="w-full h-full rounded-full border-[30px] border-[#C9A035] translate-y-1/2 -translate-x-1/2" />
            </div>

            <div ref={ref} className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-px bg-[#C9A035]" />
                    <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase">
                      Мероприятия
                    </span>
                  </div>
                  <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-[#F8F4EC] mb-5 leading-tight">
                    Банкеты и{" "}
                    <span className="gold-text">особые события</span>
                  </h2>
                  <p className="font-inter text-[#9A8F7E] text-base leading-relaxed mb-8">
                    Доверьте нам организацию вашего торжества. Just Mine — идеальное место для 
                    корпоративных вечеров, дней рождения, юбилеев и деловых встреч. 
                    Наша команда создаст незабываемую атмосферу и позаботится о каждой детали.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="https://wa.me/77010233323"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 bg-[#C9A035] hover:bg-[#E4C165] text-[#0A0A0A] font-inter font-semibold text-sm px-7 py-4 rounded-full transition-all duration-200 min-h-[52px]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Обсудить в WhatsApp
                    </a>
                    <a
                      href="tel:+77010233323"
                      className="flex items-center justify-center border border-[#C9A035]/30 hover:border-[#C9A035] text-[#C9A035] font-inter font-medium text-sm px-7 py-4 rounded-full transition-all duration-200 min-h-[52px]"
                    >
                      +7 701 023 33 23
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Right - feature list */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {features.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-center gap-3 bg-[#0A0A0A]/50 border border-[#C9A035]/10 rounded-xl px-4 py-3.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#C9A035]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#C9A035]" strokeWidth={1.5} />
                      </div>
                      <span className="font-inter text-[#F8F4EC] text-sm">{f.text}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

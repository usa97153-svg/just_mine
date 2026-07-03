"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Phone, MapPin, Link2, Clock } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const openMap = () => {
    window.location.href = "2gis://geo/70000001106162915";
    setTimeout(
      () => window.open("https://2gis.kz/aktobe/firm/70000001106162915", "_blank"),
      1500
    );
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C9A035]" />
            <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase">Контакты</span>
            <div className="w-8 h-px bg-[#C9A035]" />
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F8F4EC] mb-4">
            Забронируйте стол
          </h2>
          <p className="font-inter text-[#9A8F7E] text-base max-w-lg mx-auto">
            Свяжитесь с нами любым удобным способом и мы подберём лучший стол для вас
          </p>
        </motion.div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/77010233323"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-4 bg-[#C9A035] hover:bg-[#E4C165] text-[#0A0A0A] rounded-2xl p-5 transition-all duration-200 min-h-[80px] group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#0A0A0A]/15 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="font-inter font-bold text-sm mb-0.5">WhatsApp</div>
              <div className="font-inter text-[#0A0A0A]/70 text-sm">Забронировать стол</div>
            </div>
          </motion.a>

          {/* Phone */}
          <motion.a
            href="tel:+77010233323"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.22 }}
            className="flex items-center gap-4 bg-[#1C1810] border border-[#C9A035]/20 hover:border-[#C9A035]/50 text-[#F8F4EC] rounded-2xl p-5 transition-all duration-200 min-h-[80px]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#C9A035]/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-[#C9A035]" />
            </div>
            <div>
              <div className="font-inter font-medium text-sm mb-0.5 text-[#C9A035]">Телефон</div>
              <div className="font-inter text-[#F8F4EC] text-sm">+7 701 023 33 23</div>
            </div>
          </motion.a>

          {/* Address */}
          <motion.button
            onClick={openMap}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 bg-[#1C1810] border border-[#C9A035]/20 hover:border-[#C9A035]/50 text-left text-[#F8F4EC] rounded-2xl p-5 transition-all duration-200 min-h-[80px] w-full"
          >
            <div className="w-12 h-12 rounded-xl bg-[#C9A035]/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-[#C9A035]" />
            </div>
            <div>
              <div className="font-inter font-medium text-sm mb-0.5 text-[#C9A035]">Адрес (2GIS)</div>
              <div className="font-inter text-[#F8F4EC] text-sm">Алтын Орда, 24Б, Актобе</div>
            </div>
          </motion.button>

          {/* Link2 */}
          <motion.a
            href="https://instagram.com/justmine_kz"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.37 }}
            className="flex items-center gap-4 bg-[#1C1810] border border-[#C9A035]/20 hover:border-[#C9A035]/50 text-[#F8F4EC] rounded-2xl p-5 transition-all duration-200 min-h-[80px]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#C9A035]/10 flex items-center justify-center flex-shrink-0">
              <Link2 className="w-6 h-6 text-[#C9A035]" />
            </div>
            <div>
              <div className="font-inter font-medium text-sm mb-0.5 text-[#C9A035]">Instagram</div>
              <div className="font-inter text-[#F8F4EC] text-sm">@justmine_kz</div>
            </div>
          </motion.a>
        </div>

        {/* Hours card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45 }}
          className="bg-gradient-to-r from-[#1C1810] via-[#C9A035]/10 to-[#1C1810] border border-[#C9A035]/20 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <Clock className="w-5 h-5 text-[#C9A035]" />
          <span className="font-playfair text-[#F8F4EC] text-lg">Ежедневно с 12:00 до 04:00</span>
          <div className="hidden sm:block w-px h-6 bg-[#C9A035]/20" />
          <span className="font-inter text-[#9A8F7E] text-sm">Средний чек: 6 000 ₸</span>
        </motion.div>
      </div>
    </section>
  );
}

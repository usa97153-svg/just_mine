"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Айгерим Бекова",
    date: "2 марта 2025",
    text: "Отмечали день рождения всей семьёй — и это было незабываемо! Стейки просто великолепны, особенно рибай. Персонал внимательный, атмосфера тёплая и роскошная одновременно. Обязательно вернёмся на следующий повод.",
    stars: 5,
  },
  {
    name: "Дмитрий Соколов",
    date: "15 февраля 2025",
    text: "Провели деловой ужин в VIP-зале. Тихая обстановка, отличный сервис, переговоры прошли в идеальной атмосфере. Бизнес-ланч тоже пробовал — отличное качество за разумные деньги. Лучший ресторан в Актобе без сомнений.",
    stars: 5,
  },
  {
    name: "Мадина Нурланова",
    date: "8 января 2025",
    text: "Пришли на завтрак — круассан с сёмгой и норвежский завтрак просто восхитительны. Кофе отличный, интерьер очень стильный. Цены соответствуют качеству, порции большие. Теперь это наше любимое место для выходных.",
    stars: 5,
  },
];

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="reviews" className="py-20 md:py-32 bg-[#0D0B07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C9A035]" />
            <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase">Отзывы</span>
            <div className="w-8 h-px bg-[#C9A035]" />
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F8F4EC] mb-4">
            Что говорят гости
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#C9A035] fill-[#C9A035]" />
            ))}
            <span className="font-playfair text-[#C9A035] text-xl font-bold ml-2">4.9</span>
            <span className="font-inter text-[#9A8F7E] text-sm ml-1">· 131 отзыв</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#1C1810] border border-[#C9A035]/15 rounded-2xl p-6 md:p-8 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-[#C9A035] fill-[#C9A035]" />
                ))}
              </div>
              {/* Text */}
              <p className="font-inter text-[#9A8F7E] text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{review.text}&rdquo;
              </p>
              {/* Author */}
              <div className="flex items-center justify-between border-t border-[#C9A035]/10 pt-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#C9A035]/20 flex items-center justify-center">
                    <span className="font-playfair text-[#C9A035] font-bold text-sm">
                      {review.name[0]}
                    </span>
                  </div>
                  <span className="font-inter text-[#F8F4EC] text-sm font-medium">{review.name}</span>
                </div>
                <span className="font-inter text-[#9A8F7E] text-xs">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

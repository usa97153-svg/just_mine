"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function TrustBar() {
  const stats = [
    { value: 4.9, suffix: "", label: "Рейтинг", sub: "192 оценки" },
    { value: 131, suffix: "", label: "Отзывов", sub: "5 звёзд" },
    { value: 4, suffix: ":00", label: "До утра", sub: "Ежедневно" },
    { value: 6, suffix: " 000 ₸", label: "Средний чек", sub: "Отличное соотношение" },
  ];

  return (
    <section className="bg-[#1A1108] border-y border-[#C9A035]/15 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-1">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-inter text-[#F8F4EC] text-sm font-medium">{stat.label}</div>
              <div className="font-inter text-[#9A8F7E] text-xs mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

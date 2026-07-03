"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type MenuItem = { name: string; price: string };
type Category = { id: string; label: string; items: MenuItem[] };

const categories: Category[] = [
  {
    id: "breakfast",
    label: "Завтраки",
    items: [
      { name: "Каша овсяная / рисовая", price: "1 190 ₸" },
      { name: "Каша манная", price: "890 ₸" },
      { name: "Омлет с овощами / сосиской / курицей", price: "1 490 ₸" },
      { name: "Охотничий завтрак", price: "2 890 ₸" },
      { name: "Классический завтрак", price: "2 980 ₸" },
      { name: "Норвежский завтрак", price: "3 490 ₸" },
      { name: "Шакшука", price: "1 990 ₸" },
      { name: "Скрэмбл с креветками", price: "3 120 ₸" },
      { name: "Драники картофельные со сметаной", price: "2 240 ₸" },
      { name: "Оладьи из кабачков и лосося", price: "3 290 ₸" },
      { name: "Круассан с казы", price: "2 690 ₸" },
      { name: "Круассан с сёмгой", price: "2 790 ₸" },
      { name: "Круассан с курицей", price: "2 390 ₸" },
    ],
  },
  {
    id: "salads",
    label: "Салаты",
    items: [
      { name: "Тёплый салат с телятиной", price: "3 990 ₸" },
      { name: "Салат Цезарь", price: "3 490 ₸" },
      { name: "Хрустящие баклажаны", price: "3 490 ₸" },
      { name: "Греческий салат", price: "3 490 ₸" },
      { name: "Салат с креветками в соусе песто", price: "3 890 ₸" },
    ],
  },
  {
    id: "soups",
    label: "Супы",
    items: [
      { name: "Куриный суп", price: "1 290 ₸" },
      { name: "Том-Ям", price: "3 990 ₸" },
      { name: "Борщ", price: "1 980 ₸" },
      { name: "Чечевичный суп", price: "1 590 ₸" },
      { name: "Суп с сухарями", price: "по запросу" },
    ],
  },
  {
    id: "pasta",
    label: "Паста",
    items: [
      { name: "Фетучини с курицей и грибами", price: "3 290 ₸" },
      { name: "Паста с креветками", price: "3 990 ₸" },
      { name: "Паста с говядиной", price: "3 990 ₸" },
      { name: "Паста с лососем", price: "3 990 ₸" },
    ],
  },
  {
    id: "hot",
    label: "Горячее",
    items: [
      { name: "Телятина с молодым картофелем и овощами", price: "5 990 ₸" },
      { name: "Кефте под сырной шапкой", price: "3 980 ₸" },
      { name: "Говяжье ребро в соусе BBQ", price: "6 990 ₸" },
      { name: "Куриная грудка в сливочно-пармезановом соусе", price: "3 290 ₸" },
      { name: "Жульен с курицей и грибами", price: "3 490 ₸" },
      { name: "Утка в вишнёвом соусе", price: "3 690 ₸" },
      { name: "Сибас на гриле", price: "6 990 ₸" },
    ],
  },
  {
    id: "steaks",
    label: "Стейки",
    items: [
      { name: "Филе миньон говядины", price: "6 990 ₸" },
      { name: "Тибон", price: "11 990 ₸" },
      { name: "Рибай на / без кости", price: "11 990 ₸" },
      { name: "Стейк из сёмги на гриле", price: "6 990 ₸" },
      { name: "Мясной сет на компанию (4 чел.)", price: "25 990 ₸" },
      { name: "Сет из мини шашлычков", price: "14 590 ₸" },
      { name: "Сет из рыбных ассорти (4 чел.)", price: "15 900 ₸" },
    ],
  },
  {
    id: "cold-starters",
    label: "Холодные закуски",
    items: [
      { name: "Мясное плато", price: "6 590 ₸" },
      { name: "Винное плато", price: "5 190 ₸" },
      { name: "Погребок", price: "3 590 ₸" },
      { name: "Овощная нарезка", price: "3 290 ₸" },
    ],
  },
  {
    id: "hot-starters",
    label: "Горячие закуски",
    items: [
      { name: "Бараньи семечки", price: "3 790 ₸" },
      { name: "Чесночные гренки с пармезаном", price: "1 590 ₸" },
      { name: "Сырные палочки с соусом", price: "1 890 ₸" },
      { name: "Кесадилья с курицей", price: "2 990 ₸" },
      { name: "Запечённый костный мозг", price: "3 990 ₸" },
      { name: "Пивная тарелка на компанию", price: "6 790 ₸" },
      { name: "Стрипсы из куриного филе", price: "2 490 ₸" },
      { name: "Картофельные шарики", price: "1 390 ₸" },
      { name: "Куриные наггетсы", price: "1 590 ₸" },
    ],
  },
  {
    id: "burgers",
    label: "Бургеры",
    items: [
      { name: "Классический бургер с говяжьей котлетой", price: "3 690 ₸" },
      { name: "Чизбургер с куриной котлетой", price: "2 690 ₸" },
    ],
  },
  {
    id: "sushi",
    label: "Суши & Роллы",
    items: [
      { name: "Филадельфия", price: "3 290 ₸" },
      { name: "Калифорния", price: "3 990 ₸" },
      { name: "Поцелуй гейши", price: "3 590 ₸" },
      { name: "Ролл с креветками", price: "3 990 ₸" },
      { name: "Жареный ролл с курицей", price: "2 490 ₸" },
    ],
  },
  {
    id: "sides",
    label: "Гарниры",
    items: [
      { name: "Овощи гриль", price: "2 290 ₸" },
      { name: "Картофельные дольки / фри", price: "1 290 ₸" },
      { name: "Рис припущенный", price: "890 ₸" },
      { name: "Кукуруза на гриле", price: "1 490 ₸" },
      { name: "Картофельное пюре", price: "1 120 ₸" },
    ],
  },
  {
    id: "pizza",
    label: "Пицца",
    items: [
      { name: "Пепперони", price: "2 990 ₸" },
      { name: "Маргарита", price: "2 590 ₸" },
      { name: "Курица с грибами", price: "3 490 ₸" },
    ],
  },
  {
    id: "desserts",
    label: "Десерты",
    items: [
      { name: "Чизкейк", price: "3 180 ₸" },
      { name: "Медовый торт", price: "1 490 ₸" },
      { name: "Рисовый пудинг", price: "1 390 ₸" },
      { name: "Крем-брюле", price: "1 800 ₸" },
      { name: "Сырники из отборного творога", price: "1 790 ₸" },
      { name: "Фруктовая тарелка", price: "4 800 ₸" },
      { name: "Ассорти к чаю", price: "2 200 ₸" },
      { name: "Хлебная корзина", price: "690 ₸" },
    ],
  },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState("breakfast");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const active = categories.find((c) => c.id === activeTab)!;

  return (
    <section id="menu" className="py-20 md:py-32 bg-[#0D0B07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#C9A035]" />
            <span className="font-inter text-[#C9A035] text-xs tracking-[0.25em] uppercase">Наше меню</span>
            <div className="w-8 h-px bg-[#C9A035]" />
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#F8F4EC] mb-4">
            Меню Just Mine
          </h2>
          <p className="font-inter text-[#9A8F7E] text-sm md:text-base max-w-xl mx-auto">
            Завтраки до 15:00 · Бизнес-ланч · Европейская кухня · Стейк-хаус
          </p>
        </motion.div>

        {/* Tabs scrollable */}
        <div className="overflow-x-auto scrollbar-none mb-8">
          <div className="flex gap-2 min-w-max pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`font-inter text-xs md:text-sm px-4 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 min-h-[40px] ${
                  activeTab === cat.id
                    ? "bg-[#C9A035] text-[#0A0A0A] font-semibold"
                    : "bg-[#1C1810] text-[#9A8F7E] hover:text-[#C9A035] border border-[#C9A035]/15 hover:border-[#C9A035]/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === "breakfast" && (
              <div className="mb-3 flex items-center gap-2">
                <span className="font-inter text-[#C9A035] text-xs bg-[#C9A035]/10 border border-[#C9A035]/20 rounded-full px-3 py-1">
                  ☀️ Подаётся до 15:00
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {active.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className="bg-[#1C1810] border border-[#C9A035]/10 rounded-xl px-5 py-4 flex items-center justify-between gap-3 hover:border-[#C9A035]/30 hover:scale-[1.01] transition-all duration-200 group"
                >
                  <span className="font-inter text-[#F8F4EC] text-sm leading-relaxed group-hover:text-[#F5EFE0]">
                    {item.name}
                  </span>
                  <span className="font-playfair text-[#C9A035] font-semibold text-sm whitespace-nowrap">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/77010233323"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C9A035]/40 hover:bg-[#C9A035]/10 text-[#C9A035] font-inter font-medium text-sm px-8 py-3.5 rounded-full transition-all duration-200"
          >
            Забронировать стол с выбором блюд
          </a>
        </div>
      </div>
    </section>
  );
}

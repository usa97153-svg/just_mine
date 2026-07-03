"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Меню", href: "#menu" },
  { label: "О нас", href: "#about" },
  { label: "Банкеты", href: "#banquet" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Контакты", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#C9A035]/10" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-3">
              <Crown className="w-6 h-6 md:w-7 md:h-7 text-[#C9A035]" strokeWidth={1.5} />
              <div className="flex flex-col leading-none">
                <span className="font-playfair text-base md:text-lg font-bold text-[#C9A035] tracking-wider">
                  JUST MINE
                </span>
                <span className="font-inter text-[9px] md:text-[10px] text-[#9A8F7E] tracking-[0.15em] uppercase">
                  Cafe · Bar · For Success
                </span>
              </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="font-inter text-sm text-[#9A8F7E] hover:text-[#C9A035] transition-colors duration-200 tracking-wide"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+77010233323"
                className="hidden md:flex items-center gap-1.5 text-[#9A8F7E] hover:text-[#C9A035] transition-colors"
                aria-label="Позвонить"
              >
                <Phone className="w-4 h-4" />
                <span className="text-xs font-inter">+7 701 023 33 23</span>
              </a>
              <button
                onClick={() => handleNav("#contact")}
                className="hidden sm:block bg-[#C9A035] hover:bg-[#E4C165] text-[#0A0A0A] font-inter font-semibold text-sm px-4 md:px-6 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap"
              >
                Забронировать стол
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 text-[#F8F4EC] hover:text-[#C9A035] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col items-center justify-center gap-8 px-6"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNav(link.href)}
                className="font-playfair text-3xl text-[#F8F4EC] hover:text-[#C9A035] transition-colors duration-200"
              >
                {link.label}
              </motion.button>
            ))}
            <div className="w-24 h-px bg-[#C9A035]/30 my-2" />
            <button
              onClick={() => handleNav("#contact")}
              className="bg-[#C9A035] text-[#0A0A0A] font-inter font-semibold text-lg px-10 py-3.5 rounded-full"
            >
              Забронировать стол
            </button>
            <a href="tel:+77010233323" className="text-[#9A8F7E] font-inter text-base flex items-center gap-2">
              <Phone className="w-4 h-4" />
              +7 701 023 33 23
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

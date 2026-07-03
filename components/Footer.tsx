"use client";
import { Crown, MessageCircle, Phone, MapPin, Link2, Clock } from "lucide-react";

export default function Footer() {
  const openMap = () => {
    window.location.href = "2gis://geo/70000001106162915";
    setTimeout(
      () => window.open("https://2gis.kz/aktobe/firm/70000001106162915", "_blank"),
      1500
    );
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A035]/10 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Crown className="w-6 h-6 text-[#C9A035]" strokeWidth={1.5} />
              <div>
                <div className="font-playfair text-lg font-bold text-[#C9A035] tracking-wider">JUST MINE</div>
                <div className="font-inter text-[9px] text-[#9A8F7E] tracking-[0.15em] uppercase">Cafe · Bar · For Success</div>
              </div>
            </div>
            <p className="font-inter text-[#9A8F7E] text-sm leading-relaxed mb-5 max-w-xs">
              Место для бизнес-встреч, уютных ужинов и особых событий в Актобе.
            </p>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#C9A035] text-sm">★</span>
              ))}
              <span className="font-inter text-[#9A8F7E] text-xs ml-2">4.9 · 131 отзыв</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-inter text-[#F8F4EC] text-sm font-semibold mb-5 tracking-wide uppercase">Навигация</h4>
            <ul className="space-y-3">
              {[
                { label: "Меню", href: "#menu" },
                { label: "О нас", href: "#about" },
                { label: "Банкеты", href: "#banquet" },
                { label: "Отзывы", href: "#reviews" },
                { label: "Контакты", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-inter text-[#9A8F7E] text-sm hover:text-[#C9A035] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-inter text-[#F8F4EC] text-sm font-semibold mb-5 tracking-wide uppercase">Часы работы</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C9A035] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-inter text-[#F8F4EC] text-sm">Ежедневно</div>
                  <div className="font-inter text-[#9A8F7E] text-sm">12:00 — 04:00</div>
                </div>
              </div>
              <div className="font-inter text-[#9A8F7E] text-xs mt-3 leading-relaxed">
                Завтраки до 15:00<br/>
                Бизнес-ланч с 12:00<br/>
                Доставка и самовывоз
              </div>
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-inter text-[#F8F4EC] text-sm font-semibold mb-5 tracking-wide uppercase">Контакты</h4>
            <div className="space-y-3">
              <a
                href="tel:+77010233323"
                className="flex items-center gap-2.5 text-[#9A8F7E] hover:text-[#C9A035] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A035] flex-shrink-0" />
                <span className="font-inter text-sm">+7 701 023 33 23</span>
              </a>
              <a
                href="https://wa.me/77010233323"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#9A8F7E] hover:text-[#C9A035] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C9A035] flex-shrink-0" />
                <span className="font-inter text-sm">WhatsApp</span>
              </a>
              <button
                onClick={openMap}
                className="flex items-start gap-2.5 text-[#9A8F7E] hover:text-[#C9A035] transition-colors text-left"
              >
                <MapPin className="w-4 h-4 text-[#C9A035] flex-shrink-0 mt-0.5" />
                <span className="font-inter text-sm">Алтын Орда, 24Б, Актобе</span>
              </button>
              <a
                href="https://instagram.com/justmine_kz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#9A8F7E] hover:text-[#C9A035] transition-colors"
              >
                <Link2 className="w-4 h-4 text-[#C9A035] flex-shrink-0" />
                <span className="font-inter text-sm">@justmine_kz</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A035]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-inter text-[#9A8F7E] text-xs">
            © 2025 Just Mine · Актобе
          </span>
          <span className="font-inter text-[#9A8F7E] text-xs">
            Cafe · Bar · For Success
          </span>
        </div>
      </div>
    </footer>
  );
}

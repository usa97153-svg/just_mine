import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just Mine — Cafe · Bar · For Success | Актобе",
  description: "Премиальное кафе-бар в Актобе. Стейк-хаус, VIP-зал, банкеты, бизнес-ланч от 3 990 ₸. Ежедневно с 12:00 до 04:00. Рейтинг 4.9 ⭐",
  keywords: "кафе Актобе, ресторан Актобе, Just Mine, бар, банкет, стейк-хаус",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-[#F8F4EC] antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

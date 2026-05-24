import type { Metadata } from "next";
import "./globals.css";
import CursorManager from "./CursorManager"; // हम अभी यह फाइल बनाएंगे

export const metadata: Metadata = {
  title: "Saraswati Textiles | Premium Handcrafted Heritage",
  description: "Experience the royal heritage and modern elegance with Saraswati Textiles, Baramati's finest clothing collection.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
     <body className="cursor-none scroll-smooth">
    <CursorManager />
    <div id="cursor" className="fixed top-0 left-0 w-5 h-5 bg-[#D4AF37] rounded-full pointer-events-none z-[9999] shadow-[0_0_15px_#D4AF37]" />
    {children}
</body>
    </html>
  );
}
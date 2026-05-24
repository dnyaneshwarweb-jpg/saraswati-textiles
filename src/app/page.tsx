"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % 10), 3000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { name: "ROYAL MARATHI", img: "/marathi.jpg" },
    { name: "FOREIGN FUSION", img: "/fusion.jpg" },
    { name: "WOMEN'S ELEGANCE", img: "/women.jpg" },
    { name: "KIDS ROYAL WEAR", img: "/kids.jpg" },
    { name: "FESTIVE VIBES", img: "/festive.jpg" },
    { name: "SIGNATURE", img: "/signature.jpg" }
  ];

  return (
    <main className="min-h-screen bg-[#1a0505] text-[#fcf9f2] overflow-x-hidden scroll-smooth">
      
      {/* 1. हेडर (लोगो के साथ) */}
      <nav className="fixed w-full z-50 flex justify-between items-center px-8 py-4 border-b border-[#D4AF37]/20 bg-[#1a0505]/80 backdrop-blur-md">
        <div className="flex items-center">
          <img src="/logo.png" alt="Saraswati Textiles" className="h-14 w-auto" />
        </div>
        <div className="hidden md:flex gap-8 text-[#fcf9f2] text-sm tracking-widest uppercase font-serif">
          <a href="#" className="hover:text-[#D4AF37] transition-all">Home</a>
          <a href="#collections" className="hover:text-[#D4AF37] transition-all">Collections</a>
          <a href="/catalog.pdf" className="hover:text-[#D4AF37] transition-all">Catalog</a>
          <a href="#contact" className="hover:text-[#D4AF37] transition-all">Contact</a>
        </div>
      </nav>

      {/* 2. हीरो सेक्शन */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-60" : "opacity-0"}`}>
            <img src={`/template-${i + 1}.jpg`} alt="Template" className="w-full h-full object-cover" />
          </div>
        ))}
        <div className="z-10 text-center px-4">
          <h1 className="text-5xl md:text-9xl font-serif text-[#D4AF37] tracking-widest uppercase">SARASWATI</h1>
          <p className="text-xl md:text-3xl text-[#fcf9f2] mt-4 font-serif italic">WEAVING HERITAGE</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">
            <a href="/catalog.pdf" className="border border-[#D4AF37] text-[#D4AF37] px-10 py-4 hover:bg-[#D4AF37] hover:text-[#1a0505] transition-all font-bold tracking-widest">DOWNLOAD CATALOG</a>
            <a href="#collections" className="border border-[#fcf9f2] text-[#fcf9f2] px-10 py-4 hover:bg-[#fcf9f2] hover:text-[#1a0505] transition-all font-bold tracking-widest">SHOP NOW</a>
          </div>
        </div>
      </section>

      {/* 3. अबाउट वीडियो सेक्शन */}
      <section className="relative w-full h-[500px] my-20 overflow-hidden flex items-center justify-center">
        <video autoPlay loop muted className="absolute w-full h-full object-cover opacity-30">
          <source src="/your-video.mp4" type="video/mp4" />
        </video>
        <div className="z-10 text-center px-6 py-12 bg-[#1a0505]/40 backdrop-blur-md border border-[#D4AF37]/30 max-w-3xl">
          <h2 className="text-[#D4AF37] text-4xl font-serif uppercase tracking-widest">Our Heritage</h2>
          <p className="text-[#fcf9f2] mt-6 text-lg italic">"Crafting luxury that speaks the language of pure elegance."</p>
        </div>
      </section>

      {/* 4. कैटेगरीज ग्रिड */}
      <section id="collections" className="py-20 px-8 w-full max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif text-[#D4AF37] text-center mb-16 uppercase tracking-widest">Our Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((item, i) => (
            <div key={i} className="group border border-[#D4AF37]/30 p-4 text-center hover:border-[#D4AF37] transition-all duration-500">
              <img src={item.img} alt={item.name} className="w-full h-48 object-cover mb-4" />
              <h3 className="text-[#fcf9f2] text-xl font-serif mb-4">{item.name}</h3>
              <div className="flex gap-4 justify-center">
                <a href="#" className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 hover:bg-[#D4AF37] hover:text-[#1a0505] transition-all">BUY</a>
                <a href="https://wa.me/917499964920" className="bg-[#25D366] text-white px-6 py-2 hover:opacity-90 transition-all">WHATSAPP</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. कांटेक्ट सेक्शन */}
      <section id="contact" className="py-20 px-8 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-serif text-[#D4AF37] mb-8 uppercase tracking-widest">Inquiry Form</h2>
          <form className="flex flex-col gap-4">
            <input type="text" placeholder="Your Name" className="bg-transparent border border-[#D4AF37]/30 p-4 text-[#fcf9f2] outline-none" />
            <textarea placeholder="Message" className="bg-transparent border border-[#D4AF37]/30 p-4 text-[#fcf9f2] h-32 outline-none"></textarea>
            <button className="bg-[#D4AF37] text-[#1a0505] p-4 font-bold uppercase tracking-widest hover:bg-[#b8962d]">Send Inquiry</button>
          </form>
        </div>
        <div className="h-80 border border-[#D4AF37]/30">
          <iframe src="http://googleusercontent.com/maps.google.com/3" className="w-full h-full" style={{border:0}} allowFullScreen></iframe>
        </div>
      </section>

      {/* 6. फाइनल बटन और फुटर */}
      <button className="fixed bottom-10 right-10 bg-[#D4AF37] text-[#1a0505] px-8 py-4 font-bold uppercase z-50 shadow-[0_0_20px_#D4AF37] hover:scale-105 rounded-full">
        CHAT SUPPORT
      </button>
      <footer className="w-full py-10 border-t border-[#D4AF37]/20 text-center bg-[#1a0505]">
        <div className="flex justify-center gap-8 mb-8 text-[#D4AF37]">
          <span>INSTAGRAM</span> | <span>WHATSAPP</span> | <span>FACEBOOK</span>
        </div>
        <p className="text-[#D4AF37]/60">© 2026 SARASWATI TEXTILES. ALL RIGHTS RESERVED.</p>
        <p className="text-[#D4AF37]/40 text-sm mt-2">CRAFTED BY DNYANUX</p>
      </footer>
    </main>
  );
}
'use client';

import { useEffect } from 'react';
import Link from 'next/link'; // react-router-dom o'rniga
import { ArrowRight, ShieldCheck, Zap, Target, Users } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';

export default function Home() {
  const { categories, fetchCategories } = useProductStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Rasm URL manzilini to'g'irlash funksiyasi
  const getImageUrl = (iconPath) => {
    if (!iconPath) {
      return "https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=1000";
    }

    if (iconPath.startsWith('http')) return iconPath;

    // Next.js-da process.env ishlatiladi
    const host = process.env.VITE_API_HOST || 'http://localhost:5000';
    
    const cleanPath = iconPath.replace(/\\/g, '/').replace(/^src\//, '').replace(/^\//, '');
    return `${host}/${cleanPath}`;
  };

  return (
    <div className="bg-white selection:bg-blue-600 selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="/banner.jpg" 
            alt="Airsoft Banner" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-zinc-900" />
        </div>

        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen z-1" />

        <div className="container mx-auto px-6 relative z-10 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-sm mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest text-white italic">
              O'zbekistondagi №1 Airsoft Do'koni
            </span>
          </div>

          <h1 className="text-6xl md:text-[110px] font-black leading-[0.85] tracking-tighter text-white uppercase mb-8">
            Adrenalin <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Sizning Qo'lingizda.
            </span>
          </h1>

          <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed mb-12 drop-shadow-md">
            Tokyo Marui, LCT va Krytac kabi jahon brendlarining professional airsoft uskunalari. 
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/catalog" 
              className="px-12 py-6 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black shadow-2xl shadow-blue-600/20 transition-all active:scale-95"
            >
              Arsenalni Ko'rish
            </Link>
            
            <Link 
              href="/contact" 
              className="px-12 py-6 bg-white/5 backdrop-blur-sm border border-white/20 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
            >
              Biz bilan aloqa
            </Link>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 border-y border-zinc-100 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Mahsulotlar", val: "500+" },
              { label: "Brendlar", val: "25+" },
              { label: "Mijozlar", val: "2k+" },
              { label: "Kafolat", val: "1 yil" }
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black text-zinc-900">{s.val}</p>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CATEGORIES SECTION --- */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Kategoriyalar</h2>
            <p className="text-zinc-400 font-medium italic">Sizga kerakli anjomni tanlang</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories && categories.length > 0 ? (
              categories.map((cat) => (
                <Link 
                  key={cat._id || cat.id} 
                  href={`/catalog?category=${cat._id || cat.id}`} 
                  className="group relative aspect-[16/11] bg-zinc-100 rounded-3xl overflow-hidden border border-zinc-100 block shadow-sm"
                >
                  <img 
                    src={getImageUrl(cat.icon)} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt={cat.name} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter">
                      {cat.name}
                    </h3>
                    <p className="text-blue-400 font-bold uppercase text-[9px] tracking-[0.2em] mt-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                      Kolleksiyani ko'rish
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              [1, 2, 3].map((n) => (
                <div key={n} className="aspect-[16/11] bg-zinc-100 animate-pulse rounded-3xl"></div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* --- WHY US --- */}
      <section className="py-24 px-6">
        <div className="container mx-auto bg-[#050505] text-white rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          <div className="relative z-10 max-w-2xl mb-20">
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase mb-6 leading-none">Nega aynan <br /><span className="text-blue-600 italic underline decoration-zinc-800">SPORTGUN?</span></h2>
          </div>
          <div className="relative z-10 grid md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "100% Original", desc: "Faqat litsenziyalangan zavod mahsulotlari." },
              { icon: Zap, title: "Professional Tyuning", desc: "O'z servis markazimiz mavjud." },
              { icon: Users, title: "Hamjamiyat", desc: "Maxsus o'yinlar tashkil etamiz." }
            ].map((item, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <item.icon size={32} />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-tight">{item.title}</h4>
                <p className="text-zinc-500 text-sm font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 text-center">
        <div className="container mx-auto px-6">
          <Target className="mx-auto text-blue-600 mb-8" size={64} />
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 italic">Jangga Tayyormisiz?</h2>
          <Link href="/catalog" className="inline-flex items-center gap-4 px-12 py-6 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-900 transition-all">
            Hozir Xarid Qilish <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
}
import { Target, Users, ShieldCheck, Target as TargetIcon, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export const metadata = {
  title: 'Biz haqimizda | SPORTGUN',
  description: 'O\'zbekistonda airsoft madaniyatini professional darajaga olib chiqish bizning asosiy missiyamizdir.',
};

export default function About() {
  const stats = [
    { label: "O'tkazilgan o'yinlar", val: "450+" },
    { label: "Doimiy mijozlar", val: "1.2k" },
    { label: "Brendlar", val: "25+" },
    { label: "Yillik tajriba", val: "5 yosh" }
  ];

  const features = [
    { 
      icon: ShieldCheck, 
      title: "Sifat kafolati", 
      desc: "Har bir uskuna sotuvga chiqishdan oldin professional texniklar tomonidan 12 xil parametr bo'yicha ko'rikdan o'tadi." 
    },
    { 
      icon: Users, 
      title: "Professional Hamjamiyat", 
      desc: "Biz nafaqat do'kon, balki haftalik taktik o'yinlar va xalqaro turnirlar tashkilotchisimiz." 
    },
    { 
      icon: TargetIcon, 
      title: "Natijaga yo'nalish", 
      desc: "Har bir mijozga uning darajasi va talabiga qarab individual uskunalar to'plamini yig'ishda yordam beramiz." 
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* SAHIFA SARLAVHASI */}
        <div className="relative mb-24">
          <div className="absolute -left-4 top-0 w-1 h-24 bg-blue-600 md:block hidden" />
          <h1 className="text-6xl md:text-[100px] font-black tracking-[calc(-0.05em)] uppercase leading-[0.8] mb-8 italic">
            Bizning <br />
            <span className="text-blue-600">Missiyamiz.</span>
          </h1>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-medium leading-relaxed italic">
            O'zbekistonda airsoft madaniyatini shunchaki o'yin emas, balki professional intizom va taktika darajasiga olib chiqish.
          </p>
        </div>

        {/* ASOSIY QISM */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          {/* Rasm bloki */}
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600 translate-x-4 translate-y-4 -z-10 rounded-2xl" />
            <div className="relative aspect-square md:aspect-[4/5] bg-zinc-100 rounded-2xl overflow-hidden border border-zinc-200 shadow-2xl">
              <Image 
                src="/about.jpg" 
                alt="Jamoamiz" 
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                priority
              />
            </div>
            {/* Rasm ustidagi info */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-xl">
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1 text-center">Established since</p>
              <p className="text-2xl font-black text-zinc-900 text-center tracking-tighter uppercase italic">2021 // Tashkent</p>
            </div>
          </div>

          {/* Afzalliklar */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-black uppercase tracking-tighter text-zinc-900 leading-none italic">
                Nega <span className="text-blue-600">SPORTGUN</span>?
              </h2>
              <p className="text-zinc-400 font-medium italic">Sifat va intizom — bizning bosh qoidamiz.</p>
            </div>

            <div className="grid gap-6">
              {features.map((item, i) => (
                <div key={i} className="group flex gap-6 p-6 bg-zinc-50 border border-zinc-100 rounded-2xl hover:border-blue-600/30 transition-all duration-300">
                  <div className="w-14 h-14 bg-white rounded-xl border border-zinc-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <item.icon size={28} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-black uppercase text-xs tracking-[0.1em] text-zinc-900 mb-2 italic">{item.title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* STATISTIKA */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-100 border border-zinc-100 rounded-3xl overflow-hidden shadow-sm italic">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-10 text-center hover:bg-zinc-50 transition-colors">
              <p className="text-4xl font-black text-zinc-900 tracking-tighter mb-2">{stat.val}</p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
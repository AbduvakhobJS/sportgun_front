'use client';

import { Mail, Phone, MapPin, Send, MessageSquare, Camera, Clock } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Xabar yuborildi");
  };

  const contactInfo = [
    { 
      icon: Phone, 
      label: "Telefon", 
      value: "+998 33 011 52 23", 
      link: "tel:+998901234567" 
    },
    { 
      icon: MessageSquare, 
      label: "Telegram", 
      value: "@sportgun_admin", 
      link: "https://t.me/sportgun_admin" 
    },
    { 
      icon: Camera, // Instagram o'rniga Camera (lucide-react da barqaror ishlaydi)
      label: "Instagram", 
      value: "sportgun.uz", 
      link: "https://instagram.com/sportgun.uz" 
    },
    { 
      icon: MapPin, 
      label: "Manzil", 
      value: "Toshkent, Chorsu", 
      link: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2519.4896824840907!2d69.23452526049624!3d41.32637166624646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b99b2c2aeb3%3A0x76bfac859c7018a0!2z0KfQvtGA0YHRgywg0KLQsNGI0LrQtdC90YIsINCi0LDRiNC60LXQvdGC0YHQutCw0Y8g0L7QsdC70LDRgdGC0YwsINCj0LfQsdC10LrQuNGB0YLQsNC9!5e0!3m2!1sru!2s!4v1777891222462!5m2!1sru!2s" 
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8] italic mb-6">
            Aloqa <br />
            <span className="text-blue-600">Markazi.</span>
          </h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs italic">
            Savollaringiz bormi? Bizning jamoa doim yordamga tayyor.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 text-left">
          
          {/* LEFT: INFO */}
          <div className="space-y-10">
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              {contactInfo.map((item, i) => (
                <a 
                  key={i} 
                  href={item.link} 
                  target="_blank" 
                  className="group p-8 bg-zinc-50 border border-zinc-100 rounded-[2rem] hover:border-blue-600/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <item.icon size={24} />
                  </div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1 italic">{item.label}</p>
                  <p className="text-lg font-black text-zinc-900 tracking-tight italic uppercase">{item.value}</p>
                </a>
              ))}
            </div>

            {/* ISH VAQTI */}
            <div className="p-8 bg-zinc-950 rounded-[2.5rem] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-3xl" />
              <div className="relative z-10 flex items-center gap-4 mb-4">
                <Clock className="text-blue-500" />
                <h4 className="text-xl font-black uppercase italic">Ish Tartibi</h4>
              </div>
              <div className="space-y-2 relative z-10 opacity-70 font-medium italic">
                <p className="flex justify-between border-b border-white/10 pb-2">
                  <span>Dushanba - Shanba:</span>
                  <span>11:00 - 22:00</span>
                </p>
                <p className="flex justify-between pt-2">
                  <span>Yakshanba:</span>
                  <span className="text-blue-500">Dam olish kuni</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="bg-white p-2 rounded-[3rem] shadow-2xl shadow-zinc-200 border border-zinc-100">
            <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-4 italic">Ismingiz</label>
                <input 
                  type="text" 
                  placeholder="ABDULVAHHAB" 
                  className="w-full px-8 py-5 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-bold uppercase italic placeholder:opacity-30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-4 italic">Telefon Raqamingiz</label>
                <input 
                  type="tel" 
                  placeholder="+998 90 --- -- --" 
                  className="w-full px-8 py-5 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-bold italic placeholder:opacity-30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-4 italic">Xabaringiz</label>
                <textarea 
                  rows="4" 
                  placeholder="Qanday yordam bera olamiz?" 
                  className="w-full px-8 py-5 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-bold italic placeholder:opacity-30 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-black uppercase tracking-[0.2em] py-6 rounded-2xl hover:bg-zinc-950 transition-all duration-500 flex items-center justify-center gap-3 group shadow-xl shadow-blue-200"
              >
                Xabarni Yuborish 
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
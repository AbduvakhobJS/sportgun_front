import Link from 'next/link'; 
import { Target, Mail, MapPin, Phone, Send, MessageCircle, Camera } from 'lucide-react';

async function getCategories() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/categories`, { 
      next: { revalidate: 86400 } 
    });
    if (!res.ok) throw new Error();
    return res.json();
  } catch (error) {
    return [
      { id: 1, name: 'AEG Miltiqlar', slug: 'aeg' },
      { id: 2, name: 'GBB To\'pponchalar', slug: 'gbb' },
      { id: 3, name: 'Anjomlar', slug: 'equipment' },
      { id: 4, name: 'Ehtiyot Qismlar', slug: 'parts' }
    ];
  }
}

const Footer = async () => {
  const categories = await getCategories();

  return (
    <footer className="bg-white border-t border-zinc-100 pt-24 pb-12 italic text-left">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* BREND VA DESCRIPTION */}
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-6">
              <Link href="/" className="flex items-center gap-2.5 text-2xl font-black tracking-tighter text-zinc-900 group">
                <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:bg-zinc-900 transition-colors duration-500">
                  <Target size={24} />
                </div>
                <span>SPORT<span className="text-blue-600">GUN</span></span>
              </Link>
              <p className="text-zinc-500 text-sm max-w-sm leading-relaxed font-medium not-italic">
                O'zbekistondagi birinchi professional airsoft platformasi. Biz har bir uskunaning sifatiga javob beramiz.
              </p>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="flex gap-4">
              <a href="https://t.me/sportgun_uz" target="_blank" className="w-12 h-12 border border-zinc-100 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-[#229ED9] hover:text-white transition-all duration-500 shadow-sm">
                <MessageCircle size={20} />
              </a>
              <a href="https://instagram.com/sportgun.uz" target="_blank" className="w-12 h-12 border border-zinc-100 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-[#E1306C] hover:text-white transition-all duration-500 shadow-sm">
                <Camera size={20} />
              </a>
            </div>
          </div>

          {/* DINAMIK KATALOG */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-900 mb-8">Katalog</h4>
            <ul className="space-y-4 text-sm font-black text-zinc-500 uppercase tracking-tighter">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id || cat.slug}>
                  <Link 
                    href={`/catalog?category=${cat.id || cat._id}`} 
                    className="hover:text-blue-600 hover:translate-x-2 inline-block transition-all duration-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KONTAKTLAR */}
          <div className="space-y-8">
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-900 mb-8">Kontakt</h4>
            <div className="space-y-6 text-sm font-black text-zinc-900 uppercase tracking-tighter">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <MapPin size={18} />
                </div>
                <span className="leading-tight pt-1">Toshkent sh. <br /> Chorsu</span>
              </div>
              
              <a href="tel:+998901234567" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <Phone size={18} />
                </div>
                <span className="group-hover:text-blue-600 transition-colors">+998 33 011 52 23</span>
              </a>

              <a href="mailto:info@sportgun.uz" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  <Mail size={18} />
                </div>
                <span className="lowercase not-italic group-hover:text-blue-600">info@sportgun.uz</span>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} SPORTGUN UZBEKISTAN. <span className="text-zinc-200 mx-2">//</span> PROFESSIONAL EQUIPMENT.
          </p>
          <div className="flex gap-4 items-center">
             <div className="flex items-center gap-6 bg-zinc-50 px-8 py-4 rounded-2xl grayscale opacity-40 hover:opacity-100 transition-opacity">
                <span className="text-[9px] font-black tracking-widest text-zinc-900">UZCARD</span>
                <span className="text-[9px] font-black tracking-widest text-zinc-900">HUMO</span>
                <span className="text-[9px] font-black tracking-widest text-zinc-900">VISA</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
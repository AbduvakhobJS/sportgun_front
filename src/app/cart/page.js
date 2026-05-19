'use client';

import { useProductStore } from '@/store/useProductStore';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Next.js routeri
import { toast } from 'react-hot-toast';

export default function Cart() {
  const { cart, removeFromCart } = useProductStore();
  const router = useRouter(); 
  
  // Jami summani hisoblash
  const total = cart.reduce((acc, item) => acc + (Number(item.price) * (item.quantity || 1)), 0);

  // Buyurtma berish funksiyasi
  const handleCheckout = () => {
    // Client-side xavfsizligi: window tekshiruvi
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!user) {
        toast.error("Tizimga kiring");
        router.push('/auth');
        return;
      }

      // Next.js-da state uzatish uchun asosan URL yoki Store ishlatiladi.
      // Lekin biz hozir Checkout sahifasiga o'tamiz.
      router.push('/checkout');
    }
  };

  // Rasm URL manzili uchun helper (Next.js env o'zgaruvchisi bilan)
  const getImageUrl = (path) => {
    if (!path) return '/placeholder.jpg';
    const host = process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:5000';
    const cleanPath = path.replace(/\\/g, '/').replace('src/', '');
    return `${cleanPath}`;
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white px-6">
        <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center text-zinc-300 mb-6 animate-pulse">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-black text-zinc-900 uppercase tracking-tighter">Savatcha bo'sh</h2>
        <p className="text-zinc-400 mt-2 mb-8 italic">Siz hali hech narsa tanlamadingiz.</p>
        <Link 
          href="/catalog" 
          className="px-10 py-4 bg-zinc-900 text-white rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-blue-600 shadow-lg shadow-zinc-200 transition-all active:scale-95"
        >
          Katalogni ko'rish
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <h1 className="text-5xl font-black text-zinc-900 uppercase tracking-tighter mb-12 italic text-left">
          Savatcha <span className="text-blue-600">.</span>
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-8">
            {cart.map((item) => (
              <div key={item._id || item.id} className="flex gap-6 pb-8 border-b border-zinc-100 group animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-32 h-32 bg-zinc-50 rounded-2xl overflow-hidden shrink-0 border border-zinc-100 group-hover:border-blue-100 transition-colors">
                  <img 
                    src={getImageUrl(item.image || item.images?.[0])} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                    alt={item.name}
                  />
                </div>
                
                <div className="flex-1 flex justify-between text-left">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest italic">{item.brand || 'Airsoft'}</p>
                    <h3 className="text-xl font-bold text-zinc-900 group-hover:text-blue-600 transition-colors uppercase italic">{item.name}</h3>
                    <p className="text-sm text-zinc-400 font-medium italic">{item.category_name || item.category}</p>
                    <p className="text-xl font-black text-zinc-900 mt-3 italic">{Number(item.price).toLocaleString()} UZS</p>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item._id || item.id)}
                    className="self-start p-3 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all active:scale-90"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-[380px]">
            <div className="bg-zinc-50 rounded-[2.5rem] p-8 sticky top-32 border border-zinc-100 shadow-sm">
              <h2 className="text-xl font-bold text-zinc-900 mb-6 uppercase tracking-tight text-left italic">Xulosa</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-zinc-500 font-medium italic">
                  <span>Mahsulotlar soni</span>
                  <span className="text-zinc-900 font-bold">{cart.length} ta</span>
                </div>
                <div className="flex justify-between text-zinc-500 font-medium italic">
                  <span>Yetkazib berish</span>
                  <span className="text-green-600 font-black uppercase text-[10px] tracking-widest bg-green-50 px-2 py-1 rounded-md">Bepul</span>
                </div>
                <div className="h-px bg-zinc-200 my-4" />
                <div className="flex justify-between items-end italic">
                  <span className="font-bold text-zinc-900">Jami summa</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-zinc-900 leading-none">{total.toLocaleString()} UZS</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full py-5 bg-zinc-900 text-white rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 shadow-xl shadow-zinc-200 transition-all flex items-center justify-center gap-3 active:scale-95 group"
              >
                Buyurtma berish 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-center text-[9px] text-zinc-400 mt-6 uppercase tracking-widest font-medium italic">
                Xavfsiz to'lov tizimi kafolatlangan
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
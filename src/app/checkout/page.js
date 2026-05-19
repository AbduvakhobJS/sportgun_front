'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProductStore } from '@/store/useProductStore';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Send, ArrowLeft, User, Phone, ShoppingBag, CheckCircle } from 'lucide-react';

export default function Checkout() {
  const router = useRouter();
  const { cart, clearCart } = useProductStore();
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [user, setUser] = useState(null);

  // Client-side ma'lumotlarni yuklash
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (!savedUser) {
      toast.error("Tizimga kirishingiz shart!");
      router.push('/auth');
    } else {
      setUser(savedUser);
    }
  }, [router]);

  // Jami summani hisoblash
  const totalAmount = cart.reduce((acc, item) => acc + (Number(item.price) * (item.quantity || 1)), 0);

  const handleOrder = async () => {
    if (!user?.phone_number) {
      return toast.error("Profilingizda telefon raqami yo'q! Sozlamalardan qo'shing.");
    }

    setLoading(true);
    
    const orderData = {
      customer_name: user.full_name || user.username,
      phone_number: user.phone_number,
      items: cart,
      total_amount: totalAmount,
      user_id: user._id || user.id,
      referrer_id: localStorage.getItem('referrer_id')
    };

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, orderData);
      
      if (res.status === 201 || res.status === 200) {
        setIsSuccess(true);
        clearCart();
        toast.success("Zayavka qabul qilindi!");
        
        setTimeout(() => router.push('/profile'), 3000);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null; // Yuklanayotganda bo'sh joy ko'rsatmaslik uchun

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
        <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
            <CheckCircle size={48} className="text-emerald-500" />
          </div>
          <h1 className="text-4xl font-black uppercase tracking-tighter text-white">Muvaffaqiyatli!</h1>
          <p className="text-zinc-500 max-w-xs mx-auto text-sm font-medium">
            Zayavka qabul qilindi. Operatorlarimiz tez orada siz bilan bog'lanishadi.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-zinc-500 mb-8 uppercase text-[10px] font-black tracking-widest hover:text-white transition-colors">
          <ArrowLeft size={16} /> Orqaga qaytish
        </button>

        <div className="space-y-4 mb-10 text-left">
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Zayavka <span className="text-blue-600">.</span></h1>
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] italic">Ma'lumotlaringizni tasdiqlang</p>
        </div>

        <div className="bg-zinc-900/50 border border-white/5 rounded-[2.5rem] p-10 space-y-10 shadow-2xl text-left">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest flex items-center gap-2">
                <User size={12} className="text-blue-600" /> Mijoz
              </p>
              <p className="text-xl font-bold italic tracking-tight">{user.full_name || user.username}</p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest flex items-center gap-2">
                <Phone size={12} className="text-blue-600" /> Telefon
              </p>
              <p className="text-xl font-bold italic tracking-tight">{user.phone_number || "Raqam topilmadi"}</p>
            </div>
          </div>

          <div className="space-y-4">
             <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest flex items-center gap-2">
                <ShoppingBag size={12} className="text-blue-600" /> Buyurtma tarkibi
             </p>
             <div className="bg-zinc-950/50 rounded-3xl p-6 border border-white/5 max-h-48 overflow-y-auto custom-scrollbar">
                {cart.map((item, idx) => (
                  <div key={item._id || idx} className="flex justify-between items-center py-3 border-b border-white/5 last:border-none">
                    <span className="text-sm font-bold text-zinc-300 italic">{item.name}</span>
                    <span className="text-[10px] font-black bg-zinc-800 px-3 py-1 rounded-full text-zinc-400 uppercase">x{item.quantity || 1}</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="pt-4 space-y-6">
            <div className="flex justify-between items-end mb-2">
               <p className="text-[10px] font-black uppercase text-zinc-600 tracking-widest italic">Umumiy qiymat:</p>
               <p className="text-2xl font-black text-blue-500 italic">{totalAmount.toLocaleString()} UZS</p>
            </div>

            <button 
              onClick={handleOrder}
              disabled={loading || cart.length === 0}
              className="w-full py-6 bg-white text-black hover:bg-blue-600 hover:text-white rounded-[2rem] font-black uppercase text-[11px] tracking-[0.3em] transition-all duration-500 shadow-xl shadow-white/5 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed italic"
            >
              {loading ? "Yuborilmoqda..." : (
                <> Zayavka qoldirish <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" /> </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
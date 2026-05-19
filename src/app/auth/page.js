'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '+998',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Login uchun faqat telefon va parol, register uchun hammasi
    const payload = isLogin 
      ? { phone_number: formData.phone_number, password: formData.password }
      : formData;

    const endpoint = isLogin ? '/auth/user/login' : '/auth/user/register';
    
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, payload);
      
      if (isLogin) {
        // Next.js-da cookie ishlatish xavfsizroq, lekin hozircha localStorage-ni saqlaymiz
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        toast.success("Xush kelibsiz!");
        
        // Sahifani to'liq yangilab asosiy sahifaga o'tish (header login holatini sezishi uchun)
        window.location.href = '/'; 
      } else {
        toast.success("Ro'yxatdan o'tdingiz! Endi kiring.");
        setIsLogin(true);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50/50">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl border border-zinc-100 p-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-zinc-900">
            Sport<span className="text-blue-600">Gun</span>
          </h1>
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-3">
            {isLogin ? "Profilga kirish" : "Ro'yxatdan o'tish"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase text-zinc-400 ml-2 tracking-widest">To'liq ismingiz</label>
              <input 
                type="text" required
                className="w-full p-4 bg-zinc-50 border border-transparent rounded-2xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all font-bold text-sm"
                placeholder="AbdulVahhab ..."
                value={formData.full_name}
                onChange={(e) => setFormData({...formData, full_name: e.target.value})}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-zinc-400 ml-2 tracking-widest">Telefon raqam</label>
            <input 
              type="text" required
              className="w-full p-4 bg-zinc-50 border border-transparent rounded-2xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all font-bold text-sm"
              placeholder="+998 90 123 45 67"
              value={formData.phone_number}
              onChange={(e) => setFormData({...formData, phone_number: e.target.value})}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase text-zinc-400 ml-2 tracking-widest">Parol</label>
            <input 
              type="password" required
              className="w-full p-4 bg-zinc-50 border border-transparent rounded-2xl outline-none focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-all font-bold text-sm"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            disabled={loading}
            className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-black uppercase italic text-xs tracking-widest hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-zinc-200 mt-4 disabled:opacity-50"
          >
            {loading ? "Yuklanmoqda..." : (isLogin ? "Tizimga kirish" : "Ro'yxatdan o'tish")}
          </button>
        </form>

        <div className="mt-10 text-center border-t border-zinc-100 pt-6">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] font-black uppercase italic text-zinc-400 hover:text-blue-600 transition-colors tracking-tight"
          >
            {isLogin ? "Hali hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Kirish sahifasiga o'ting"}
          </button>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, User, Phone, LogOut, Calendar, Tag, ShoppingBag, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function Profile() {
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  const API_HOST = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  useEffect(() => {
    // 1. Foydalanuvchi ma'lumotlarini yuklash
    const savedUser = JSON.parse(localStorage.getItem('user'));
    
    if (!savedUser) {
      router.push('/auth');
      return;
    }
    
    setUser(savedUser);

    // 2. Buyurtmalarni olish
    const fetchOrders = async () => {
      try {
        const userId = savedUser.id || savedUser._id;
        const res = await axios.get(`${API_HOST}/orders/user/${userId}`);
        setMyOrders(res.data);
      } catch (err) {
        console.error("Buyurtmalarni yuklashda xato:", err);
        if (err.response?.status === 401) {
          toast.error("Sessiya muddati tugadi, qayta kiring.");
          handleLogout(false); // So'ramasdan chiqarib yuborish
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  const getStatusDetails = (status) => {
    const configs = {
      pending: { label: 'Kutilmoqda', class: 'bg-amber-50 text-amber-600 border-amber-100' },
      processing: { label: 'Jarayonda', class: 'bg-blue-50 text-blue-600 border-blue-100' },
      delivering: { label: 'Yo\'lda', class: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
      completed: { label: 'Yakunlandi', class: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
      cancelled: { label: 'Bekor qilindi', class: 'bg-rose-50 text-rose-600 border-rose-100' },
    };
    return configs[status] || { label: status, class: 'bg-slate-50 text-slate-600 border-slate-100' };
  };

  const handleLogout = (confirm = true) => {
    const logout = () => {
      localStorage.clear();
      window.location.href = '/auth'; // To'liq refresh bilan redirect
    };

    if (confirm) {
      if (window.confirm("Tizimdan chiqishni xohlaysizmi?")) logout();
    } else {
      logout();
    }
  };

  const getImageUrl = (path) => {
  if (!path) return null;

  // 1. Agar to'liq URL bo'lsa, uni boricha qaytaramiz
  if (path.startsWith('http')) return path;

  // 2. Yo'lni tozalash:
  const cleanPath = path
    .replace(/\\/g, '/')          // Windows slashlarini to'g'rilash
    .replace(/^src\//, '')        // Boshidagi "src/" ni olib tashlash
    .replace(/^api\//, '')        // Boshidagi "api/" ni olib tashlash
    .replace(/^uploads\//, '');   // Boshidagi "uploads/" ni olib tashlash

  // 3. API_HOST dan ham keraksiz /api prefiksini olib tashlaymiz (agar u yerda bo'lsa)
  // Masalan: "http://localhost:5000/api" -> "http://localhost:5000"
  const pureHost = API_HOST.replace(/\/api$/, '').replace(/\/$/, '');

  // 4. Yakuniy URL (Faqat :5000/uploads/rasm_nomi)
  const finalUrl = `${pureHost}/uploads/${cleanPath}`;

  return finalUrl;
};

  if (!user && loading) return null; // Hydration error oldini olish

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      {/* 1. Profil Header */}
      <div className="pt-28 pb-10 bg-gradient-to-b from-slate-50 to-transparent">
        <div className="max-w-3xl mx-auto px-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/60 border border-white flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
            
            <div className="flex items-center gap-6 relative z-10">
              <div className="relative group">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-[2rem] flex items-center justify-center text-white shadow-xl shadow-blue-200 group-hover:scale-105 transition-transform duration-500">
                  <User size={36} strokeWidth={1.5} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full"></div>
              </div>
              
              <div className="text-left">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2 italic uppercase">
                  {user?.full_name || user?.username || "Foydalanuvchi"}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-slate-500 text-sm font-semibold bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    <Phone size={14} className="text-blue-500" />
                    {user?.phone_number}
                  </span>
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-md italic">
                    Premium User
                  </span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => handleLogout(true)}
              className="group flex items-center gap-3 px-6 py-3.5 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all duration-300 font-bold text-sm shadow-sm active:scale-95 relative z-10"
            >
              <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
              Chiqish
            </button>
          </div>
        </div>
      </div>

      {/* 2. Buyurtmalar Ro'yxati Sarlavhasi */}
      <div className="max-w-3xl mx-auto px-6 mb-8 text-left">
        <div className="flex items-center justify-between px-4">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 italic uppercase">
              <ShoppingBag className="text-blue-600" size={24} /> 
              Xaridlar tarixi
            </h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest pl-9">Oxirgi amalga oshirilgan buyurtmalar</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-1">Jami</span>
            <span className="bg-white border border-slate-100 text-slate-900 text-xs font-black px-4 py-1.5 rounded-full shadow-sm">
              {myOrders.length} TA
            </span>
          </div>
        </div>
      </div>

      {/* 3. Buyurtmalar Cards */}
      <div className="max-w-3xl mx-auto px-6 text-left">
        {loading ? (
          <div className="space-y-8">
            {[1, 2].map(n => (
              <div key={n} className="h-56 bg-slate-100/50 rounded-[3rem] animate-pulse border border-slate-100"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-10">
            {myOrders.map(order => {
              const status = getStatusDetails(order.status);
              const items = Array.isArray(order.items) ? order.items : JSON.parse(order.items || '[]');

              return (
                <div key={order.id || order._id} className="group bg-white rounded-[3rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500">
                  <div className="px-8 py-5 bg-slate-50/50 border-b border-slate-50 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <Tag size={14} className="text-slate-400" />
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">ID: #{order.id || order._id?.slice(-6)}</span>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase border tracking-widest shadow-sm ${status.class}`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="p-8">
                    <div className="space-y-6">
                      {items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-6 group/item">
                          <div className="w-20 h-20 bg-slate-50 rounded-[1.8rem] overflow-hidden border border-slate-100 relative">
                             <img 
                                src={getImageUrl(item.images?.[0] || item.image)} 
                                alt={item.name} 
                                className="w-full h-full object-cover"
                             />
                             <span className="absolute -top-1 -right-1 w-6 h-6 bg-blue-600 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-md">
                               {item.quantity || 1}
                             </span>
                          </div>
                          
                          <div className="flex-1">
                            <h4 className="text-[16px] font-bold text-slate-800 italic uppercase">{item.name}</h4>
                            <p className="text-sm font-black text-blue-600">{Number(item.price).toLocaleString()} UZS</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-10 pt-8 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="flex items-center gap-4 bg-slate-50/80 px-5 py-2.5 rounded-2xl border border-slate-100">
                        <Clock className="text-blue-500" size={16} />
                        <div>
                          <p className="text-[9px] font-black text-slate-300 uppercase">Sana</p>
                          <p className="text-xs font-black text-slate-600 italic">
                            {new Date(order.created_at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long' })}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-center sm:text-right">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-1 italic">Umumiy:</p>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter italic">
                          {Number(order.total_amount).toLocaleString()} <span className="text-xs text-blue-600">UZS</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {myOrders.length === 0 && !loading && (
              <div className="bg-white rounded-[4rem] p-20 text-center border border-slate-100 shadow-xl shadow-slate-200/50">
                <Package size={40} className="text-blue-200 mx-auto mb-6" />
                <h4 className="text-slate-900 font-black text-xl mb-2 italic uppercase">Hali xaridlar yo'q</h4>
                <button 
                  onClick={() => router.push('/')} 
                  className="mt-6 px-10 py-4 bg-blue-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700"
                >
                  Do'konga qaytish
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
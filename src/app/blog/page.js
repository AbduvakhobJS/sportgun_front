'use client';

import { useEffect, useState } from 'react';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios'; 
import { toast } from 'react-hot-toast';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend HOST manzili (Environment Variable or Default)
  const API_HOST = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

  // Markazlashgan rasm funksiyasi (Sizning holatingiz uchun moslangan)
  const getImageUrl = (path) => {
    if (!path) return '/placeholder.jpg';
    if (path.startsWith('http')) return path;

    // Prefikslarni tozalash (src, uploads, api)
    const cleanPath = path
      .replace(/\\/g, '/')
      .replace(/^src\//, '')
      .replace(/^api\//, '')
      .replace(/^uploads\//, '');

    // :5000/uploads/rasm.jpg ko'rinishida qaytaradi
    const pureHost = API_HOST.replace(/\/api$/, '').replace(/\/$/, '');
    return `${pureHost}/uploads/${cleanPath}`;
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${API_HOST}/blogs`);
        setBlogs(res.data);
      } catch (err) {
        console.error("Bloglarni yuklashda xato:", err);
        toast.error("Bloglarni yuklashda xato yuzaga keldi.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-sm font-black uppercase italic tracking-widest animate-pulse text-zinc-400">
          Ma'lumotlar yuklanmoqda...
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-zinc-50 min-h-screen">
      <div className="container mx-auto px-6 text-left">
        <div className="mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none text-zinc-900">
            Blog & <span className="text-blue-600">Wiki <span className="text-zinc-200">.</span></span>
          </h1>
          <p className="text-zinc-500 font-bold text-xs md:text-sm uppercase tracking-widest italic opacity-70">
            Airsoft olamidagi eng so'nggi yangiliklar va foydali qo'llanmalar
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {blogs.map((post) => (
            <article key={post.id || post._id} className="group bg-white rounded-[2.5rem] overflow-hidden border border-zinc-100 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-700">
              <div className="aspect-video overflow-hidden bg-zinc-100 relative">
                <img 
                  src={getImageUrl(post.image)} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-in-out" 
                  alt={post.title} 
                  onError={(e) => { e.target.src = '/placeholder.jpg'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-8 md:p-10">
                <div className="flex items-center gap-5 text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-6">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-blue-600" /> 
                    {new Date(post.created_at).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} className="text-blue-600" /> 
                    {post.author || 'Admin'}
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-4 group-hover:text-blue-600 transition-colors italic leading-none">
                  {post.title}
                </h2>
                
                <p className="text-zinc-500 text-sm leading-relaxed mb-10 line-clamp-3 font-medium">
                  {post.content}
                </p>
                
                <Link 
                  href={`/blog/${post.slug || post._id}`} 
                  className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] py-5 px-10 bg-zinc-950 text-white rounded-2xl group-hover:bg-blue-600 transition-all duration-300 italic shadow-xl shadow-zinc-200"
                >
                  To'liq o'qish <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {blogs.length === 0 && (
          <div className="text-center py-40 bg-white rounded-[3rem] border border-zinc-100 shadow-sm">
            <p className="text-zinc-300 font-black uppercase tracking-[0.3em] italic text-sm">
              Hozircha maqolalar mavjud emas
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
'use client';

import { useState, useEffect, use } from 'react';
import { useProductStore } from '@/store/useProductStore';
import Link from 'next/link';
import { 
  ChevronRight, 
  Truck, 
  RotateCcw,
  Target,
  ArrowRight
} from 'lucide-react';

export default function ProductDetail({ params }) {
  // Next.js 15-da params'ni ochish (unwrap) kerak
  const { id } = use(params);
  const { products, fetchProducts, addToCart } = useProductStore();
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  // Mahsulotni topish (ID turi string bo'lishi mumkinligini hisobga olamiz)
  const product = products.find(p => String(p._id || p.id) === String(id));

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder.jpg';  
    const host = process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:5000';
    const cleanPath = imagePath.replace(/\\/g, '/').replace('src/', '');
    return `${cleanPath}`;
  };

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6 bg-white">
        <h2 className="font-black text-4xl text-zinc-200 uppercase tracking-tighter italic animate-pulse">
          Mahsulot topilmadi...
        </h2>
        <Link href="/catalog" className="text-[10px] font-black uppercase tracking-widest bg-zinc-900 text-white px-8 py-4 rounded-xl hover:bg-blue-600 transition-all italic">
          Katalogga qaytish
        </Link>
      </div>
    );
  }

  const productImages = Array.isArray(product.images) && product.images.length > 0 
    ? product.images 
    : [product.image || product.icon];

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container mx-auto px-6 text-left">
        
        {/* BREADCRUMBS */}
        <nav className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-16 border-b border-zinc-100 pb-6 italic">
          <Link href="/" className="hover:text-blue-600 transition-colors">Bosh sahifa</Link>
          <ChevronRight size={10} />
          <Link href="/catalog" className="hover:text-blue-600 transition-colors">Katalog</Link>
          <ChevronRight size={10} />
          <span className="text-zinc-900">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-20 items-start">
          
          {/* GALEREYA */}
          <div className="w-full lg:w-[50%] flex flex-col gap-6">
            <div className="relative aspect-square bg-zinc-50 rounded-2xl border border-zinc-100 overflow-hidden group">
              <img 
                src={getImageUrl(productImages[selectedImage])} 
                className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-1000" 
                alt={product.name}
              />
              <div className="absolute top-6 left-6 bg-zinc-900 text-white px-4 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] italic">
                {product.brand || 'Original'}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl border-2 transition-all p-2 bg-white ${
                    selectedImage === index ? 'border-blue-600 shadow-lg scale-95' : 'border-zinc-100 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={getImageUrl(img)} className="w-full h-full object-contain" alt="preview" />
                </button>
              ))}
            </div>
          </div>

          {/* MA'LUMOTLAR */}
          <div className="w-full lg:w-[50%] space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-600 text-white rounded-md text-[9px] font-black uppercase tracking-widest italic">
                  {product.category_name || 'Airsoft'}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-black text-green-600 uppercase tracking-widest italic">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Omborda mavjud
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter uppercase leading-none italic">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4">
                <p className="text-5xl font-black text-zinc-900 tracking-tighter italic">
                  {Number(product.price).toLocaleString()} <span className="text-xl font-medium text-zinc-400 uppercase">UZS</span>
                </p>
              </div>

              <p className="text-zinc-500 font-medium text-base leading-relaxed border-l-4 border-blue-600 pl-6 py-2 italic bg-zinc-50/50 rounded-r-xl">
                {product.description || "Ushbu mahsulot professionallar uchun mo'ljallangan bo'lib, eng yuqori sifatli materiallardan tayyorlangan."}
              </p>
            </div>

            {/* TEXNIK XUSUSIYATLAR */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-900 flex items-center gap-2 italic">
                <Target size={14} className="text-blue-600" /> Texnik Xususiyatlar
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: "Muzzle Velocity", val: product.fps ? `${product.fps} FPS` : "Sozlangan" },
                  { label: "Og'irligi", val: product.weight ? `${product.weight} g` : "3.2 kg" },
                  { label: "Material", val: product.material || "Metal / ABS" },
                  { label: "Gearbox", val: product.gearbox || "Version 2" },
                  { label: "Uzunligi", val: product.length ? `${product.length} mm` : "Sozlanuvchan" },
                  { label: "Kafolat", val: "1 yil" }
                ].map((spec, i) => (
                  <div key={i} className="bg-zinc-50 p-5 rounded-xl border border-zinc-100 hover:bg-white hover:shadow-md transition-all group">
                    <p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1 group-hover:text-blue-600 transition-colors">{spec.label}</p>
                    <p className="text-xs font-bold text-zinc-900 uppercase italic">{spec.val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTION */}
            <div className="pt-6">
              <button 
                onClick={() => addToCart(product)}
                className="w-full py-6 bg-zinc-900 text-white rounded-xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 transition-all duration-300 flex items-center justify-center gap-4 active:scale-95 shadow-2xl italic"
              >
                Savatchaga qo'shish <ArrowRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-zinc-100 pt-8">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 bg-zinc-50/50">
                <Truck size={20} className="text-blue-600" />
                <span className="text-[10px] font-black uppercase tracking-tight text-zinc-600 italic">3 soatda yetkazib berish</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 bg-zinc-50/50">
                <RotateCcw size={20} className="text-blue-600" />
                <span className="text-[10px] font-black uppercase tracking-tight text-zinc-600 italic">1 yillik rasmiy servis</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
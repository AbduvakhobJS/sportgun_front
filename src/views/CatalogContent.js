'use client';

import { useEffect, useState } from 'react';
import { useProductStore } from '@/store/useProductStore';
import Link from 'next/link'; // Next.js Link
import { useSearchParams, useRouter } from 'next/navigation'; // Next.js navigatsiyasi
import { ShoppingCart, Search } from 'lucide-react';

export default function Catalog() {
  const { products, fetchProducts, addToCart, categories, fetchCategories } = useProductStore();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  // URLni yangilash funksiyasi (Next.js-da setSearchParams o'rniga)
  const updateCategory = (id) => {
    if (!id) {
      router.push('/catalog');
    } else {
      router.push(`/catalog?category=${id}`);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (!categoryFilter) return matchesSearch;

    const pCat = product.category || product.categoryId || product.cat || product.category_id;
    let productCatId = "";

    if (pCat) {
      productCatId = typeof pCat === 'object' ? String(pCat._id || pCat.id || "") : String(pCat);
    }

    return productCatId === String(categoryFilter) && matchesSearch;
  });

  const getImageUrl = (imageSource) => {
    const path = Array.isArray(imageSource) ? imageSource[0] : imageSource;
    if (!path) return '/placeholder.jpg';
    // Next.js-da environment variable-lar NEXT_PUBLIC_ bilan boshlanishi kerak
    const host = process.env.NEXT_PUBLIC_API_HOST || 'http://localhost:5000';
    const cleanPath = path.replace(/\\/g, '/').replace('src/', '');
    return `${cleanPath}`;
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-zinc-100 pb-8 text-left">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-zinc-900 uppercase italic">Katalog</h1>
            <p className="text-zinc-400 mt-1 font-medium text-sm italic underline decoration-blue-500/30">
              Jami {filteredProducts.length} ta mahsulot topildi
            </p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Mahsulot qidirish..." 
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm outline-none focus:border-blue-600 transition-all font-bold"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* SIDEBAR FILTERS */}
          <aside className="hidden lg:block space-y-8 sticky top-32 h-fit text-left">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-5">Turkumlar</h3>
              <div className="space-y-3 font-bold text-xs uppercase tracking-wide text-zinc-600 italic">
                <p 
                  onClick={() => updateCategory(null)} 
                  className={`cursor-pointer flex justify-between hover:text-blue-600 transition ${!categoryFilter ? 'text-blue-600' : ''}`}
                >
                  Barchasi <span className="bg-zinc-50 px-2 py-0.5 rounded text-[10px]">{products.length}</span>
                </p>
                
                {categories.map((cat) => {
                  const catId = cat._id || cat.id; 
                  return (
                    <p 
                      key={catId}
                      onClick={() => updateCategory(catId)}
                      className={`cursor-pointer flex justify-between hover:text-blue-600 transition ${categoryFilter === catId ? 'text-blue-600' : ''}`}
                    >
                      {cat.name}
                    </p>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <main className="lg:col-span-4">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item) => (
                  <div key={item._id} className="group flex flex-col bg-white border border-zinc-100 p-3 rounded-xl hover:shadow-xl hover:border-blue-100 transition-all duration-300">
                    <Link href={`/product/${item._id || item.id}`} className="relative aspect-square bg-zinc-50 rounded-lg overflow-hidden mb-4">
                      <img 
                        src={getImageUrl(item.images || item.icon)} 
                        className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
                        alt={item.name}
                      />
                    </Link>

                    <div className="flex-1 space-y-1 px-1 text-left">
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest italic">{item.brand || 'Airsoft'}</p>
                      <h3 className="text-sm font-bold text-zinc-900 leading-tight line-clamp-2 h-10 group-hover:text-blue-600 transition-colors uppercase italic">
                        {item.name}
                      </h3>
                      
                      <div className="pt-3 flex items-center justify-between">
                        <p className="text-sm font-black text-zinc-900 italic">
                          {Number(item.price).toLocaleString()} <span className="text-[8px] opacity-50 uppercase">UZS</span>
                        </p>
                        <button 
                          onClick={() => addToCart(item)}
                          className="p-2 bg-zinc-900 text-white rounded-lg hover:bg-blue-600 transition-all active:scale-90"
                        >
                          <ShoppingCart size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-zinc-400 font-bold italic">
                  Ushbu turkumda mahsulotlar topilmadi.
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
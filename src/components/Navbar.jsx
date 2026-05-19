'use client'; // Next.js da interaktivlik uchun shart

import Link from 'next/link';
import { usePathname } from 'next/navigation'; 
import { ShoppingBag, Search, User, Menu, X, Target } from 'lucide-react'; // X ikonkasini qo'shdik
import { useProductStore } from '../store/useProductStore.js';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const cart = useProductStore((state) => state.cart);
  const pathname = usePathname(); 
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // 1. Mobil menyu holati (state)

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (path) => pathname === path;

  // Qayta-qayta yozmaslik uchun linklar massivi
  const navLinks = [
    { name: 'Katalog', path: '/catalog' },
    { name: 'Blog', path: '/blog' },
    { name: 'Biz haqimizda', path: '/about' },
    { name: 'Kontakt', path: '/contact' }
  ];

  return (
    <header className="fixed top-0 w-full z-[100] bg-white/70 backdrop-blur-xl border-b border-zinc-100">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO BO'LIMI */}
        <div className="flex items-center gap-12">
          <Link 
            href="/" 
            className="flex items-center gap-2.5 text-2xl font-black tracking-tighter text-zinc-900 group"
          >
            <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform duration-300">
              <Target size={24} strokeWidth={3} />
            </div>
            <span>SPORTGUN<span className="text-blue-600">UZ</span></span>
          </Link>

          {/* ASOSIY MENYU (DESKTOP) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-[13px] font-bold uppercase tracking-[0.1em] transition-all duration-200 hover:text-blue-600 relative py-1 ${
                  isActive(link.path) ? 'text-blue-600' : 'text-zinc-500'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full" />
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* FUNKSIONAL TUGMALAR */}
        <div className="flex items-center gap-5">
          {/* Qidiruv qismi */}
          <div className="hidden md:flex items-center bg-zinc-100 px-4 py-2 rounded-full border border-transparent focus-within:border-blue-200 focus-within:bg-white transition-all">
            <Search size={18} className="text-zinc-400" />
            <input 
              type="text" 
              placeholder="Qidirish..." 
              className="bg-transparent border-none outline-none text-sm ml-2 w-40 focus:w-60 transition-all duration-300 text-zinc-800 font-medium"
            />
          </div>

          <div className="h-6 w-[1px] bg-zinc-200 mx-2 hidden md:block"></div>

          {/* Profil */}
          <Link href="/profile" className="p-2 text-zinc-700 hover:bg-zinc-100 rounded-full transition relative group">
            <User size={22} strokeWidth={2} />
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Profil
            </span>
          </Link>

          {/* Savatcha */}
          <Link href="/cart" className="relative p-2 text-zinc-700 hover:bg-zinc-100 rounded-full transition group">
            <ShoppingBag size={22} strokeWidth={2} />
            {mounted && cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-in zoom-in">
                {cart.length}
              </span>
            )}
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Savatcha
            </span>
          </Link>

          {/* Mobil Menyu Tugmasi - ENDI ISHLAYDI */}
          <button 
            onClick={() => setIsOpen(!isOpen)} // Bosganda open/close qiladi
            className="lg:hidden p-2 text-zinc-900 hover:bg-zinc-100 rounded-full transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBIL MENYU DROPDOWN BLOKI (YANGI) */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-b border-zinc-100 ${
        isOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)} // Sahifaga o'tganda menyu yopiladi
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                isActive(link.path) ? 'text-blue-600' : 'text-zinc-600 hover:text-blue-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobil rejimda qidiruv inputi (kichik ekranlar uchun) */}
          <div className="flex items-center bg-zinc-100 px-4 py-2 rounded-xl md:hidden mt-2">
            <Search size={18} className="text-zinc-400" />
            <input type="text" placeholder="Qidirish..." className="bg-transparent border-none outline-none text-sm ml-2 w-full text-zinc-800" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
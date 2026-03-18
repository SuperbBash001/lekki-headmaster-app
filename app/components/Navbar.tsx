"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  GraduationCap, 
  LayoutGrid, 
  Zap, 
  Download, 
  Users, 
  FileQuestion, 
  Menu, 
  X,
  ChevronRight 
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Summaries', href: '/summary', icon: <LayoutGrid size={18} /> },
    { name: 'Likely Qs', href: '/questions', icon: <FileQuestion size={18} /> },
    { name: 'Characters', href: '/characters', icon: <Users size={18} /> },
    { name: 'Arcade', href: '/games', icon: <Zap size={18} /> },
    { name: 'CBT Practice', href: '/cbt', icon: <GraduationCap size={18} /> },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center p-4 md:p-6">
        <div className="w-full max-w-5xl bg-white/90 backdrop-blur-md border border-gray-200/50 px-4 md:px-6 py-3 rounded-2xl shadow-lg flex justify-between items-center relative">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="bg-[#6C63FF] p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform">
              <GraduationCap size={20} />
            </div>
            <span className="font-black text-[#1E1E2F] tracking-tight text-lg">
              Lit<span className="text-[#6C63FF]">Ace</span>
            </span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`flex items-center gap-2 text-sm font-bold transition-colors ${
                    isActive ? 'text-[#6C63FF]' : 'text-gray-500 hover:text-[#1E1E2F]'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-2">
            {/* CTA BUTTON - Hidden on tiny screens, shown on md+ */}
            <Link 
              href="/download" 
              className="hidden sm:flex bg-[#1E1E2F] text-white px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest items-center gap-2 hover:bg-black transition-all active:scale-95 shadow-md"
            >
              <Download size={14} />
              PDF Guide
            </Link>

            {/* MOBILE TOGGLE */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-[#1E1E2F] hover:bg-gray-100 rounded-xl transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        <div className={`
          absolute top-full left-4 right-4 mt-2 lg:hidden transition-all duration-300 origin-top
          ${isOpen ? 'scale-y-100 opacity-100 visible' : 'scale-y-0 opacity-0 invisible'}
        `}>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl p-4 flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                    isActive ? 'bg-[#6C63FF]/10 text-[#6C63FF]' : 'bg-gray-50 text-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {link.icon}
                    <span className="font-bold">{link.name}</span>
                  </div>
                  <ChevronRight size={16} className={isActive ? 'text-[#6C63FF]' : 'text-gray-300'} />
                </Link>
              );
            })}
            
            {/* PDF Guide for Mobile only when button is hidden */}
            <Link 
              href="/download"
              onClick={() => setIsOpen(false)}
              className="sm:hidden mt-2 flex items-center justify-center gap-2 p-4 bg-[#1E1E2F] text-white rounded-xl font-black text-xs uppercase tracking-widest"
            >
              <Download size={16} /> Download PDF Guide
            </Link>
          </div>
        </div>
      </nav>
      
      {/* BACKGROUND OVERLAY (Click to close) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[90] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, LayoutGrid, Zap, Download,Users, FileQuestion } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Summaries', href: '/summary', icon: <LayoutGrid size={18} /> },
    { name: 'Likely Questions', href: '/questions', icon: <FileQuestion size={18} /> },
    { name: 'Characters', href: '/characters', icon: <Users size={18} /> },
    { name: 'Arcade', href: '/games', icon: <Zap size={18} /> },
    { name: 'CBT Practice', href: '/cbt', icon: <GraduationCap size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-md border border-gray-200/50 px-6 py-3 rounded-2xl shadow-lg flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-[#6C63FF] p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform">
            <GraduationCap size={20} />
          </div>
          <span className="font-black text-[#1E1E2F] tracking-tight text-lg">
            Lit<span className="text-[#6C63FF]">Ace</span>
          </span>
        </Link>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-8">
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

        {/* CTA BUTTON */}
        <Link 
          href="/download" 
          className="bg-[#1E1E2F] text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-all active:scale-95 shadow-md shadow-gray-200"
        >
          <Download size={14} />
          PDF Guide
        </Link>

      </div>
    </nav>
  );
}
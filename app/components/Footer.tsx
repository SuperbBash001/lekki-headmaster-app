"use client";

import Link from 'next/link'; // CRUCIAL: This must be at the top
import { BookOpen, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-16 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="text-[#6C63FF]" size={32} />
            <h3 className="text-2xl font-black text-[#1E1E2F]">
              Lit<span className="text-[#6C63FF]">Ace</span>
            </h3>
          </div>
          <p className="text-gray-500 max-w-sm leading-relaxed mb-6">
            The ultimate companion for JAMB 2026. Master the novel through gamified learning, 
            interactive summaries, and strict CBT simulations.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-[#1E1E2F] mb-6 uppercase text-xs tracking-[0.2em]">Study Tools</h4>
          <ul className="space-y-4 text-sm font-bold text-gray-400">
            <li><Link href="/summary" className="hover:text-[#6C63FF] transition-colors">Chapter Summaries</Link></li>
            <li><Link href="/characters" className="hover:text-[#6C63FF] transition-colors">Character Map</Link></li>
            <li><Link href="/cbt" className="hover:text-[#6C63FF] transition-colors">CBT Practice</Link></li>
            <li><Link href="/themes" className="hover:text-[#6C63FF] transition-colors">Theme</Link></li>
            <li><Link href="/quotes" className="hover:text-[#6C63FF] transition-colors">Who said What (Quotes)</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#1E1E2F] mb-6 uppercase text-xs tracking-[0.2em]">Community</h4>
          <ul className="space-y-4 text-sm font-bold text-gray-400">
            <li className="hover:text-[#6C63FF] cursor-pointer">WhatsApp Group</li>
            <li className="hover:text-[#6C63FF] cursor-pointer">JAMB 2026 Updates</li>
            <li className="text-[#6C63FF] italic">Made for Students</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
          © 2026 Bluesky Technologies • Not an official JAMB publication
        </p>
        <div className="flex gap-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <span className="hover:text-[#1E1E2F] cursor-pointer">Privacy</span>
            <span className="hover:text-[#1E1E2F] cursor-pointer">Terms</span>
        </div>
      </div>
    </footer>
  );
}
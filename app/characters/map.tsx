"use client";

import { User, Heart, Briefcase, AlertCircle, ArrowRightLeft } from 'lucide-react';

export default function RelationshipMap() {
  return (
    <div className="soft-card p-10 bg-white overflow-hidden relative border-dashed border-2 border-gray-200">
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold text-[#1E1E2F]">The Stardom Connection</h3>
        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">Character Hierarchy & Ties</p>
      </div>

      <div className="relative flex flex-col items-center gap-16">
        
        {/* TOP LEVEL: THE BOSS */}
        <div className="flex flex-col items-center group">
          <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center border-2 border-green-200 shadow-sm group-hover:scale-110 transition-transform">
            <Briefcase className="text-green-600" size={32} />
          </div>
          <span className="mt-2 font-black text-[#1E1E2F]">Mrs. Ibidun Gloss</span>
          <span className="text-[10px] uppercase font-bold text-green-600">The Employer</span>
        </div>

        {/* CENTER LEVEL: THE PROTAGONIST */}
        <div className="relative flex items-center justify-center w-full max-w-lg">
          {/* Vertical Line to Boss */}
          <div className="absolute top-[-64px] h-16 w-1 bg-gray-100 left-1/2 -translate-x-1/2"></div>
          
          {/* Left Branch: The Wife */}
          <div className="flex flex-col items-center absolute left-0 group">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center border-2 border-red-100 group-hover:border-red-300 transition-all">
              <Heart className="text-red-400" size={24} />
            </div>
            <span className="mt-2 font-bold text-sm">Seri Adewale</span>
            <div className="flex items-center gap-1 text-[10px] font-black text-red-400 uppercase">
              <ArrowRightLeft size={10} /> Marriage
            </div>
          </div>

          {/* MAIN CHARACTER */}
          <div className="z-10 bg-[#6C63FF] p-6 rounded-3xl shadow-xl shadow-[#6C63FF]/20 text-white flex flex-col items-center">
            <User size={40} />
            <span className="mt-2 font-black text-xl">Bepo Adewale</span>
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">The Headmaster</span>
          </div>

          {/* Right Branch: The Antagonist/Conflict */}
          <div className="flex flex-col items-center absolute right-0 group">
            <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center border-2 border-orange-100 group-hover:border-orange-300 transition-all">
              <AlertCircle className="text-orange-400" size={24} />
            </div>
            <span className="mt-2 font-bold text-sm">Mr. Fafore</span>
            <div className="flex items-center gap-1 text-[10px] font-black text-orange-400 uppercase">
              <ArrowRightLeft size={10} /> Friction
            </div>
          </div>
          
          {/* Connecting Lines (Horizontal) */}
          <div className="absolute h-1 w-full bg-gray-100 -z-0"></div>
        </div>

        {/* BOTTOM LEVEL: THE LEGACY */}
        <div className="flex flex-col items-center mt-4">
           <div className="h-12 w-1 bg-gray-100 mb-4"></div>
           <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
             <p className="text-xs font-bold text-gray-500 uppercase tracking-tighter">Influences</p>
             <p className="text-sm font-black text-[#1E1E2F]">The Stardom Students</p>
           </div>
        </div>

      </div>
    </div>
  );
}
"use client";

import Link from 'next/link';
import Navbar from './components/Navbar';
import { Countdown } from './components/Countdown';
import { StudyTips } from './components/StudyTips';
import { 
  BookOpen, 
  Gamepad2, 
  Timer, 
  Download, 
  Star, 
  ChevronRight, 
  Zap 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] overflow-x-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          
          {/* FIXED Animated Badge: Added wrapping and better spacing */}
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 bg-[#6C63FF]/10 text-[#6C63FF] px-5 py-2.5 rounded-full mb-10 animate-pulse border border-[#6C63FF]/20">
            <div className="flex items-center gap-2">
              <Star size={14} fill="currentColor" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.15em] whitespace-nowrap">
                The #1 JAMB 2026 Companion
              </span>
            </div>
            
            {/* Elegant Separator - hidden on tiny screens */}
            <div className="hidden sm:block w-[1px] h-3 bg-[#6C63FF]/30"></div>
            
            <div className="flex items-center font-mono font-bold text-[10px] md:text-xs min-w-fit">
              <Countdown />
            </div>
          </div>

          {/* Responsive Heading */}
          <h1 className="text-5xl md:text-8xl font-black text-[#1E1E2F] mb-6 tracking-tighter leading-[1.1]">
            Don't just read it.<br />
            <span className="text-[#6C63FF]">Master it.</span>
          </h1>

          <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            The most interactive way to study "The Lekki Headmaster." 
            Summaries, games, and strict CBT practice in one place.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row justify-center gap-4 w-full max-w-md mx-auto md:max-w-none">
            <Link 
              href="/summary" 
              className="bg-[#6C63FF] text-white px-10 py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#6C63FF]/20 hover:scale-105 hover:bg-[#5a52d6] transition-all"
            >
              Start Studying <ChevronRight size={20} />
            </Link>
            <Link 
              href="/games" 
              className="bg-white text-[#1E1E2F] border-2 border-gray-100 hover:border-[#6C63FF] px-10 py-5 rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-2"
            >
              Play Games <Gamepad2 size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* --- STUDY TIPS COMPONENT --- */}
      <div className="px-6 mb-20">
        <StudyTips />
      </div>

      {/* --- BENTO GRID MODULES --- */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Summary Card */}
          <Link href="/summary" className="md:col-span-2 group">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between">
              <div>
                <div className="bg-[#6C63FF] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg shadow-[#6C63FF]/30">
                  <BookOpen size={28} />
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-[#1E1E2F] mb-4">Deep Summaries</h2>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md">
                  Every chapter broken down with themes and character motivations. 
                  Designed specifically for the way JAMB asks questions.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-[#6C63FF] font-black uppercase tracking-widest text-xs">
                Explore Chapters <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* CBT Card */}
          <Link href="/cbt" className="group">
            <div className="bg-[#1E1E2F] p-8 md:p-10 rounded-[2.5rem] text-white h-full flex flex-col hover:bg-[#252538] transition-all shadow-xl">
              <div className="bg-[#FF4D4D] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#FF4D4D]/20">
                <Timer size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black mb-4">Strict CBT</h2>
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                Practice with shuffled mock exams. Random questions every time.
              </p>
              <div className="flex items-center gap-2 text-[#FF4D4D] font-black uppercase tracking-widest text-xs">
                Enter Simulator <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* Arcade Card */}
          <Link href="/games" className="group">
            <div className="bg-[#00C2FF] p-8 md:p-10 rounded-[2.5rem] text-white h-full flex flex-col hover:bg-[#00B4EB] transition-all shadow-xl">
              <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
                <Gamepad2 size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-black mb-4">Study Arcade</h2>
              <p className="text-white/80 leading-relaxed mb-8 flex-grow">
                Japa Choice and Character Match. Gaming your way to an A.
              </p>
              <div className="flex items-center gap-2 text-white font-black uppercase tracking-widest text-xs">
                Go to Arcade <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* PDF Download Card */}
          <Link href="/download" className="md:col-span-2 group">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border-2 border-dashed border-gray-200 h-full flex flex-col md:flex-row items-center gap-8 hover:border-[#6C63FF] transition-all">
              <div className="bg-[#FFD166]/20 p-8 rounded-3xl w-full md:w-auto flex justify-center">
                <Download size={48} className="text-[#D49E15]" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-black text-[#1E1E2F] mb-3">Get the Master PDF</h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  Download the full 2026 Study Kit for offline reading. Includes 150+ extra questions.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-[#D49E15] font-black uppercase tracking-widest text-xs">
                  Unlock Kit — ₦2,000 <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* --- QUICK STATS --- */}
      <section className="bg-white border-y py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          <div>
            <p className="text-4xl md:text-5xl font-black text-[#1E1E2F] mb-2">10k+</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Active Students</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-black text-[#6C63FF] mb-2">95%</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Success Rate</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-black text-[#00C2FF] mb-2">24/7</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Offline Access</p>
          </div>
        </div>
      </section>
    </div>
  );
}
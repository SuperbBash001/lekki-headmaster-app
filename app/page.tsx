"use client";

import Link from 'next/link';
import Navbar from './components/Navbar';
import { Countdown } from './components/Countdown';
import { StudyTips }  from './components/StudyTips';
import Footer from './components/Footer';
import { BookOpen, Gamepad2, Timer, Download, Star, GraduationCap, ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FF]">
      <Navbar />
      {/* HERO SECTION */}
      <section className="pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/10 text-[#6C63FF] px-4 py-2 rounded-full mb-8">
            <Star size={16} fill="currentColor" />
            <span className="text-xs font-black uppercase tracking-widest">The #1 JAMB 2026 Companion</span>
            <Countdown />
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-[#1E1E2F] mb-8 tracking-tighter">
            Don't just read it.<br />
            <span className="text-[#6C63FF]">Master it.</span>
          </h1>
          <p className="text-gray-500 text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            The most interactive way to study "The Lekki Headmaster." 
            Summaries, games, and strict CBT practice in one place.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link href="/summary" className="btn-primary px-10 py-5 rounded-2xl text-lg flex items-center justify-center gap-2">
              Start Studying <ChevronRight size={20} />
            </Link>
            <Link href="/games" className="bg-white text-[#1E1E2F] border-2 border-gray-100 hover:border-[#6C63FF] px-10 py-5 rounded-2xl text-lg font-bold transition-all flex items-center justify-center gap-2">
              Play Games <Gamepad2 size={20} />
            </Link>
          </div>
        </div>
      </section>

      <StudyTips />

      {/* BENTO GRID MODULES */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Summary Card - Big */}
          <Link href="/summary" className="md:col-span-2 group">
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all h-full flex flex-col justify-between">
              <div>
                <div className="bg-[#6C63FF] w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-white">
                  <BookOpen size={28} />
                </div>
                <h2 className="text-4xl font-black text-[#1E1E2F] mb-4">Deep Summaries</h2>
                <p className="text-gray-500 text-lg leading-relaxed max-w-md">
                  Every chapter broken down with themes, symbols, and character motivations. 
                  Designed specifically for the way JAMB asks questions.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-2 text-[#6C63FF] font-black uppercase tracking-widest text-sm">
                Explore Chapters <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* CBT Card */}
          <Link href="/cbt" className="group">
            <div className="bg-[#1E1E2F] p-10 rounded-[3rem] text-white h-full flex flex-col hover:bg-[#252538] transition-all">
              <div className="bg-[#FF4D4D] w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
                <Timer size={28} />
              </div>
              <h2 className="text-3xl font-black mb-4">Strict CBT</h2>
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                Practice with 2-minute shuffled mock exams. Random questions every time.
              </p>
              <div className="flex items-center gap-2 text-[#FF4D4D] font-black uppercase tracking-widest text-sm">
                Enter Simulator <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* Arcade Card */}
          <Link href="/games" className="group">
            <div className="bg-[#00C2FF] p-10 rounded-[3rem] text-white h-full flex flex-col hover:bg-[#00B4EB] transition-all">
              <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-8">
                <Gamepad2 size={28} />
              </div>
              <h2 className="text-3xl font-black mb-4">Study Arcade</h2>
              <p className="text-white/80 leading-relaxed mb-8 flex-grow">
                Japa Choice, Character Match, and Word Search. Gaming your way to an A.
              </p>
              <div className="flex items-center gap-2 text-white font-black uppercase tracking-widest text-sm">
                Go to Arcade <ChevronRight size={16} />
              </div>
            </div>
          </Link>

          {/* PDF Download Card */}
          <Link href="/download" className="md:col-span-2 group">
            <div className="bg-white p-10 rounded-[3rem] border-2 border-dashed border-gray-200 h-full flex flex-col md:flex-row items-center gap-10 hover:border-[#6C63FF] transition-all">
              <div className="bg-[#FFD166]/20 p-8 rounded-[2rem]">
                <Download size={48} className="text-[#D49E15]" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-[#1E1E2F] mb-4">Get the Master PDF</h2>
                <p className="text-gray-500 leading-relaxed mb-6">
                  Download the full 2026 Study Kit for offline reading. Includes the character map and 150+ extra questions.
                </p>
                <div className="flex items-center gap-2 text-[#D49E15] font-black uppercase tracking-widest text-sm">
                  Unlock Kit <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* QUICK STATS */}
      <section className="bg-white border-y py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-16 md:gap-32">
          <div className="text-center">
            <p className="text-5xl font-black text-[#1E1E2F] mb-2">10k+</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Active Students</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-[#6C63FF] mb-2">95%</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Success Rate</p>
          </div>
          <div className="text-center">
            <p className="text-5xl font-black text-[#00C2FF] mb-2">24/7</p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Offline Access</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

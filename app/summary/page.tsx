"use client";

import Link from 'next/link';
import { SUMMARIES } from '@/app/lib/summaries';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';

export default function SummaryListPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-[#1E1E2F] mb-4">Chapter Summaries</h1>
          <p className="text-gray-500">Master every chapter of "The Lekki Headmaster" for JAMB 2026.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUMMARIES.map((chapter) => (
            <Link key={chapter.id} href={`/summary/${chapter.id}`} className="group">
              <div className="soft-card p-8 h-full flex flex-col hover:border-[#6C63FF] transition-all bg-white shadow-sm rounded-3xl">
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-[#6C63FF]/10 text-[#6C63FF] px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                    Chapter {chapter.id}
                  </span>
                  <BookOpen className="text-gray-200 group-hover:text-[#6C63FF] transition-colors" size={24} />
                </div>
                
                <h2 className="text-2xl font-bold text-[#1E1E2F] mb-4 group-hover:text-[#6C63FF] transition-colors">
                  {chapter.title}
                </h2>
                
                <p className="text-gray-500 leading-relaxed line-clamp-3 mb-8 flex-grow">
                  {chapter.content}
                </p>

                <div className="flex items-center gap-2 text-sm font-bold text-[#00C2FF] uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                  Full Breakdown <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
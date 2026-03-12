"use client";

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { SUMMARIES } from '@/app/lib/summaries';
import { ChevronLeft, BookOpen, HelpCircle, Users, Star } from 'lucide-react';

export default function ChapterDetail() {
  const params = useParams();
  // Find the specific chapter based on the ID in the URL
  const chapter = SUMMARIES.find((s) => s.id === parseInt(params.id as string));

  if (!chapter) {
    return <div className="p-20 text-center font-bold">Chapter not found. Check your summaries.ts file!</div>;
  }

  return (
    <div className="min-h-screen bg-[#F8F9FF] pb-20">
      {/* Dynamic Header */}
      <div className="bg-white border-b py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/summary" className="flex items-center gap-2 text-[#6C63FF] font-bold mb-6">
            <ChevronLeft size={20} /> Back to Chapters
          </Link>
          <span className="text-[#6C63FF] font-black uppercase tracking-widest text-sm">Chapter {chapter.id}</span>
          <h1 className="text-4xl md:text-5xl font-black text-[#1E1E2F] mt-2">{chapter.title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-12 space-y-8">
        {/* Full Content Section */}
        <section className="soft-card p-10 bg-white">
          <h2 className="text-2xl font-bold text-[#1E1E2F] mb-6 flex items-center gap-2">
            <BookOpen className="text-[#6C63FF]" /> The Breakdown
          </h2>
          <div className="text-gray-600 text-lg leading-[2] whitespace-pre-line">
            {chapter.content}
          </div>
        </section>

        {/* JAMB Focus Questions Section */}
        <section className="soft-card p-10 bg-white border-l-8 border-[#FFD166]">
          <h2 className="text-2xl font-bold text-[#1E1E2F] mb-8 flex items-center gap-2">
            <HelpCircle className="text-[#FFD166]" /> JAMB Prep Questions
          </h2>
          <div className="grid gap-6">
            {chapter.examQuestions.map((q, idx) => (
              <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="font-bold text-[#1E1E2F] mb-2">Q: {q.q}</p>
                <p className="text-[#6C63FF] font-medium text-sm">Ans: {q.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
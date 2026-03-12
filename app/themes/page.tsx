"use client";

import { Lightbulb, Shield, Star, BookOpen } from 'lucide-react';

const THEMES = [
  { 
    title: "Integrity vs. Corruption", 
    content: "The central conflict of the novel, seen through Bepo's refusal to accept bribes despite his own financial hardship.", 
    icon: <Shield className="text-[#6C63FF]" size={32} /> 
  },
  { 
    title: "The Japa Syndrome", 
    content: "The societal pressure to relocate abroad for better opportunities, represented by Seri's character and Bepo's inner conflict.", 
    icon: <Star className="text-[#FFD166]" size={32} /> 
  },
  { 
    title: "Educational Standards", 
    content: "The decline of quality in Nigerian schools and the struggle of private school owners to maintain excellence.", 
    icon: <BookOpen className="text-[#00C2FF]" size={32} /> 
  }
];

export default function ThemesPage() {
  return (
    <div className="min-h-screen py-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E1E2F] mb-4">Core Themes</h1>
        <p className="text-gray-500">Mastering these concepts is essential for answering essay and objective questions in JAMB.</p>
      </div>

      <div className="space-y-8">
        {THEMES.map((theme) => (
          <div key={theme.title} className="soft-card p-8 flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-gray-50 p-6 rounded-2xl">
              {theme.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#1E1E2F] mb-3">{theme.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{theme.content}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#6C63FF] bg-[#6C63FF]/10 px-3 py-1 rounded-full">
                <Lightbulb size={14} /> Exam Insight: Often appears in Paper 2
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
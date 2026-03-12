"use client";

import { Target, CheckCircle2, AlertCircle } from 'lucide-react';

const LIKELY_QUESTIONS = [
  {
    id: 1,
    question: "What does the 'newsletter incident' reveal about the school's management?",
    answer: "It highlights the tension between maintaining elite branding and the actual competence of the staff, specifically Mr. Fafore.",
    level: "Hard"
  },
  {
    id: 2,
    question: "How does the author use Seri to develop the theme of 'Japa'?",
    answer: "Seri acts as the external catalyst for Bepo's internal conflict, representing the allure and pressure of relocation.",
    level: "Medium"
  }
];

export default function LikelyQuestionsPage() {
  return (
    <div className="min-h-screen py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E1E2F] mb-4">
          JAMB <span className="text-[#6C63FF]">Likely Questions</span>
        </h1>
        <p className="text-gray-500">Predicted topics and questions based on past JAMB Literature patterns for 2026.</p>
      </div>

      <div className="space-y-6">
        {LIKELY_QUESTIONS.map((q) => (
          <div key={q.id} className="soft-card p-8 group">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                Question {q.id}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                q.level === 'Hard' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
              }`}>
                {q.level} Difficulty
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-[#1E1E2F] mb-4 group-hover:text-[#6C63FF] transition-colors">
              {q.question}
            </h3>
            
            <div className="flex items-start gap-3 p-4 bg-[#6C63FF]/5 rounded-2xl border border-[#6C63FF]/10">
              <CheckCircle2 className="text-[#6C63FF] shrink-0 mt-1" size={20} />
              <div>
                <p className="text-sm font-bold text-[#6C63FF] uppercase mb-1">Standard Answer</p>
                <p className="text-gray-600 leading-relaxed font-medium">{q.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
"use client";

import { useState } from 'react';
import { Brain, Target, Clock, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const TIPS = [
  {
    id: 1,
    icon: <Target size={24} />,
    title: "Master the JAMB Format",
    summary: "Don't just memorize; understand how JAMB twists questions.",
    content: "JAMB rarely asks straightforward questions like 'Who is the Headmaster?' They will ask about his underlying motivations or how his actions affect the village. When reading the summaries, always ask yourself: 'How would JAMB turn this sentence into a tricky option A, B, C, or D?'",
    color: "text-[#FF4D4D]",
    bgColor: "bg-[#FF4D4D]/10",
    activeBorder: "border-[#FF4D4D]"
  },
  {
    id: 2,
    icon: <Brain size={24} />,
    title: "Active Recall Over Rereading",
    summary: "Rereading the novel 10 times is a waste of time. Test yourself.",
    content: "Science shows that testing yourself (Active Recall) builds stronger memory than just reading paragraphs. After finishing a chapter summary, immediately jump into the Study Arcade or take a 5-question Quick Sprint CBT. Force your brain to retrieve the information.",
    color: "text-[#6C63FF]",
    bgColor: "bg-[#6C63FF]/10",
    activeBorder: "border-[#6C63FF]"
  },
  {
    id: 3,
    icon: <Clock size={24} />,
    title: "The 45-Second Rule",
    summary: "Time management is the real invisible enemy in the exam hall.",
    content: "In the actual JAMB exam, you have roughly 45 to 50 seconds per question. If a question is taking you more than a minute, guess, flag it, and move on. This is why our strict CBT simulator forces you to practice under extreme time pressure. Train hard, fight easy.",
    color: "text-[#00C2FF]",
    bgColor: "bg-[#00C2FF]/10",
    activeBorder: "border-[#00C2FF]"
  },
  {
    id: 4,
    icon: <BookOpen size={24} />,
    title: "Character Mapping",
    summary: "Connect the dots between characters to predict plot outcomes.",
    content: "Draw a map on a piece of paper. Put the Lekki Headmaster in the middle and draw lines to every other character he interacts with. Write a one-word description of their relationship (e.g., 'Rival', 'Mentor'). JAMB loves testing your knowledge of character relationships.",
    color: "text-[#FFD166]",
    bgColor: "bg-[#FFD166]/20",
    activeBorder: "border-[#D49E15]"
  }
];

export function StudyTips() {
  const [activeTip, setActiveTip] = useState(TIPS[0]);

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-[#1E1E2F] text-white px-4 py-2 rounded-full mb-4">
          <Sparkles size={16} className="text-[#FFD166]" />
          <span className="text-xs font-black uppercase tracking-widest">Secret Sauce</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-[#1E1E2F] mb-4">How to Score 90+ in English</h2>
        <p className="text-gray-500 font-medium max-w-2xl mx-auto">Stop reading blindly. Use these proven strategies to decode the novel and beat the JAMB examiners at their own game.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 lg:gap-10">
        
        {/* LEFT SIDE: The List of Tips */}
        <div className="w-full md:w-5/12 flex flex-col gap-3">
          {TIPS.map((tip) => (
            <button
              key={tip.id}
              onClick={() => setActiveTip(tip)}
              className={`text-left p-5 rounded-3xl border-2 transition-all flex items-start gap-4 ${
                activeTip.id === tip.id 
                  ? `${tip.activeBorder} bg-white shadow-lg scale-[1.02] z-10 relative` 
                  : 'border-transparent bg-gray-50 hover:bg-white hover:border-gray-200 text-gray-500'
              }`}
            >
              <div className={`mt-1 p-3 rounded-2xl ${tip.bgColor} ${tip.color}`}>
                {tip.icon}
              </div>
              <div>
                <h3 className={`text-lg font-black mb-1 ${activeTip.id === tip.id ? 'text-[#1E1E2F]' : ''}`}>
                  {tip.title}
                </h3>
                <p className={`text-sm font-medium ${activeTip.id === tip.id ? 'text-gray-600' : 'text-gray-400 line-clamp-1'}`}>
                  {tip.summary}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* RIGHT SIDE: The Active Content View */}
        <div className="w-full md:w-7/12 flex">
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-12 shadow-xl flex flex-col w-full relative overflow-hidden">
            {/* Decorative background element */}
            <div className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-20 transition-colors duration-500 ${activeTip.bgColor}`}></div>
            
            <div className="relative z-10 flex-grow">
              <div className={`inline-flex p-4 rounded-3xl mb-8 ${activeTip.bgColor} ${activeTip.color}`}>
                {activeTip.icon}
              </div>
              <h3 className="text-2xl md:text-4xl font-black text-[#1E1E2F] mb-6 leading-tight">
                {activeTip.title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {activeTip.content}
              </p>
            </div>

            <div className="relative z-10 mt-auto pt-8 border-t border-gray-100">
              <Link 
                href="/cbt" 
                className={`inline-flex items-center gap-2 font-black uppercase tracking-widest text-sm transition-colors hover:opacity-70 ${activeTip.color}`}
              >
                Apply this in the Simulator <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
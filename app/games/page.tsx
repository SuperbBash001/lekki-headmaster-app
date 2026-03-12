"use client";

import Link from 'next/link';
import { Play, Users, Search, Trophy, Gamepad2, Sparkles } from 'lucide-react';

const GAME_CARDS = [
  {
    title: "The Japa Choice",
    description: "Play as Bepo Adewale. Can you maintain your integrity against the pressure of relocation and bribery?",
    icon: <Play className="text-white" fill="currentColor" size={24} />,
    color: "bg-[#6C63FF]",
    link: "/games/japa",
    tag: "Story Based"
  },
  {
    title: "Character Match",
    description: "How well do you know the staff and parents? Match traits to characters in this fast-paced drill.",
    icon: <Users className="text-white" size={24} />,
    color: "bg-[#00C2FF]",
    link: "/games/match",
    tag: "Memory"
  },
  {
    title: "Literary Word Search",
    description: "Find hidden literary devices like Satire, Irony, and Imagery hidden in the grid.",
    icon: <Search className="text-white" size={24} />,
    color: "bg-[#FFD166]",
    link: "/games/word-search",
    tag: "Brain Teaser"
  }
];

export default function GamesArcade() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <Gamepad2 className="text-[#6C63FF]" size={32} />
              <span className="font-black uppercase tracking-widest text-sm text-gray-400">The Arcade</span>
            </div>
            <h1 className="text-5xl font-black text-[#1E1E2F] mb-4">Learn Through <span className="text-[#6C63FF]">Play</span></h1>
            <p className="text-gray-500 text-lg">Statistically, students who play these games twice a week score 15% higher in JAMB Literature sections.</p>
          </div>
          
          <div className="bg-white p-4 rounded-3xl shadow-sm border flex items-center gap-4">
            <div className="bg-[#FFD166]/20 p-3 rounded-2xl">
              <Trophy className="text-[#D49E15]" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Your Points</p>
              <p className="text-xl font-black text-[#1E1E2F]">1,240 XP</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GAME_CARDS.map((game, i) => (
            <div key={i} className="soft-card bg-white p-8 flex flex-col group hover:-translate-y-3 transition-all duration-300">
              <div className={`${game.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-inherit/20`}>
                {game.icon}
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#6C63FF] mb-2">{game.tag}</span>
              <h2 className="text-2xl font-bold text-[#1E1E2F] mb-4">{game.title}</h2>
              <p className="text-gray-500 mb-8 flex-grow leading-relaxed">
                {game.description}
              </p>
              <Link href={game.link} className="btn-primary w-full py-4 rounded-2xl flex justify-center gap-2 group-hover:gap-4 transition-all">
                Play Now <Sparkles size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
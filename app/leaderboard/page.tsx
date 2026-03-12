"use client";

import { useEffect, useState } from 'react';
import { Trophy, Star } from 'lucide-react';

const TOP_PLAYERS = [
  { name: "Olawale J.", score: 4850, badge: "Headmaster" },
  { name: "Chidi K.", score: 4200, badge: "Prefect" },
  { name: "Aisha M.", score: 3900, badge: "Student" },
];

export default function Leaderboard() {
  const [userXP, setUserXP] = useState(0);

  // Read the user's score from the browser when the page loads
  useEffect(() => {
    const savedXP = localStorage.getItem('userXP');
    if (savedXP) {
      setUserXP(parseInt(savedXP));
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="bg-[#FFD166] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-[#FFD166]/20">
            <Trophy size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-black text-[#1E1E2F]">Hall of Fame</h1>
          <p className="text-gray-500">Top performers from the 2026 JAMB cohort.</p>
        </div>

        {/* YOUR LIVE SCORE (NEW) */}
        <div className="soft-card p-6 bg-gradient-to-r from-[#6C63FF] to-[#00C2FF] text-white mb-8 shadow-xl shadow-blue-200/50">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black uppercase opacity-80 tracking-widest">Your Current Progress</p>
              <h3 className="text-2xl font-black">You: {userXP} XP</h3>
            </div>
            <Star className="text-[#FFD166]" fill="#FFD166" size={32} />
          </div>
        </div>

        {/* FAKE LEADERBOARD FOR DESIGN */}
        <div className="space-y-4">
          {TOP_PLAYERS.map((player, i) => (
            <div key={i} className="soft-card p-6 bg-white flex items-center justify-between border-l-8 border-[#6C63FF]">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-black text-gray-200">#0{i+1}</span>
                <div>
                  <h3 className="font-bold text-[#1E1E2F]">{player.name}</h3>
                  <span className="text-[10px] font-black uppercase text-[#6C63FF] bg-[#6C63FF]/10 px-2 py-1 rounded">
                    {player.badge}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-xl text-[#1E1E2F]">{player.score}</p>
                <p className="text-xs text-gray-400 font-bold uppercase">XP Earned</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
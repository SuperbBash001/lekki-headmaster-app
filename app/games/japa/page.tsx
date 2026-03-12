"use client";

import { useState } from 'react';
import { Shield, Heart, Plane, AlertTriangle, RefreshCcw, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { saveGameScore } from '@/app/lib/gameLogic'; // We import our new logic here

const SCENARIOS = [
  {
    id: 1,
    text: "Chief Omotola offers you a brand new split-unit AC for your office. In exchange, he wants his son's 'D' in English changed to an 'A'. What do you do?",
    options: [
      { text: "Accept it. The office is too hot anyway.", integrity: -50, stress: -10, feedback: "You've traded the Stardom Standard for comfort. The staff is whispering." },
      { text: "Refuse politely. Standards are standards.", integrity: +20, stress: +10, feedback: "Chief is furious, but your conscience is clear. The Stardom Standard holds." }
    ]
  },
  {
    id: 2,
    text: "Seri is on a video call. She's crying. 'Bepo, the dependent visa deadline is next week. If you don't sign, I'm coming back or we're done.'",
    options: [
      { text: "Sign the papers. Family comes first.", integrity: -10, stress: -40, feedback: "Seri is happy, but you feel like you're abandoning your students." },
      { text: "Tell her you need more time. The school needs you.", integrity: +10, stress: +50, feedback: "The call ends in silence. The weight of your duty feels heavy." }
    ]
  },
  {
    id: 3,
    text: "The Newsletter has been printed with a massive typo in the headline. Mr. Fafore, the MD's favorite, says 'It’s just a small mistake, don't report it.'",
    options: [
      { text: "Report it to Mrs. Gloss. Excellence is non-negotiable.", integrity: +30, stress: +20, feedback: "Mrs. Gloss is stressed, and Fafore hates you now, but the error is fixed." },
      { text: "Let it slide. You don't want to make enemies on the staff.", integrity: -30, stress: -20, feedback: "Parents notice the error. Stardom Schools' reputation takes a hit." }
    ]
  },
  {
    id: 4,
    text: "A teacher is caught taking 'extra lesson' fees directly from parents without school approval. They plead that their salary isn't enough to buy fuel.",
    options: [
      { text: "Issue a formal warning. Rules are rules.", integrity: +20, stress: +15, feedback: "The teacher stays, but the atmosphere in the staff room is icy." },
      { text: "Look the other way. You know the economy is hard.", integrity: -40, stress: -10, feedback: "Other teachers start doing the same. Discipline is collapsing." }
    ]
  },
  {
    id: 5,
    text: "Mrs. Gloss asks you to 'soften' the disciplinary report for a board member's daughter who was caught bullying. 'We need their investment, Bepo.'",
    options: [
      { text: "Follow her orders. She's the boss.", integrity: -60, stress: -30, feedback: "The victim's parents withdraw their child. You feel like a hypocrite." },
      { text: "Insist on the full report. Bullying is bullying.", integrity: +40, stress: +40, feedback: "Investment is delayed, and your job security is now at risk." }
    ]
  }
];

export default function JapaGame() {
  const [step, setStep] = useState(0);
  const [integrity, setIntegrity] = useState(100);
  const [stress, setStress] = useState(20);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleChoice = (integrityChange: number = 0, stressChange: number = 0, msg: string = "") => {
    const newIntegrity = Math.max(0, integrity + integrityChange);
    setIntegrity(newIntegrity);
    setStress(prev => Math.min(100, prev + stressChange));
    setFeedback(msg);
    
    if (step < SCENARIOS.length - 1) {
      setStep(step + 1);
    } else {
      // GAME OVER: Save their score based on final integrity
      const finalPoints = newIntegrity * 10;
      saveGameScore(finalPoints);
      setGameOver(true);
    }
  };

  const resetGame = () => {
    setStep(0);
    setIntegrity(100);
    setStress(20);
    setGameOver(false);
    setFeedback("");
  };

  return (
    <div className="min-h-screen bg-[#1E1E2F] text-white py-20 px-6 flex flex-col items-center">
      <div className="max-w-2xl w-full">
        {/* STATS BAR */}
        <div className="flex justify-between mb-12 bg-white/5 p-6 rounded-3xl border border-white/10">
          <div className="flex items-center gap-3">
            <Shield className="text-[#6C63FF]" />
            <div>
              <p className="text-[10px] uppercase font-black opacity-50">Integrity</p>
              <p className="font-bold text-xl">{integrity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-[#FFD166]" />
            <div>
              <p className="text-[10px] uppercase font-black opacity-50">Stress</p>
              <p className="font-bold text-xl">{stress}%</p>
            </div>
          </div>
        </div>

        {!gameOver ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white/10 p-10 rounded-[2rem] border border-white/20 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-[#6C63FF]"></div>
               <p className="text-2xl font-medium leading-relaxed italic">
                 "{SCENARIOS[step].text}"
               </p>
            </div>

            {feedback && (
              <div className="p-4 bg-[#6C63FF]/20 border border-[#6C63FF]/40 rounded-xl text-sm text-center text-[#8B85FF]">
                {feedback}
              </div>
            )}

            <div className="grid gap-4">
              {SCENARIOS[step].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleChoice(opt.integrity ?? 0, opt.stress ?? 0, opt.feedback ?? "")}
                  className="w-full p-6 rounded-2xl bg-white text-[#1E1E2F] font-bold text-left hover:bg-[#6C63FF] hover:text-white transition-all group flex justify-between items-center"
                >
                  {opt.text}
                  <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in zoom-in duration-500">
            <h2 className="text-5xl font-black">Game Over</h2>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <p className="text-lg mb-4">Your Final Integrity Score: <span className="text-[#6C63FF] font-black">{integrity}%</span></p>
              <div className="text-gray-400 font-medium">
                {integrity >= 80 && "🎖️ THE TRUE HEADMASTER: You stayed true to the Stardom Standard despite the pressure!"}
                {integrity < 80 && integrity >= 50 && "⚖️ THE COMPROMISER: You tried to keep everyone happy, but in Lekki, you can't please both the corrupt and the principled."}
                {integrity < 50 && "⚠️ REPUTATION COLLAPSED: You prioritized comfort and 'Japa' over duty. In the JAMB exam, remember Bepo chose the harder path!"}
              </div>
              <p className="mt-6 text-[#FFD166] font-bold">+{integrity * 10} XP Added to Leaderboard!</p>
            </div>
            <button onClick={resetGame} className="btn-primary w-full py-5 rounded-2xl flex items-center justify-center gap-2">
              <RefreshCcw size={20} /> Play Again
            </button>
            <Link href="/games" className="block text-gray-500 font-bold hover:text-white transition">
              Back to Arcade
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
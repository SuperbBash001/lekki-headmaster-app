"use client";

import { useState, useEffect } from 'react';
import { Clock, CheckCircle, ChevronRight, ChevronLeft, Zap, PlayCircle, Share2, RefreshCcw, LayoutGrid, Target, Rocket } from 'lucide-react';
import Link from 'next/link';
import { saveGameScore } from '../lib/gameLogic';
import { QUESTION_BANK } from '../lib/questions'; 

// Fisher-Yates Shuffle
function shuffleArray(array: any[]) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function CBTSimulator() {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]); 
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  
  // New State for Mode Selection
  const [examConfig, setExamConfig] = useState({ count: 5, time: 60, label: 'Quick Sprint' });
  const [modeSelected, setModeSelected] = useState(false);

  const [showAd, setShowAd] = useState(false);
  const [adTimeLeft, setAdTimeLeft] = useState(5);

  const startExam = () => {
    // 1. Shuffle the entire bank first
    const shuffledBank = shuffleArray(QUESTION_BANK);
    
    // 2. Take the number of questions needed and shuffle THEIR options too
    const finalQuestions = shuffledBank.slice(0, examConfig.count).map(q => ({
      ...q,
      options: shuffleArray(q.options) // This mixes A, B, C, D so "A" isn't always right
    }));
    
    setQuestions(finalQuestions); 
    setTimeLeft(examConfig.time);
    setStarted(true);
    setIsSubmitted(false);
    setShowAd(false);
    setCurrentQ(0);
    setSelectedAnswers({});
  };
  // ... (Timers and Handlers stay the same as previous version)
  useEffect(() => {
    if (started && !isSubmitted && !showAd && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isSubmitted && started) {
      triggerAdSequence();
    }
  }, [started, timeLeft, isSubmitted, showAd]);

  useEffect(() => {
    if (showAd && adTimeLeft > 0) {
      const timer = setInterval(() => setAdTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (showAd && adTimeLeft === 0) {
      finishAdAndShowResults();
    }
  }, [showAd, adTimeLeft]);

  const handleSelect = (option: string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQ]: option });
  };

  const triggerAdSequence = () => {
    setShowAd(true);
    setAdTimeLeft(5);
  };

  const finishAdAndShowResults = () => {
    let newScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) newScore += 1;
    });
    setScore(newScore);
    setShowAd(false);
    setIsSubmitted(true);
    saveGameScore(newScore * 100);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleShare = () => {
    const text = `I just scored ${score}/${questions.length} on the LitAce Mock Exam (${examConfig.label} Mode)! 🎯 Can you beat me? Try it: https://litace.vercel.app`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // --- SCREEN: AD ---
  if (showAd) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#0F172A] fixed inset-0 z-50">
         <PlayCircle size={60} className="text-white/20 mb-4 animate-pulse" />
         <p className="text-white font-bold">Generating Score Sheet...</p>
         <div className="mt-4 text-xs text-white/40">Results in {adTimeLeft}s</div>
      </div>
    );
  }

  // --- SCREEN 1: NEW MODE SELECTION ---
  if (!modeSelected) {
    const modes = [
      { count: 5, time: 60, label: 'Quick Sprint', desc: '5 Qs • 1 Min', icon: <Zap size={24}/>, color: 'border-yellow-400 text-yellow-600 bg-yellow-50' },
      { count: 10, time: 120, label: 'Standard Study', desc: '10 Qs • 2 Mins', icon: <Target size={24}/>, color: 'border-[#6C63FF] text-[#6C63FF] bg-[#6C63FF]/5' },
      { count: 20, time: 240, label: 'JAMB Standard', desc: '20 Qs • 4 Mins', icon: <Rocket size={24}/>, color: 'border-red-400 text-red-600 bg-red-50' },
    ];

    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6">
        <h1 className="text-3xl font-black text-[#1E1E2F] mb-2">Choose Your Mode</h1>
        <p className="text-gray-400 mb-10 font-bold uppercase tracking-widest text-xs text-center">How many questions can you handle?</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          {modes.map((m) => (
            <button 
              key={m.label}
              onClick={() => { setExamConfig(m); setModeSelected(true); }}
              className={`p-8 rounded-[2.5rem] border-4 flex flex-col items-center text-center transition-all hover:scale-105 active:scale-95 ${m.color}`}
            >
              <div className="mb-4">{m.icon}</div>
              <h3 className="text-xl font-black mb-1">{m.label}</h3>
              <p className="opacity-70 font-bold text-sm">{m.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- SCREEN 2: FINAL CONFIRMATION ---
  if (modeSelected && !started) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-xl w-full bg-white border border-gray-100 p-8 md:p-12 rounded-[2.5rem] text-center shadow-xl">
          <h2 className="text-2xl font-black text-[#1E1E2F] mb-4 uppercase tracking-tighter">Ready for {examConfig.label}?</h2>
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left space-y-3">
            <p className="text-sm font-bold text-gray-500 flex items-center gap-2"><CheckCircle size={16} className="text-green-500"/> {examConfig.count} Random Questions</p>
            <p className="text-sm font-bold text-gray-500 flex items-center gap-2"><CheckCircle size={16} className="text-green-500"/> {formatTime(examConfig.time)} Time Limit</p>
            <p className="text-sm font-bold text-gray-500 flex items-center gap-2"><CheckCircle size={16} className="text-green-500"/> Shuffled from 80+ Bank</p>
          </div>
          <div className="flex flex-col gap-3">
            <button onClick={startExam} className="w-full bg-[#1E1E2F] text-white font-black py-5 rounded-2xl text-lg shadow-xl">Start Exam Now</button>
            <button onClick={() => setModeSelected(false)} className="text-gray-400 font-bold text-sm py-2">Change Mode</button>
          </div>
        </div>
      </div>
    );
  }

  // --- SCREEN 3: RESULTS ---
  if (isSubmitted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-3xl mx-auto py-12 px-6">
        <div className={`p-10 rounded-[3rem] text-center text-white mb-8 shadow-2xl ${percentage >= 50 ? 'bg-[#00BFA5]' : 'bg-[#FF4D4D]'}`}>
          <h2 className="text-4xl font-black mb-2">{percentage >= 50 ? 'Passed!' : 'Try Again!'}</h2>
          <p className="text-xl font-bold opacity-80 mb-6">{examConfig.label} Mode Complete</p>
          <div className="text-5xl font-black">{score} / {questions.length}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <button onClick={() => { setModeSelected(false); setStarted(false); }} className="bg-white border-2 border-gray-100 text-[#1E1E2F] font-black py-5 rounded-2xl flex items-center justify-center gap-2">
            <RefreshCcw size={18} /> New Session
          </button>
          <button onClick={handleShare} className="bg-[#25D366] text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 shadow-lg">
            <Share2 size={18} /> Share Status
          </button>
        </div>
        
        {/* REVIEW SECTION */}
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
              <p className="font-bold text-[#1E1E2F] mb-4">{i + 1}. {q.question}</p>
              <p className={`text-sm font-bold mb-2 ${selectedAnswers[i] === q.answer ? 'text-green-600' : 'text-red-600'}`}>Your Answer: {selectedAnswers[i] || "Skipped"}</p>
              {selectedAnswers[i] !== q.answer && <p className="text-sm font-bold text-gray-500 mb-4">Correct: {q.answer}</p>}
              <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-500 border-l-4 border-[#6C63FF]">{q.explanation}</div>
            </div>
          ))}
        </div>
        <Link href="/" className="block text-center mt-12 font-black text-gray-300 uppercase tracking-widest text-xs">Home</Link>
      </div>
    );
  }

  // --- SCREEN 4: THE ACTUAL TEST ---
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8 sticky top-4 z-40 bg-white/80 backdrop-blur p-4 rounded-2xl border border-gray-100">
          <div className={`px-4 py-2 rounded-xl font-black text-sm flex items-center gap-2 ${timeLeft < 30 ? 'bg-red-500 text-white animate-pulse' : 'bg-[#1E1E2F] text-white'}`}>
              <Clock size={16} /> {formatTime(timeLeft)}
          </div>
          <div className="text-xs font-black text-gray-400 uppercase tracking-widest">
            {examConfig.label} Mode • {currentQ + 1}/{questions.length}
          </div>
      </div>

      <div className="bg-white p-8 md:p-14 rounded-[3rem] shadow-sm border border-gray-100 mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-[#1E1E2F] mb-10 leading-relaxed">{questions[currentQ]?.question}</h2>
        <div className="grid gap-3">
          {questions[currentQ]?.options.map((opt: string, i: number) => (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-bold ${selectedAnswers[currentQ] === opt ? 'border-[#6C63FF] bg-[#6C63FF]/5 text-[#6C63FF]' : 'border-gray-50 text-gray-500 bg-gray-50/50'}`}
            >
              <span className="mr-3 opacity-30">{String.fromCharCode(65 + i)}</span> {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button disabled={currentQ === 0} onClick={() => setCurrentQ(prev => prev - 1)} className="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 disabled:opacity-20"><ChevronLeft/></button>
        {currentQ < questions.length - 1 ? (
          <button onClick={() => setCurrentQ(prev => prev + 1)} className="flex-grow bg-[#1E1E2F] text-white rounded-2xl font-black text-lg">Next Question</button>
        ) : (
          <button onClick={triggerAdSequence} className="flex-grow bg-green-500 text-white rounded-2xl font-black text-lg shadow-lg">Grade My Exam</button>
        )}
      </div>
    </div>
  );
}
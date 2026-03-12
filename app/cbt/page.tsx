"use client";

import { useState, useEffect } from 'react';
import { Clock, AlertCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Flag, Zap } from 'lucide-react';
import Link from 'next/link';
import { saveGameScore } from '../lib/gameLogic'; // Adjust path if lib is in app/lib
import { QUESTION_BANK } from '../lib/questions'; // Adjust path if lib is in app/lib

const EXAM_TIME = 120; // 2 Minutes

export default function CBTSimulator() {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]); 
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // 1. START & SHUFFLE
  const startExam = () => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 5)); // Pick 5 random
    setStarted(true);
  };

  // 2. TIMER LOGIC
  useEffect(() => {
    if (started && !isSubmitted && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isSubmitted && started) {
      handleSubmit();
    }
  }, [started, timeLeft, isSubmitted]);

  const handleSelect = (option: string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQ]: option });
  };

  const handleSubmit = () => {
    let newScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) newScore += 1;
    });
    setScore(newScore);
    setIsSubmitted(true);
    saveGameScore(newScore * 100);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // --- SCREEN 1: START ---
  if (!started) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-xl w-full bg-white border border-gray-100 p-10 rounded-[2.5rem] text-center shadow-xl">
          <div className="bg-[#6C63FF] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-[#6C63FF]/30">
            <Zap size={40} fill="white" />
          </div>
          <h1 className="text-3xl font-black text-[#1E1E2F] mb-2 tracking-tight">STRICT MODE</h1>
          <p className="text-gray-400 mb-8 font-medium">5 Random Questions | 120 Seconds | Double XP</p>
          <button onClick={startExam} className="w-full bg-[#6C63FF] hover:bg-[#5a52d6] text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-[#6C63FF]/20 active:scale-95">
            Begin Shuffled Test
          </button>
        </div>
      </div>
    );
  }

  // --- SCREEN 2: RESULTS ---
  if (isSubmitted) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="max-w-3xl mx-auto py-12 px-6">
        <div className={`p-10 rounded-[3rem] text-center text-white mb-10 ${percentage >= 50 ? 'bg-green-500' : 'bg-red-500'}`}>
          <h2 className="text-4xl font-black mb-2">{percentage >= 50 ? 'Passed!' : 'Try Again'}</h2>
          <p className="text-xl opacity-90">You scored {score} / {questions.length}</p>
        </div>
        
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100">
              <p className="font-bold text-[#1E1E2F] mb-2">{i + 1}. {q.question}</p>
              <p className={`text-sm font-bold ${selectedAnswers[i] === q.answer ? 'text-green-600' : 'text-red-500'}`}>
                Your Answer: {selectedAnswers[i] || "Skipped"}
              </p>
              {selectedAnswers[i] !== q.answer && <p className="text-sm text-gray-400 mt-1">Correct: {q.answer}</p>}
            </div>
          ))}
        </div>
        <Link href="/" className="block text-center mt-10 font-bold text-[#6C63FF]">Return Home</Link>
      </div>
    );
  }

  // --- SCREEN 3: ACTIVE EXAM (The part that was missing!) ---
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl border border-gray-100">
        <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl font-black flex items-center gap-2 ${timeLeft < 30 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-700'}`}>
                <Clock size={18} /> {formatTime(timeLeft)}
            </div>
            <span className="text-sm font-bold text-gray-400">Question {currentQ + 1} of 5</span>
        </div>
        <button onClick={handleSubmit} className="text-sm font-black text-red-500 uppercase tracking-widest hover:underline">
            End Exam
        </button>
      </div>

      {/* Question Card */}
      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold text-[#1E1E2F] mb-10 leading-snug">
          {questions[currentQ]?.question}
        </h2>

        <div className="grid gap-4">
          {questions[currentQ]?.options.map((opt: string, i: number) => (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-bold ${
                selectedAnswers[currentQ] === opt 
                ? 'border-[#6C63FF] bg-[#6C63FF]/5 text-[#6C63FF]' 
                : 'border-gray-50 hover:border-gray-200 text-gray-600'
              }`}
            >
              <span className="mr-4 text-gray-300">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button 
          disabled={currentQ === 0}
          onClick={() => setCurrentQ(prev => prev - 1)}
          className="p-4 rounded-full bg-white border border-gray-100 text-gray-400 disabled:opacity-30"
        >
          <ChevronLeft />
        </button>
        
        {currentQ < 4 ? (
          <button 
            onClick={() => setCurrentQ(prev => prev + 1)}
            className="bg-[#1E1E2F] text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-lg"
          >
            Next Question <ChevronRight size={18} />
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            className="bg-green-500 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-green-200"
          >
            Finish & Grade
          </button>
        )}
      </div>
    </div>
  );
}
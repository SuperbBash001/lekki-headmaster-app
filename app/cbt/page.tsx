"use client";

import { useState, useEffect } from 'react';
import { Clock, AlertCircle, CheckCircle, XCircle, ChevronRight, ChevronLeft, Zap, PlayCircle, Share2, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { saveGameScore } from '../lib/gameLogic';
import { QUESTION_BANK } from '../lib/questions'; 

const EXAM_TIME = 120; // STRICT: 2 Minutes for the test

export default function CBTSimulator() {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]); 
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  
  // AD STATES
  const [showAd, setShowAd] = useState(false);
  const [adTimeLeft, setAdTimeLeft] = useState(5); // 5 second unskippable ad

  const startExam = () => {
    const shuffled = [...QUESTION_BANK].sort(() => 0.5 - Math.random());
    setQuestions(shuffled.slice(0, 5)); 
    setStarted(true);
    setIsSubmitted(false);
    setShowAd(false);
    setTimeLeft(EXAM_TIME);
    setCurrentQ(0);
    setSelectedAnswers({});
  };

  // EXAM TIMER
  useEffect(() => {
    if (started && !isSubmitted && !showAd && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isSubmitted && started) {
      triggerAdSequence();
    }
  }, [started, timeLeft, isSubmitted, showAd]);

  // AD TIMER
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
    setAdTimeLeft(5); // Reset Ad timer to 5 seconds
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
    const text = `I just scored ${score}/${questions.length} on the Lekki Headmaster JAMB 2026 Mock Exam! Can you beat my score? Try it here: https://yourdomain.com`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // --- SCREEN 1: AD INTERSTITIAL ---
  if (showAd) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 bg-[#0F172A]">
        <div className="w-full max-w-2xl aspect-video bg-black rounded-3xl relative overflow-hidden flex items-center justify-center border border-white/10 shadow-2xl">
          {/* REPLACE THIS DIV WITH YOUR ACTUAL VIDEO AD SCRIPT/IFRAME LATER */}
          <PlayCircle size={60} className="text-white/20 absolute" />
          <p className="text-white/50 font-bold tracking-widest uppercase z-10">Advertisement</p>
          
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full text-xs font-bold">
            Results in {adTimeLeft}s
          </div>
        </div>
        <p className="text-gray-400 mt-8 font-medium animate-pulse">Calculating your JAMB score...</p>
      </div>
    );
  }

  // --- SCREEN 2: START ---
  if (!started) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-xl w-full bg-white border border-gray-100 p-10 rounded-[2.5rem] text-center shadow-xl">
          <div className="bg-[#6C63FF] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-[#6C63FF]/30">
            <Zap size={40} fill="white" />
          </div>
          <h1 className="text-3xl font-black text-[#1E1E2F] mb-2 tracking-tight">STRICT EXAM MODE</h1>
          <p className="text-gray-400 mb-8 font-medium">Randomized Questions | 120 Seconds | No Pausing</p>
          <button onClick={startExam} className="w-full bg-[#6C63FF] hover:bg-[#5a52d6] text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-[#6C63FF]/20 active:scale-95">
            Start Mock Exam
          </button>
        </div>
      </div>
    );
  }

  // --- SCREEN 3: RESULTS ---
  if (isSubmitted) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="max-w-3xl mx-auto py-12 px-6">
        <div className={`p-10 rounded-[3rem] text-center text-white mb-8 shadow-xl ${percentage >= 50 ? 'bg-gradient-to-br from-green-400 to-green-600' : 'bg-gradient-to-br from-red-400 to-red-600'}`}>
          <h2 className="text-5xl font-black mb-4">{percentage >= 50 ? 'Exam Passed!' : 'Needs Work'}</h2>
          <p className="text-2xl font-bold opacity-90 mb-2">You scored {score} out of {questions.length}</p>
          <p className="text-sm opacity-80 uppercase tracking-widest font-black">Score: {percentage}%</p>
        </div>

        {/* Action Buttons: Retry & WhatsApp Share */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <button onClick={startExam} className="bg-white border-2 border-gray-100 hover:border-[#6C63FF] text-[#1E1E2F] font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all">
            <RefreshCcw size={18} /> Retry Exam
          </button>
          <button onClick={handleShare} className="bg-[#25D366] hover:bg-[#1EBE5D] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25D366]/30">
            <Share2 size={18} /> Share Status
          </button>
        </div>
        
        <h3 className="text-xl font-black text-[#1E1E2F] mb-6">Review Explanations</h3>
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <p className="font-bold text-[#1E1E2F] mb-4 text-lg">{i + 1}. {q.question}</p>
              <div className="flex flex-col gap-2 mb-4">
                <p className={`text-sm font-bold px-4 py-2 rounded-xl inline-block ${selectedAnswers[i] === q.answer ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  Your Answer: {selectedAnswers[i] || "Skipped"}
                </p>
                {selectedAnswers[i] !== q.answer && (
                  <p className="text-sm font-bold px-4 py-2 rounded-xl bg-gray-50 text-gray-600 inline-block">
                    Correct: {q.answer}
                  </p>
                )}
              </div>
              <div className="bg-[#F8F9FF] p-4 rounded-2xl text-sm text-gray-500 italic">
                <span className="font-bold text-[#6C63FF] not-italic">JAMB Note:</span> {q.explanation}
              </div>
            </div>
          ))}
        </div>
        <Link href="/" className="block text-center mt-10 font-bold text-gray-400 hover:text-[#6C63FF] uppercase tracking-widest text-xs">Return Home</Link>
      </div>
    );
  }

  // --- SCREEN 4: ACTIVE EXAM ---
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl font-black flex items-center gap-2 ${timeLeft < 30 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-[#F8F9FF] text-[#1E1E2F]'}`}>
                <Clock size={18} /> {formatTime(timeLeft)}
            </div>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Q {currentQ + 1} of 5</span>
        </div>
        <button onClick={triggerAdSequence} className="text-xs font-black text-red-500 uppercase tracking-widest hover:underline bg-red-50 px-4 py-2 rounded-xl">
            Submit Early
        </button>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold text-[#1E1E2F] mb-10 leading-relaxed">
          {questions[currentQ]?.question}
        </h2>

        <div className="grid gap-4">
          {questions[currentQ]?.options.map((opt: string, i: number) => (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-bold text-lg ${
                selectedAnswers[currentQ] === opt 
                ? 'border-[#6C63FF] bg-[#6C63FF]/5 text-[#6C63FF]' 
                : 'border-gray-50 hover:border-gray-200 text-gray-600'
              }`}
            >
              <span className="mr-4 text-gray-300 font-black">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button 
          disabled={currentQ === 0}
          onClick={() => setCurrentQ(prev => prev - 1)}
          className="p-4 rounded-full bg-white border border-gray-100 text-gray-400 disabled:opacity-30 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft />
        </button>
        
        {currentQ < 4 ? (
          <button 
            onClick={() => setCurrentQ(prev => prev + 1)}
            className="bg-[#1E1E2F] text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-lg hover:bg-black transition-all"
          >
            Next Question <ChevronRight size={18} />
          </button>
        ) : (
          <button 
            onClick={triggerAdSequence}
            className="bg-green-500 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-green-200 hover:bg-green-600 transition-all"
          >
            Grade Exam <CheckCircle size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
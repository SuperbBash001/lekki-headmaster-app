"use client";
import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export  function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0 });

  useEffect(() => {
    const target = new Date("2026-04-18T08:00:00").getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;
      
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#1E1E2F] py-3 px-6 rounded-2xl flex items-center gap-6 shadow-2xl border border-white/10">
      <div className="bg-[#6C63FF] p-2 rounded-lg animate-pulse">
        <Clock className="text-white" size={20} />
      </div>
      <div className="flex gap-4">
        <div className="text-center">
          <p className="text-white text-xl font-black">{timeLeft.days}</p>
          <p className="text-[8px] text-gray-400 uppercase font-bold tracking-widest">Days</p>
        </div>
        <div className="text-white text-xl font-black">:</div>
        <div className="text-center">
          <p className="text-white text-xl font-black">{timeLeft.hours}</p>
          <p className="text-[8px] text-gray-400 uppercase font-bold tracking-widest">Hrs</p>
        </div>
        <div className="text-center">
          <p className="text-[#6C63FF] text-xl font-black">UTME 2026</p>
          <p className="text-[8px] text-gray-400 uppercase font-bold tracking-widest">Countdown</p>
        </div>
      </div>
    </div>
  );
}
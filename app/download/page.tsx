"use client";

import { FileText, Download, CheckCircle2, Lock, Star, Link } from 'lucide-react';

const PDF_FEATURES = [
  "All 20 Chapter Summaries",
  "Full Character Analysis Table",
  "150+ Solved CBT Questions",
  "Themes & Literary Devices Glossary",
  "Print-ready Mobile Friendly Layout"
];

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <div className="relative">
            <div className="bg-[#6C63FF] rounded-[3rem] p-12 text-white shadow-2xl relative z-10 overflow-hidden">
               <div className="absolute top-[-10%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
               <FileText size={80} className="mb-8 opacity-50" />
               <h2 className="text-4xl font-black mb-4">The Complete Master Guide</h2>
               <p className="text-white/80 mb-8 font-medium">JAMB 2026 Special Edition</p>
               
               <div className="space-y-4">
                 {PDF_FEATURES.map((f, i) => (
                   <div key={i} className="flex items-center gap-3">
                     <CheckCircle2 size={18} className="text-[#00C2FF]" />
                     <span className="text-sm font-bold">{f}</span>
                   </div>
                 ))}
               </div>
            </div>
            {/* Shadow decoration */}
            <div className="absolute bottom-[-20px] left-[5%] w-[90%] h-20 bg-[#6C63FF]/20 blur-2xl -z-0"></div>
          </div>

          {/* Download Side */}
          <div className="space-y-8">
            <div>
              <span className="bg-[#FFD166]/20 text-[#D49E15] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                Premium Access
              </span>
              <h1 className="text-5xl font-black text-[#1E1E2F] mt-4 mb-6 leading-tight">
                Study Offline, <br /><span className="text-[#6C63FF]">Score Higher.</span>
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed">
                Don't rely on data connections. Download the full guide and study anywhere. 
                Our PDF is designed to be easily read on any phone or printed for school.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-sm font-bold uppercase">Price</p>
                  <p className="text-3xl font-black text-[#1E1E2F]">₦2,000</p>
                </div>
                <div className="text-right">
                  <div className="flex text-[#FFD166] gap-1">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <p className="text-[10px] font-black text-gray-400 mt-1 uppercase">4.9/5 Rating</p>
                </div>
              </div>

              <Link
              href='https://paystack.shop/pay/h8mast42y8'
               className="w-full bg-[#1E1E2F] text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-black transition-all">
                <Lock size={20} /> Unlock & Download PDF
              </Link>
              
              <p className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Secure Payment via Paystack / Flutterwave
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
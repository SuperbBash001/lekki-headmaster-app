"use client";
import Navbar from '@/app/components/Navbar';
import { Target, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-10 md:pt-20">
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        
        <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">We are <span className="text-green-600">Urgent 2K</span></h1>
            <p className="text-xl text-gray-600">Bridging the gap between brands and the Nigerian youth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="bg-green-100 w-12 h-12 mx-auto rounded-full flex items-center justify-center text-green-600 mb-4"><Zap /></div>
                <h3 className="font-bold text-gray-900">Speed</h3>
                <p className="text-sm text-gray-500 mt-2">We believe in instant gratification. You do the work, you get paid instantly.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="bg-blue-100 w-12 h-12 mx-auto rounded-full flex items-center justify-center text-blue-600 mb-4"><Users /></div>
                <h3 className="font-bold text-gray-900">Community</h3>
                <p className="text-sm text-gray-500 mt-2">We are a community of hustlers, creators, and trendsetters.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                <div className="bg-purple-100 w-12 h-12 mx-auto rounded-full flex items-center justify-center text-purple-600 mb-4"><Target /></div>
                <h3 className="font-bold text-gray-900">Impact</h3>
                <p className="text-sm text-gray-500 mt-2">Helping advertisers reach real people, not bots.</p>
            </div>
        </div>

      </div>
    </main>
  );
}
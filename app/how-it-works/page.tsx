"use client";

import Navbar from '@/app/components/Navbar';
import { UserPlus, Search, CheckCircle2, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function HowItWorks() {
  const Step = ({ icon: Icon, title, desc, num }: any) => (
    <div className="flex gap-6 items-start">
        <div className="flex-shrink-0 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-black text-xl shadow-lg shadow-gray-300 relative z-10">
            {num}
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm w-full relative -top-2">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
                <Icon size={20} />
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-500 leading-relaxed font-medium">{desc}</p>
        </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">How to Earn <span className="text-green-600">Urgent 2K</span></h1>
            <p className="text-lg text-gray-500 font-medium">Follow these 4 simple steps to start making money today.</p>
        </div>

        <div className="space-y-8 relative">
            {/* Connecting Line */}
            <div className="absolute left-[30px] top-4 bottom-10 w-1 bg-gray-200 -z-0"></div>

            <Step 
                num="1" 
                icon={UserPlus} 
                title="Create an Account" 
                desc="Sign up in seconds. Verify your email and phone number to unlock full access to tasks and withdrawals." 
            />
            <Step 
                num="2" 
                icon={Search} 
                title="Choose a Task" 
                desc="Go to the Task Center. You will find jobs like 'Follow on Instagram', 'Watch YouTube Video', or 'Review App'. Pick one." 
            />
            <Step 
                num="3" 
                icon={CheckCircle2} 
                title="Submit Proof" 
                desc="Perform the action, then paste your username or a screenshot link as proof. The advertiser will review it." 
            />
            <Step 
                num="4" 
                icon={DollarSign} 
                title="Get Paid Instantly" 
                desc="Once approved, money hits your wallet. You can withdraw to your Nigerian bank account anytime." 
            />
        </div>

        <div className="mt-16 text-center">
            <Link href="/login" className="bg-green-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition shadow-xl shadow-green-200">
                Start Earning Now
            </Link>
        </div>
      </div>
    </main>
  );
}
"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';
import { supabase } from '@/app/lib/supabase';
import { Copy, Users, Gift, Share2, Loader2 } from 'lucide-react';

export default function ReferPage() {
  const [username, setUsername] = useState('');
  const [stats, setStats] = useState({ count: 0, earnings: 0 });
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase.from('profiles').select('username').eq('id', user.id).single();
      if (profile) setUsername(profile.username);

      // Count people who have YOUR id as their referrer_id
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('referrer_id', user.id);
      
      setStats({
        count: count || 0,
        earnings: (count || 0) * 500
      });
    }
    setLoading(false);
  };

  // FIX: Point to /signup, not /login
  const referralLink = typeof window !== 'undefined' 
    ? `${window.location.origin}/signup?ref=${username}` 
    : '';

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // NEW: Real WhatsApp Share Logic
  const shareToWhatsapp = () => {
      const text = `Join me on Urgent 2K and earn money daily! Use my link: ${referralLink}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-green-600"/></div>;

  return (
    <main className="min-h-screen bg-green-50 pb-24 md:pt-20">
      <Navbar />
      
      <div className="bg-green-600 text-white p-8 text-center rounded-b-[40px] shadow-xl relative overflow-hidden">
        <div className="relative z-10">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                <Gift size={32} className="text-white animate-bounce" />
            </div>
            <h1 className="text-3xl font-black mb-2">Invite & Earn</h1>
            <p className="text-green-100 text-sm max-w-xs mx-auto">
                Share your link. When a friend signs up, you get ₦500!
            </p>
        </div>
        <div className="absolute top-[-50%] left-[-20%] w-64 h-64 bg-green-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-[-50%] right-[-20%] w-64 h-64 bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="p-6 max-w-md mx-auto -mt-8 relative z-20 space-y-6">
        
        {/* Stats Card */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex justify-between items-center">
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Total Invites</p>
                <p className="text-3xl font-black text-gray-800">{stats.count}</p>
            </div>
            <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase">Potential Earnings</p>
                <p className="text-3xl font-black text-green-600">₦{stats.earnings.toLocaleString()}</p>
            </div>
        </div>

        {/* Link Box */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Your Unique Link</label>
            <div className="flex gap-2">
                <div className="flex-1 bg-gray-50 p-3 rounded-xl text-sm font-medium text-gray-600 truncate border border-gray-200">
                    {referralLink || 'Loading...'}
                </div>
                <button 
                  onClick={copyLink}
                  className={`px-4 rounded-xl font-bold text-white transition flex items-center gap-2 ${copied ? 'bg-green-600' : 'bg-gray-900'}`}
                >
                  {copied ? 'Copied!' : <Copy size={18} />}
                </button>
            </div>
            <button onClick={shareToWhatsapp} className="w-full mt-4 bg-green-100 text-green-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-200 transition">
                <Share2 size={18} /> Share on WhatsApp
            </button>
        </div>
      </div>
    </main>
  );
}
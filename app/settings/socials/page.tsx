"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';
import Link from 'next/link';
import { ArrowLeft, Save, Instagram, Facebook, Twitter, Video } from 'lucide-react';

export default function SocialSettings() {
  const [loading, setLoading] = useState(false);
  const [socials, setSocials] = useState({
    twitter: '',
    instagram: '',
    tiktok: '',
    facebook: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('twitter_handle, instagram_handle, tiktok_handle, facebook_handle')
        .eq('id', user.id)
        .single();
      
      if (data) {
        setSocials({
          twitter: data.twitter_handle || '',
          instagram: data.instagram_handle || '',
          tiktok: data.tiktok_handle || '',
          facebook: data.facebook_handle || ''
        });
      }
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      const { error } = await supabase.from('profiles').update({
        twitter_handle: socials.twitter,
        instagram_handle: socials.instagram,
        tiktok_handle: socials.tiktok,
        facebook_handle: socials.facebook
      }).eq('id', user.id);

      if (!error) alert("Socials Linked Successfully! ✅");
      else alert("Error saving profile.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center gap-4">
        <Link href="/tasks" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="font-bold text-lg text-gray-800">Link Accounts</h1>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        
        <div className="bg-blue-50 p-4 rounded-xl text-blue-800 text-sm border border-blue-100">
           <strong>Why do I need this?</strong> <br/>
           Advertisers verify your work using these usernames. Fake accounts will result in a ban.
        </div>

        {/* Twitter */}
        <div>
           <label className="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
             <Twitter size={14} className="text-blue-400"/> Twitter (X) Username
           </label>
           <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">@</span>
             <input 
               type="text" 
               value={socials.twitter}
               onChange={(e) => setSocials({...socials, twitter: e.target.value})}
               placeholder="elonmusk"
               className="w-full pl-8 p-4 bg-white border border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-blue-500"
             />
           </div>
        </div>

        {/* Instagram */}
        <div>
           <label className="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
             <Instagram size={14} className="text-pink-500"/> Instagram Handle
           </label>
           <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">@</span>
             <input 
               type="text" 
               value={socials.instagram}
               onChange={(e) => setSocials({...socials, instagram: e.target.value})}
               placeholder="davido"
               className="w-full pl-8 p-4 bg-white border border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-pink-500"
             />
           </div>
        </div>

        {/* TikTok */}
        <div>
           <label className="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
             <Video size={14} className="text-black"/> TikTok Username
           </label>
           <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">@</span>
             <input 
               type="text" 
               value={socials.tiktok}
               onChange={(e) => setSocials({...socials, tiktok: e.target.value})}
               placeholder="khabylame"
               className="w-full pl-8 p-4 bg-white border border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-black"
             />
           </div>
        </div>

        {/* Facebook */}
        <div>
           <label className="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
             <Facebook size={14} className="text-blue-700"/> Facebook Name
           </label>
           <input 
             type="text" 
             value={socials.facebook}
             onChange={(e) => setSocials({...socials, facebook: e.target.value})}
             placeholder="Mark Zuckerberg"
             className="w-full p-4 bg-white border border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:border-blue-700"
           />
        </div>

        <button 
           onClick={handleSave} 
           disabled={loading}
           className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
        >
           {loading ? 'Saving...' : <><Save size={20} /> Save Accounts</>}
        </button>

      </div>
    </main>
  );
}
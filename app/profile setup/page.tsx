"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import { supabase } from '@/app/lib/supabase';
import { Save, Loader2, Database, ShieldCheck } from 'lucide-react';

export default function ProfileSetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    full_name: '',
    age_range: '18-24',
    gender: 'Male',
    location_state: 'Lagos',
    interests: ''
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        // Load existing data if they filled it before
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (data) {
          setFormData({
            full_name: data.full_name || '',
            age_range: data.age_range || '18-24',
            gender: data.gender || 'Male',
            location_state: data.location_state || 'Lagos',
            interests: data.interests || ''
          });
        }
      } else {
        router.push('/login');
      }
    };
    getUser();
  }, [router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase
      .from('profiles')
      .update(formData)
      .eq('id', userId);

    setLoading(false);

    if (error) {
      alert('Error saving data.');
    } else {
      alert('Profile Data Saved! You are now eligible for targeted tasks.');
      router.push('/profile');
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20 md:pt-20">
      <Navbar />

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 mb-4">
                <Database size={24} />
            </div>
            <h1 className="text-2xl font-black text-gray-900">Advertiser Profile</h1>
            <p className="text-sm text-gray-500 mt-2">
                Complete this form to unlock premium tasks. We share anonymized data with advertisers to bring you relevant offers.
            </p>
        </div>

        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            
            <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Full Name</label>
                <input required type="text" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} className="w-full border p-3 rounded-xl font-bold text-gray-800 outline-none focus:border-blue-500" placeholder="John Doe" />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Age Range</label>
                    <select value={formData.age_range} onChange={e => setFormData({...formData, age_range: e.target.value})} className="w-full border p-3 rounded-xl font-bold text-gray-800">
                        <option>18-24</option>
                        <option>25-34</option>
                        <option>35-44</option>
                        <option>45+</option>
                    </select>
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Gender</label>
                    <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full border p-3 rounded-xl font-bold text-gray-800">
                        <option>Male</option>
                        <option>Female</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">State of Residence</label>
                <input required type="text" value={formData.location_state} onChange={e => setFormData({...formData, location_state: e.target.value})} className="w-full border p-3 rounded-xl font-bold text-gray-800 outline-none focus:border-blue-500" placeholder="e.g. Lagos, Abuja" />
            </div>

            <div>
                <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Interests (Comma Separated)</label>
                <textarea required value={formData.interests} onChange={e => setFormData({...formData, interests: e.target.value})} className="w-full border p-3 rounded-xl font-bold text-gray-800 outline-none focus:border-blue-500" rows={3} placeholder="Football, Crypto, Fashion, Music..." />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition">
                {loading ? <Loader2 className="animate-spin" /> : <><ShieldCheck size={18} /> Save & Verify</>}
            </button>

        </form>
      </div>
    </main>
  );
}
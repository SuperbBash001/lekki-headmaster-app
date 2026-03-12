"use client";

import { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';
import { supabase } from '@/app/lib/supabase';
import { useRouter } from 'next/navigation';
import { User, Mail, Shield, LogOut, Save, Loader2, Camera, Database, Link as LinkIcon, Share2 } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  
  // Data State
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('user');
  const [userId, setUserId] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    getProfile();
  }, [router]);

  const getProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/login');
      return;
    }

    setEmail(user.email || '');
    setUserId(user.id);

    const { data: profile } = await supabase
      .from('profiles')
      .select('username, role, avatar_url')
      .eq('id', user.id)
      .single();

    if (profile) {
      setUsername(profile.username || '');
      setRole(profile.role || 'user');
      setAvatarUrl(profile.avatar_url);
    }
    setLoading(false);
  };

  // --- IMAGE UPLOAD LOGIC ---
  const uploadAvatar = async (event: any) => {
    try {
      setUpdating(true);
      const file = event.target.files[0];
      if (!file) return;

      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      // 1. Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Get the Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // 3. Save URL to Database
      const { error: dbError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId);

      if (dbError) throw dbError;

      setAvatarUrl(publicUrl);
      alert('Profile picture updated!');

    } catch (error: any) {
      alert('Error uploading image: ' + error.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleUpdate = async () => {
    if (!username.trim()) return;
    setUpdating(true);

    const { error } = await supabase
      .from('profiles')
      .update({ username })
      .eq('id', userId);

    if (error) alert('Error updating profile');
    else alert('Profile updated successfully!');
    
    setUpdating(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-green-600"/></div>;

  return (
    <main className="min-h-screen bg-gray-50 pb-24 md:pt-20">
      <Navbar />

      <div className="bg-white p-4 sticky top-0 z-10 md:static border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">My Profile</h1>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-6">

        {/* Avatar Section */}
        <div className="flex flex-col items-center justify-center py-6">
          <div className="relative group cursor-pointer">
            {/* The Image */}
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                {avatarUrl ? (
                    <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-green-600 text-5xl font-black bg-green-100">
                        {username ? username[0].toUpperCase() : 'U'}
                    </div>
                )}
            </div>

            {/* The Camera Icon Button */}
            <label className="absolute bottom-0 right-0 bg-gray-900 text-white p-3 rounded-full border-4 border-white shadow-sm cursor-pointer hover:bg-black transition active:scale-95">
                {updating ? <Loader2 size={16} className="animate-spin" /> : <Camera size={18} />}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={uploadAvatar}
                  disabled={updating}
                  className="hidden" 
                />
            </label>
          </div>
          
          <p className="mt-4 text-xl font-bold text-gray-800">{username}</p>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full mt-1">
            {role === 'admin' ? 'Super Admin' : 'Member'}
          </p>
        </div>

        {/* Form Fields */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          
          {/* Email */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Email Address</label>
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100 opacity-60">
              <Mail size={18} className="text-gray-400" />
              <span className="text-sm font-medium text-gray-600 truncate">{email}</span>
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Username</label>
            <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 focus-within:border-green-500 transition">
              <User size={18} className="text-green-600" />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full outline-none text-sm font-bold text-gray-800"
              />
            </div>
          </div>

          {/* Save Button */}
          <button 
            onClick={handleUpdate}
            disabled={updating}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition"
          >
            {updating ? <Loader2 className="animate-spin" size={18} /> : <><Save size={18} /> Save Details</>}
          </button>

        </div>

        {/* NEW: SOCIAL ACCOUNTS BUTTON */}
        <div className="space-y-3">
            <button 
              onClick={() => router.push('/settings/socials')}
              className="w-full bg-blue-50 text-blue-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-100 transition border border-blue-100 shadow-sm"
            >
              <Share2 size={18} /> Link Social Accounts (Verification)
            </button>
            
            {/* Kept this just in case, but pointed to same place if you don't have a separate demographics page */}
            <button 
              onClick={() => router.push('/profile setup')} // Ensure you have this page, or change to '/settings/socials'
              className="w-full bg-white text-gray-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition border border-gray-200"
            >
              <Database size={18} /> Update Demographics
            </button>
        </div>

        {/* Admin Link */}
        {role === 'admin' && (
          <button 
            onClick={() => router.push('/admin')}
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-200"
          >
            <Shield size={18} /> Open Admin Console
          </button>
        )}

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition"
        >
          <LogOut size={18} /> Log Out
        </button>

      </div>
    </main>
  );
}
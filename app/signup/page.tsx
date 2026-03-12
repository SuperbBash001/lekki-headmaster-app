"use client";

import { useState } from 'react';
import { supabase } from '@/app/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Mail, Lock, User, Phone, CheckCircle } from 'lucide-react';

export default function Signup() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // New State for "Check Email"
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    username: '', 
    phone: '' 
  });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Sign Up with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        // We pass metadata so it's available immediately
        data: {
          username: formData.username,
          phone: formData.phone
        }
      }
    });

    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      // 2. Create Profile (Manually insert to ensure Phone is saved)
      if (data.user) {
        const { error: profileError } = await supabase.from('profiles').insert({
            id: data.user.id,
            username: formData.username,
            phone: formData.phone,
            email: formData.email, // Ensure email is saved in profile too
            wallet_balance: 0,
            role: 'user'
        });
        
        if (!profileError) {
             setSuccess(true); // Show success message instead of redirecting
        }
      }
      setLoading(false);
    }
  };

  // SUCCESS SCREEN (CHECK EMAIL)
  if (success) {
      return (
        <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                </div>
                <h1 className="text-2xl font-black text-gray-900 mb-2">Check Your Email</h1>
                <p className="text-gray-500 mb-6">
                    We sent a verification link to <strong>{formData.email}</strong>.<br/>
                    Please click it to activate your account.
                </p>
                <Link href="/login" className="block w-full bg-black text-white py-4 rounded-xl font-bold">
                    Go to Login
                </Link>
            </div>
        </main>
      );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Create Account</h1>
        <p className="text-gray-500 mb-8">Join the Urgent 2K movement.</p>

        <form onSubmit={handleSignup} className="space-y-4">
          
          {/* Username */}
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 focus-within:border-black transition">
            <User size={20} className="text-gray-400" />
            <input 
              required
              type="text" 
              placeholder="Username"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              className="bg-transparent outline-none w-full font-bold text-gray-800 placeholder:font-medium"
            />
          </div>

          {/* Phone Number (NEW) */}
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 focus-within:border-black transition">
            <Phone size={20} className="text-gray-400" />
            <input 
              required
              type="tel" 
              placeholder="Phone Number (e.g. 081...)"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="bg-transparent outline-none w-full font-bold text-gray-800 placeholder:font-medium"
            />
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 focus-within:border-black transition">
            <Mail size={20} className="text-gray-400" />
            <input 
              required
              type="email" 
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="bg-transparent outline-none w-full font-bold text-gray-800 placeholder:font-medium"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 focus-within:border-black transition">
            <Lock size={20} className="text-gray-400" />
            <input 
              required
              type="password" 
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="bg-transparent outline-none w-full font-bold text-gray-800 placeholder:font-medium"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition shadow-lg shadow-green-200"
          >
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Sign Up"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-500 font-medium">
          Already have an account? <Link href="/login" className="text-black font-bold underline">Log In</Link>
        </p>
      </div>
    </main>
  );
}
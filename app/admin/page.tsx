"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import { supabase } from '@/app/lib/supabase';
import { 
  Shield, Users, DollarSign, Clock, Ban, Trash2, Unlock, 
  Layers, Check, X, Plus, ExternalLink, Save, Loader2, Megaphone 
} from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  // Data State
  const [users, setUsers] = useState<any[]>([]);
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]); // Proofs
  const [campaigns, setCampaigns] = useState<any[]>([]);   // New Tasks
  const [news, setNews] = useState(''); // Announcement Text
  
  const [stats, setStats] = useState({ 
    totalUsers: 0, 
    totalMoney: 0, 
    pendingWithdrawals: 0, 
    pendingSubmissions: 0,
    pendingCampaigns: 0 
  });
  
  const [search, setSearch] = useState('');
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [editBalance, setEditBalance] = useState<number>(0);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push('/login'); return; }

    // Verify Admin Role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (profile?.role !== 'admin') {
        router.push('/');
        return;
    }
    fetchData();
  };

  const fetchData = async () => {
    // 1. Get All Users
    const { data: allUsers } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    
    // 2. Get Pending Withdrawals
    const { data: pendingW } = await supabase
        .from('withdrawals')
        .select('*, profiles(username)')
        .eq('status', 'pending')
        .order('created_at', { ascending: true });

    // 3. Get Pending Submissions (Proofs)
    const { data: pendingS } = await supabase
        .from('task_submissions')
        .select('*, profiles(username)')
        .eq('status', 'pending')
        .order('created_at', { ascending: true });

    // 4. Get Pending Campaigns (New Tasks Posted)
    const { data: pendingC } = await supabase
        .from('tasks')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: true });

    // 5. Get Current Announcement
    const { data: settings } = await supabase.from('system_settings').select('announcement').single();
    if (settings) setNews(settings.announcement);

    if (allUsers) {
        setUsers(allUsers);
        setWithdrawals(pendingW || []);
        setSubmissions(pendingS || []);
        setCampaigns(pendingC || []); 
        
        const totalMoney = allUsers.reduce((sum, u) => sum + (u.wallet_balance || 0), 0);
        setStats({
            totalUsers: allUsers.length,
            totalMoney: totalMoney,
            pendingWithdrawals: pendingW?.length || 0,
            pendingSubmissions: pendingS?.length || 0,
            pendingCampaigns: pendingC?.length || 0
        });
    }
    setLoading(false);
  };

  // --- ACTIONS ---

  // 0. ANNOUNCEMENT
  const updateNews = async () => {
    setProcessing(true);
    // Upsert ensures it creates the row if it doesn't exist
    const { error } = await supabase
        .from('system_settings')
        .upsert({ id: 'global', announcement: news });
    
    if(!error) alert("Announcement Updated Live! 📢");
    else alert("Error updating news.");
    
    setProcessing(false);
  };

  // 1. CAMPAIGNS (Approve/Reject Tasks)
  const approveCampaign = async (id: string) => {
    if(!confirm("Make this task LIVE for everyone?")) return;
    setProcessing(true);
    await supabase.from('tasks').update({ status: 'active' }).eq('id', id);
    setProcessing(false);
    fetchData();
  };

  const rejectCampaign = async (id: string) => {
    if(!confirm("Delete this campaign permanently?")) return;
    setProcessing(true);
    await supabase.from('tasks').delete().eq('id', id);
    setProcessing(false);
    fetchData();
  };

  // 2. SUBMISSIONS (Pay Workers)
  const approveSubmission = async (sub: any) => {
    if(!confirm(`Approve payment of ₦${sub.amount}?`)) return;
    setProcessing(true);
    
    // Mark Approved
    await supabase.from('task_submissions').update({ status: 'approved' }).eq('id', sub.id);
    
    // Pay User
    const { data: user } = await supabase.from('profiles').select('wallet_balance').eq('id', sub.user_id).single();
    if (user) {
        await supabase.from('profiles').update({ wallet_balance: user.wallet_balance + Number(sub.amount) }).eq('id', sub.user_id);
    }
    setProcessing(false);
    fetchData();
  };

  const rejectSubmission = async (id: string) => {
    if(!confirm("Reject this proof?")) return;
    setProcessing(true);
    await supabase.from('task_submissions').update({ status: 'rejected' }).eq('id', id);
    setProcessing(false);
    fetchData();
  };

  // 3. WITHDRAWALS
  const approveWithdrawal = async (id: string) => {
    if(!confirm("Mark as PAID?")) return;
    setProcessing(true);
    await supabase.from('withdrawals').update({ status: 'approved' }).eq('id', id);
    setProcessing(false);
    fetchData();
  };

  const rejectWithdrawal = async (tx: any) => {
    if(!confirm("Reject & Refund user?")) return;
    setProcessing(true);
    await supabase.from('withdrawals').update({ status: 'rejected' }).eq('id', tx.id);
    // Refund
    const { data: user } = await supabase.from('profiles').select('wallet_balance').eq('id', tx.user_id).single();
    if (user) {
        await supabase.from('profiles').update({ wallet_balance: user.wallet_balance + tx.amount }).eq('id', tx.user_id);
    }
    setProcessing(false);
    fetchData();
  };

  // 4. USERS
  const saveBalance = async (userId: string) => {
    setProcessing(true);
    await supabase.from('profiles').update({ wallet_balance: editBalance }).eq('id', userId);
    setProcessing(false);
    setEditingUser(null);
    fetchData();
  };

  const deleteUser = async (id: string) => {
    if(!confirm("⚠️ Delete user permanently?")) return;
    setProcessing(true);
    await supabase.from('profiles').delete().eq('id', id);
    setProcessing(false);
    fetchData();
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-green-600"/></div>;

  const filteredUsers = users.filter(u => 
    u.username?.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search)
  );

  return (
    <main className="min-h-screen bg-gray-100 pb-20 md:pt-20">
      <Navbar />
      
      <div className="bg-gray-900 text-white p-6 md:px-12 flex justify-between items-end">
        <div>
            <div className="flex items-center gap-3 mb-2 text-green-400 font-bold uppercase tracking-widest text-xs">
                <Shield size={14} /> Super Admin Console
            </div>
            <h1 className="text-3xl font-black tracking-tight">System Overview</h1>
        </div>
        <a href="/advertise" className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-orange-900/20 transition hover:scale-105">
            <Plus size={18}/> New Task
        </a>
      </div>

      <div className="max-w-7xl mx-auto p-6 -mt-8 space-y-8">

        {/* --- ANNOUNCEMENT EDITOR --- */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-black">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Megaphone size={18} /> Live Announcement Banner
            </h3>
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={news} 
                    onChange={(e) => setNews(e.target.value)} 
                    className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 font-medium text-sm focus:outline-none focus:border-black"
                    placeholder="Enter news text here..."
                />
                <button 
                    onClick={updateNews} 
                    disabled={processing}
                    className="bg-black text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-gray-800 flex items-center gap-2"
                >
                    {processing ? <Loader2 className="animate-spin" size={16}/> : <Save size={16} />}
                    Update Site
                </button>
            </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-blue-500">
                <div className="text-gray-400 text-[10px] font-bold uppercase">Total Users</div>
                <p className="text-2xl font-black text-gray-800">{stats.totalUsers}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-green-500">
                <div className="text-gray-400 text-[10px] font-bold uppercase">System Liability</div>
                <p className="text-2xl font-black text-gray-800">₦{stats.totalMoney.toLocaleString()}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-orange-500">
                <div className="text-gray-400 text-[10px] font-bold uppercase">Withdrawals</div>
                <p className="text-2xl font-black text-gray-800">{stats.pendingWithdrawals}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-purple-500">
                <div className="text-gray-400 text-[10px] font-bold uppercase">Task Proofs</div>
                <p className="text-2xl font-black text-gray-800">{stats.pendingSubmissions}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-lg border-l-4 border-pink-500">
                <div className="text-gray-400 text-[10px] font-bold uppercase">New Campaigns</div>
                <p className="text-2xl font-black text-gray-800">{stats.pendingCampaigns}</p>
            </div>
        </div>

        {/* --- CAMPAIGN REVIEW SECTION --- */}
        {campaigns.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-pink-200 overflow-hidden">
                <div className="bg-pink-50 p-4 border-b border-pink-100">
                    <h3 className="font-bold text-pink-800 flex items-center gap-2"><Layers size={18} /> Review New Campaigns</h3>
                </div>
                <div className="divide-y divide-gray-100">
                    {campaigns.map((camp) => (
                        <div key={camp.id} className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded uppercase">{camp.category}</span>
                                    <span className="text-[10px] font-bold bg-blue-100 text-blue-600 px-2 py-1 rounded uppercase">{camp.platform}</span>
                                </div>
                                <h4 className="font-bold text-gray-800">{camp.title}</h4>
                                <a href={camp.action_link} target="_blank" className="text-blue-500 text-xs hover:underline flex items-center gap-1 mt-1">
                                    {camp.action_link} <ExternalLink size={10}/>
                                </a>
                                <p className="text-xs text-gray-400 mt-1 font-mono">ID: {camp.creator_id}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="font-black text-green-600 text-lg">₦{camp.reward}</span>
                                <div className="flex gap-2">
                                    <button onClick={() => approveCampaign(camp.id)} disabled={processing} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-green-700">Approve</button>
                                    <button onClick={() => rejectCampaign(camp.id)} disabled={processing} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold text-xs hover:bg-red-200">Reject</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- 2-COLUMN GRID FOR WITHDRAWALS & PROOFS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* WITHDRAWALS */}
            <div className="bg-white rounded-xl shadow-sm border border-orange-200 overflow-hidden h-fit">
                <div className="bg-orange-50 p-4 border-b border-orange-100">
                    <h3 className="font-bold text-orange-800 flex items-center gap-2"><Clock size={18} /> Withdrawal Requests</h3>
                </div>
                {withdrawals.length === 0 ? <div className="p-8 text-center text-gray-400 text-xs">No pending requests.</div> : (
                    <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto">
                        {withdrawals.map((tx) => (
                            <div key={tx.id} className="p-4 flex justify-between items-center gap-2">
                                <div>
                                    <p className="font-bold text-gray-900">₦ {tx.amount.toLocaleString()}</p>
                                    <p className="text-xs text-gray-500 font-bold">{tx.profiles?.username}</p>
                                    <div className="text-[10px] text-gray-400 font-mono mt-1">{tx.bank_name} • {tx.account_number}</div>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => approveWithdrawal(tx.id)} disabled={processing} className="p-2 bg-green-100 text-green-600 rounded-lg"><Check size={16}/></button>
                                    <button onClick={() => rejectWithdrawal(tx)} disabled={processing} className="p-2 bg-red-100 text-red-600 rounded-lg"><X size={16}/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* TASK SUBMISSIONS */}
            <div className="bg-white rounded-xl shadow-sm border border-purple-200 overflow-hidden h-fit">
                <div className="bg-purple-50 p-4 border-b border-purple-100">
                    <h3 className="font-bold text-purple-800 flex items-center gap-2"><Layers size={18} /> Verify Proofs</h3>
                </div>
                {submissions.length === 0 ? <div className="p-8 text-center text-gray-400 text-xs">No pending proofs.</div> : (
                    <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto">
                        {submissions.map((sub) => (
                            <div key={sub.id} className="p-4">
                                <div className="flex justify-between mb-2">
                                    <p className="text-xs font-bold text-gray-500">{sub.profiles?.username}</p>
                                    <span className="text-green-600 font-bold text-xs">+₦{sub.amount}</span>
                                </div>
                                <div className="bg-gray-50 p-2 rounded border border-gray-100 text-xs text-gray-600 break-all mb-2">
                                    "{sub.proof_text}"
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => approveSubmission(sub)} disabled={processing} className="flex-1 bg-green-600 text-white py-1 rounded text-xs font-bold">Approve</button>
                                    <button onClick={() => rejectSubmission(sub.id)} disabled={processing} className="flex-1 bg-gray-100 text-gray-600 py-1 rounded text-xs font-bold">Reject</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>

        {/* --- USERS DATABASE --- */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
                <h3 className="font-bold text-xl text-gray-800">User Database</h3>
                <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:border-green-500 outline-none" />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-xs">
                        <tr>
                            <th className="p-4">User</th>
                            <th className="p-4">Balance</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className={`hover:bg-gray-50 ${user.status === 'banned' ? 'bg-red-50' : ''}`}>
                                <td className="p-4">
                                    <div className="font-bold text-gray-900">{user.username || 'Unknown'}</div>
                                    <div className="text-[10px] text-gray-400 font-mono">{user.email}</div>
                                </td>
                                <td className="p-4 font-mono font-bold">
                                    {editingUser === user.id ? (
                                        <div className="flex items-center gap-2">
                                            <input type="number" value={editBalance} onChange={(e) => setEditBalance(Number(e.target.value))} className="w-20 border rounded p-1 text-xs"/>
                                            <button onClick={() => saveBalance(user.id)} className="bg-green-600 text-white p-1 rounded"><Save size={14}/></button>
                                        </div>
                                    ) : (
                                        `₦ ${user.wallet_balance.toLocaleString()}`
                                    )}
                                </td>
                                <td className="p-4 flex gap-2">
                                    <button onClick={() => { setEditingUser(user.id); setEditBalance(user.wallet_balance); }} className="p-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200"><DollarSign size={16} /></button>
                                    <button onClick={() => deleteUser(user.id)} className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

      </div>
    </main>
  );
} 
import { db } from '@/db';
import { chats } from '@/db/schema';
import { eq, count, desc } from 'drizzle-orm';
import { MessageCircle, CheckCircle2, Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const [totalChatsResult] = await db.select({ value: count() }).from(chats);
  const totalChats = totalChatsResult.value;

  const [resolvedChatsResult] = await db.select({ value: count() }).from(chats).where(eq(chats.status, 'resolved'));
  const resolvedChats = resolvedChatsResult.value;
  
  const [openChatsResult] = await db.select({ value: count() }).from(chats).where(eq(chats.status, 'open'));
  const openChats = openChatsResult.value;

  const [escalatedChatsResult] = await db.select({ value: count() }).from(chats).where(eq(chats.status, 'escalated'));
  const escalatedChats = escalatedChatsResult.value;

  const recentEscalations = await db.select()
    .from(chats)
    .where(eq(chats.status, 'escalated'))
    .orderBy(desc(chats.updatedAt))
    .limit(5);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white tracking-tight">Overview</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Chats Card */}
        <div className="bg-[#111111] rounded-xl border border-white/[0.05] p-5 relative overflow-hidden group hover:border-indigo-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <MessageCircle className="w-16 h-16 text-indigo-500" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Total</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-semibold text-white tracking-tight">{totalChats}</p>
            </div>
          </div>
        </div>

        {/* Open Chats Card */}
        <div className="bg-[#111111] rounded-xl border border-white/[0.05] p-5 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock className="w-16 h-16 text-blue-500" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Open</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-semibold text-white tracking-tight">{openChats}</p>
            </div>
          </div>
        </div>

        {/* Escalated Chats Card */}
        <div className="bg-[#111111] rounded-xl border border-white/[0.05] p-5 relative overflow-hidden group hover:border-red-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <AlertTriangle className="w-16 h-16 text-red-500" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Escalated</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-semibold text-red-400 tracking-tight">{escalatedChats}</p>
            </div>
          </div>
        </div>

        {/* Resolved Chats Card */}
        <div className="bg-[#111111] rounded-xl border border-white/[0.05] p-5 relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <CheckCircle2 className="w-16 h-16 text-emerald-500" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Resolved</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-semibold text-emerald-400 tracking-tight">{resolvedChats}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Escalations */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-slate-200">Recent Escalations</h3>
          <Link href="/admin/conversations" className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="bg-[#111111] border border-white/[0.05] rounded-xl overflow-hidden">
          {recentEscalations.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <p>No recent escalations. You&apos;re all caught up!</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.05] bg-white/[0.02]">
                  <th className="px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Ticket ID</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Last Updated</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {recentEscalations.map((chat) => (
                  <tr key={chat.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.6)] animate-pulse" />
                        <span className="text-sm font-mono text-slate-300">{chat.id.substring(0, 8)}...</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                        Escalated
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(chat.updatedAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/admin/conversations/${chat.id}`}
                        className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-medium rounded-md bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] hover:text-white transition-all opacity-0 group-hover:opacity-100"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

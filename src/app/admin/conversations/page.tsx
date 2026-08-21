import { db } from '@/db';
import { chats } from '@/db/schema';
import { desc, sql } from 'drizzle-orm';
import Link from 'next/link';
import { AlertCircle, Clock, CheckCircle2, ChevronRight, Search, Filter } from 'lucide-react';

export default async function ConversationsPage() {
  const allChats = await db.query.chats.findMany({
    orderBy: [
      sql`CASE WHEN status = 'escalated' THEN 1 WHEN status = 'open' THEN 2 ELSE 3 END`,
      desc(chats.updatedAt)
    ],
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white tracking-tight">Conversations</h2>
          <p className="text-sm text-slate-400 mt-1">Manage and respond to user inquiries.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search ID..." 
              className="pl-9 pr-4 py-2 bg-[#111111] border border-white/[0.05] rounded-md text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-[#111111] border border-white/[0.05] rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.05] transition-all">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/[0.05] rounded-xl shadow-2xl overflow-hidden flex flex-col">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-white/[0.05] bg-white/[0.02]">
                <th className="px-5 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider w-[120px]">Ticket ID</th>
                <th className="px-5 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider w-[150px]">Status</th>
                <th className="px-5 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Last Activity</th>
                <th className="px-5 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider w-[100px] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {allChats.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-slate-500 text-sm">
                    No conversations found.
                  </td>
                </tr>
              ) : (
                allChats.map((chat) => (
                  <tr key={chat.id} className="hover:bg-white/[0.02] transition-colors group cursor-pointer relative">
                    <td className="px-5 py-3 text-sm">
                      <Link href={`/admin/conversations/${chat.id}`} className="absolute inset-0 z-0" aria-label={`View ticket ${chat.id}`} />
                      <span className="font-mono text-slate-300 group-hover:text-white transition-colors relative z-10">
                        {chat.id.split('-')[0]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm relative z-10">
                      {chat.status === 'escalated' && (
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-400">
                          <AlertCircle className="w-3 h-3" />
                          <span className="text-[11px] font-medium tracking-wide uppercase">Escalated</span>
                        </div>
                      )}
                      {chat.status === 'open' && (
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400">
                          <Clock className="w-3 h-3" />
                          <span className="text-[11px] font-medium tracking-wide uppercase">Open</span>
                        </div>
                      )}
                      {chat.status === 'resolved' && (
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span className="text-[11px] font-medium tracking-wide uppercase">Resolved</span>
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-400 relative z-10">
                      {chat.updatedAt ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' }).format(new Date(chat.updatedAt)) : 'Unknown'}
                    </td>
                    <td className="px-5 py-3 text-sm text-right relative z-10">
                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 inline-block transition-colors" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

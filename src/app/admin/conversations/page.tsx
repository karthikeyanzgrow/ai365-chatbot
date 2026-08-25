import { db } from '@/db';
import { chats } from '@/db/schema';
import { desc } from 'drizzle-orm';
import Link from 'next/link';
import { Eye, Clock, MessageCircle } from 'lucide-react';

export default async function ConversationsPage() {
  const allChats = await db.query.chats.findMany({
    orderBy: [desc(chats.createdAt)],
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Chat History</h2>
          <p className="text-sm text-slate-500 mt-1">Review and manage past customer interactions.</p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider w-[250px]">Conversation ID</th>
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Date Created</th>
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-medium text-slate-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {allChats.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center space-y-3 text-slate-400">
                      <MessageCircle className="w-8 h-8 opacity-50" />
                      <p className="text-sm">No conversations found.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                allChats.map((chat) => (
                  <tr key={chat.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 text-sm">
                      <span className="font-mono text-slate-600 group-hover:text-slate-900 transition-colors">
                        {chat.id}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 opacity-70" />
                        {chat.createdAt ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' }).format(new Date(chat.createdAt)) : 'Unknown'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        Resolved
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-right">
                      <Link 
                        href={`/admin/conversations/${chat.id}`}
                        className="inline-flex items-center justify-center px-4 py-2 bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-all font-medium text-xs gap-1.5 shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </Link>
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

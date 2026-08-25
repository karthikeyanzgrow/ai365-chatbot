import { db } from '@/db';
import { chats, messages } from '@/db/schema';
import { count } from 'drizzle-orm';
import { MessageCircle, MessageSquare, ArrowUpRight, Users } from 'lucide-react';

export default async function AdminDashboardPage() {
  const [totalChatsResult] = await db.select({ value: count() }).from(chats);
  const totalChats = totalChatsResult.value;

  const [totalMessagesResult] = await db.select({ value: count() }).from(messages);
  const totalMessages = totalMessagesResult.value;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Insights Overview</h2>
          <p className="text-sm text-slate-500 mt-1">Monitor your system's performance and usage metrics.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Chats Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              <MessageCircle className="w-5 h-5 text-slate-600" />
            </div>
            <span className="flex items-center text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
              +12% <ArrowUpRight className="w-3 h-3 ml-1" />
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Conversations</p>
            <h3 className="text-3xl font-semibold text-slate-900 tracking-tight">{totalChats}</h3>
          </div>
        </div>

        {/* Total Messages Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              <MessageSquare className="w-5 h-5 text-slate-600" />
            </div>
            <span className="flex items-center text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
              +24% <ArrowUpRight className="w-3 h-3 ml-1" />
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Total Messages</p>
            <h3 className="text-3xl font-semibold text-slate-900 tracking-tight">{totalMessages}</h3>
          </div>
        </div>

        {/* Active Users Card (Dummy for now) */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              <Users className="w-5 h-5 text-slate-600" />
            </div>
            <span className="flex items-center text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
              Live
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Active Users</p>
            <h3 className="text-3xl font-semibold text-slate-900 tracking-tight">24</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

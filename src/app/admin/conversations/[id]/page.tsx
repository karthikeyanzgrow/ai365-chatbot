import { db } from '@/db';
import { chats, messages } from '@/db/schema';
import { eq, asc } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { User, Bot, ArrowLeft, Clock, AlertCircle, CheckCircle2, MoreHorizontal, Calendar, Info, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import ResolveButton from './ResolveButton';

export default async function ConversationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const chatId = resolvedParams.id;
  
  const chat = await db.query.chats.findFirst({
    where: eq(chats.id, chatId)
  });
  
  if (!chat) return notFound();
  
  const allMessages = await db.query.messages.findMany({
    where: eq(messages.chatId, chatId),
    orderBy: [asc(messages.createdAt)]
  });
  
  return (
    <div className="max-w-[1400px] mx-auto h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between pb-4 border-b border-white/[0.05]">
        <div className="flex items-center gap-4">
          <Link href="/admin/conversations" className="p-2 text-slate-400 hover:text-white bg-[#111111] hover:bg-white/[0.05] rounded-md border border-white/[0.05] transition-all">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-white">Ticket <span className="text-slate-400 font-mono">#{chatId.split('-')[0]}</span></h2>
            {chat.status === 'escalated' && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-[11px] font-medium tracking-wide uppercase">
                <AlertCircle className="w-3 h-3" /> Escalated
              </span>
            )}
            {chat.status === 'open' && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-medium tracking-wide uppercase">
                <Clock className="w-3 h-3" /> Open
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-400 hover:text-white bg-[#111111] rounded-md border border-white/[0.05] transition-all">
            <MoreHorizontal className="w-4 h-4" />
          </button>
          <ResolveButton chatId={chat.id} initialStatus={chat.status} />
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Chat Transcript Area */}
        <div className="flex-1 bg-[#111111] rounded-xl border border-white/[0.05] shadow-2xl flex flex-col overflow-hidden relative">
          <div className="px-6 py-4 border-b border-white/[0.05] bg-white/[0.02] flex items-center justify-between">
            <h3 className="text-sm font-medium text-slate-200">Conversation Transcript</h3>
            <span className="text-xs text-slate-500">{allMessages.length} messages</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {allMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-3">
                <Info className="w-8 h-8 opacity-20" />
                <p className="text-sm">No messages in this conversation.</p>
              </div>
            ) : (
              allMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role !== 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(99,102,241,0.1)]">
                      <Bot className="w-4 h-4 text-indigo-400" />
                    </div>
                  )}
                  
                  <div className={`max-w-[75%] px-5 py-3.5 text-[14px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-slate-200 rounded-2xl rounded-tr-sm' 
                      : 'bg-white/[0.03] border border-white/[0.05] text-slate-300 rounded-2xl rounded-tl-sm'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <div className={`text-[10px] mt-2 font-medium flex items-center gap-1 ${msg.role === 'user' ? 'text-indigo-400/70 justify-end' : 'text-slate-500'}`}>
                      {new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(new Date(msg.createdAt))}
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-slate-400" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          
          {/* Chat Input Placeholder */}
          <div className="p-4 border-t border-white/[0.05] bg-white/[0.01]">
            <div className="bg-[#0A0A0A] border border-white/[0.05] rounded-lg p-3 flex items-center gap-3">
              <input 
                type="text" 
                placeholder="Type an internal note or reply..." 
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-600 focus:outline-none px-2"
                disabled
              />
              <button disabled className="px-4 py-1.5 bg-white/[0.05] text-slate-400 rounded-md text-xs font-medium border border-white/[0.05] opacity-50 cursor-not-allowed">Send</button>
            </div>
          </div>
        </div>

        {/* Right Sidebar panel */}
        <div className="w-80 space-y-6 flex-shrink-0 overflow-y-auto custom-scrollbar">
          {/* Metadata Card */}
          <div className="bg-[#111111] rounded-xl border border-white/[0.05] overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.05] bg-white/[0.02]">
              <h3 className="text-sm font-medium text-slate-200 flex items-center gap-2">
                <Info className="w-4 h-4 text-slate-400" /> Ticket Details
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Ticket ID</p>
                <p className="text-sm font-mono text-slate-300 bg-white/[0.03] px-2 py-1 rounded border border-white/[0.05] inline-block">{chat.id}</p>
              </div>
              
              <div className="pt-2 border-t border-white/[0.05]">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Created</p>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  {chat.createdAt ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' }).format(new Date(chat.createdAt)) : 'Unknown'}
                </div>
              </div>
              
              <div className="pt-2 border-t border-white/[0.05]">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Last Activity</p>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Clock className="w-4 h-4 text-slate-500" />
                  {chat.updatedAt ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' }).format(new Date(chat.updatedAt)) : 'Unknown'}
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.05]">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">Priority Level</p>
                {chat.status === 'escalated' ? (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 px-3 py-2 rounded-md border border-red-500/20">
                    <ShieldAlert className="w-4 h-4" /> High (Escalated)
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-slate-400 bg-white/[0.03] px-3 py-2 rounded-md border border-white/[0.05]">
                    Standard
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* User Info Card (Placeholder) */}
          <div className="bg-[#111111] rounded-xl border border-white/[0.05] overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.05] bg-white/[0.02]">
              <h3 className="text-sm font-medium text-slate-200 flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" /> User Information
              </h3>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-medium text-slate-300">
                  U
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">Anonymous User</p>
                  <p className="text-xs text-slate-500">No account linked</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

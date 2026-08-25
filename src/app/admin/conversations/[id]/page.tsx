import { db } from '@/db';
import { chats, messages } from '@/db/schema';
import { eq, asc } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { User, Bot, ArrowLeft, Info } from 'lucide-react';
import Link from 'next/link';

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
      <div className="mb-6 flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <Link href="/admin/conversations" className="p-2 text-slate-500 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-md border border-slate-200 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-slate-900">Ticket <span className="text-slate-500 font-mono">#{chatId}</span></h2>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Chat Transcript Area */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden relative">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Conversation Transcript</h3>
            <span className="text-xs font-medium text-slate-500 bg-white px-2 py-1 rounded-md border border-slate-200">{allMessages.length} messages</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/30">
            {allMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-3">
                <Info className="w-8 h-8 opacity-20" />
                <p className="text-sm">No messages in this conversation.</p>
              </div>
            ) : (
              allMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role !== 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  
                  <div className={`max-w-[75%] px-5 py-3.5 text-[15px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-slate-900 border border-slate-800 text-white rounded-[20px] rounded-tr-sm' 
                      : 'bg-white border border-slate-200 text-slate-800 rounded-[20px] rounded-tl-sm'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <div className={`text-[11px] mt-2 font-medium flex items-center gap-1 ${msg.role === 'user' ? 'text-slate-400 justify-end' : 'text-slate-400'}`}>
                      {new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(new Date(msg.createdAt))}
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-slate-500" />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

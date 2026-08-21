import Link from 'next/link';
import { LayoutDashboard, MessageSquare, BookOpen, Hexagon } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#0A0A0A] text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Sidebar - Dark & Glassmorphic */}
      <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/[0.05] flex flex-col z-10 relative shadow-[4px_0_24px_rgba(0,0,0,0.4)]">
        <div className="h-16 flex items-center px-6 border-b border-white/[0.05]">
          <div className="flex items-center gap-3">
            <Hexagon className="w-6 h-6 text-indigo-400 fill-indigo-400/20" />
            <span className="text-[15px] font-semibold text-white tracking-wide">Nexus Admin</span>
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Menu</div>
          
          <Link 
            href="/admin" 
            className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all group"
          >
            <LayoutDashboard className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-indigo-400 transition-colors" />
            Overview
          </Link>
          
          <Link 
            href="/admin/conversations" 
            className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all group"
          >
            <MessageSquare className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-indigo-400 transition-colors" />
            Conversations
          </Link>
          
          <Link 
            href="/admin/knowledge" 
            className="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all group"
          >
            <BookOpen className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-indigo-400 transition-colors" />
            Knowledge Base
          </Link>
        </nav>
        
        <div className="p-4 border-t border-white/[0.05]">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
              AD
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Admin User</span>
              <span className="text-[11px] text-slate-400">admin@nexus.co</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#0A0A0A] relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none" />
        
        <header className="h-16 flex items-center justify-between px-8 bg-black/20 backdrop-blur-md border-b border-white/[0.05] z-10 sticky top-0">
          <h1 className="text-[15px] font-medium text-slate-200 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Dashboard
          </h1>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <span>v2.4.1</span>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8 z-10 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}

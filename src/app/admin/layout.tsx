import Link from 'next/link';
import { LayoutDashboard, MessageSquare, BookOpen, Hexagon, Users, LogOut } from 'lucide-react';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  
  if (!session) {
    redirect('/login');
  }

  const admin = await verifySession(session.value);
  if (!admin) {
    redirect('/login');
  }

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans selection:bg-slate-900/10">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col z-10 shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <Hexagon className="w-6 h-6 text-slate-900" />
            <span className="text-[15px] font-semibold text-slate-900 tracking-wide">AI365 Chatbot</span>
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          <div className="px-2 mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Overview</div>
          
          <Link 
            href="/admin" 
            className="flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-slate-100 hover:text-slate-900 transition-colors group text-slate-600"
          >
            <LayoutDashboard className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-slate-700 transition-colors" />
            Insights
          </Link>
          
          <Link 
            href="/admin/conversations" 
            className="flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-slate-100 hover:text-slate-900 transition-colors group text-slate-600"
          >
            <MessageSquare className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-slate-700 transition-colors" />
            Chat History
          </Link>
          
          <div className="px-2 mt-6 mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Settings</div>

          <Link 
            href="/admin/knowledge" 
            className="flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-slate-100 hover:text-slate-900 transition-colors group text-slate-600"
          >
            <BookOpen className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-slate-700 transition-colors" />
            Knowledge Base
          </Link>

          <Link 
            href="/admin/team" 
            className="flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-slate-100 hover:text-slate-900 transition-colors group text-slate-600"
          >
            <Users className="w-[18px] h-[18px] mr-3 text-slate-400 group-hover:text-slate-700 transition-colors" />
            Team
          </Link>
        </nav>
        
        {admin && (
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white shadow-sm shrink-0">
                  {String(admin.name).substring(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-slate-900 truncate">{String(admin.name)}</span>
                  <span className="text-[11px] text-slate-500 truncate">{String(admin.phone)}</span>
                </div>
              </div>
              <form action={async () => {
                'use server';
                const cookiesList = await cookies();
                cookiesList.delete('session');
                redirect('/login');
              }}>
                <button type="submit" className="text-slate-400 hover:text-slate-700 p-1 rounded-md" title="Logout">
                  <LogOut className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50/50 relative">
        <header className="h-16 flex items-center justify-between px-8 bg-white/80 backdrop-blur-sm border-b border-slate-200 z-10 sticky top-0">
          <h1 className="text-[14px] font-medium text-slate-700 flex items-center gap-2">
            AI365 Chatbot Dashboard
          </h1>
          <div className="flex items-center gap-4 text-sm text-slate-500">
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

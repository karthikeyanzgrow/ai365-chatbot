'use client';

import Link from 'next/link';
import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            AI
          </div>
          <span className="font-semibold text-xl tracking-tight text-gray-900">AI365</span>
        </div>
        <Link 
          href="/admin" 
          className="text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors"
        >
          Admin Portal
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 py-20 text-center mt-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            AI Assistant is Online
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            Supercharge your workflow with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">AI365</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Experience the next generation of intelligent assistance. Automate tasks, generate ideas, and build faster than ever before.
          </p>
          <div className="pt-8 flex justify-center gap-4">
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-slate-900/20">
              Get Started
            </button>
          </div>
        </div>
      </main>

      {/* Chat Widget Component */}
      <ChatWidget />
    </div>
  );
}

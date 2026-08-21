'use client';

import { useChat } from '@ai-sdk/react';
import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ChatWidget() {
  const [chatId, setChatId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, sendMessage, status } = useChat({
    body: {
      chatId,
    },
    onResponse: (response) => {
      const id = response.headers.get('x-chat-id');
      if (id && !chatId) {
        setChatId(id);
      }
    }
  });

  const isLoading = status !== 'ready' && status !== 'error';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={`mb-4 bg-white rounded-2xl shadow-[0_5px_40px_-15px_rgba(0,0,0,0.3)] border border-gray-200 overflow-hidden w-[360px] sm:w-[420px] h-[600px] max-h-[80vh] flex flex-col transition-all duration-400 cubic-bezier(0.16, 1, 0.3, 1) origin-bottom-right ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
          {/* Widget Header */}
          <div className="bg-slate-900 px-5 py-4 flex justify-between items-center z-10 shadow-sm">
            <div className="flex items-center gap-3 text-white">
              <div className="bg-gradient-to-tr from-blue-500 to-blue-400 p-2 rounded-full w-9 h-9 flex items-center justify-center font-bold text-sm shadow-inner border border-white/10">
                AI
              </div>
              <div>
                <h3 className="font-medium text-[15px] tracking-wide mt-1">AI365 Support</h3>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-white scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style dangerouslySetInnerHTML={{__html: `
              .scrollbar-hide::-webkit-scrollbar { display: none; }
            `}} />
            
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 px-4">
                <div className="bg-blue-50 w-16 h-16 flex items-center justify-center rounded-full text-blue-600 text-xl font-bold">
                  AI
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Send us a message</h3>
                  <p className="text-sm text-gray-500">
                    We usually respond in a few seconds. Ask us anything about the platform!
                  </p>
                </div>
              </div>
            ) : (
              messages.map((m, index) => {
                return (
                <div key={m.id || index} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex flex-col max-w-[85%] ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div 
                      className={`px-4 py-3 text-[15px] leading-relaxed
                      ${m.role === 'user' 
                        ? 'bg-slate-800 text-white rounded-2xl rounded-br-sm' 
                        : 'bg-gray-100 text-gray-800 rounded-2xl rounded-bl-sm'}`}
                    >
                      {m.parts && m.parts.length > 0 ? (
                        m.parts.map((part, i) => {
                          if (part.type === 'text') {
                            return (
                              <div key={i} className={`prose prose-sm max-w-none ${m.role === 'user' ? 'prose-invert prose-p:leading-snug prose-p:m-0' : 'prose-p:leading-snug prose-p:my-1 prose-ul:my-1'}`}>
                                <ReactMarkdown>{part.text}</ReactMarkdown>
                              </div>
                            );
                          }
                          return null;
                        })
                      ) : (
                        <div className={`prose prose-sm max-w-none ${m.role === 'user' ? 'prose-invert prose-p:leading-snug prose-p:m-0' : 'prose-p:leading-snug prose-p:my-1 prose-ul:my-1'}`}>
                          <ReactMarkdown>{m.content || ''}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                );
              })
            )}
            
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex justify-start">
                <div className="flex flex-col max-w-[85%] items-start">
                  <div className="px-5 py-4 bg-gray-100 text-gray-800 rounded-2xl rounded-bl-sm">
                    <div className="flex space-x-1.5 items-center h-2">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="bg-white border-t border-gray-100 z-10">
            <form onSubmit={handleSubmit} className="flex items-end p-2 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Type your message..."
                rows={1}
                className="w-full bg-transparent border-0 text-gray-900 py-3 pl-4 pr-12 text-[15px] placeholder:text-gray-400 focus:outline-none focus:ring-0 resize-none max-h-32"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-3 bottom-3 p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all disabled:opacity-30 disabled:hover:bg-slate-900 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-900 hover:bg-slate-800 text-white rounded-full p-4 shadow-[0_8px_30px_rgb(15,23,42,0.4)] transition-transform hover:scale-105 active:scale-95 flex items-center justify-center z-50"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        )}
      </button>
    </div>
  );
}
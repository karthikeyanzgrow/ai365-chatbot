'use client';

import { useChat } from '@ai-sdk/react';
import { useState, useRef, useEffect } from 'react';
import { Send, X, MessageSquare, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatWidget() {
  const [chatId, setChatId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const { messages, sendMessage, status } = useChat({
    body: {
      chatId,
    } as any,
    onResponse: (response: Response) => {
      const id = response.headers.get('x-chat-id');
      if (id && !chatId) {
        setChatId(id);
      }
    }
  } as any);

  const isLoading = status !== 'ready' && status !== 'error';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    sendMessage({ text: input });
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2, ease: 'easeOut' } }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="mb-5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_12px_40px_-15px_rgba(0,0,0,0.4)] border border-gray-200/50 overflow-hidden w-[360px] sm:w-[420px] h-[600px] max-h-[80vh] flex flex-col"
          >
            {/* Widget Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-4 flex justify-between items-center z-10 shadow-md">
              <div className="flex items-center gap-3 text-white">
                <div className="bg-white/10 p-2 rounded-xl w-10 h-10 flex items-center justify-center font-bold text-sm shadow-inner backdrop-blur-sm border border-white/20 relative">
                  AI
                </div>
                <div>
                  <h3 className="font-semibold text-[15px] tracking-wide">AI365 Support</h3>
                  <p className="text-xs text-slate-300 font-medium opacity-80">Typically replies instantly</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white hover:bg-white/10 rounded-full p-2 transition-all active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-transparent scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <style dangerouslySetInnerHTML={{__html: `
                .scrollbar-hide::-webkit-scrollbar { display: none; }
              `}} />
              
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-5 px-4 animate-in fade-in zoom-in duration-500">
                  <div className="bg-gradient-to-tr from-blue-100 to-blue-50 w-20 h-20 flex items-center justify-center rounded-3xl shadow-sm border border-blue-100/50 rotate-3">
                    <MessageSquare className="w-8 h-8 text-blue-600 -rotate-3" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 text-lg">How can we help?</h3>
                    <p className="text-[15px] text-gray-500 leading-relaxed max-w-[250px]">
                      Ask us anything about the platform, features, or billing. We're here 24/7.
                    </p>
                  </div>
                </div>
              ) : (
                messages.map((m, index) => {
                  return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    key={m.id || index} 
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex flex-col max-w-[88%] ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div 
                        className={`px-4 py-3 text-[15px] leading-relaxed shadow-sm backdrop-blur-sm
                        ${m.role === 'user' 
                          ? 'bg-slate-900 text-white rounded-[20px] rounded-br-sm' 
                          : 'bg-white border border-gray-100 text-gray-800 rounded-[20px] rounded-bl-sm'}`}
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
                            <ReactMarkdown>{(m as any).content || ''}</ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                  );
                })
              )}
              
              {isLoading && messages[messages.length - 1]?.role === 'user' && (
                <div className="flex justify-start">
                  <div className="flex flex-col max-w-[85%] items-start">
                    <div className="px-5 py-4 bg-white border border-gray-100 shadow-sm text-gray-800 rounded-[20px] rounded-bl-sm flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                      <span className="text-sm text-gray-500 font-medium">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-100 z-10 p-3 shadow-[0_-4px_20px_-15px_rgba(0,0,0,0.1)]">
              <form onSubmit={handleSubmit} className="flex items-end relative bg-gray-50 rounded-2xl border border-gray-200/60 focus-within:ring-2 focus-within:ring-slate-900/10 focus-within:border-slate-900/20 transition-all">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInput}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  placeholder="Message AI365 Support..."
                  rows={1}
                  className="w-full bg-transparent border-0 text-gray-900 py-3.5 pl-4 pr-12 text-[15px] placeholder:text-gray-400 focus:outline-none focus:ring-0 resize-none max-h-32"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 bottom-2 p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all disabled:opacity-30 disabled:hover:bg-slate-900 flex items-center justify-center shadow-sm"
                >
                  <Send className="w-4 h-4 -ml-0.5 mt-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.1 } }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="bg-slate-900 text-white rounded-full p-4 shadow-[0_8px_30px_rgb(15,23,42,0.4)] flex items-center justify-center z-50 group relative"
          >
            <MessageSquare className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
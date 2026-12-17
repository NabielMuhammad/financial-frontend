import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, X, MessageCircle, Minimize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import apiService from '../services/api';
import { sanitizeInput } from '../utils/security';

const SESSION_KEY = 'investmentor_chat';

const ChatbotSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : [{ type: 'bot', text: 'Halo! \ud83d\udc4b Saya Asisten Investasi AI. Tanyakan apa saja seputar investasi saham Indonesia.' }];
    } catch { return [{ type: 'bot', text: 'Halo! \ud83d\udc4b Saya Asisten Investasi AI. Tanyakan apa saja seputar investasi saham Indonesia.' }]; }
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(['Apa itu saham?', 'PE ratio?', 'Diversifikasi']);
  const [unreadCount, setUnreadCount] = useState(0);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messages.length > 1) sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages.slice(-50)));
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length > 1) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => { if (isOpen) setUnreadCount(0); }, [isOpen]);

  const handleSend = async (messageText) => {
    const rawText = typeof messageText === 'string' ? messageText.trim() : '';
    if (!rawText || isLoading) return;
    const text = sanitizeInput(rawText);
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput(''); setIsLoading(true); setSuggestions([]);
    try {
      const response = await apiService.sendChatMessage(rawText);
      setMessages(prev => [...prev, { type: 'bot', text: response.reply || 'Maaf, terjadi kesalahan.' }]);
      if (response.suggestions?.length > 0) setSuggestions(response.suggestions);
      if (!isOpen) setUnreadCount(c => c + 1);
    } catch {
      setMessages(prev => [...prev, { type: 'bot', text: 'Maaf, server sedang bermasalah. Coba lagi nanti. \ud83d\udd27' }]);
    } finally { setIsLoading(false); }
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(input); } };

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="mb-3 w-[360px] max-w-[calc(100vw-2rem)] animate-scale-in">
          <div className="glass-card overflow-hidden flex flex-col" style={{ height: isMinimized ? '56px' : '500px' }}>
            <div className="bg-gradient-to-r from-accent-blue/10 via-accent-purple/10 to-accent-cyan/10 px-4 py-3 border-b border-white/5 flex items-center justify-between flex-shrink-0 cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-accent-blue/10"><Bot className="h-4 w-4 text-accent-blue" /></div>
                <div>
                  <h3 className="text-white font-semibold text-sm">InvestMentor AI</h3>
                  <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" /><span className="text-dark-500 text-[10px]">Online</span></div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="p-1.5 rounded-lg text-dark-500 hover:text-white hover:bg-white/10 transition-all"><Minimize2 className="h-3.5 w-3.5" /></button>
                <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="p-1.5 rounded-lg text-dark-500 hover:text-white hover:bg-white/10 transition-all"><X className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900/60">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className="max-w-[85%]">
                        <div className="flex items-center gap-1.5 mb-1 px-0.5">
                          {msg.type === 'user' ? <span className="text-dark-600 text-[10px] ml-auto">Anda</span> : <><Bot className="h-3 w-3 text-accent-blue" /><span className="text-dark-600 text-[10px]">AI</span></>}
                        </div>
                        <div className={`px-3.5 py-2.5 text-sm leading-relaxed ${msg.type === 'user' ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white rounded-2xl rounded-br-sm' : 'glass-card-light text-dark-200 rounded-2xl rounded-bl-sm'}`}>
                          {msg.type === 'bot' ? (
                            <ReactMarkdown components={{ p: ({children}) => <p className="mb-1.5 last:mb-0">{children}</p>, ul: ({children}) => <ul className="list-disc list-inside space-y-0.5 mb-1.5">{children}</ul>, strong: ({children}) => <strong className="text-white font-semibold">{children}</strong>, code: ({children}) => <code className="bg-dark-800 px-1.5 py-0.5 rounded text-accent-cyan text-xs">{children}</code> }}>{msg.text}</ReactMarkdown>
                          ) : msg.text}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start"><div className="glass-card-light px-4 py-3 rounded-2xl rounded-bl-sm"><div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce" /><div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} /><div className="w-1.5 h-1.5 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} /></div></div></div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                {suggestions.length > 0 && !isLoading && (
                  <div className="px-4 py-2.5 border-t border-white/5 bg-dark-900/40 flex-shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                      {suggestions.map((s, i) => (<button key={i} onClick={() => handleSend(s)} className="px-2.5 py-1 glass-card-light text-xs text-accent-blue hover:bg-accent-blue/10 rounded-full transition-all">{s}</button>))}
                    </div>
                  </div>
                )}
                <div className="p-3 border-t border-white/5 flex gap-2 flex-shrink-0">
                  <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} className="input-glow flex-1 text-sm py-2.5" placeholder="Ketik pertanyaan..." disabled={isLoading} />
                  <button onClick={() => handleSend(input)} disabled={isLoading || !input.trim()} className="p-2.5 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white hover:shadow-lg hover:shadow-accent-blue/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="chat-fab relative" aria-label={isOpen ? 'Tutup chat' : 'Buka chat'}>
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        {unreadCount > 0 && !isOpen && <span className="chat-badge">{unreadCount}</span>}
      </button>
    </div>
  );
};

export default ChatbotSection;
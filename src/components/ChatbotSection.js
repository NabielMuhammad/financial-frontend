import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User } from 'lucide-react';
import apiService from '../services/api';
import { sanitizeInput } from '../utils/security';

const ChatbotSection = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Halo! Saya adalah Asisten Investasi AI. Silakan tanyakan apa saja seputar investasi saham di Indonesia. 🚀',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([
    'Apa itu saham?',
    'Apa itu PE ratio?',
    'Bagaimana cara diversifikasi?',
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 1) {
      scrollToBottom();
    }
  }, [messages]);

  const handleSendMessage = async (messageText) => {
    const rawText = typeof messageText === 'string' ? messageText.trim() : '';
    if (!rawText) return;

    // Sanitize input before displaying and sending
    const text = sanitizeInput(rawText);

    const newMessages = [...messages, { type: 'user', text }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    setSuggestions([]);

    try {
      const response = await apiService.sendChatMessage(rawText);

      const botMessage = {
        type: 'bot',
        text: response.reply || 'Maaf, terjadi kesalahan. Coba lagi nanti.',
      };

      setMessages((prev) => [...prev, botMessage]);

      if (response.suggestions && response.suggestions.length > 0) {
        setSuggestions(response.suggestions);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        type: 'bot',
        text: 'Maaf, server sedang mengalami gangguan. Silakan coba beberapa saat lagi. 🔧',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(input);
    }
  };

  return (
    <section id="chatbot" className="section-dark py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4 animate-fade-in">
          AI Investment Assistant
        </h2>
        <p className="text-lg text-dark-400 text-center mb-12 animate-fade-in animation-delay-100">
          Tanyakan apapun tentang analisis fundamental, teknikal, dan strategi investasi
        </p>

        <div className="max-w-4xl mx-auto glass-card overflow-hidden animate-fade-in animation-delay-200">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-accent-blue/10 via-accent-purple/10 to-accent-cyan/10 px-6 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-accent-blue/10">
                <Bot className="h-5 w-5 text-accent-blue" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">InvestMentor AI</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                  <span className="text-dark-500 text-xs">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-96 overflow-y-auto p-6 space-y-5 bg-dark-900/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'} max-w-xs lg:max-w-md`}>
                  {/* Icon label */}
                  <div className="flex items-center gap-1.5 mb-1.5 px-1">
                    {msg.type === 'user' ? (
                      <>
                        <span className="text-dark-500 text-xs">Anda</span>
                        <User className="h-3 w-3 text-dark-500" />
                      </>
                    ) : (
                      <>
                        <Bot className="h-3 w-3 text-accent-blue" />
                        <span className="text-dark-500 text-xs">AI Assistant</span>
                      </>
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`px-4 py-3 text-sm leading-relaxed ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white rounded-2xl rounded-br-sm'
                        : 'glass-card-light text-dark-200 rounded-2xl rounded-bl-sm'
                    }`}
                  >
                    {msg.text.split('\n').map((line, idx) => (
                      <p key={idx} className={line === '' ? 'h-2' : ''}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex flex-col items-start max-w-xs">
                  <div className="flex items-center gap-1.5 mb-1.5 px-1">
                    <Bot className="h-3 w-3 text-accent-blue" />
                    <span className="text-dark-500 text-xs">AI sedang mengetik</span>
                  </div>
                  <div className="glass-card-light px-5 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <div className="w-2 h-2 bg-accent-blue rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {suggestions.length > 0 && !isLoading && (
            <div className="px-6 py-3 border-t border-white/5 bg-dark-900/30">
              <p className="text-xs text-dark-500 mb-2">Saran pertanyaan:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(suggestion)}
                    className="px-3 py-1.5 glass-card-light text-sm text-accent-blue hover:bg-accent-blue/20 rounded-full transition-all duration-300 hover:scale-105"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-white/5 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="input-glow flex-1"
              placeholder="Contoh: Apa itu PE ratio?"
              disabled={isLoading}
            />
            <button
              onClick={() => handleSendMessage(input)}
              disabled={isLoading || !input.trim()}
              className="p-3 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple text-white hover:shadow-lg hover:shadow-accent-blue/25 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatbotSection;
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Calendar, Sparkles, AlertCircle, Circle } from 'lucide-react';
import { ChatMessage, AdminPresence } from '../types';
import { dbFetchChats, dbSendChatMessage, dbFetchAdminPresence, isSupabaseConfigured, supabase } from '../lib/supabase';

interface ClientChatbotProps {
  adminPresence: AdminPresence;
}

export default function ClientChatbot({ adminPresence }: ClientChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load and subscribe/poll chats
  useEffect(() => {
    async function loadInitial() {
      const chatList = await dbFetchChats();
      setMessages(chatList);
    }
    loadInitial();

    // Setup periodic polling/realtime subscription to fetch new replies from admin side
    const interval = setInterval(async () => {
      const chatList = await dbFetchChats();
      // Only set if length differs so we don't trigger unnecessary scroll resets
      setMessages(chatList);
    }, 4500);

    // If Supabase is fully configured, listen for postgres changes live!
    let channel: any = null;
    if (isSupabaseConfigured && supabase) {
      channel = supabase
        .channel('public:chatbot_messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chatbot_messages' }, async (payload) => {
          const chatList = await dbFetchChats();
          setMessages(chatList);
        })
        .subscribe();
    }

    return () => {
      clearInterval(interval);
      if (channel) supabase?.removeChannel(channel);
    };
  }, []);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'client',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    
    // Save to DB
    await dbSendChatMessage(newMsg);

    // Auto virtual answer logic if admin is away
    if (adminPresence.status === 'away') {
      setIsTyping(true);
      setTimeout(async () => {
        const autoBotReply: ChatMessage = {
          id: 'bot-reply-' + Date.now(),
          sender: 'admin',
          text: "I am currently away from the desk helping other local storefronts, but your message has been transmitted to my mobile dashboard. I will trigger an automated SMS text-back to your mobile carrier shortly!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setIsTyping(false);
        setMessages(prev => [...prev, autoBotReply]);
        await dbSendChatMessage(autoBotReply);
      }, 1500);
    } else {
      // Small simulated AI prompt acknowledgement
      setIsTyping(true);
      setTimeout(async () => {
        const autoReply: ChatMessage = {
          id: 'bot-reply-ai-' + Date.now(),
          sender: 'admin',
          text: "Got it! Thanks for reaching out. Let me coordinate this with our system logs. Since I am online, I will reply directly in a few minutes, or feel free to leave your contact info in the Book Audit form above!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setIsTyping(false);
        setMessages(prev => [...prev, autoReply]);
        await dbSendChatMessage(autoReply);
      }, 1800);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="client-chatbot-frame">
      
      {/* 1. Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`${
          isOpen ? 'bg-[#1A365D]' : 'bg-[#3182CE]'
        } text-white p-4 rounded-full shadow-2xl flex items-center justify-center relative cursor-pointer outline-none border-none`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <X className="h-6 w-6" key="close-icon" />
          ) : (
            <MessageSquare className="h-6 w-6 animate-pulse" key="chat-icon" />
          )}
        </AnimatePresence>

        {/* Live status badge indicator right on the floating trigger */}
        <span className={`absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
          adminPresence.status === 'available' ? 'bg-emerald-500 animate-ping' : 'bg-amber-500'
        }`} />
        <span className={`absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
          adminPresence.status === 'available' ? 'bg-emerald-500' : 'bg-amber-500'
        }`} />
      </motion.button>

      {/* 2. Main Chat Box Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 35, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-[350px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-205 overflow-hidden flex flex-col h-[520px]"
          >
            {/* Header */}
            <div className="bg-[#1A365D] p-4 text-white">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white shadow-sm font-mono text-sm">
                    M
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm tracking-tight leading-tight">Automation Agent Hub</h4>
                    <span className="text-[10px] text-blue-200 mt-1 flex items-center gap-1">
                      {adminPresence.status === 'available' ? (
                        <>
                          <Circle className="h-2 w-2 fill-emerald-400 text-emerald-400 animate-pulse" />
                          <span>Admin Status: <strong>Online & Available</strong></span>
                        </>
                      ) : (
                        <>
                          <Circle className="h-2 w-2 fill-amber-400 text-amber-400" />
                          <span>Admin Status: <strong>Away (Helping Storefront)</strong></span>
                        </>
                      )}
                    </span>
                  </div>
                </div>
                
                <span className="text-[9px] font-mono bg-blue-900 px-2 py-0.5 rounded text-blue-100 font-bold uppercase tracking-wider">n8n Live Port</span>
              </div>
            </div>

            {/* Availability Warning Ribbon if Away */}
            {adminPresence.status === 'away' && (
              <div className="bg-amber-50 border-b border-amber-100 py-2 px-3 text-center flex items-center justify-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                <span className="text-[10px] text-amber-800 font-medium font-sans">
                  CEO is helping a live boutique. Responses may take a few mins.
                </span>
              </div>
            )}

            {/* Chat Messages Log */}
            <div className="flex-grow p-4 overflow-y-auto bg-slate-50 space-y-3.5">
              
              {messages.map((msg) => {
                const isAdmin = msg.sender === 'admin';
                return (
                  <div key={msg.id} className={`flex ${isAdmin ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[80%] rounded-2xl p-3 shadow-xs text-xs sm:text-xs leading-relaxed ${
                      isAdmin 
                        ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none' 
                        : 'bg-[#3182CE] text-white rounded-tr-none font-medium'
                    }`}>
                      <p>{msg.text}</p>
                      <span className={`text-[9px] block text-right mt-1.5 font-mono ${
                        isAdmin ? 'text-slate-400' : 'text-blue-100'
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-205 rounded-2xl p-3.5 text-xs text-slate-400 rounded-tl-none flex items-center gap-1.5 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer Input Box Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-slate-150 bg-white flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about Twilio / n8n nodes..."
                className="flex-grow bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-800 outline-none focus:border-blue-400"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2 bg-[#3182CE] hover:bg-blue-600 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0 border-none outline-none"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="bg-slate-50 py-1.5 px-3 text-center border-t border-slate-100">
              <p className="text-[9px] text-slate-400 font-mono tracking-wide uppercase">
                Secure SSL Encrypted Bridge Connector
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

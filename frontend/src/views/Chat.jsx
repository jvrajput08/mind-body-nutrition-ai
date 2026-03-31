import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, User, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your Mind & Body AI assistant. Need deeper insights on your meal plan or symptoms?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const profile = JSON.parse(localStorage.getItem('mb_profile')) || { diet: 'No Restrictions' };
      const history = JSON.parse(localStorage.getItem('mb_history')) || [];
      const latestPlan = history.length > 0 ? history[history.length - 1].analysis.mealPlan : null;

      const res = await axios.post('/api/chat', { 
        message: userMessage, 
        profile, 
        currentPlanContext: typeof latestPlan === 'object' ? JSON.stringify(latestPlan) : 'No plan generated yet'
      });

      setMessages(prev => [...prev, { role: 'ai', text: res.data.reply }]);
    } catch(err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, my connection was interrupted. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto h-[80vh] flex flex-col mt-4">
      <div className="bg-white rounded-t-3xl border-t border-x border-slate-200 p-6 flex flex-col h-full shadow-sm overflow-hidden">
        
        <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
            <MessageSquare size={24} />
          </div>
          <div>
             <h2 className="text-xl font-bold text-slate-800">Mind & Body AI Chat</h2>
             <p className="text-sm text-slate-400">Contextual nutrition & symptom consulting.</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-4 space-y-6 pb-20 custom-scrollbar">
          <AnimatePresence>
            {messages.map((m, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
                key={idx} className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${m.role === 'user' ? 'bg-slate-100 text-slate-400' : 'bg-primary-50 text-primary-600'}`}>
                  {m.role === 'user' ? <User size={18} /> : <BrainCircuit size={18} />}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-4 ${m.role === 'user' ? 'bg-slate-900 text-white rounded-tr-sm' : 'bg-slate-50 border border-slate-100 text-slate-700 rounded-tl-sm prose prose-sm'}`}>
                  {m.text.split('\n').map((line, i) => <p key={i} className="my-1">{line}</p>)}
                </div>
              </motion.div>
            ))}
            {loading && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                  <BrainCircuit size={18} className="animate-pulse" />
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 rounded-tl-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-300 animate-bounce"></span>
                  <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{animationDelay: '150ms'}}></span>
                  <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{animationDelay: '300ms'}}></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

      </div>

      <div className="bg-white rounded-b-3xl border-b border-x border-slate-200 p-4 shadow-sm relative">
        <form onSubmit={handleSend} className="relative flex items-center">
          <input 
            type="text" 
            value={input} 
            onChange={e => setInput(e.target.value)} 
            placeholder="Ask about your diet, symptoms, or to tweak your plan..."
            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-6 py-4 pr-16 outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || loading}
            className="absolute right-2 p-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </motion.div>
  );
}

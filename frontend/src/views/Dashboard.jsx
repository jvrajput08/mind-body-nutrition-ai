import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { HeartPulse, TrendingUp, CalendarDays, BrainCircuit, Activity } from 'lucide-react';
import axios from 'axios';

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [report, setReport] = useState(null);
  const [loadingReport, setLoadingReport] = useState(false);

  useEffect(() => {
    const rawHistory = localStorage.getItem('mb_history');
    if (rawHistory) {
      const parsed = JSON.parse(rawHistory);
      setHistory(parsed.sort((a,b) => new Date(a.date) - new Date(b.date)));
    }
  }, []);

  const latestScore = history.length > 0 ? history[history.length - 1].score : null;

  const generateReport = async () => {
    setLoadingReport(true);
    try {
      const profileStr = localStorage.getItem('mb_profile');
      const profile = profileStr ? JSON.parse(profileStr) : {};
      const res = await axios.post('/api/weekly-report', { history, profile });
      setReport(res.data.report);
    } catch(e) {
      console.error(e);
      setReport("Your weekly summary is delayed right now. Keep eating greens!");
    } finally {
      setLoadingReport(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 mt-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-3">
            <LayoutDashboardIcon className="text-primary-500" /> Executive Dashboard
          </h1>
          <p className="text-slate-500">Your metabolic and mental tracking headquarters.</p>
        </div>
        {history.length > 0 && (
          <button onClick={generateReport} disabled={loadingReport} className="flex flex-shrink-0 items-center gap-2 bg-gradient-to-r from-primary-600 to-secondary-600 px-6 py-2.5 rounded-full text-white font-medium hover:shadow-lg disabled:opacity-50 transition-all">
            {loadingReport ? <BrainCircuit className="animate-pulse" size={18} /> : <CalendarDays size={18} />} 
            {loadingReport ? 'Generating AI Report...' : 'Generate Weekly Report'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
            <HeartPulse size={32} />
          </div>
          <h2 className="text-slate-500 font-semibold mb-1">Current Health Score</h2>
          <div className="text-6xl font-black text-slate-800 tracking-tighter">
            {latestScore !== null ? latestScore : '--'}<span className="text-3xl text-slate-300">/100</span>
          </div>
          <p className="text-sm mt-4 text-slate-400">Based on recent symptom severity.</p>
        </div>

        <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <div className="flex items-center gap-2 mb-6 text-slate-700 font-bold">
             <TrendingUp size={20} className="text-secondary-500" /> Health Optimization Progress
           </div>
           <div className="h-48 w-full">
             {history.length > 1 ? (
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={history}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                   <XAxis dataKey="shortDate" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                   <YAxis hide domain={[0, 100]} />
                   <Tooltip cursor={{stroke: '#f1f5f9', strokeWidth: 2}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                   <Line type="stepAfter" dataKey="score" stroke="#3b82f6" strokeWidth={4} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                 </LineChart>
               </ResponsiveContainer>
             ) : (
               <div className="h-full flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
                 Take at least two Health Checks to build your chart.
               </div>
             )}
           </div>
        </div>
      </div>

      {report && (
        <motion.div initial={{opacity: 0, scale: 0.95}} animate={{opacity: 1, scale: 1}} className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-8 rounded-3xl shadow-xl border border-indigo-700">
          <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
             <BrainCircuit className="text-indigo-400" /> AI Weekly Intelligence Report
          </h3>
          <div className="prose prose-invert prose-indigo max-w-none">
             {report.split('\n').map((l, i) => <p key={i} className="leading-relaxed text-indigo-100">{l}</p>)}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function LayoutDashboardIcon(props) {
  return <Activity {...props} />;
}

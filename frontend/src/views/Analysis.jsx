import React, { useState } from 'react';
import axios from 'axios';
import { Activity, Apple, ChevronRight, BrainCircuit, ArrowRight, Save, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SymptomToggles from '../components/SymptomToggles';
import MoodToggles from '../components/MoodToggles';

export default function Analysis() {
  const [step, setStep] = useState('HOME');
  const [symptoms, setSymptoms] = useState([]);
  const [mood, setMood] = useState([]);
  const [results, setResults] = useState(null);
  
  const navigate = useNavigate();

  const startAnalysis = async () => {
    setStep('ANALYZING');
    try {
      const profile = JSON.parse(localStorage.getItem('mb_profile')) || { diet: "No Restrictions" };
      const response = await axios.post('/api/analyze', { symptoms, mood, profile });
      
      const resData = response.data;
      setResults(resData);
      
      // Calculate score & save history
      const score = Math.max(0, 100 - symptoms.length * 8 - mood.length * 6);
      const hist = JSON.parse(localStorage.getItem('mb_history') || '[]');
      hist.push({
        date: new Date().toISOString(),
        shortDate: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        score,
        symptoms,
        mood,
        analysis: resData
      });
      localStorage.setItem('mb_history', JSON.stringify(hist));

      setTimeout(() => setStep('RESULTS'), 1000);
    } catch (error) {
      console.error("Analysis failed", error);
      setStep('HEALTH_CHECK');
      alert("AI Analysis failed. Make sure backend is running.");
    }
  };

  const restart = () => {
    setSymptoms([]);
    setMood([]);
    setResults(null);
    setStep('HOME');
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      {step === 'HOME' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center text-center mt-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8 border border-primary-100">
            <Apple size={16} /> Precision Nutrition AI
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
            Your body and mood <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 block mt-2">tell us what you need.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-12 max-w-xl leading-relaxed">
            Run a deep metabolic and psychological mapping scan to uncover nutritional gaps hurting your performance.
          </p>
          <button 
            onClick={() => setStep('HEALTH_CHECK')}
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 font-semibold text-white transition-all duration-300 bg-slate-900 rounded-full hover:bg-slate-800 hover:shadow-2xl hover:shadow-slate-900/20 hover:-translate-y-1 active:scale-95 text-lg"
          >
            Start Health Scan
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </motion.div>
      )}

      {step === 'HEALTH_CHECK' && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="mb-10 text-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-2">Initialize Scan</h2>
             <p className="text-slate-500">Select parameters to feed the Gemini engine.</p>
          </div>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-6"><Activity size={24} className="text-primary-500" /> <h3 className="text-xl font-bold text-slate-800">Somatic Markers</h3></div>
              <SymptomToggles selected={symptoms} onChange={setSymptoms} />
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
               <div className="flex items-center gap-3 mb-6"><BrainCircuit size={24} className="text-secondary-500" /> <h3 className="text-xl font-bold text-slate-800">Neurological State</h3></div>
               <MoodToggles selected={mood} onChange={setMood} />
            </div>
          </div>
          <div className="mt-12 flex justify-end">
            <button onClick={startAnalysis} disabled={symptoms.length === 0 && mood.length === 0}
               className="group inline-flex items-center gap-2 px-8 py-4 font-bold text-white transition-all duration-300 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full hover:shadow-xl active:scale-95 disabled:opacity-50 text-lg">
              Execute Analysis <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </motion.div>
      )}

      {step === 'ANALYZING' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-[50vh] flex flex-col items-center justify-center text-center">
            <div className="relative w-32 h-32 mb-10">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-[6px] border-slate-100 rounded-full"></motion.div>
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-[6px] border-secondary-500 rounded-full border-t-transparent border-l-transparent"></motion.div>
               <motion.div animate={{ rotate: 360, scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute inset-2 border-[4px] border-primary-500 rounded-full border-b-transparent border-r-transparent"></motion.div>
               <BrainCircuit className="absolute inset-0 m-auto text-slate-700 animate-pulse" size={40} />
            </div>
            <motion.h2 animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
               Processing Pathways...
            </motion.h2>
            <p className="text-slate-500 text-lg">Applying dietary context & synthesizing meal plans.</p>
        </motion.div>
      )}

      {step === 'RESULTS' && results && (
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-8">
            <motion.div variants={staggerItem} className="text-center mb-12">
               <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Neural Diagnosis Complete</h2>
               <p className="text-slate-500 text-lg max-w-2xl mx-auto">{results.healthExplanation}</p>
            </motion.div>

            <motion.div variants={staggerItem} className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-red-100 group">
                 <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500"><Activity size={20}/></div>
                   Detected Deficiencies
                 </h3>
                 <div className="space-y-4">
                   {results.possibleDeficiencies?.map(d => (
                     <div key={d.nutrient} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-red-50/50 transition-colors">
                       <h4 className="font-bold text-red-600 mb-1">{d.nutrient}</h4>
                       <p className="text-sm text-slate-600">{d.cause}</p>
                     </div>
                   ))}
                 </div>
               </div>

               <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100 group">
                 <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500"><Apple size={20}/></div>
                   Healing Foods
                 </h3>
                 <div className="space-y-4">
                   {results.recommendedFoods?.map(f => (
                     <div key={f.food} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-emerald-50/50 transition-colors">
                       <h4 className="font-bold text-emerald-600 mb-1">{f.food}</h4>
                       <p className="text-sm text-slate-600 mb-2">{f.benefit}</p>
                       <span className="inline-block px-3 py-1 bg-white rounded-lg text-xs font-medium border border-slate-200 text-slate-500">{f.portion}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </motion.div>

            <motion.div variants={staggerItem} className="bg-gradient-to-br from-slate-900 to-slate-800 p-10 rounded-3xl shadow-2xl text-white relative overflow-hidden">
               <div className="absolute right-0 top-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-12 translate-x-12"></div>
               <h3 className="text-3xl font-extrabold mb-8 flex items-center gap-4 relative z-10">
                 <div className="bg-white/10 p-3 rounded-2xl"><Apple className="text-primary-400 text-xl" /></div>
                 Targeted Meal Plan
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                   <div className="text-primary-400 font-bold mb-3 uppercase tracking-wider text-sm flex items-center gap-2">Breakfast</div>
                   <p className="text-slate-200 text-lg leading-relaxed">{results.mealPlan?.breakfast}</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                   <div className="text-secondary-400 font-bold mb-3 uppercase tracking-wider text-sm flex items-center gap-2">Lunch</div>
                   <p className="text-slate-200 text-lg leading-relaxed">{results.mealPlan?.lunch}</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                   <div className="text-indigo-400 font-bold mb-3 uppercase tracking-wider text-sm flex items-center gap-2">Dinner</div>
                   <p className="text-slate-200 text-lg leading-relaxed">{results.mealPlan?.dinner}</p>
                 </div>
               </div>
               
               <div className="mt-8 flex justify-end">
                 <button onClick={() => navigate('/chat')} className="text-sm font-medium text-slate-300 hover:text-white hover:underline flex items-center gap-2">Tweak Plan in AI Chat <ArrowRight size={16}/></button>
               </div>
            </motion.div>

            <motion.div variants={staggerItem} className="flex justify-center mt-12 gap-4 pb-12">
               <button onClick={restart} className="flex items-center gap-2 px-6 py-3 font-medium text-slate-600 transition-colors bg-white border border-slate-200 rounded-full hover:bg-slate-50">
                 <RotateCcw size={18} /> Run New Scan
               </button>
               <button onClick={() => navigate('/')} className="flex items-center gap-2 px-6 py-3 font-medium text-white transition-colors bg-slate-900 rounded-full hover:bg-slate-800">
                 <Save size={18} /> View Dashboard
               </button>
            </motion.div>
        </motion.div>
      )}
    </div>
  );
}

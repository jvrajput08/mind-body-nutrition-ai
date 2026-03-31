import React, { useState, useEffect } from 'react';
import { User, Save, CheckCircle2, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  const [profile, setProfile] = useState({
    age: '',
    gender: 'Prefer not to say',
    diet: 'No Restrictions'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('mb_profile');
    if (data) setProfile(JSON.parse(data));
  }, []);

  const handleSave = () => {
    localStorage.setItem('mb_profile', JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto mt-8"
    >
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-primary-100 text-primary-600 flex items-center justify-center rounded-2xl">
            <User size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Your Health Profile</h1>
            <p className="text-slate-500">Customize your AI recommendations by setting your biological baseline.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
            <input 
              type="number" 
              value={profile.age}
              onChange={e => setProfile({...profile, age: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. 28"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Biological Gender Settings (for mapping hormonal macros)</label>
            <select 
              value={profile.gender}
              onChange={e => setProfile({...profile, gender: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Leaf size={16} className="text-emerald-500" /> Dietary Preferences
            </label>
            <select 
              value={profile.diet}
              onChange={e => setProfile({...profile, diet: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
            >
              <option>No Restrictions</option>
              <option>Vegetarian</option>
              <option>Vegan</option>
              <option>Keto</option>
              <option>Gluten-Free</option>
            </select>
            <p className="text-xs text-slate-400 mt-2">The AI will strictly omit ingredients violating this preference from your meal plan.</p>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-all active:scale-95"
          >
            {saved ? <><CheckCircle2 size={18} className="text-emerald-400" /> Saved</> : <><Save size={18} /> Save Profile</>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

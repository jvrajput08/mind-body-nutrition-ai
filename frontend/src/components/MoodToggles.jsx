import React from 'react';

const MOODS = [
  'stressed', 'low energy', 'irritated', 'anxious', 'sad',
  'lethargic', 'overwhelmed', 'mood swings', 'apathetic'
];

export default function MoodToggles({ selected, onChange }) {
  const toggleMood = (m) => {
    if (selected.includes(m)) {
      onChange(selected.filter(i => i !== m));
    } else {
      onChange([...selected, m]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {MOODS.map((m) => (
        <button
          key={m}
          role="switch"
          aria-pressed={selected.includes(m)}
          aria-label={`Toggle ${m}`}
          onClick={(e) => {
            e.preventDefault();
            toggleMood(m);
          }}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 transform active:scale-95 ${
            selected.includes(m) 
              ? 'bg-secondary-500 text-white shadow-lg shadow-secondary-500/30 ring-2 ring-secondary-500 ring-offset-2 ring-offset-slate-50' 
              : 'bg-white text-slate-600 border border-slate-200 hover:border-secondary-400 hover:text-secondary-600 hover:shadow-sm'
          }`}
        >
          {m.charAt(0).toUpperCase() + m.slice(1)}
        </button>
      ))}
    </div>
  );
}

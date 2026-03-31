import React from 'react';

const SYMPTOMS = [
  'tiredness', 'hair fall', 'weak nails', 'low immunity', 'brain fog',
  'joint pain', 'muscle cramps', 'dry skin', 'pale skin', 'poor sleep'
];

export default function SymptomToggles({ selected, onChange }) {
  const toggleSymptom = (s) => {
    if (selected.includes(s)) {
      onChange(selected.filter(i => i !== s));
    } else {
      onChange([...selected, s]);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {SYMPTOMS.map((s) => (
        <button
          key={s}
          role="switch"
          aria-pressed={selected.includes(s)}
          aria-label={`Toggle ${s}`}
          onClick={(e) => {
            e.preventDefault();
            toggleSymptom(s);
          }}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 transform active:scale-95 ${
            selected.includes(s) 
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 ring-2 ring-primary-500 ring-offset-2 ring-offset-slate-50' 
              : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-400 hover:text-primary-600 hover:shadow-sm'
          }`}
        >
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </button>
      ))}
    </div>
  );
}

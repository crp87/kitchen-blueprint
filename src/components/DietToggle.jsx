// src/components/DietToggle.jsx
import { useEffect, useState } from 'react';
import { DIET_OPTIONS } from '../utils/dietUtils';

export default function DietToggle() {
  const [diet, setDiet] = useState(() => localStorage.getItem('dietPreference') || 'Any');

  useEffect(() => {
    localStorage.setItem('dietPreference', diet);
    // dispatch an event so pages can react
    window.dispatchEvent(new CustomEvent('dietChange', { detail: diet }));
  }, [diet]);

  return (
    <select
      aria-label="Diet preference"
      value={diet}
      onChange={(e) => setDiet(e.target.value)}
      className="ml-2 rounded-lg px-3 py-2 bg-white/10 text-sm text-gray-800 dark:text-gray-100"
    >
      {DIET_OPTIONS.map(opt => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

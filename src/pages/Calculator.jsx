// src/pages/Calculator.jsx
import { useState, useRef, useEffect } from 'react';
import nutritionData from '../utils/nutritionData';

function format(n) { return Math.round(n*10)/10; }

// Get suggestions based on input
function getSuggestions(input) {
  const inputValue = input.toLowerCase();
  return Object.keys(nutritionData)
    .filter(key => key.toLowerCase().includes(inputValue))
    .slice(0, 5); // Limit to 5 suggestions
}

export default function Calculator(){
  const [rows, setRows] = useState([{ ingredient: '', qty: 100, found: false }]);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [activeRowIndex, setActiveRowIndex] = useState(null);
  const suggestionRefs = useRef([]);

  useEffect(() => {
    // Handle keyboard navigation for suggestions
    const handleKeyDown = (e) => {
      if (activeRowIndex === null) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSuggestion(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSuggestion(prev => prev > 0 ? prev - 1 : prev);
      } else if (e.key === 'Enter' && activeSuggestion >= 0) {
        e.preventDefault();
        update(activeRowIndex, 'ingredient', suggestions[activeSuggestion]);
        setSuggestions([]);
        setActiveSuggestion(-1);
      } else if (e.key === 'Escape') {
        setSuggestions([]);
        setActiveSuggestion(-1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [suggestions, activeSuggestion, activeRowIndex]);

  const update = (i, key, val) => {
    const next = [...rows];
    next[i][key] = val;
    // Check if ingredient exists when ingredient name changes
    if (key === 'ingredient') {
      const name = val.toLowerCase().trim();
      next[i].found = !!nutritionData[name];
      // Update suggestions when typing
      if (val.length > 0) {
        setSuggestions(getSuggestions(val));
        setActiveRowIndex(i);
        setActiveSuggestion(-1);
      } else {
        setSuggestions([]);
        setActiveRowIndex(null);
      }
    }
    setRows(next);
  };

  const addRow = () => setRows([...rows, { ingredient: '', qty: 100, found: false }]);

  const calculate = () => {
    let totals = { cal:0, protein:0, carbs:0, fat:0 };
    let newErrors = [];
    
    rows.forEach((r, idx) => {
      const name = r.ingredient.toLowerCase().trim();
      const item = nutritionData[name];
      const factor = (r.qty||0)/100;
      
      if (item) {
        totals.cal += (item.calories||0)*factor;
        totals.protein += (item.protein||0)*factor;
        totals.carbs += (item.carbs||0)*factor;
        totals.fat += (item.fat||0)*factor;
      } else if (name) {
        newErrors.push(`Row ${idx + 1}: "${r.ingredient}" not found in database`);
      }
    });
    
    setErrors(newErrors);
    setResult(totals);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="text-2xl font-bold">Calorie & Macronutrient Calculator</h2>
      <p className="mt-2 text-gray-600">Enter ingredient names (common names) and quantities in grams. Uses a small built-in lookup; add unknown items manually by entering a known name or leaving out.</p>
      <div className="mt-6 space-y-3">
        {rows.map((r,i)=> (
          <div key={i} className="flex gap-2 items-center">
            <div className="flex-1 relative">
              <div className="relative w-full">
                <input 
                  value={r.ingredient} 
                  onChange={e=>update(i,'ingredient',e.target.value)} 
                  onFocus={() => setActiveRowIndex(i)}
                  onBlur={() => {
                    // Delay hiding suggestions to allow clicks to register
                    setTimeout(() => {
                      setSuggestions([]);
                      setActiveRowIndex(null);
                      setActiveSuggestion(-1);
                    }, 200);
                  }}
                  placeholder="Ingredient (e.g., chicken)" 
                  className={`w-full rounded-lg p-2 border ${r.ingredient && (r.found ? 'border-green-500' : 'border-red-500')}`}
                />
                {r.ingredient && !r.found && (
                  <span className="absolute right-2 top-2 text-sm text-red-500">Not found</span>
                )}
                {suggestions.length > 0 && activeRowIndex === i && (
                  <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={suggestion}
                        ref={el => suggestionRefs.current[index] = el}
                        className={`px-4 py-2 cursor-pointer hover:bg-blue-50 ${
                          index === activeSuggestion ? 'bg-blue-100' : ''
                        }`}
                        onMouseEnter={() => setActiveSuggestion(index)}
                        onClick={() => {
                          update(i, 'ingredient', suggestion);
                          setSuggestions([]);
                          setActiveSuggestion(-1);
                        }}
                      >
                        <span className="font-medium">{suggestion}</span>
                        <span className="ml-2 text-sm text-gray-500">
                          ({nutritionData[suggestion].calories} cal/100g)
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <input 
              value={r.qty} 
              onChange={e=>update(i,'qty',Number(e.target.value))} 
              type="number" 
              min="0"
              className="w-28 rounded-lg p-2 border" 
            />
          </div>
        ))}
        <div className="flex gap-2">
          <button onClick={addRow} className="px-4 py-2 rounded-lg border">Add</button>
          <button onClick={calculate} className="px-4 py-2 rounded-lg bg-brand-500 text-white">Calculate</button>
        </div>
        {errors.length > 0 && (
          <div className="mt-4 p-4 rounded-lg bg-red-50 border border-red-200">
            <p className="text-red-700 font-medium">Some ingredients were not found:</p>
            <ul className="mt-2 text-sm text-red-600">
              {errors.map((error, i) => (
                <li key={i}>{error}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-red-600">Note: Only found ingredients are included in the calculation.</p>
          </div>
        )}
        {result && (
          <div className="mt-4 rounded-lg p-4 border bg-white/30">
            <div>Calories: <strong>{format(result.cal)}</strong> kcal</div>
            <div>Protein: <strong>{format(result.protein)}</strong> g</div>
            <div>Carbs: <strong>{format(result.carbs)}</strong> g</div>
            <div>Fat: <strong>{format(result.fat)}</strong> g</div>
          </div>
        )}
      </div>
    </main>
  );
}

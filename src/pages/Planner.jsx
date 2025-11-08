// src/pages/Planner.jsx
import { useEffect, useState, useRef } from 'react';
import { getPlanner, savePlanner } from '../utils/storage';
import { RECIPES } from '../data/recipes';

const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

// Categorize recipes by meal type
const mealCategories = {
  breakfast: ['Avocado Toast', 'Classic Omelette'],
  lunch: ['Tomato Pasta', 'Veggie Stir-fry'],
  dinner: ['Garlic Butter Shrimp', 'Tomato Pasta', 'Veggie Stir-fry']
};

// Get suggestions based on input and meal type
function getSuggestions(input, mealType) {
  const inputValue = input.toLowerCase();
  return mealCategories[mealType]
    .filter(recipe => recipe.toLowerCase().includes(inputValue))
    .slice(0, 4); // Limit to 4 suggestions
}

export default function Planner(){
  const [planner, setPlanner] = useState(() => getPlanner());
  const [suggestions, setSuggestions] = useState({ day: null, meal: null, items: [] });
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const suggestionRefs = useRef([]);

  useEffect(()=>{
    savePlanner(planner);
  },[planner]);

  // Handle keyboard navigation for suggestions
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!suggestions.items.length) return;
      
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSuggestion(prev => 
          prev < suggestions.items.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSuggestion(prev => prev > 0 ? prev - 1 : prev);
      } else if (e.key === 'Enter' && activeSuggestion >= 0) {
        e.preventDefault();
        setMeal(suggestions.day, suggestions.meal, suggestions.items[activeSuggestion]);
        setSuggestions({ day: null, meal: null, items: [] });
        setActiveSuggestion(-1);
      } else if (e.key === 'Escape') {
        setSuggestions({ day: null, meal: null, items: [] });
        setActiveSuggestion(-1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [suggestions, activeSuggestion]);

  const setMeal = (day, meal, value) => {
    const next = { ...planner };
    next[day] = next[day] || {};
    next[day][meal] = value;
    setPlanner(next);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h2 className="text-3xl font-extrabold">Weekly Meal Planner</h2>
      <p className="mt-2 text-gray-600">Assign recipes or write meal notes for each day. Saved locally in your browser.</p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {days.map(d=> (
          <div key={d} className="rounded-lg border border-blue-100 p-4 bg-white/40 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-blue-900">{d}</h3>
            <label className="block text-sm mt-2 text-gray-600">Breakfast</label>
            <div className="relative">
              <input 
                value={(planner[d] && planner[d].breakfast) || ''} 
                onChange={e => {
                  setMeal(d, 'breakfast', e.target.value);
                  const value = e.target.value;
                  if (value.length > 0) {
                    setSuggestions({
                      day: d,
                      meal: 'breakfast',
                      items: getSuggestions(value, 'breakfast')
                    });
                    setActiveSuggestion(-1);
                  } else {
                    setSuggestions({ day: null, meal: null, items: [] });
                  }
                }}
                onBlur={() => {
                  setTimeout(() => {
                    setSuggestions({ day: null, meal: null, items: [] });
                    setActiveSuggestion(-1);
                  }, 200);
                }}
                className="w-full rounded-lg p-2 mt-1 border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 outline-none transition-all duration-200" 
                placeholder="Add breakfast..."
              />
              {suggestions.day === d && suggestions.meal === 'breakfast' && suggestions.items.length > 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white rounded-lg shadow-lg border border-blue-100">
                  {suggestions.items.map((item, index) => (
                    <div
                      key={item}
                      ref={el => suggestionRefs.current[index] = el}
                      className={`px-3 py-2 cursor-pointer hover:bg-blue-50 ${
                        index === activeSuggestion ? 'bg-blue-100' : ''
                      }`}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      onClick={() => {
                        setMeal(d, 'breakfast', item);
                        setSuggestions({ day: null, meal: null, items: [] });
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <label className="block text-sm mt-2">Lunch</label>
            <div className="relative">
              <input 
                value={(planner[d] && planner[d].lunch) || ''} 
                onChange={e => {
                  setMeal(d, 'lunch', e.target.value);
                  const value = e.target.value;
                  if (value.length > 0) {
                    setSuggestions({
                      day: d,
                      meal: 'lunch',
                      items: getSuggestions(value, 'lunch')
                    });
                    setActiveSuggestion(-1);
                  } else {
                    setSuggestions({ day: null, meal: null, items: [] });
                  }
                }}
                onBlur={() => {
                  setTimeout(() => {
                    setSuggestions({ day: null, meal: null, items: [] });
                    setActiveSuggestion(-1);
                  }, 200);
                }}
                className="w-full rounded-lg p-2 mt-1 border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 outline-none transition-all duration-200"
                placeholder="Add lunch..."
              />
              {suggestions.day === d && suggestions.meal === 'lunch' && suggestions.items.length > 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white rounded-lg shadow-lg border border-blue-100">
                  {suggestions.items.map((item, index) => (
                    <div
                      key={item}
                      ref={el => suggestionRefs.current[index] = el}
                      className={`px-3 py-2 cursor-pointer hover:bg-blue-50 ${
                        index === activeSuggestion ? 'bg-blue-100' : ''
                      }`}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      onClick={() => {
                        setMeal(d, 'lunch', item);
                        setSuggestions({ day: null, meal: null, items: [] });
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <label className="block text-sm mt-2">Dinner</label>
            <div className="relative">
              <input 
                value={(planner[d] && planner[d].dinner) || ''} 
                onChange={e => {
                  setMeal(d, 'dinner', e.target.value);
                  const value = e.target.value;
                  if (value.length > 0) {
                    setSuggestions({
                      day: d,
                      meal: 'dinner',
                      items: getSuggestions(value, 'dinner')
                    });
                    setActiveSuggestion(-1);
                  } else {
                    setSuggestions({ day: null, meal: null, items: [] });
                  }
                }}
                onBlur={() => {
                  setTimeout(() => {
                    setSuggestions({ day: null, meal: null, items: [] });
                    setActiveSuggestion(-1);
                  }, 200);
                }}
                className="w-full rounded-lg p-2 mt-1 border border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 outline-none transition-all duration-200"
                placeholder="Add dinner..."
              />
              {suggestions.day === d && suggestions.meal === 'dinner' && suggestions.items.length > 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white rounded-lg shadow-lg border border-blue-100">
                  {suggestions.items.map((item, index) => (
                    <div
                      key={item}
                      ref={el => suggestionRefs.current[index] = el}
                      className={`px-3 py-2 cursor-pointer hover:bg-blue-50 ${
                        index === activeSuggestion ? 'bg-blue-100' : ''
                      }`}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      onClick={() => {
                        setMeal(d, 'dinner', item);
                        setSuggestions({ day: null, meal: null, items: [] });
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

// src/pages/Ingredients.jsx
import { useState, useEffect, useRef } from "react";
import { getRecipes } from "../api/api";
import IngredientTag from "../components/IngredientTag";
import RecipeCard from "../components/RecipeCard";
import Loading from "../components/Loading";
import Error from "../components/Error";
import nutritionData from '../utils/nutritionData';

// Get suggestions based on input
function getSuggestions(input, existingTags) {
  const inputValue = input.toLowerCase();
  return Object.keys(nutritionData)
    .filter(key => 
      key.toLowerCase().includes(inputValue) && 
      !existingTags.some(tag => tag.toLowerCase() === key.toLowerCase())
    )
    .slice(0, 5); // Limit to 5 suggestions
}

export default function Ingredients() {
  const [input, setInput] = useState("");
  const [tags, setTags] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const suggestionRefs = useRef([]);

  useEffect(() => {
    // Handle keyboard navigation for suggestions
    const handleKeyDown = (e) => {
      if (suggestions.length === 0) return;
      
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
        addTag(suggestions[activeSuggestion]);
      } else if (e.key === 'Escape') {
        setSuggestions([]);
        setActiveSuggestion(-1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [suggestions, activeSuggestion]);

  const addTag = (value) => {
    const v = value.trim();
    if (!v) return;
    if (tags.some(t => t.toLowerCase() === v.toLowerCase())) return;
    setTags(prev => [...prev, v]);
    setInput("");
    setSuggestions([]);
    setActiveSuggestion(-1);
  };

  const removeTag = (idx) => {
    setTags(prev => prev.filter((_, i) => i !== idx));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (tags.length === 0) return;

    setLoading(true);
    setErr("");
    setHasSearched(true);
    setRecipes([]);

    try {
      const res = await getRecipes({ ingredients: tags });
      if (res && res.data) {
        setRecipes(res.data);
      } else {
        setErr("No recipes data received. Please try again.");
      }
    } catch (error) {
      console.error("Error fetching recipes:", error);
      const errorMessage = error.message || "Failed to load recipes. Please try again.";
      setErr(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 animate-fade-in">
      <div className="mb-8 animate-fade-in-down">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">Select your ingredients</h2>
        <p className="mt-3 text-gray-600 font-medium text-lg">
          Add what you have in your kitchen. We'll suggest recipes that match.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-8 space-y-6 max-w-3xl">
        <div className="rounded-2xl border-2 border-blue-100 glass-enhanced p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up hover:scale-[1.01] backdrop-blur-lg bg-white/40">
          <label htmlFor="ingredient" className="block text-sm font-semibold text-gray-700 mb-3">
            Ingredient
          </label>
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                id="ingredient"
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (e.target.value.length > 0) {
                    setSuggestions(getSuggestions(e.target.value, tags));
                    setActiveSuggestion(-1);
                  } else {
                    setSuggestions([]);
                  }
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === "Tab") && activeSuggestion === -1) {
                    e.preventDefault();
                    addTag(input);
                  }
                }}
                onBlur={() => {
                  // Delay hiding suggestions to allow clicks to register
                  setTimeout(() => {
                    setSuggestions([]);
                    setActiveSuggestion(-1);
                  }, 200);
                }}
                placeholder="e.g., Tomato, Garlic, Olive Oil"
                className="w-full rounded-xl border-2 border-blue-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-300 bg-white/70 backdrop-blur-sm placeholder-gray-400 text-gray-700"
              />
              {suggestions.length > 0 && (
                <div className="absolute z-20 w-full mt-1 bg-white rounded-lg shadow-lg border border-blue-100 overflow-hidden">
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={suggestion}
                      ref={el => suggestionRefs.current[index] = el}
                      className={`px-4 py-3 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${
                        index === activeSuggestion ? 'bg-blue-100' : ''
                      }`}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      onClick={() => {
                        addTag(suggestion);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-gray-800">{suggestion}</span>
                        <span className="text-sm text-gray-500">
                          {nutritionData[suggestion].calories} cal/100g
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        P: {nutritionData[suggestion].protein}g | 
                        C: {nutritionData[suggestion].carbs}g | 
                        F: {nutritionData[suggestion].fat}g
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => addTag(input)}
              className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 text-sm font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Add
            </button>
          </div>

          {tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3 animate-fade-in-up">
              {tags.map((t, idx) => (
                <IngredientTag key={idx} label={t} onRemove={() => removeTag(idx)} />
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button
            type="button"
            onClick={() => { setTags([]); setInput(""); }}
            className="rounded-xl border-2 border-blue-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-blue-50 hover:border-blue-300 transform hover:scale-105 transition-all duration-300 bg-white/50"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={tags.length === 0 || loading}
            className="rounded-xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 px-8 py-3 text-sm font-semibold hover:from-indigo-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none btn-pulse relative border-2 border-white/30 text-white"
            style={{ color: 'white' }}
          >
            <span className="relative z-10" style={{ color: 'white' }}>
              {loading ? "Generating..." : "Generate Recipe"}
            </span>
          </button>
        </div>
      </form>

      {/* Recipe Results Section */}
      {hasSearched && (
        <div className="mt-12 animate-fade-in-up">
          <div className="mb-6">
            <h2 className="text-3xl font-extrabold gradient-text">Recipe Results</h2>
            {tags.length > 0 && (
              <p className="mt-2 text-gray-600 font-medium">
                Showing matches for: {tags.join(", ")}
              </p>
            )}
          </div>

          <div className="mt-6 mb-8">
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {tags.map((ing, idx) => (
                  <span 
                    key={idx} 
                    className="text-sm font-medium bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-4 py-2 rounded-full border border-blue-200 shadow-sm animate-scale-in hover:from-blue-200 hover:to-cyan-200 transition-colors duration-300"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            {loading && <Loading label="Fetching recipes..." />}
            {!loading && err && <Error message={err} />}
            {!loading && !err && (
              <>
                {recipes.length === 0 ? (
                  <div className="rounded-2xl border-2 border-gray-200 glass-enhanced p-8 text-center shadow-lg animate-fade-in-up">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-gray-700 font-medium">
                      No recipes found for selected ingredients. Try removing a few or adding common staples like Salt, Oil, Garlic.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recipes.map((r, idx) => <RecipeCard key={r.id} recipe={r} index={idx} />)}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
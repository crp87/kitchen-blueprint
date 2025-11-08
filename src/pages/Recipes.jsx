// src/pages/Recipes.jsx
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getRecipes } from "../api/api";
import RecipeCard from "../components/RecipeCard";
import Loading from "../components/Loading";
import Error from "../components/Error";

export default function Recipes() {
  const location = useLocation();
  const ingredients = location.state?.ingredients || [];
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    getRecipes({ ingredients })
      .then(res => {
        if (res && res.data) {
          setRecipes(res.data);
        } else {
          setErr("No recipes data received. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Error fetching recipes:", error);
        const errorMessage = error.message || "Failed to load recipes. Please try again.";
        setErr(errorMessage);
      })
      .finally(() => setLoading(false));
  }, [ingredients]);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-extrabold gradient-text">Recipes</h2>
          <p className="mt-2 text-gray-600 font-medium">
            {ingredients.length
              ? `Showing matches for: ${ingredients.join(", ")}`
              : "Showing all recipes"}
          </p>
        </div>
      </div>

      <div className="mt-6 mb-8">
        {ingredients.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {ingredients.map((ing, idx) => (
              <span 
                key={idx} 
                className="text-sm font-medium bg-gradient-to-r from-brand-200 to-accent-200 text-brand-800 px-4 py-2 rounded-full border border-brand-300/50 shadow-sm animate-scale-in"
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
    </main>
  );
}
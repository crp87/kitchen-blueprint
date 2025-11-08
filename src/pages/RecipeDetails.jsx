// src/pages/RecipeDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeById } from "../api/api";
import Loading from "../components/Loading";
import Error from "../components/Error";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    getRecipeById(id)
      .then(res => {
        if (res && res.data) {
          setRecipe(res.data);
        } else {
          setErr("Recipe data not available. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Error fetching recipe:", error);
        const errorMessage = error.message || "Recipe not found.";
        setErr(errorMessage);
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-extrabold gradient-text">Recipe Details</h2>
        <Link 
          to="/recipes" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors duration-300"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to recipes
        </Link>
      </div>

      <div className="mt-6">
        {loading && <Loading label="Loading recipe..." />}
        {!loading && err && <Error message={err} />}
        {!loading && recipe && (
          <article className="rounded-2xl border-2 border-gray-200 glass-enhanced overflow-hidden shadow-xl animate-fade-in-up hover:shadow-2xl transition-all duration-300">
            <div className="relative">
              <img
                src={recipe.image}
                alt={recipe.name}
                className="h-64 sm:h-80 w-full object-cover"
                loading="lazy"
              />
              {(recipe.category || recipe.area) && (
                <div className="absolute top-4 right-4 flex gap-2">
                  {recipe.category && (
                    <span className="px-3 py-1 rounded-full bg-brand-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                      {recipe.category}
                    </span>
                  )}
                  {recipe.area && (
                    <span className="px-3 py-1 rounded-full bg-accent-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                      {recipe.area}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-extrabold gradient-text">{recipe.name}</h3>
              
              {/* Recipe metadata */}
              {(recipe.readyInMinutes || recipe.servings || recipe.healthScore) && (
                <div className="mt-4 flex flex-wrap gap-4">
                  {recipe.readyInMinutes > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-100 text-brand-700">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-semibold">{recipe.readyInMinutes} min</span>
                    </div>
                  )}
                  {recipe.servings > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-100 text-accent-700">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="text-sm font-semibold">{recipe.servings} servings</span>
                    </div>
                  )}
                  {recipe.healthScore > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-100 text-green-700">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-semibold">Health: {recipe.healthScore}/100</span>
                    </div>
                  )}
                </div>
              )}
              
              {recipe.description && (
                <p className="mt-4 text-gray-700 leading-relaxed">{recipe.description}</p>
              )}

              {(recipe.youtube || recipe.source) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {recipe.youtube && (
                    <a
                      href={recipe.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transform hover:scale-105 transition-all duration-300"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                      Watch on YouTube
                    </a>
                  )}
                  {recipe.source && (
                    <a
                      href={recipe.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 text-white font-medium hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      View Source
                    </a>
                  )}
                </div>
              )}

              <section className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {recipe.ingredients.map((ing, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-brand-50 to-accent-50 border border-brand-200/50"
                    >
                      <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                      <span className="text-gray-700 font-medium">{ing}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Instructions</h4>
                <ol className="space-y-4">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 text-white font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
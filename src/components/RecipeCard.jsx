import { Link } from "react-router-dom";
import { useEffect, useState } from 'react';
import { toggleBookmark, isBookmarked } from '../utils/storage';

export default function RecipeCard({ recipe, index = 0 }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(()=>{
    setBookmarked(isBookmarked(recipe.id));
  },[recipe.id]);

  return (
    <div 
      className="group rounded-2xl border-2 border-gray-100 glass-enhanced shadow-md hover:shadow-2xl overflow-hidden card-hover animate-fade-in-up hover:animate-glow"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-48 w-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors duration-300">
          {recipe.name}
        </h3>
        <p className="mt-2 text-sm text-gray-600 line-clamp-2 leading-relaxed">
          {recipe.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {recipe.ingredients.slice(0, 3).map((ing, idx) => (
            <span
              key={idx}
              className="text-xs font-medium bg-gradient-to-r from-brand-100 to-accent-100 text-brand-700 px-3 py-1 rounded-full border border-brand-200/50 hover:border-brand-300 hover:scale-105 transition-all duration-300"
            >
              {ing}
            </span>
          ))}
          {recipe.ingredients.length > 3 && (
            <span className="text-xs font-medium text-gray-500 px-3 py-1 rounded-full bg-gray-100">
              +{recipe.ingredients.length - 3} more
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Link
            to={`/recipe/${recipe.id}`}
            className="mt-5 inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700 group/link transition-all duration-300"
          >
            <span>View details</span>
            <svg className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <div>
            <button
              onClick={(e)=>{
                e.preventDefault();
                toggleBookmark(recipe);
                setBookmarked(prev => !prev);
              }}
              aria-label="Toggle bookmark"
              className="p-2 rounded-md bg-white/10 hover:bg-white/20"
            >
              {bookmarked ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <Link
          to={`/recipe/${recipe.id}`}
          className="mt-5 inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700 group/link transition-all duration-300"
        >
          <span>View details</span>
          <svg className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
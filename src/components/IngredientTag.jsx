// src/components/IngredientTag.jsx
export default function IngredientTag({ label, onRemove }) {
  return (
    <span className="group inline-flex items-center gap-2 bg-gradient-to-r from-brand-100 to-accent-100 text-brand-700 px-4 py-2 rounded-full text-sm font-medium border border-brand-200/50 hover:border-brand-300 hover:shadow-md transform hover:scale-105 transition-all duration-300 animate-scale-in">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="rounded-full p-0.5 hover:bg-brand-200 text-brand-600 hover:text-brand-700 transition-all duration-300 transform hover:rotate-90"
        aria-label={`Remove ${label}`}
        title="Remove"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}
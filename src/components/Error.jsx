// src/components/Error.jsx
export default function Error({ message = "Something went wrong." }) {
  return (
    <div className="rounded-2xl border-2 border-red-200 glass-enhanced p-6 text-center shadow-lg animate-fade-in-up">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p className="text-red-700 font-medium text-base">{message}</p>
      <p className="text-red-600 text-sm mt-2">Please try again or check your connection.</p>
    </div>
  );
}
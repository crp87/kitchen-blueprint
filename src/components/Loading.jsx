// src/components/Loading.jsx
export default function Loading({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-16 animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-brand-100 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-brand-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
        </div>
        <span className="text-sm font-medium text-gray-700 animate-pulse">{label}</span>
      </div>
    </div>
  );
}
// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-56px)] bg-gradient-to-b from-white to-blue-50 flex items-center justify-center py-12">
      <div className="mx-auto max-w-md w-full px-4 sm:px-6 text-center">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}


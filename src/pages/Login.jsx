// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any email/password
      if (email && password) {
        // Store auth token (mock)
        localStorage.setItem("authToken", "mock-token");
        // Dispatch custom event to update Navbar
        window.dispatchEvent(new Event("authChange"));
        navigate("/");
      } else {
        setError("Please enter both email and password");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-56px)] relative overflow-hidden flex items-center justify-center py-12">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-brand-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="mx-auto max-w-md w-full px-4 sm:px-6 relative z-10">
        <div className="glass rounded-2xl shadow-2xl border border-white/30 p-8 animate-scale-in">
          <h1 className="text-4xl font-extrabold tracking-tight text-center mb-2 gradient-text">
            Login
          </h1>
          <p className="text-center text-gray-600 font-medium mb-8">
            Sign in to your account to continue
          </p>

          {error && (
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-200 text-red-700 text-sm font-medium animate-fade-in-down shadow-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                placeholder="you@example.com"
              />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between text-sm animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  className="rounded border-2 border-gray-300 text-brand-600 focus:ring-brand-500 focus:ring-2 transition-all duration-300"
                />
                <span className="ml-2 text-gray-600 group-hover:text-gray-900 transition-colors">Remember me</span>
              </label>
              <Link
                to="/auth/forgot-password"
                className="text-brand-600 hover:text-brand-700 font-medium transition-colors duration-300"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 font-semibold hover:from-brand-600 hover:to-brand-700 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl btn-pulse animate-fade-in-up relative"
              style={{ animationDelay: '0.4s', color: 'white' }}
            >
              {loading ? (
                <span className="flex items-center justify-center relative z-10" style={{ color: 'white' }}>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" style={{ color: 'white' }}>
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span style={{ color: 'white' }}>Signing in...</span>
                </span>
              ) : (
                <span className="relative z-10" style={{ color: 'white' }}>Sign in</span>
              )}
            </button>
          </form>

          <div className="mt-8 text-center text-sm animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <span className="text-gray-600">Don't have an account? </span>
            <Link
              to="/auth/register"
              className="text-brand-600 hover:text-brand-700 font-semibold transition-colors duration-300"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}


import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import DietToggle from './DietToggle';

export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();
  const location = useLocation();

  const checkAuth = () => {
    const token = localStorage.getItem("authToken");
    const name = localStorage.getItem("userName");
    setIsAuthenticated(!!token);
    setUserName(name || "");
  };

  useEffect(() => {
    checkAuth();
    // Listen for storage changes (when login happens in another tab/window or same tab)
    const handleStorageChange = () => checkAuth();
    window.addEventListener("storage", handleStorageChange);
    // Also listen for custom auth events
    window.addEventListener("authChange", handleStorageChange);
    // Initialize theme from localStorage or system preference
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');
    setTheme(initial);
    if (initial === 'dark') document.body.classList.add('dark');
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("authChange", handleStorageChange);
    };
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    setIsAuthenticated(false);
    setUserName("");
    navigate("/");
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    if (next === 'dark') document.body.classList.add('dark'); else document.body.classList.remove('dark');
  };

  return (
    <header className="sticky top-0 z-20 glass-enhanced border-b border-white/30 shadow-lg animate-fade-in-down">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link 
            to="/" 
            className="font-bold text-xl tracking-tight gradient-text hover:scale-105 transition-transform duration-300"
          >
            Kitchen Blueprint
          </Link>
          <nav className="flex items-center gap-2">
            {[
              { to: "/", label: "Home" },
              { to: "/ingredients", label: "Ingredients" },
              { to: "/planner", label: "Planner" },
              { to: "/collections", label: "Collections" },
              { to: "/calculator", label: "Calculator" }
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 transform hover:scale-105 ${
                    isActive 
                      ? "text-blue-600 bg-blue-50 shadow-sm" 
                      : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span 
                      className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transform origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    ></span>
                  </>
                )}
              </NavLink>
            ))}
            <DietToggle />
            {isAuthenticated ? (
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                {userName && (
                  <span className="text-sm font-medium text-gray-700 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 shadow-sm transform hover:scale-105 transition-all duration-300">
                    Hi, {userName}
                  </span>
                )}
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium px-4 py-2 rounded-lg bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white border-2 border-transparent hover:border-white/30 shadow-sm hover:shadow-md transform hover:scale-105 transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth/login"
                className="ml-4 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:from-blue-600 hover:to-cyan-600 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 border-2 border-white/30"
              >
                Login
              </Link>
            )}
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle dark / light"
              className="ml-2 p-2 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 shadow-sm hover:shadow-md transform hover:scale-105 transition-all duration-300"
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2a.75.75 0 01.75.75V4a.75.75 0 01-1.5 0V2.75A.75.75 0 0110 2zM15.657 4.343a.75.75 0 011.06 1.06l-1 1a.75.75 0 11-1.06-1.06l1-1zM18 10a.75.75 0 01-.75.75H16a.75.75 0 010-1.5h1.25A.75.75 0 0118 10zM15.657 15.657a.75.75 0 01-1.06 1.06l-1-1a.75.75 0 011.06-1.06l1 1zM10 16a.75.75 0 01.75.75V18a.75.75 0 01-1.5 0v-1.25A.75.75 0 0110 16zM4.343 15.657a.75.75 0 01-1.06-1.06l1-1a.75.75 0 011.06 1.06l-1 1zM3 10a.75.75 0 01.75-.75H5a.75.75 0 010 1.5H3.75A.75.75 0 013 10zM4.343 4.343a.75.75 0 011.06-1.06l1 1a.75.75 0 11-1.06 1.06l-1-1z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-800" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
                </svg>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
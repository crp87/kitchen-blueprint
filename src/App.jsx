// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Ingredients from "./pages/Ingredients";
import RecipeDetails from "./pages/RecipeDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import NotFound from "./pages/NotFound";
import Planner from "./pages/Planner";
import Collections from "./pages/Collections";
import Calculator from "./pages/Calculator";

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname.startsWith("/auth");

  return (
    <div className="min-h-screen text-gray-900 relative w-full flex flex-col">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-10 left-10 w-2 h-2 bg-brand-400 rounded-full opacity-60 animate-float-particle"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-accent-400 rounded-full opacity-50 animate-float-particle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-40 left-1/4 w-2 h-2 bg-brand-300 rounded-full opacity-40 animate-float-particle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-3 h-3 bg-accent-300 rounded-full opacity-50 animate-float-particle" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-brand-500 rounded-full opacity-40 animate-float-particle" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-accent-500 rounded-full opacity-50 animate-float-particle" style={{ animationDelay: '5s' }}></div>
      </div>
      
      <div className="relative z-10 flex-1 flex flex-col w-full">
        {!isAuthPage && <Navbar />}
        <div className="flex-1 flex flex-col">
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {!isAuthPage && (
        <footer className="mt-auto border-t border-gray-200/50 glass-enhanced">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-center">
            <p className="text-sm text-gray-600 font-medium">
              Built with <span className="text-brand-600 font-semibold">React</span>, <span className="text-brand-600 font-semibold">Tailwind</span>, <span className="text-brand-600 font-semibold">React Router</span>, and <span className="text-brand-600 font-semibold">Axios</span>.
            </p>
            <p className="mt-2 text-xs text-gray-500">
              © 2024 Kitchen Blueprint. All rights reserved.
            </p>
          </div>
        </footer>
        )}
      </div>
    </div>
  );
}
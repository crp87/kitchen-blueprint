import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="flex-1 w-full relative min-h-screen">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-brand-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 relative z-10">
        <div className="w-full max-w-6xl mx-auto">
          <section className="text-center space-y-16">
            <div className="space-y-6 animate-fade-in-down">
              <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
                <span className="gradient-text">Kitchen Blueprint</span>
              </h1>
              <p className="text-gray-700 text-xl sm:text-2xl font-medium animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Smart Recipe Maker — turn what you have into what you crave.
              </p>
              <div className="mt-10 animate-scale-in" style={{ animationDelay: '0.4s' }}>
                <Link
                  to="/ingredients"
                  className="group inline-flex items-center justify-center px-10 py-5 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 font-bold text-xl text-black shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/70 group-hover:bg-white/80 transition-colors duration-300"></div>
                  <span className="relative z-10">Start Cooking</span>
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="group relative rounded-3xl border-2 border-purple-200 glass-enhanced p-10 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 animate-fade-in-up hover:border-purple-400" style={{ animationDelay: '0.6s' }}>
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <div className="mt-8 mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">Ingredient-first</h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  Add ingredients as tags and discover matching recipes instantly.
                </p>
              </div>
              
              <div className="group relative rounded-3xl border-2 border-emerald-200 glass-enhanced p-10 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 animate-fade-in-up hover:border-emerald-400" style={{ animationDelay: '0.8s' }}>
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <div className="mt-8 mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">Clean UI</h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  Mobile-first design with beautiful animations and modern cards.
                </p>
              </div>
              
              <div className="group relative rounded-3xl border-2 border-rose-200 glass-enhanced p-10 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 animate-fade-in-up hover:border-rose-400" style={{ animationDelay: '1s' }}>
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 via-rose-600 to-pink-600 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <div className="mt-8 mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-10 h-10 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">Instant results</h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  Get recipe suggestions instantly with our smart matching system.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
export default function S01_Landing({ goNext }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-900 tracking-tight">TaxClarity</span>
        </div>
        <div className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-3 py-1">
          FY 2025-26
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 w-fit mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
              Know. Compare. Save.
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-5">
              Find out <span className="text-indigo-600 underline decoration-indigo-200 decoration-4 underline-offset-4">which tax regime</span> saves you more money this year.
            </h1>
            
            <p className="text-base sm:text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
              Answer a few simple questions about your salary and expenses. We'll compare both tax regimes and show you which one saves you more money — with a clear rupee-by-rupee estimate.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>⏱</span> 2 min
              </div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>🔒</span> 100% Free
              </div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>🛡</span> Private
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button 
                onClick={goNext}
                className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3.5 px-7 rounded-2xl text-sm transition-colors shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 w-full sm:w-auto flex items-center justify-center"
              >
                Start calculation <span className="ml-2 font-black" aria-hidden="true">→</span>
              </button>
              <button 
                onClick={goNext}
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors py-3.5 px-4 w-full sm:w-auto rounded-2xl hover:bg-gray-100"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                See how it works
              </button>
            </div>
            
            <div className="mt-4 text-xs text-gray-400">
              Built for salaried individuals only · FY 2025-26
            </div>
          </div>
          
          {/* Right Column - Mock Card */}
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-indigo-100 rounded-3xl blur-3xl opacity-40 scale-95 translate-y-4"></div>
            <div className="relative bg-white rounded-3xl shadow-xl shadow-gray-200/80 border border-gray-100 p-6 sm:p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <div className="text-sm font-bold text-gray-900">Your Tax Summary</div>
                  <div className="text-[10px] font-semibold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">DEMO</div>
                </div>
                
                <div className="bg-indigo-600 rounded-2xl p-5 text-white shadow-md shadow-indigo-200">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-indigo-500/50 rounded-full px-2.5 py-1 mb-2">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    Recommended
                  </div>
                  <div className="text-lg font-bold mb-1">New Tax Regime</div>
                  <div className="text-sm text-indigo-200 mb-1">You save</div>
                  <div className="text-3xl font-black tracking-tight">₹18,540</div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                    <div className="text-[10px] text-gray-500 mb-1 uppercase font-bold tracking-wider">Old Regime</div>
                    <div className="text-sm font-bold text-gray-900">₹1,12,340</div>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3">
                    <div className="text-[10px] text-indigo-500 mb-1 uppercase font-bold tracking-wider">New Regime</div>
                    <div className="text-sm font-bold text-indigo-900">₹93,800</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Feature Cards */}
        <div className="mt-24 lg:mt-28">
          <div className="text-center mb-10">
             <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Everything you need to know.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '⚖️', title: 'Old vs New Regime Comparison' },
              { icon: '💰', title: 'Exact Amount You Save' },
              { icon: '🧾', title: 'Refund or Tax Due' },
              { icon: '🗣️', title: 'Plain English, No CA Jargon' }
            ].map((f, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                <div className="text-2xl mb-3">{f.icon}</div>
                <div className="text-sm font-bold text-gray-900 leading-snug">{f.title}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <footer className="border-t border-gray-100 bg-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-xs text-gray-400">
          <div className="flex items-center justify-center gap-2 mb-2">
            <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            100% Private & Secure · Data never leaves your browser
          </div>
          <p>This calculator provides estimates based on FY 2025-26 rules.</p>
        </div>
      </footer>
    </div>
  );
}

import StepWrapper from '../StepWrapper';

export default function S02_FinancialYear(props) {
  const { goNext } = props;
  
  return (
    <StepWrapper {...props} stepName="Financial Year">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">📅</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Financial Year</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Which financial year are you calculating tax for?
        </h2>
        
        <div className="p-4 bg-indigo-50 border-2 border-indigo-600 rounded-xl">
          <div className="text-sm font-bold text-indigo-900">FY 2025-26</div>
          <div className="text-xs text-indigo-700 mt-1">April 2025 to March 2026</div>
        </div>
        
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-xs text-amber-800 leading-relaxed">
            <span className="font-bold">Note:</span> Tax rules change every year. This calculator is specifically built for FY 2025-26 (Assessment Year 2026-27), incorporating the latest budget updates.
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <button 
            onClick={goNext}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex justify-between items-center"
          >
            Continue <span>→</span>
          </button>
        </div>
      </div>
    </StepWrapper>
  );
}

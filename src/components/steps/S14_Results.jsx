import SectionA_Verdict from '../results/SectionA_Verdict';
import SectionB_TaxSummary from '../results/SectionB_TaxSummary';
import SectionC_DetailedBreakdown from '../results/SectionC_DetailedBreakdown';
import SectionD_Education from '../results/SectionD_Education';
import SectionE_NextSteps from '../results/SectionE_NextSteps';

export default function S14_Results({ results, data, reset, skipTo }) {
  if (!results) return null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 px-4 md:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Your Tax Report</h1>
          <p className="text-gray-500 mt-1">FY 2025-26 • Based on latest tax slabs</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column */}
          <div className="flex-1 space-y-6">
            <SectionA_Verdict results={results} data={data} />
            <SectionE_NextSteps results={results} data={data} />
            <SectionD_Education results={results} data={data} />
            
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5">
              <div className="text-xs font-bold text-amber-900">Important disclaimer: This is an estimate based on the information you provided — not exact tax advice.</div>
              <div className="text-[11px] text-amber-800 leading-relaxed">
                This calculator does not account for surcharge (applicable above ₹50 lakh), capital gains, rental income, or other specialized income sources. Always verify with a CA or incometax.gov.in before filing.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => skipTo(4)}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-indigo-200 text-indigo-700 font-bold text-sm hover:bg-indigo-50 transition-colors"
              >
                Go back and edit my inputs
              </button>
              <button
                onClick={reset}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 transition-colors"
              >
                Start Over
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:w-[400px] xl:w-[440px] shrink-0">
            <SectionB_TaxSummary results={results} data={data} />
            <SectionC_DetailedBreakdown results={results} data={data} />
            
            <div className="flex justify-between items-center bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-center px-2">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">FY 2025-26</div>
                <div className="text-xs font-medium text-gray-700">Latest Rules</div>
              </div>
              <div className="w-px h-8 bg-gray-100"></div>
              <div className="text-center px-2">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Privacy</div>
                <div className="text-xs font-medium text-gray-700">No Data Stored</div>
              </div>
              <div className="w-px h-8 bg-gray-100"></div>
              <div className="text-center px-2">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Speed</div>
                <div className="text-xs font-medium text-gray-700">Takes 3-5 mins</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

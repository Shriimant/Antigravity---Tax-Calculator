import { fmt } from '../../utils';

function TDSMessage({ tds }) {
  if (tds.type === 'refund') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3 mt-4">
        <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <div>
          <div className="text-sm font-bold text-green-900 mb-0.5">You will get a refund!</div>
          <div className="text-xs text-green-800 leading-relaxed">
            Your employer/bank deducted more tax than you owe. When you file your ITR, you can claim a refund of <span className="font-bold">{fmt(tds.amount)}</span> from the Income Tax Department.
          </div>
        </div>
      </div>
    );
  }
  if (tds.type === 'payable') {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 mt-4">
        <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <div>
          <div className="text-sm font-bold text-amber-900 mb-0.5">You have to pay more tax</div>
          <div className="text-xs text-amber-800 leading-relaxed">
            There is a shortfall in your tax payment. You need to pay <span className="font-bold">{fmt(tds.amount)}</span> as self-assessment tax before filing your ITR.
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 mt-4">
      <svg className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
      <div>
        <div className="text-sm font-bold text-blue-900 mb-0.5">You are fully sorted!</div>
        <div className="text-xs text-blue-800 leading-relaxed">
          Your TDS perfectly matches your tax liability. You have ₹0 due and ₹0 refund. You can just file your ITR.
        </div>
      </div>
    </div>
  );
}

export default function SectionB_TaxSummary({ results, data }) {
  const { newRegime, oldRegime, recommended, tds, tdsDeducted, employerTDS, bankTDS } = results;

  const showAdvanceTaxWarning = (data.hasOtherIncome && Number(data.fdInterest) > 0 && tds.type === 'payable' && tds.amount >= 10000);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-6">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Tax Summary</h3>
        <div className="text-xs font-semibold text-gray-500 bg-gray-100 rounded-full px-3 py-1">FY 2025-26</div>
      </div>
      
      <div className="p-5">
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className={`p-4 rounded-xl border-2 relative ${recommended === 'new' ? 'bg-indigo-50 border-indigo-200' : 'bg-gray-50 border-gray-100'}`}>
            {recommended === 'new' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                ⭐ Best for you
              </div>
            )}
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center mb-1 mt-1">New Regime</div>
            <div className={`text-xl sm:text-2xl font-black text-center ${recommended === 'new' ? 'text-indigo-900' : 'text-gray-900'}`}>
              {fmt(newRegime.totalTax)}
            </div>
          </div>
          
          <div className={`p-4 rounded-xl border-2 relative ${recommended === 'old' ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-100'}`}>
            {recommended === 'old' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                ⭐ Best for you
              </div>
            )}
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center mb-1 mt-1">Old Regime</div>
            <div className={`text-xl sm:text-2xl font-black text-center ${recommended === 'old' ? 'text-emerald-900' : 'text-gray-900'}`}>
              {fmt(oldRegime.totalTax)}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div className="text-sm font-semibold text-gray-700">Total Tax Payable (Best Regime)</div>
            <div className="text-sm font-bold text-gray-900">{fmt(recommended === 'new' ? newRegime.totalTax : oldRegime.totalTax)}</div>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div>
              <div className="text-sm font-semibold text-gray-700">Less: TDS Already Deducted</div>
              {employerTDS > 0 && bankTDS > 0 && (
                <div className="text-[10px] text-gray-500 mt-0.5">Employer: {fmt(employerTDS)} | Bank: {fmt(bankTDS)}</div>
              )}
            </div>
            <div className="text-sm font-bold text-gray-900">− {fmt(tdsDeducted)}</div>
          </div>
        </div>

        <TDSMessage tds={tds} />

        {showAdvanceTaxWarning && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 mt-3">
            <svg className="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <div className="text-sm font-bold text-red-900 mb-0.5">Advance Tax Warning</div>
              <div className="text-xs text-red-800 leading-relaxed">
                Your tax payable is more than ₹10,000, likely due to your FD interest. You are required to pay Advance Tax in installments during the year. Failing to do so attracts interest under Section 234B and 234C.
              </div>
            </div>
          </div>
        )}

        <div className="text-[10px] text-center text-gray-400 mt-4">
          Refund or balance due is calculated against the {recommended === 'new' ? 'New' : 'Old'} Regime (the one we recommend for you).
        </div>
      </div>
    </div>
  );
}

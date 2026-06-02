import { fmt } from '../../utils';

export default function SectionA_Verdict({ results, data }) {
  const { newRegime, oldRegime, recommended, savings } = results;
  const isNew = recommended === 'new';
  const winner = isNew ? 'New Regime' : 'Old Regime';
  const loser = isNew ? 'Old' : 'New';

  const isZeroTax = isNew && newRegime.totalTax === 0;
  const isClose = savings < 5000 && !isZeroTax;

  let verdictText = "";
  if (isZeroTax) {
    verdictText = "Your income falls under ₹12.75 lakh. Under the new regime you pay zero tax this year. No investments needed, no paperwork required.";
  } else if (isClose) {
    verdictText = `It's close — just ${fmt(savings)} difference. ${winner} edges out. But if your deductions change next year, revisit this calculation.`;
  } else if (isNew) {
    const totalOldDeductions = newRegime.grossIncome - oldRegime.taxableIncome;
    verdictText = `Even with ${fmt(totalOldDeductions)} in deductions under the old regime, the new regime's lower slab rates still save you more.`;
  } else {
    // build reasons
    const reasons = [];
    if (oldRegime.hraExemption > 0) reasons.push('HRA exemption');
    if (oldRegime.deduction80C > 0) reasons.push('80C investments');
    if (oldRegime.deduction80D > 0) reasons.push('health insurance premium');
    if (oldRegime.deductionHomeLoanInterest > 0) reasons.push('home loan interest');
    if (oldRegime.deductionPersonalNPS > 0) reasons.push('NPS contribution');
    
    let reasonText = "Your deductions bring";
    if (reasons.length > 0) {
      if (reasons.length === 1) reasonText = `Your ${reasons[0]} brings`;
      else if (reasons.length === 2) reasonText = `Your ${reasons[0]} and ${reasons[1]} bring`;
      else reasonText = `Your ${reasons.slice(0, -1).join(', ')}, and ${reasons[reasons.length - 1]} bring`;
    }
    verdictText = `${reasonText} your taxable income down significantly. The deductions outweigh the new regime's lower rates in your case.`;
  }

  const bgColor = isNew ? 'bg-indigo-600' : 'bg-emerald-600';
  const badgeBg = isNew ? 'bg-indigo-500 text-indigo-100' : 'bg-emerald-500 text-emerald-100';
  const boxBg = isNew ? 'bg-indigo-700/60' : 'bg-emerald-700/60';

  return (
    <div className={`rounded-2xl p-4 md:p-6 shadow-md ${bgColor} mb-6`}>
      <div className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1 mb-4 ${badgeBg}`}>
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Recommended for you
      </div>

      <div className="text-xl font-bold text-white mb-1">{winner}</div>
      
      <div className="mb-4">
        {isZeroTax ? (
          <div>
            <div className="text-3xl sm:text-4xl font-black text-white">₹0 tax</div>
            <div className="text-indigo-200 text-sm mt-1">You pay zero tax this year</div>
          </div>
        ) : (
          <div>
            <div className="text-white/80 text-sm font-medium mb-1">You save</div>
            <div className="text-3xl sm:text-4xl font-black text-white mb-1">
              {fmt(savings)}
            </div>
            <div className="text-white/80 text-sm">
              compared to the {loser} regime
            </div>
          </div>
        )}
      </div>

      <div className={`rounded-xl p-3 sm:p-4 ${boxBg}`}>
        <div className="text-sm text-white leading-relaxed">
          {verdictText}
        </div>
      </div>
    </div>
  );
}

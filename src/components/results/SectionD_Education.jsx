import { useState } from 'react';
import { fmt, toNum } from '../../utils';

export default function SectionD_Education({ results, data }) {
  const [open, setOpen] = useState(false);

  const rows = [];
  
  rows.push({
    what: "Salary income",
    taxName: "Income from Salary",
    treatment: "Taxable in both regimes."
  });

  if (data.hasHRA && toNum(data.hraMonthly) > 0) {
    if (data.paysRent) {
      rows.push({
        what: "HRA from your company",
        taxName: "Part of Salary / Section 10(13A)",
        treatment: `Partially exempt under old regime. Your exemption: ${fmt(results.oldRegime.hraExemption)}.`
      });
    } else {
      rows.push({
        what: "HRA from your company",
        taxName: "Part of Salary",
        treatment: "Fully taxable since you do not pay rent."
      });
    }
  }

  if (data.hasBonus && toNum(data.bonus) > 0) {
    rows.push({
      what: "Bonus / incentive",
      taxName: "Income from Salary",
      treatment: "Fully taxable in both regimes."
    });
  }

  if (data.hasOtherIncome && toNum(data.fdInterest) > 0) {
    rows.push({
      what: "FD interest",
      taxName: "Income from Other Sources",
      treatment: (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') 
        ? "Eligible for deduction under Section 80TTB (up to ₹50,000) in old regime."
        : "Fully taxable in both regimes. No deduction available for non-seniors."
    });
  }

  if (data.hasOtherIncome && toNum(data.savingsInterest) > 0) {
    rows.push({
      what: "Savings account interest",
      taxName: "Income from Other Sources",
      treatment: (data.ageGroup === 'senior' || data.ageGroup === 'superSenior')
        ? "Included in Section 80TTB deduction (up to ₹50,000) in old regime."
        : "Eligible for deduction under Section 80TTA (up to ₹10,000) in old regime."
    });
  }

  rows.push({
    what: "Standard deduction",
    taxName: "Section 16(ia)",
    treatment: "Auto-applied. ₹75,000 in new regime, ₹50,000 in old regime."
  });

  if (data.hasProfTax && toNum(data.professionalTax) > 0) {
    rows.push({
      what: "Professional tax",
      taxName: "Section 16(iii)",
      treatment: "Old regime only. Deductible up to ₹2,500 based on what you actually paid."
    });
  }

  if (data.has80CItems && data.has80CItems.length > 0) {
    rows.push({
      what: "EPF, LIC, PPF, ELSS, and other 80C investments",
      taxName: "Section 80C",
      treatment: `Old regime only. You entered a total of ${fmt(data.has80CItems.reduce((acc, key) => acc + toNum(data.investments80C[key]), 0))}. Maximum deduction allowed is ₹1,50,000.`
    });
  }

  if (data.hasPersonalNPS && toNum(data.personalNPS) > 0) {
    rows.push({
      what: "Your personal NPS investment",
      taxName: "Section 80CCD(1B)",
      treatment: "Old regime only. Allows an extra deduction up to ₹50,000, over and above the 80C limit."
    });
  }

  if (data.hasEmployerNPS && toNum(data.employerNPS) > 0) {
    rows.push({
      what: "Employer's NPS contribution",
      taxName: "Section 80CCD(2)",
      treatment: "Available in both regimes. Capped at 14% of basic salary."
    });
  }

  if ((data.hasSelfInsurance && toNum(data.selfInsurancePremium) > 0) || (data.hasParentInsurance && toNum(data.parentInsurancePremium) > 0)) {
    rows.push({
      what: "Health insurance premium",
      taxName: "Section 80D",
      treatment: "Old regime only. Provides separate deduction caps for you and your parents, depending on age."
    });
  }

  if (data.hasHomeLoan && data.loanOwnership !== 'other' && toNum(data.homeLoanInterest) > 0) {
    rows.push({
      what: "Home loan interest",
      taxName: "Section 24(b)",
      treatment: "Old regime only. Capped at ₹2,00,000 for a self-occupied property."
    });
  }

  rows.push({
    what: "Government tax rebate",
    taxName: "Section 87A",
    treatment: "New regime: up to ₹60K if income ≤ ₹12L. Old regime: up to ₹12.5K if income ≤ ₹5L (not applicable for super seniors)."
  });

  rows.push({
    what: "4% Health & Education Cess",
    taxName: "Finance Act",
    treatment: "Applied to your tax liability after rebate in both regimes. If tax is zero, cess is zero."
  });

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-6 bg-white">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
      >
        <div className="font-semibold text-gray-800 text-sm">How did we calculate this?</div>
        <svg className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5">
          <div className="text-xs text-gray-500 mt-3 mb-4">
            Only items that apply to you are shown here.
          </div>

          <div className="space-y-3">
            {rows.map((row, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                  <div className="text-sm font-semibold text-gray-800">{row.what}</div>
                  <div className="text-xs text-indigo-600 font-medium ml-auto">{row.taxName}</div>
                </div>
                <div className="text-xs text-gray-600 leading-relaxed ml-3.5">
                  {row.treatment}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
